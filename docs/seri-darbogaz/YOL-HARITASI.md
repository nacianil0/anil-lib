# "Darboğaz: Bir Sistemi Ne Yavaşlatır, Ne Hızlandırır?" — Yol Haritası

> **Bu dosya yazıların cevaplarını içerir. Serinin okuruysan açma.** Cevap commit mesajına, PR'a ve sohbete
> yazılmaz.

Planın ve yazı başına tasarım kaydının sahibi bu dosyadır. Sitedeki yol haritasını
[roadmap.json](../../content/series-darbogaz/roadmap.json) gösterir; başlıklar ikisinde birebir aynı tutulur. Başlık ancak
iddiası doğrulanmıyorsa değişir, gerekçesi en alttaki değişiklik kaydına yazılır. Yayımlanmış yazının kimliği,
slug'ı, sırası ve başlığı değişmez.

Kurallar [SOZLESME.md](SOZLESME.md)'de, güncel durum [HANDOFF.md](HANDOFF.md)'de, kaynak kanıtı
[ARASTIRMA.md](ARASTIRMA.md)'dedir. İlk beş yazının kaydında doğrulama sırasında değişen iddialar
ARASTIRMA.md'de durur; kayıtla çelişirse oradaki geçerlidir.

Plan: **30 yazı, 7 faz**; 30. yazı sınavdır.

## Serinin tanımı

Ölçmeden önce hesaplayan, hesabı ölçümle sınayan bir performans muhakemesi: verinin yeri, birlikte çalışma, yük, disk, mesafe ve yarının donanımı.

- **Tez:** Bir sistemin hızını çoğu anda tek bir kaynak belirler. Performans muhakemesi o kaynağı ölçmeden önce tahmin etmek, sonra tahmini çürütmeye çalışmaktır.
- **İşten bir örnek:** "Rapor sunucusunu iki katına çıkaralım" önerisinin işe yaramayacağını, satın almadan önce on dakikalık hesapla göstermek.
- **30. yazıdan sonra okur şunu diyebilir:** İlk kez gördüğüm bir sistemin tarifi ve iş yükü önüme konduğunda, onu çalıştırmadan iş hacmini ve gecikmesini bir büyüklük mertebesi içinde tahmin edebilirim. Onu sınırlayan kaynağı gösterebilir, önerilen hızlandırmalardan hangisinin işe yaramayacağını söyleyebilir ve kendi tahminimi çürütecek ölçümü tasarlayabilirim.
- **Vermediği:** Profil aracı kullanım kılavuzu ya da mikro iyileştirme listesi değildir. Hesap iyi bir ilk tahmin verir, ölçümün yerini tutmaz.

## Fazlar

| Faz | Başlık | Yazılar | Faz sonunda okurun yapabildiği |
|---|---|---|---|
| 1 | Zaman Nereye Gidiyor? | 1-5 | Bir yavaşlığı parçalarına ayırır, hangi parçayı iyileştirmenin işe yarayacağını ölçmeden önce söylersin. |
| 2 | Veri Nerede Duruyor? | 6-11 | Aynı işi yapan iki programdan hangisinin, neden daha hızlı olacağını verinin yerine ve ömrüne bakarak söylersin. |
| 3 | Birlikte Çalışmak | 12-16 | Kaynak eklemenin ne zaman hızlandıracağını, ne zaman yavaşlatacağını eğriden okursun. |
| 4 | Yük Altında | 17-21 | Yük artınca sistemin nasıl davranacağını ve yük geçince toparlanıp toparlanmayacağını önceden söylersin. |
| 5 | Disk, Plan ve Mesafe | 22-25 | Depolama ve ağ kararlarının hangi iş yükünde kazandığını, hangisinde geri teptiğini hesaplarsın. |
| 6 | Makinenin Yarını | 26-29 | Yeni bir donanımın maliyet hesabının hangi terimini değiştirdiğini bulur, hangi işinin bundan yararlanacağını söylersin. |
| 7 | Sınav | 30 | İlk kez gördüğün bir problemde, ipucu olmadan bütün araçları bir arada kullanırsın. |

## Kayıtlar nasıl okunur

- **DB-01** gibi kodlar yalnız bu belgelerde kullanılır; okura yazı konu adıyla anılır.
- **Köprü:** bir önceki yazının son sorusu. Okur bu yazıya onunla gelir.
- **Açılış:** durum ve soru. Yazıda tahmin için gereken veriler genişletilir.
- **Cevap, Sezgi nerede yanılır, Karar ne zaman değişir:** tasarım notudur, yazı metni değildir. İçindeki iddia
  yazılmadan önce kaynağından doğrulanır.
- **Geri çağırır:** aynı serinin bu yazıda yeniden kullanılacak yazıları, sıra numarasıyla.
- **Kendin dene:** okurun yarım saatte yapabileceği deney ya da hesap.
- **Kaynak:** ✓ künyesi (yazar, başlık, yıl, yayın yeri) eşleşti; ○ aday, künyesi de doğrulanmadı. İki durumda da
  yazıya giren iddia kaynağın metninden okunur.
- Kayıtta "bu turdaki deneme" ve "bu ortam" diye geçen ölçümler aşağıdaki [Denemeler](#denemeler) bölümündedir.

## Faz 1. Zaman Nereye Gidiyor?

### DB-01. Sorguyu İki Kat Hızlandırdın, Ekran Ne Kadar Hızlandı?

- **Açılış:** Sipariş ekranı 2,0 saniyede açılıyor; içindeki sorgu 300 ms sürüyor. İndeksle 150 ms'ye indirdin. Ekran şimdi kaç saniyede açılır? Sorguyu sıfıra indirebilseydin en iyi ne olurdu?
- **Cevap:** 1,85 saniye. Sorgu sıfıra inse bile 1,70 saniye, yani en çok 1,18 kat. Kazancı, iyileşen parçanın toplam içindeki payı sınırlar (Amdahl yasasının genel hâli).
- **Sezgi nerede yanılır:** Yerel oranı (2 kat) bütüne taşımak; emeği en kolay hızlanan yere vermek.
- **Karar ne zaman değişir:** Parçanın payı büyükse ya da aynı sorgu gece işinde binlerce kez çalışıyorsa. Parçalar üst üste biniyorsa toplam değil kritik yol belirler.
- **Kavramlar:** pay; üst sınır; kritik yol
- **Kendin dene:** Okur kendi ekranının süresini beş parçaya böler ve her parça için "sıfıra inse ne olur" sınırını hesaplar.
- **Kaynak:** ✓ Amdahl1967; ✓ Gustafson1988
  - ✓ **Amdahl1967:** Amdahl, G. (1967). Validity of the single processor approach to achieving large scale computing capabilities. AFIPS SJCC. doi:10.1145/1465482.1465560
  - ✓ **Gustafson1988:** Gustafson, J. (1988). Reevaluating Amdahl's Law. CACM 31. doi:10.1145/42411.42415

### DB-02. Kendi Makinende 40 ms, Üretimde 900 ms: Program Neyi Bekliyor?

- **Köprü:** Ekranın kalan 1,7 saniyesinde işlemci neredeyse boş; kimse çalışmıyorsa zaman nereye gidiyor?
- **Açılış:** Aynı kod, aynı veri: sayfa senin makinende 40 ms, daha güçlü üretim sunucusunda 900 ms sürüyor. İşlemci iki yerde de %3'ü geçmiyor. Farkı hangisi açıklar: işlemci, disk, ağ?
- **Cevap:** Ağ. Sayfa 430 küçük sorgu atıyor. Yerelde gidiş dönüş neredeyse sıfır, üretimde 2 ms: 430 × 2 = 860 ms, üstüne 40 ms iş. Süre iş ile beklemenin toplamıdır; beklemeyi gidiş dönüş sayısı ile mesafenin çarpımı belirler.
- **Sezgi nerede yanılır:** Yavaşlığı işlemci işi sanıp güçlü makine almak; "1 ms'lik sorgu"yu masum saymak.
- **Karar ne zaman değişir:** Çağrı aynı süreçte ya da aynı makinedeyse çok çağrılı tasarım zararsızdır. Hepsini tek sorguda birleştirmek satırları çoğaltıyorsa (kartezyen çoğalma) bölünmüş sorgu kazanır.
- **Kavramlar:** iş ve bekleme ayrımı; gidiş dönüş; kartezyen çoğalma · **Geri çağırır:** 1
- **Kendin dene:** EF Core'da bir sayfanın sorgu sayısını say, gidiş dönüş süresini ölç, çarp; sonucu ölçülen süreyle karşılaştır.
- **Kaynak:** ○ Gregg2013
  - ○ **Gregg2013:** Gregg, B. (2013). Thinking Methodically about Performance. CACM / ACM Queue.

### DB-03. Ortalaması 100 ms Olan Yirmi Çağrı: Sayfa Kaç ms'de Açılır?

- **Köprü:** Gidiş dönüşleri azalttın, kalan çağrıları paralel yaptın. Sayfa neden hâlâ ortalama çağrı kadar hızlı değil?
- **Açılış:** Sayfa yirmi servisi aynı anda çağırıyor. Her serviste çağrıların %99'u 80 ms, %1'i 2.080 ms sürüyor; ortalama 100 ms. Sayfanın ortalama açılış süresi kaç ms olur?
- **Cevap:** 444 ms. Paralel işi en yavaş çağrı bitirir ve yirmi çağrıdan en az birinin yavaş olma olasılığı %18'dir; yüz çağrıda %63. Belirleyici sayı ortalama değil, dağılımın kuyruğudur.
- **Sezgi nerede yanılır:** "Paralelse ortalama kadar sürer"; ortalamayı tipik değer sanmak.
- **Karar ne zaman değişir:** Çağrılar sıralıysa toplamın beklentisi ortalamaların toplamıdır ve ortalama iş görür. Sayfa eksik cevapla gösterilebiliyorsa ya da geciken çağrının yedeği gönderilebiliyorsa kuyruk kesilir.
- **Kavramlar:** dağılım ve yüzdelik; kuyruk gecikmesi (tail latency); yedek istek · **Geri çağırır:** 1, 2
- **Kendin dene:** Kısa bir benzetimle çağrı sayısını 1'den 100'e çıkarıp ortalamayı ve 99. yüzdeliği birlikte çizmek.
- **Kaynak:** ✓ DeanBarroso2013
  - ✓ **DeanBarroso2013:** Dean, J., Barroso, L. A. (2013). The Tail at Scale. CACM 56(2), 74-80. doi:10.1145/2408776.2408794

### DB-04. Günde On Milyon Kayıt Kaç Sunucu İster?

- **Köprü:** Çalışan sistemi ölçebiliyorsun; henüz yazılmamış olanı ölçemezsin. Ölçmeden ne söyleyebilirsin?
- **Açılış:** Toplantıdaki öneri on iki düğümlü bir küme: günde 10 milyon kayıt, kayıt başına 2 KB veri ve 2 ms işlemci süresi. Kaç makine gerekir?
- **Cevap:** 10 milyon / 86.400 ≈ 116 kayıt/s; 0,23 MB/s ve 0,23 çekirdek. Bir dizüstü yeter. Yöntem, toplamı süreye bölüp birim maliyetle çarpmaktır.
- **Sezgi nerede yanılır:** "Milyon" sözcüğünü büyük veri sanmak; ölçmeden hesap yapılamayacağını düşünmek.
- **Karar ne zaman değişir:** İş bir saatlik pencereye sıkışıyorsa saniyede 2.778 kayıt ve 5,6 çekirdek gerekir. Tepe yük ortalamanın yirmi katıysa ya da kayıt başına saniyelik bir dış çağrı varsa sonuç yine değişir.
- **Kavramlar:** birim maliyet; tepe/ortalama oranı; büyüklük mertebesi · **Geri çağırır:** 2
- **Kendin dene:** Okur işindeki bir toplu işi önce kâğıtta hesaplar, sonra ölçer ve sapmayı tahmin defterine yazar.
- **Kaynak:** ✓ McSherry2015; ○ Bentley
  - ✓ **McSherry2015:** McSherry, F., Isard, M., Murray, D. (2015). Scalability! But at What COST? HotOS.
  - ○ **Bentley:** Bentley, J. Programming Pearls (zarf arkası hesap bölümü).

### DB-05. Ölçüm Tahminden On Kat Hızlı Çıktı: Sevinmeli misin?

- **Köprü:** Hesabını küçük bir denemeyle sınadın, sonuç hesabına uymadı. Hangisine inanacaksın?
- **Açılış:** Kâğıttaki hesabın kayıt başına 2 ms dedi, deneme programın 0,2 ms ölçtü. Program aynı kaydı bir milyon kez işliyor ve sonucu hiçbir yerde kullanmıyor. Hesap mı yanlış, ölçüm mü?
- **Cevap:** Önce ölçümden şüphelen. Aynı kayıt hep önbellektedir, kullanılmayan sonucu derleyici silebilir, ilk turlar derleme süresini taşır. Ölçüm düzeneği ölçülen şeyin parçasıdır.
- **Sezgi nerede yanılır:** "Saat tuttum, öyleyse ölçtüm"; en hızlı koşuyu gerçek süre sanmak.
- **Karar ne zaman değişir:** Program bir kez çalışıp kapanıyorsa (komut satırı aracı, sunucusuz işlev) ısınma süresi atılacak gürültü değil, ürünün kendisidir. İki seçenek arasında on kat fark varsa kaba ölçüm yeter; yüzde birkaç fark aranıyorsa düzenek sonucu belirler.
- **Kavramlar:** ısınma; silinen iş; yük yavaşlayınca ölçmeyi de yavaşlatan araç (coordinated omission) · **Geri çağırır:** 3, 4
- **Kendin dene:** BenchmarkDotNet ile aynı işi dört biçimde ölçmek: sonuç kullanılarak ve kullanılmadan, aynı ve farklı veriyle.
- **Kaynak:** ○ Mytkowicz2009; ○ Georges2007
  - ○ **Mytkowicz2009:** Mytkowicz, T. ve ark. (2009). Producing Wrong Data Without Doing Anything Obviously Wrong! ASPLOS.
  - ○ **Georges2007:** Georges, A. ve ark. (2007). Statistically Rigorous Java Performance Evaluation. OOPSLA.

## Faz 2. Veri Nerede Duruyor?

### DB-06. İşlem Sayısı Aynı, Süre Aynı mı?

- **Köprü:** Ölçüm düzeneğini düzelttin. Bu kez aynı sayıda işlem yapan iki döngü çok farklı sürüyor. Süreyi işlem sayısı belirlemiyorsa ne belirliyor?
- **Açılış:** İki döngü on milyon sayıyı topluyor: biri dizide, öteki düğümleri belleğe dağılmış bir bağlı listede. İkisi de O(n), ikisi de aynı sayıda toplama yapıyor. Liste kaç kat yavaş: 2, 20, 200?
- **Cevap:** Bu turdaki denemede 266 kat (öğe başına 0,59 ns ve 157 ns). Bellek bayt bayt değil 64 baytlık satırlarla taşınır: dizide bir taşıma on altı sayı getirir ve sonraki satır önceden istenir. Dağınık listede her adım ayrı bir taşımadır ve öncekinin bitmesini bekler.
- **Sezgi nerede yanılır:** Karmaşıklık sınıfı aynıysa hızın da aynı olduğunu sanmak.
- **Karar ne zaman değişir:** Veri önbelleğe sığıyorsa fark küçülür (1.000 öğede 5 kat). Düğümler ardışık ayrılmışsa da küçülür (10 milyon öğede 11 kat). Öğeler büyük ve ortadan ekleme silme ağırlıktaysa liste kazanabilir.
- **Kavramlar:** önbellek satırı; uzamsal yerellik; ön getirme · **Geri çağırır:** 4, 5
- **Kendin dene:** Aynı toplamı int[], List<int>, LinkedList<int> ve karıştırılmış düğüm sırasıyla koşmak.
- **Kaynak:** ✓ Drepper2007; ✓ HennessyPattersonCA
  - ✓ **Drepper2007:** Drepper, U. (2007). What Every Programmer Should Know About Memory.
  - ✓ **HennessyPattersonCA:** Hennessy, J., Patterson, D. Computer Architecture: A Quantitative Approach. Morgan Kaufmann.

### DB-07. Sınırsız Bütçeyle Bir Terabaytlık En Hızlı Bellek Yapılabilir mi?

- **Köprü:** Yakındaki bellek bu kadar hızlıysa neden bütün bellek öyle değil?
- **Açılış:** Parayı sorun olmaktan çıkar. Bir terabaytlık belleği, işlemci çekirdeğinin içindeki önbellek kadar hızlı yapabilir misin? Yapamazsan engel ne?
- **Cevap:** Hayır; engel önce geometri. 4 GHz'te bir çevrimde ışık boşlukta 7,5 cm gider, telde sinyal daha azını. Kapasite büyüdükçe alan, alan büyüdükçe mesafe ve seçme süresi artar. Çare, büyük ve yavaş belleği küçük ve hızlının arkasına gizlemektir; bunu mümkün kılan, programların yerelliğidir.
- **Sezgi nerede yanılır:** Sorunu fiyat sanmak; "ileride hepsi hızlanır" demek.
- **Karar ne zaman değişir:** Erişimde yerellik yoksa (büyük bir grafı rastgele gezmek) hiyerarşi hiçbir şeyi gizleyemez. Üst üste yığılan bellek mesafeyi kısaltır ve bunu kapasiteyle, ısıyla öder.
- **Kavramlar:** bellek hiyerarşisi; zamansal yerellik; bellek duvarı · **Geri çağırır:** 6
- **Kendin dene:** Dizi boyunu 16 KB'tan 1 GB'a çıkarıp erişim süresindeki basamakları çizmek.
- **Kaynak:** ✓ WulfMcKee1995; ○ Denning2005; ○ Burks1946
  - ✓ **WulfMcKee1995:** Wulf, W., McKee, S. (1995). Hitting the memory wall. ACM SIGARCH CAN 23. doi:10.1145/216585.216588
  - ○ **Denning2005:** Denning, P. (2005). The Locality Principle. CACM.
  - ○ **Burks1946:** Burks, A., Goldstine, H., von Neumann, J. (1946). Preliminary Discussion of the Logical Design of an Electronic Computing Instrument.

### DB-08. İsabet Oranı %99'dan %98'e İndi: Veritabanı Ne Gördü?

- **Köprü:** Donanımın numarasını sen de kullanıyorsun: yavaş olanın önüne küçük ve hızlı bir kopya koymak. O kopya biraz daha sık ıskalarsa?
- **Açılış:** Veritabanının önünde bir önbellek var. Saniyede 50.000 istek geliyor. İsabet oranı %99'dan %98'e düştü. Veritabanının yükü yüzde kaç arttı?
- **Cevap:** %100: saniyede 500 ıskadan 1.000'e. Arkadaki sistem isabeti değil ıskayı görür. Önbellek yeniden başlarsa yük 500'den 50.000'e çıkar; önbellek artık kapasitenin parçasıdır.
- **Sezgi nerede yanılır:** Yüzdeyi isabet tarafından okumak; önbelleği yalnız hızlandırıcı saymak.
- **Karar ne zaman değişir:** Veritabanı zaten darboğaz değilse ya da ıska isabet kadar ucuzsa. Bayat veri kabul edilemiyorsa soru hız sorusu olmaktan çıkar, doğruluk sorusu olur.
- **Kavramlar:** ıska oranı; çalışma kümesi; soğuk başlangıç · **Geri çağırır:** 6, 7
- **Kendin dene:** İsabet oranına karşı arka uç yükü tablosu; ardından en yoğun saatte önbelleğin boşaldığı senaryonun hesabı.
- **Kaynak:** ✓ Nishtala2013
  - ✓ **Nishtala2013:** Nishtala, R. ve ark. (2013). Scaling Memcache at Facebook. NSDI.

### DB-09. Bu Veriyi Bellekte Tutmaya Değer mi?

- **Köprü:** İsabeti geri kazanmak için bellek ekleyeceksin. Nereye kadar değer?
- **Açılış:** Bir veriyi en az hangi sıklıkta okuyorsan bellekte tutmak, her seferinde diskten okumaktan ucuza gelir: saniyede bir, beş dakikada bir, dört saatte bir?
- **Cevap:** Cevap iki fiyatın oranıdır: bellek yer kirası ister, disk erişim başına ücret. 1987'de başabaş beş dakikaydı. 2019 hesabında DRAM ile sabit disk arasında dört saat, DRAM ile SSD arasında yine beş dakika dolayında. Kural kalıcı, sayı geçici.
- **Sezgi nerede yanılır:** "Bellek pahalı" ya da "bellek ucuzladı, hepsini tut" demek.
- **Karar ne zaman değişir:** Fiyat oranı, erişim boyutu ya da bulutun istek başına ücreti değişince. Ölçüt para değil gecikme sözü olunca da hesap değişir.
- **Kavramlar:** başabaş noktası; yer kirası ve erişim ücreti; kalıcı kural, geçici sayı · **Geri çağırır:** 4, 8
- **Kendin dene:** Okur kendi bulut faturasındaki iki fiyatı formüle koyar; fiyatın tarihi yazılır.
- **Kaynak:** ✓ GrayGraefe1997; ✓ Appuswamy2019; ○ GrayPutzolu1987
  - ✓ **GrayGraefe1997:** Gray, J., Graefe, G. (1997). The Five-Minute Rule Ten Years Later, and Other Computer Storage Rules of Thumb.
  - ✓ **Appuswamy2019:** Appuswamy, R. ve ark. (2019). The Five-Minute Rule 30 Years Later and Its Impact on the Storage Hierarchy. CACM 62(11), 114-120. doi:10.1145/3318163
  - ○ **GrayPutzolu1987:** Gray, J., Putzolu, F. (1987). The 5 Minute Rule for Trading Memory for Disc Accesses. SIGMOD. (1997 ve 2019 makalelerinin dayanağı; özgün metin okunacak)

### DB-10. Bütün İstekler Bir Anda Durdu: Duraklamayı Uzatan Ne?

- **Köprü:** Hesap "bellekte tut" dedi; milyonlarca nesneyi uygulamanın içine aldın. Bellek yetiyor; uygulama neden arada bir donuyor?
- **Açılış:** Uygulaman bellekte milyonlarca nesne tutuyor ve birkaç dakikada bir bütün istekler aynı anda duruyor. Duraklamayı uzatan hangisi: ürettiğin çöp mü, yaşamaya devam eden nesneler mi? Belleği iki katına çıkarırsan duraklamanın sayısı mı değişir, süresi mi?
- **Cevap:** Yaşayanlar uzatır; bellek artışı sayıyı değiştirir. İzleyen çöp toplayıcı canlı veriyi gezer. Denemede canlı nesne 100 binden 5 milyona çıkınca tam toplama 58 ms'den 211 ms'ye uzadı; çöp 16 katına çıkınca değişmedi (172 ve 170 ms); bellek iki katına çıkınca toplama sayısı yarıya indi, süresi aynı kaldı.
- **Sezgi nerede yanılır:** "Çok nesne yaratmak pahalıdır"; "daha çok bellek duraklamayı kısaltır".
- **Karar ne zaman değişir:** Referans sayımı bedeli her güncellemeye yayar ama döngüleri toplamaz. Ömürler bir iş birimiyle birlikte bitiyorsa toptan bırakılan bölge (arena) en ucuzudur. Sahiplik denetimi bedeli derleme zamanına taşır. Eşzamanlı toplayıcı kısa duraklamayı iş hacmiyle satın alır.
- **Kavramlar:** canlı küme; kuşak varsayımı; belleği geri alma stratejileri · **Geri çağırır:** 8
- **Kendin dene:** .NET'te canlı nesne sayısını ve çöp hızını ayrı ayrı değiştirip duraklamayı ölçmek.
- **Kaynak:** ✓ Ungar1984; ✓ HertzBerger2005; ○ JonesGC
  - ✓ **Ungar1984:** Ungar, D. (1984). Generation Scavenging: A Non-disruptive High Performance Storage Reclamation Algorithm. doi:10.1145/800020.808261
  - ✓ **HertzBerger2005:** Hertz, M., Berger, E. (2005). Quantifying the performance of garbage collection vs. explicit memory management. OOPSLA. doi:10.1145/1094811.1094836
  - ○ **JonesGC:** Jones, R., Hosking, A., Moss, E. The Garbage Collection Handbook.

### DB-11. Veriyi Sıraladın, Döngü Hızlandı: İşlemci Neyi Biliyordu?

- **Köprü:** Nesneleri düz dizilere çevirdin, duraklama bitti. Veriyi sıralayınca döngü de hızlandı; yapılan iş aynıysa neden?
- **Açılış:** Aynı dizi, aynı döngü, aynı `if`. Veriyi önceden sıralayınca döngü kısaldı; oysa yaptığı işlem sayısı değişmedi. Ne değişti?
- **Cevap:** Tahmin edilebilirlik. İşlemci koşulun sonucunu beklemeden bir yolu seçip çalışır, yanılırsa yaptığını atar. Denemede karışık veri 0,515 s, sıralı veri 0,048 s sürdü. Genel ilke: sonucu bilmeden işe başlamak, tutan tahminin kazancı tutmayanın bedelini aşınca kârlıdır.
- **Sezgi nerede yanılır:** Satırların birer birer ve sırayla çalıştığını sanmak.
- **Karar ne zaman değişir:** Derleyici dallanmayı kaldırırsa fark yok olur: aynı kod iyileştirme açıkken iki veride de 0,04 s sürdü. Tahminin gizli bedeli de vardır: atılan işin önbellekte bıraktığı iz okunabilir (Spectre).
- **Kavramlar:** dallanma tahmini; tahmini çalıştırma (speculation); yanlış tahminin bedeli · **Geri çağırır:** 5, 6
- **Kendin dene:** Aynı döngüyü güncel .NET'te ölçmek; fark çıkmazsa nedenini üretilen makine kodundan açıklamak.
- **Kaynak:** ✓ Kocher2019; ○ YehPatt1991
  - ✓ **Kocher2019:** Kocher, P. ve ark. (2019). Spectre Attacks: Exploiting Speculative Execution. IEEE S&P. doi:10.1109/SP.2019.00002
  - ○ **YehPatt1991:** Yeh, T.-Y., Patt, Y. (1991). Two-Level Adaptive Training Branch Prediction. MICRO.

## Faz 3. Birlikte Çalışmak

### DB-12. Sekiz Çekirdek Tek Çekirdekten Nasıl Yavaş Olur?

- **Köprü:** Tek çekirdek bile tahmin ederek işleri üst üste bindiriyor. Sekiz çekirdek sekiz kat hızlandırmaz mı?
- **Açılış:** Sekiz iş parçacığının her birine kendi sayacını verdin. Kilit yok, ortak değişken yok. Buna rağmen aynı toplam iş, tek iş parçacığından uzun sürdü. Neyi paylaşıyorlar?
- **Cevap:** Aynı önbellek satırını. Yazan çekirdek satırın tek sahibi olmak zorundadır; sayaçlar aynı 64 baytta durunca satır çekirdekler arasında gidip gelir (yanlış paylaşım). Denemede iki iş parçacığı aynı satırda 1,98 s, ayrı satırlarda 0,24 s; işin tamamını tek iş parçacığı yaklaşık 0,5 saniyede bitiriyor.
- **Sezgi nerede yanılır:** "Ortak değişken yoksa etkileşim yoktur."
- **Karar ne zaman değişir:** Sayaçları ayrı satırlara koymak ya da yerelde biriktirip sonda toplamak etkiyi bitirir. Sayaç gerçekten ortaksa ayırmak işe yaramaz, paylaşma sıklığı azaltılır. Yalnız okunan satır bedelsiz paylaşılır.
- **Kavramlar:** önbellek tutarlılığı; yanlış paylaşım (false sharing); satır sahipliği · **Geri çağırır:** 6, 7
- **Kendin dene:** Interlocked.Increment ile bitişik ve aralıklı sayaçlar, 1 ile 8 iş parçacığı arasında. Uyarı: düz artırımda etki bu ortamda görünmedi; donanım ve yerleşim yazılır.
- **Kaynak:** ✓ Drepper2007; ○ BoloskyScott1993
  - ✓ **Drepper2007:** Drepper, U. (2007). What Every Programmer Should Know About Memory.
  - ○ **BoloskyScott1993:** Bolosky, W., Scott, M. (1993). False Sharing and Its Effect on Shared Memory Performance. SEDMS.

### DB-13. Fatura Numarası: Sunucuyu İkiye Katlamak Neyi Değiştirir?

- **Köprü:** Çekirdekler artık hiçbir bellek satırını paylaşmıyor. Paylaşmayı iş kuralın istiyorsa ne yapacaksın?
- **Açılış:** Fatura numarası boşluksuz artacak. Numara satırının kilidi, transaction bitene dek 8 ms tutuluyor. Dört uygulama sunucusunu sekize çıkarırsan saniyede en çok kaç fatura kesersin?
- **Cevap:** Sunucu sayısından bağımsız olarak 1000/8 = 125. Sıralı bölümün süresi tavandır. Postgres denemesinde 1'den 16 istemciye kadar iş hacmi saniyede 103 ile 105 arasında sabit kaldı; boşluğa izin veren dizi nesnesiyle (sequence) 107'den 1.719'a çıktı.
- **Sezgi nerede yanılır:** "Kilit yalnız 8 ms"; "olmadı sunucu ekleriz".
- **Karar ne zaman değişir:** Kural gerçekten neyi istiyor? Numara seri bazında ilerleyebiliyorsa tavan seri başınadır. Numarayı en sonda almak tutma süresini kısaltır. Boşluk kabulse tavan kalkar.
- **Kavramlar:** sıralı bölüm; kilit tutma süresi; performans aracı olarak iş kuralı · **Geri çağırır:** 1, 4
- **Kendin dene:** Kilitli sayaç, dizi nesnesi ve sekiz serili sayaç için istemci sayısına karşı iş hacmi eğrisi.
- **Kaynak:** ✓ Amdahl1967; ✓ GIB
  - ✓ **Amdahl1967:** Amdahl, G. (1967). Validity of the single processor approach to achieving large scale computing capabilities. AFIPS SJCC. doi:10.1145/1465482.1465560
  - ✓ **GIB:** GİB e-Fatura kılavuzları: numara, 3 haneli birim kodu + yıl + 9 haneli sıra; birden çok seri kullanılabilir, her seri kendi içinde müteselsildir. İkincil kaynakta GİB'e atıfla görüldü (muhasebenews.com/?p=63735); birincil kılavuzdan okunacak.

### DB-14. Sekiz Sunucudan Otuz İkiye: İş Hacmi Ne Olur?

- **Köprü:** Sıralı payı ölçtün; hesabına göre 16 sunucuda 8 kat hızlanmalıydın. Eğri öyle gitmiyor. Hesap neyi atladı?
- **Açılış:** Ölçümün şöyle: 1 sunucu 1.000, 2 sunucu 1.887, 4 sunucu 3.306, 8 sunucu 4.908 istek/s. 32 sunucuda kaç bekliyorsun?
- **Cevap:** Bu veriye oturan eğri (evrensel ölçeklenebilirlik modeli; çekişme 0,05, eşgüdüm 0,005) 14 sunucuda tepe yapar ve 32 sunucuda 4.261'e iner: sekiz sunucudan az. Çekişme eğriyi düzleştirir; herkesin herkesle konuşması çift sayısıyla büyür ve eğriyi aşağı çevirir.
- **Sezgi nerede yanılır:** Kaynak eklemenin en kötü ihtimalle yararsız olacağını sanmak.
- **Karar ne zaman değişir:** Paylaşılan şey kaldırılırsa eşgüdüm terimi küçülür. Model veriye oturtulmuş bir eğridir, yasa değildir: tepeyi ölçülen aralığın dışına taşımak öngörüdür.
- **Kavramlar:** çekişme; eşgüdüm bedeli; tepe noktası · **Geri çağırır:** 12, 13
- **Kendin dene:** Dört ölçümden iki katsayıyı bulup beşinci noktayı tahmin etmek, sonra ölçmek.
- **Kaynak:** ○ Gunther2008
  - ○ **Gunther2008:** Gunther, N. (2008). A General Theory of Computational Scalability Based on Rational Functions. arXiv:0808.1431

### DB-15. Veriyi Ona Böldün, Neden On Kat Hızlanmadın?

- **Köprü:** Konuştukça yavaşlıyorlarsa hiç konuşmasınlar dedin ve veriyi böldün. On parça, on kat hız eder mi?
- **Açılış:** Veriyi müşteriye göre on parçaya böldün, her parça ayrı makinede. Bir müşteri trafiğin %40'ını üretiyor, gerisi eşit dağılıyor. En çok kaç kat hızlanırsın?
- **Cevap:** 2,2 kat. Paralel işin süresini en yüklü parça belirler; o parçada trafiğin %46'sı var. Yüz parçaya bölmek bile 2,5 katı geçirmez.
- **Sezgi nerede yanılır:** Eşit satır sayısını eşit yük sanmak; parça sayısını artırmanın çözeceğini düşünmek.
- **Karar ne zaman değişir:** Yoğun anahtar bölünebilir, ama o zaman okuma ve toplam birden çok yere gider. Parçalar küçük ve devredilebilirse boşalan makine iş çalar. Veri birlikte değişmek zorundaysa bölmek doğruluğu zorlaştırır.
- **Kavramlar:** bölümleme anahtarı; çarpıklık (skew); geride kalan parça (straggler) · **Geri çağırır:** 3, 13, 14
- **Kendin dene:** Kendi tablosunda müşteri başına yükü çıkarıp hızlanma sınırını hesaplamak.
- **Kaynak:** ✓ DeWitt1992; ✓ DeanGhemawat2004
  - ✓ **DeWitt1992:** DeWitt, D. ve ark. (1992). Practical Skew Handling in Parallel Joins. VLDB.
  - ✓ **DeanGhemawat2004:** Dean, J., Ghemawat, S. (2004). MapReduce: Simplified Data Processing on Large Clusters. OSDI.

### DB-16. İşlemci %5, İstekler Sırada: Boş Sistem Nasıl Dolar?

- **Köprü:** Yükü eşitledin. İşlemciler boş, istekler yine de bekliyor. Boş bir işlemcinin önünde kuyruk nasıl oluşur?
- **Açılış:** İşlemciler %5'te, buna rağmen istekler sırada. 200 iş parçacığın var ve her istek 2 saniye süren bir dış servisi bekliyor. Saniyede en çok kaç istek karşılarsın?
- **Cevap:** 100. Little yasası: içerideki iş sayısı, iş hacmi ile sürenin çarpımıdır. 200 yer, 2 saniye: tavan 200/2. İşlemci boş olabilir, yerler doludur.
- **Sezgi nerede yanılır:** "İşlemci boşsa kapasite var"; "eşzamansız yazarsak hızlanır".
- **Karar ne zaman değişir:** Beklerken iş parçacığı tutmayan çağrı yer sayısını büyütür, dış servisin tavanını büyütmez. Bağlantı havuzunu büyütmek kuyruğu veritabanının içine taşır; bazen küçük havuz daha çok iş çıkarır.
- **Kavramlar:** Little yasası; eşzamanlılık ile paralellik; havuz · **Geri çağırır:** 2, 14
- **Kendin dene:** Havuz boyunu 10'dan 500'e çıkarıp iş hacmini ve gecikmeyi aynı grafikte çizmek.
- **Kaynak:** ○ Little1961; ○ Welsh2001
  - ○ **Little1961:** Little, J. (1961). A Proof for the Queuing Formula: L = λW. Operations Research.
  - ○ **Welsh2001:** Welsh, M., Culler, D., Brewer, E. (2001). SEDA: An Architecture for Well-Conditioned, Scalable Internet Services. SOSP.

## Faz 4. Yük Altında

### DB-17. %80 Doluluk: Geriye %20 Pay mı Kaldı?

- **Köprü:** Yer sayısını düzelttin, sistem artık işlemciyi kullanıyor. Kampanya için ne kadar payın kaldı?
- **Açılış:** Sunucu %80 dolu; her istek 10 ms iş istiyor, yanıt süresi 50 ms. Yük %10 artarsa yanıt süresi ne olur? Doluluk %50'den %90'a çıksa süre kaç katına çıkar?
- **Cevap:** %88 dolulukta 83 ms. %50'den %90'a 20 ms'den 100 ms'ye, yani 5 katına. %99'da 1.000 ms. Rastgele geliş, boş geçen anı geri vermez; bekleme 1/(1 − doluluk) ile büyür.
- **Sezgi nerede yanılır:** Doluluğu depo göstergesi gibi doğrusal okumak.
- **Karar ne zaman değişir:** Gelişler planlıysa ya da iş süreleri birbirine yakınsa %95 rahat çalışır. Aynı kuyruktan beslenen çok sayıda sunucu, aynı dolulukta daha az bekletir.
- **Kavramlar:** doluluk; değişkenlik; bekleme eğrisi · **Geri çağırır:** 16
- **Kendin dene:** Tek sunuculu kuyruk benzetimi; ardından gelişleri düzenli yapıp farkı görmek.
- **Kaynak:** ○ Kingman1961; ✓ HarcholBalter2013
  - ○ **Kingman1961:** Kingman, J. (1961). The single server queue in heavy traffic.
  - ✓ **HarcholBalter2013:** Harchol-Balter, M. (2013). Performance Modeling and Design of Computer Systems. Cambridge. doi:10.1017/CBO9781139226424

### DB-18. Yükü Dağıtmak İçin Bütün Kuyrukları Bilmek Gerekir mi?

- **Köprü:** Doluluğu düşürmek için sunucu ekledin. Birinde on kişi beklerken öteki boş duruyor; yükü kim, neye bakarak dağıtmalı?
- **Açılış:** 1.000 istek 1.000 sunucuya rastgele dağıtılıyor: en yüklü sunucuda kaç istek birikir? Her istek için rastgele iki sunucuya bakıp daha boş olanı seçsen bu sayı ne olur?
- **Cevap:** Benzetimde rastgele dağıtımda ortalama 5,5, iki adayla 3,0. Bir milyon istek ve sunucuda 8,8'e karşı 4,0. İkinci aday, zaten yüklü olanın daha da yüklenme olasılığını katlanarak düşürür; tam bilgi gerekmez.
- **Sezgi nerede yanılır:** Rastgeleyi eşit sanmak; iyi dağıtım için her şeyi bilmek gerektiğini düşünmek.
- **Karar ne zaman değişir:** Yük bilgisi bayatsa herkes aynı "boş" sunucuya koşar ve rastgele seçim daha iyi olur. Önbellek yakınlığı gerekiyorsa aynı anahtar hep aynı sunucuya gitmelidir.
- **Kavramlar:** iki seçeneğin gücü; bayat bilgi ve sürü; yakınlık · **Geri çağırır:** 3, 17
- **Kendin dene:** Benzetime bir saniyelik bayat yük bilgisi ekleyip üç dağıtım kuralını karşılaştırmak.
- **Kaynak:** ✓ Mitzenmacher2001; ○ Azar1994; ○ Mitzenmacher2000
  - ✓ **Mitzenmacher2001:** Mitzenmacher, M. (2001). The power of two choices in randomized load balancing. IEEE TPDS 12. doi:10.1109/71.963420
  - ○ **Azar1994:** Azar, Y. ve ark. (1994). Balanced Allocations. STOC.
  - ○ **Mitzenmacher2000:** Mitzenmacher, M. (2000). How Useful Is Old Information? IEEE TPDS.

### DB-19. Kampanya Bitti, Yük Düştü: Sistem Kendine Gelir mi?

- **Köprü:** Dağıtım dengeli. Yük kapasiteyi beş dakikalığına aşarsa, altıncı dakikada her şey eskisi gibi olur mu?
- **Açılış:** Yük beş dakika boyunca saniyede 1.500 isteğe çıktı, sonra olağan 800'e indi. Kapasite 1.000. İstemciler 1 saniyede cevap alamazsa üç kez daha deniyor. Kampanya bittikten bir saat sonra sistem ne durumda?
- **Cevap:** Hâlâ çökük. Her istek dört kez geliyor: 800 × 4 = 3.200. Sunucu durmadan çalışıyor ama cevapları bekleyen kalmamış; benzetimde faydalı iş sıfırda kaldı. Tetikleyen sebep geçti, sistemi çökük tutan döngü sürüyor (metastabil arıza).
- **Sezgi nerede yanılır:** "Yük düşünce düzelir"; yeniden denemeyi koşulsuz dayanıklılık saymak.
- **Karar ne zaman değişir:** Kendiliğinden toparlanması için talebin 1.000/4 = 250'nin altına inmesi gerekir. Kuyruk 500 istekle sınırlanınca benzetimde sistem dalga boyunca saniyede 1.000 faydalı iş çıkardı ve hemen toparlandı. Yeniden deneme bütçesi ve yük atmak da aynı döngüyü keser.
- **Kavramlar:** faydalı iş hacmi (goodput); büyütme çarpanı; metastabil arıza · **Geri çağırır:** 8, 17
- **Kendin dene:** Kısa bir benzetimde dört çareyi tek tek açıp hangisinin yettiğini görmek.
- **Kaynak:** ✓ Bronson2021; ○ Huang2022
  - ✓ **Bronson2021:** Bronson, N. ve ark. (2021). Metastable Failures in Distributed Systems. HotOS. doi:10.1145/3458336.3465286
  - ○ **Huang2022:** Huang, L. ve ark. (2022). Metastable Failures in the Wild. OSDI.

### DB-20. Araya Kuyruk Koyduk: Sorun Çözüldü mü, Ertelendi mi?

- **Köprü:** Sınırsız bir kuyruk sistemi çökük tuttu. Öyleyse kuyruk ne zaman işe yarar?
- **Açılış:** Dalgayı yutsun diye araya kalıcı bir mesaj kuyruğu koydunuz. Giriş saniyede 1.100, çıkış 1.000, kuyruk en çok 1 milyon mesaj alıyor. Kuyruk ne zaman dolar? O anda gelen mesaj ne kadar bekler?
- **Cevap:** 10.000 saniyede, yaklaşık 2 saat 47 dakikada dolar; o anda bekleme 1.000 saniye, yaklaşık 17 dakikadır. Kuyruk geçici dalgayı yutar, kalıcı kapasite açığını gecikmeye ve belleğe çevirir.
- **Sezgi nerede yanılır:** "Eşzamansız yaptık, artık ölçeklenir."
- **Karar ne zaman değişir:** Ortalama giriş çıkışın altındaysa ve fazlalık geçiciyse kuyruk doğru araçtır. Değilse göndereni yavaşlatmak ya da reddetmek gerekir. Eskiyen mesajın değeri düşüyorsa (anlık fiyat) önce en yeniyi işlemek daha iyidir.
- **Kavramlar:** geri basınç (backpressure); sınırlı kuyruk; dalga ile kalıcı fazlalık · **Geri çağırır:** 16, 19
- **Kendin dene:** Kendi kuyruğunun dolma süresini ve en kötü beklemesini hesaplamak.
- **Kaynak:** ○ GettysNichols2012; ○ NicholsJacobson2012
  - ○ **GettysNichols2012:** Gettys, J., Nichols, K. (2012). Bufferbloat: Dark Buffers in the Internet. CACM / ACM Queue.
  - ○ **NicholsJacobson2012:** Nichols, K., Jacobson, V. (2012). Controlling Queue Delay. ACM Queue.

### DB-21. Tek Tek mi, Yüzer Yüzer mi?

- **Köprü:** Kuyruk açığı kapatmaz, çıkışı hızlandırman gerek. İşlemci boş, disk meşgul: diski değiştirmeden ne kadar kazanabilirsin?
- **Açılış:** Kuyruktan kayıtları tek tek alıp yazıyorsun: her kalıcı yazmanın 5 ms sabit bedeli, kayıt başına 0,1 ms ek süresi var. Yüzer yüzer yazsan iş hacmi kaç kat artar? Bir kaydın bekleme süresi uzar mı, kısalır mı?
- **Cevap:** Saniyede 196'dan 6.667 kayda, 34 kat. Sabit bedel yüze bölünür. Yük yüksekken bekleme de kısalır, çünkü kuyruk erir. Denemede diske tek tek zorlayarak saniyede 9.857, yüzerli yığınla 468.217 kayıt yazıldı.
- **Sezgi nerede yanılır:** "Yığınlamak her zaman gecikmeyi artırır"; iş hacmi ile gecikmeyi aynı şeyin iki yüzü sanmak.
- **Karar ne zaman değişir:** Yük düşükken yığının dolmasını beklemek boşuna gecikmedir; beklemek yerine o an birikmiş olanı almak iki durumda da çalışır. Bozuk tek kayıt bütün yığını düşürür; büyük yığın kilidi uzun tutar.
- **Kavramlar:** sabit ve değişken bedel; grup kesinleştirme (group commit); uyarlamalı yığın · **Geri çağırır:** 2, 13, 17
- **Kendin dene:** Yığın boyuna karşı iş hacmi ve gecikme; ardından aynı deneyi düşük yükte tekrarlamak.
- **Kaynak:** ○ DeWitt1984; ✓ Lampson1983
  - ○ **DeWitt1984:** DeWitt, D. ve ark. (1984). Implementation Techniques for Main Memory Database Systems. SIGMOD.
  - ✓ **Lampson1983:** Lampson, B. (1983). Hints for Computer System Design. SOSP. doi:10.1145/800217.806614

## Faz 5. Disk, Plan ve Mesafe

### DB-22. Birincil Anahtarı GUID Yaptın: Eklemeler Neden Yavaşladı?

- **Köprü:** Yığınlamak yazmayı hızlandırdı; tablolardan biri yine de gün geçtikçe yavaşlıyor. Ötekilerden farkı ne?
- **Açılış:** Anahtarı rastgele GUID olan tabloda eklemeler tablo büyüdükçe yavaşlıyor; artan sayı kullanan tabloda yavaşlamıyor. Satırlar aynı boyda. Anahtarın değeri hızı neden etkilesin?
- **Cevap:** B-ağacı satırları anahtar sırasında tutar. Artan anahtar hep son sayfaya yazar; rastgele anahtar her seferinde başka bir sayfayı ister ve tablo önbellekten taşınca her ekleme bir okuma getirir. SQLite denemesinde artan anahtar 2 milyon satır boyunca saniyede 800 bin dolayında kaldı, rastgele anahtar 314 binden 125 bine düştü. LSM ağacı aynı rastgeleliği günlüğe ve arka plandaki birleştirmeye taşır; bedeli okurken ve yer kaplayarak öder.
- **Sezgi nerede yanılır:** "Ekleme eklemedir"; suçu GUID'in 16 baytında aramak.
- **Karar ne zaman değişir:** Çok çekirdekli sunucuda yoğun eşzamanlı eklemede artan anahtar son sayfayı çekişme noktası yapar ve dağınık anahtar kazanır. Okuma ve yazma oranı, B-ağacı ile LSM arasındaki seçimi çevirir.
- **Kavramlar:** yazma yerelliği; LSM ağacı; okuma, yazma ve yer büyütmesi · **Geri çağırır:** 6, 12, 21
- **Kendin dene:** Aynı tabloyu üç anahtarla (artan, rastgele, zamana göre sıralı GUID), önbelleği sınırlayarak doldurmak.
- **Kaynak:** ✓ ONeil1996; ✓ Athanassoulis2016; ✓ BayerMcCreight1970; ✓ MSLastPage
  - ✓ **ONeil1996:** O'Neil, P. ve ark. (1996). The Log-Structured Merge-Tree (LSM-Tree). Acta Informatica 33(4). doi:10.1007/s002360050048
  - ✓ **Athanassoulis2016:** Athanassoulis, M. ve ark. (2016). Designing Access Methods: The RUM Conjecture. EDBT. doi:10.5441/002/edbt.2016.42
  - ✓ **BayerMcCreight1970:** Bayer, R., McCreight, E. (1970). Organization and Maintenance of Large Ordered Indices. Boeing raporu 20.
  - ✓ **MSLastPage:** Microsoft Learn. Resolve last-page insert PAGELATCH_EX contention in SQL Server (16 ve üstü işlemcili sunucular; OPTIMIZE_FOR_SEQUENTIAL_KEY, SQL Server 2019+). learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-pagelatch-ex-contention

### DB-23. İndeks Var, Veritabanı Neden Tabloyu Baştan Sona Okuyor?

- **Köprü:** Yazma tarafını anladın; okuma için indeks ekledin. Veritabanı onu neden görmezden geliyor?
- **Açılış:** Veritabanı indeksi biliyor ama kullanmıyor. Tablo 1 milyon satır, 25.000 sayfa. Sorgu satırların kaçta kaçını getirmeye başlayınca indeks kaybeder: %50, %20, %3?
- **Cevap:** Yüzde birkaç. İndeksten gelen her satır için tabloya ayrı bir sayfa okuması gerekir; 25.000 satırda, yani %2,5'te, okunan sayfa sayısı tam taramaya eşitlenir. SQLite denemesinde geçiş %3 ile %5 arasındaydı; %20'de indeks taramadan 4 ile 6 kat yavaştı.
- **Sezgi nerede yanılır:** "İndeks her zaman hızlandırır"; taramayı hata sanmak.
- **Karar ne zaman değişir:** Sorgunun istediği bütün kolonlar indeksteyse tabloya gidilmez (denemede %5'lik sorgu 47 ms yerine 1 ms). Veri indeksle aynı sırada duruyorsa ya da yalnız bir kolon toplanıyorsa (sütun deposu) hesap değişir.
- **Kavramlar:** seçicilik; kapsayan indeks; rastgele ve ardışık erişim · **Geri çağırır:** 2, 6, 9
- **Kendin dene:** Kendi tablosunda geçiş oranını önce sayfa sayısıyla hesaplamak, sonra ölçmek.
- **Kaynak:** ✓ Selinger1979
  - ✓ **Selinger1979:** Selinger, P. ve ark. (1979). Access Path Selection in a Relational Database Management System. SIGMOD, 23-34.

### DB-24. Dün 40 ms, Bugün 40 Saniye: Kod Aynıysa Ne Değişti?

- **Köprü:** Demek karar, kaç satır geleceği tahminine bağlı. Tahmin yanılırsa ne olur?
- **Açılış:** Dün bir müşterinin raporu 40 ms sürdü; bugün başka bir müşteride aynı sorgu 40 saniye sürüyor. Kod, indeks, sunucu aynı. Ne oldu?
- **Cevap:** Plan küçük müşteri için seçilip saklandı: satır başına 40 mikrosaniyelik bir arama. 1.000 satırda 40 ms, 1 milyon satırda 40 saniye. Büyük girdide kazanan plan hiç denenmedi. Asıl sorun girdinin büyümesi değil, seçimin tek bir tahmine dayanması.
- **Sezgi nerede yanılır:** "Veritabanı bozuldu"; "aynı sorgu aynı süreyi ister".
- **Karar ne zaman değişir:** Süre sözün katıysa en iyi plan yerine en kötüsü sınırlı olan plan seçilir. Sorgu seyrek çalışıyorsa her seferinde yeniden planlamak ucuzdur.
- **Kavramlar:** satır sayısı tahmini; plan geçiş noktası; sağlam (robust) seçim · **Geri çağırır:** 5, 11, 23
- **Kendin dene:** Aynı saklı yordamı önce küçük, sonra büyük müşteriyle; ardından ters sırayla çalıştırıp planları karşılaştırmak.
- **Kaynak:** ✓ Selinger1979; ✓ Leis2015
  - ✓ **Selinger1979:** Selinger, P. ve ark. (1979). Access Path Selection in a Relational Database Management System. SIGMOD, 23-34.
  - ✓ **Leis2015:** Leis, V. ve ark. (2015). How Good Are Query Optimizers, Really? PVLDB 9.

### DB-25. Hat On Kat Genişledi: Sayfa Ne Kadar Hızlanır?

- **Köprü:** Planı düzelttin, sorgu sunucuda 3 ms. Uzaktaki müşteri neden hiç fark görmedi?
- **Açılış:** ABD'nin doğusundaki müşteri 100 KB'lık sayfayı 900 ms'de görüyor; sunucudaki iş 3 ms. Hattı on kat genişlettiniz. Sayfa ne kadar hızlanır?
- **Cevap:** Neredeyse hiç. İstanbul ile Kuzey Virginia arası yaklaşık 8.400 km; fiberde ışıkla gidiş dönüş en az 84 ms. Bağlantı kurma, güvenlik el sıkışması ve yavaş başlangıç on kadar gidiş dönüş ister. Küçük aktarımda süreyi bant değil, gidiş dönüş sayısı ile mesafe belirler.
- **Sezgi nerede yanılır:** "Hızlı hat, hızlı sayfa."
- **Karar ne zaman değişir:** Gigabaytlık yedekte bant belirler. Bağlantıyı yeniden kullanmak, istekleri birleştirmek ya da kopyayı yakına koymak kazandırır; yakındaki kopyanın bedeli bayatlıktır.
- **Kavramlar:** gecikme ile bant genişliği; ışık hızı alt sınırı; bant ile gecikmenin çarpımı · **Geri çağırır:** 2, 9
- **Kendin dene:** Aynı sayfayı bir kez 100 ms yapay gecikmeyle, bir kez onda bir bantla açmak.
- **Kaynak:** ○ Patterson2004; ○ RFCAg
  - ○ **Patterson2004:** Patterson, D. (2004). Latency Lags Bandwidth. CACM.
  - ○ **RFCAg:** RFC 8446 (TLS 1.3), RFC 9000 (QUIC), RFC 6928 (başlangıç penceresi), RFC 5681 (yavaş başlangıç).

## Faz 6. Makinenin Yarını

### DB-26. Binlerce Çekirdek Tek İşlemciye Nasıl Yenilir?

- **Köprü:** Işık hızını yenemezsin; hesabı veriye yaklaştırırsın. En yakında, en çok çekirdeği olan şey ekran kartı. Her işi ona versen olmaz mı?
- **Açılış:** Her istekte 1.000 satırlık fiyat hesabını aynı makinedeki ekran kartına verdin. Binlerce çekirdek, tek işlemciden yavaş kaldı. Kaç satırdan sonra kart kazanmaya başlar: 2.000, 50.000, hiçbir zaman?
- **Cevap:** Her gönderimin sabit bir bedeli vardır: veriyi taşımak, işi başlatmak, sonucu beklemek. 1.000 basit satırda bu bedel hesabın kendisinden büyüktür. Başabaş satır sayısı, sabit bedelin işlemcinin satır başına süresine bölümüdür; sayı üretimde ölçülür. Ekran kartı tek işi çabuk bitirmek için değil, aynı komutu binlerce veride birlikte yürütmek için tasarlanır.
- **Sezgi nerede yanılır:** Çekirdek sayısını hız sanmak; iki "çekirdek"in aynı şey olduğunu düşünmek.
- **Karar ne zaman değişir:** Veri zaten kartın belleğindeyse, satır başına hesap ağırsa ya da aynı veri üzerinde çok tur dönülüyorsa kart kazanır. Satırlar farklı dallara ayrılıyorsa kazanç erir.
- **Kavramlar:** gecikme odaklı ve iş hacmi odaklı işlemci; dallanma ayrışması; boşaltma başabaşı · **Geri çağırır:** 1, 2, 21
- **Kendin dene:** Sabit bedel, taşıma ve hesap terimleriyle kendi işinin başabaş noktasını bulmak.
- **Kaynak:** ○ GarlandKirk2010; ○ Lee2010
  - ○ **GarlandKirk2010:** Garland, M., Kirk, D. (2010). Understanding Throughput-Oriented Architectures. CACM.
  - ○ **Lee2010:** Lee, V. ve ark. (2010). Debunking the 100X GPU vs. CPU Myth. ISCA.

### DB-27. Tepe Hızın Onda Birinde Kaldın: Daha Hızlı Çip İşe Yarar mı?

- **Köprü:** Uygun işi verdin, kart kazandı; ama söz verilen hızın yanına yaklaşamadı. Onu ne tutuyor?
- **Açılış:** Program, ilan edilen tepe hızın onda birinde kalıyor. Makine saniyede 100 milyar işlem yapabiliyor, bellek yolu 20 GB/s. Program taşınan bayt başına 0,5 işlem yapıyor. İki kat hızlı işlemci alırsan ne kazanırsın?
- **Cevap:** Hiçbir şey. Ulaşılabilir hız iki sınırın küçüğüdür: hesap tepesi 100 ya da 20 × 0,5 = 10. Eşik bayt başına 5 işlemdir; altında kalan program yolu bekler.
- **Sezgi nerede yanılır:** Tepe sayıyı ulaşılabilir hız sanmak; çekirdek ekleyince hızlanacağını düşünmek.
- **Karar ne zaman değişir:** Aynı veriyle daha çok hesap yapacak biçimde işi bloklamak ya da sayıları 32 bitten 8 bite indirmek noktayı kaydırır. Yoğunluk 5'in üstündeyse hızlı işlemci işe yarar.
- **Kavramlar:** işlem yoğunluğu; çatı çizgisi (roofline); bellekle ve hesapla sınırlı iş · **Geri çağırır:** 1, 14, 26
- **Kendin dene:** Üç döngünün yoğunluğunu elle saymak, kendi makinesinin iki tepesini ölçmek, noktaları çizmek.
- **Kaynak:** ✓ Williams2009
  - ✓ **Williams2009:** Williams, S., Waterman, A., Patterson, D. (2009). Roofline: an insightful visual performance model for multicore architectures. CACM 52. doi:10.1145/1498765.1498785

### DB-28. Sayıyı Toplamak mı, Getirmek mi Daha Çok Enerji Harcar?

- **Köprü:** Süre için hesap ucuz, taşıma pahalı çıktı. Elektrik faturası için de mi?
- **Açılış:** Ana bellekten bir erişim, basit bir işlemin kaç katı enerji ister: 5, 50, yüzlerce? Cevap, üreticilerin saat hızını artırmak yerine neden özel çiplere yöneldiğini de açıklıyor.
- **Cevap:** Yüzlerce. Horowitz'in 45 nm dökümünde basit işlem birkaç pikojul, ana bellek erişimi 1 ile 2 nanojul; bir komutu getirip yönetmenin genel yükü de 70 pikojul dolayında. Gerilim ölçeklenmesi durunca saat hızı güç duvarına dayandı. Özel donanım, işi değil genel yükü attığı için kazanır.
- **Sezgi nerede yanılır:** "Üreticiler hızlandırmayı bıraktı"; "özel çip her zaman iyidir".
- **Karar ne zaman değişir:** Üretim adedi tasarım bedelini çıkarmıyorsa ya da algoritma çipin ömründen hızlı değişiyorsa genel amaçlı işlemci kazanır. Hızlandırılan iş toplamın küçük payıysa serinin ilk sınırı geri gelir.
- **Kavramlar:** güç duvarı; işlem başına enerji; özelleşmenin başabaşı · **Geri çağırır:** 1, 9, 27
- **Kendin dene:** Bir hızlandırıcı teklifi için adet, kazanç ve ömür çarpımını tasarım bedeliyle karşılaştırmak.
- **Kaynak:** ✓ Horowitz2014; ✓ Dennard1974; ✓ Esmaeilzadeh2011; ✓ Jouppi2017; ✓ HennessyPatterson2019; ○ Hameed2010
  - ✓ **Horowitz2014:** Horowitz, M. (2014). Computing's Energy Problem (and what we can do about it). ISSCC. doi:10.1109/ISSCC.2014.6757323. Metinden okunan: DRAM erişimi 1-2 nJ, işlem birkaç pJ, komut başına genel yük yaklaşık 70 pJ. Şekil 1.1.9'daki tek tek değerler okunamadı.
  - ✓ **Dennard1974:** Dennard, R. ve ark. (1974). Design of ion-implanted MOSFET's with very small physical dimensions. IEEE JSSC 9. doi:10.1109/JSSC.1974.1050511
  - ✓ **Esmaeilzadeh2011:** Esmaeilzadeh, H. ve ark. (2011). Dark silicon and the end of multicore scaling. ISCA. doi:10.1145/2000064.2000108
  - ✓ **Jouppi2017:** Jouppi, N. ve ark. (2017). In-Datacenter Performance Analysis of a Tensor Processing Unit. ISCA. doi:10.1145/3079856.3080246
  - ✓ **HennessyPatterson2019:** Hennessy, J., Patterson, D. (2019). A New Golden Age for Computer Architecture. CACM 62. doi:10.1145/3282307
  - ○ **Hameed2010:** Hameed, R. ve ark. (2010). Understanding Sources of Inefficiency in General-Purpose Chips. ISCA.

### DB-29. Hesap Veriye Giderse Hangi Sonuçların Çöker?

- **Köprü:** Bugüne kadarki bütün hesapların "veri bellekte, hesap işlemcide" diyor. Bu varsayım kalkarsa?
- **Açılış:** Bir üretici işlem yapabilen bellek satıyor ve veritabanı taramasını on kat hızlandırdığını söylüyor. Senin hangi sorgun hızlanır, hangisi yavaşlar?
- **Cevap:** Süzüp az satır döndüren tarama hızlanır, çünkü yoldan geçen bayt azalır. Çok satır döndüren ya da bellek bölümleri arasında eşleştirme isteyen sorgu kazanmaz. Yöntem, yeni donanımın maliyet hesabında hangi terimi değiştirdiğini bulmaktır. Pay sınırı, Little yasası, ışık hızı ve yerellik yerinde durur.
- **Sezgi nerede yanılır:** "On kat"ı bütün işe yaymak; yeni donanımın darboğazı yok ettiğini sanmak, oysa yerini değiştirir.
- **Karar ne zaman değişir:** Sonuç büyükse ya da bölümler birbirinin verisini istiyorsa kazanç aktarımda kaybolur. Yeni bedeller: veri yerleşimi, programlama modeli, taşınabilirlik.
- **Kavramlar:** değişen maliyet terimi; yer değiştiren darboğaz; kanıt etiketi · **Geri çağırır:** 1, 16, 25, 27
- **Kendin dene:** Dört aday teknoloji için maliyet hesabının değişen satırını işaretlemek; "ne görürsem fikrimi değiştiririm" cümlesini yazmak.
- **Kaynak:** ✓ PIM2511; ✓ TomsCXL2026; ○ MutluPIM
  - ✓ **PIM2511:** PIM or CXL-PIM? Understanding Architectural Trade-offs Through Large-Scale Benchmarking. arXiv:2511.14400 (ön baskı).
  - ✓ **TomsCXL2026:** Tom's Hardware (Aralık 2026). The CXL state of play in 2026. Haber; sayılar Meta'nın kendi beyanına dayanıyor.
  - ○ **MutluPIM:** Mutlu, O. ve ark. A Modern Primer on Processing in Memory.

## Faz 7. Sınav

### DB-30. Sınav: Hiç Görmediğin Bir Sistemin Darboğazı

**Sınav problemi, yazı yayımlanana kadar hiçbir kayda yazılmaz.** Burada yalnız şartname durur.

- **Köprü:** Hesap föyün hazır. Kimse sana ipucu vermeden kullanabilir misin?
- **Okurdan istenen:** İş hacmi ve gecikme tahmini, darboğaz, üç önerinin sıralanması, tahmini çürütecek ölçüm.

Şartname:

- Problem, seriye yeni bilgi eklemez; yalnız önceki 29 yazının araçlarıyla çözülür.
- Problemde geçen teknoloji ya da senaryo, serinin önceki yazılarında ve bu belgede adıyla geçmez. Bunu metin aramasıyla denetle.
- Problem ya gerçek ve belgelenmiş ama az bilinen bir sistemdir ya da açıkça kurgusaldır. Kurgusalsa sayıları kendi içinde tutarlıdır ve hesapla denetlenir.
- Dosyada çözüm için yeterli veri, en az bir gereksiz ve en az bir yanıltıcı bilgi bulunur.
- Akış: dosya, görevler, "Burada dur ve yaz" çizgisi, çözüm yolu, kabul edilebilir en az iki cevap, puan cetveli, hangi yanlışın hangi konuya geri götürdüğü (konu adıyla).
- Problem; yol haritasında, HANDOFF'ta, kısa tanıtımda, öğretici özette, sohbette ve commit mesajında açıklanmaz. Kayıtlara "sınav problemi seçildi, şartnameye uygun" yazılır.

## Denemeler

Ortam (23 Aralık 2026): iki sanal çekirdekli bulut makinesi (Intel Xeon, 2,3 GHz), Linux; gcc 13.3, OpenJDK 21, SQLite 3.55, PostgreSQL 16.16, Python 3. Bu sayılar açılış iddialarının yönünü doğrular. Yazıya girecek ölçümü kendi ortamında yeniden yap; aynı çıkması beklenmez.

| Yazı | Deneme | Sonuç |
|---|---|---|
| DB-06 | 10 milyon tamsayı toplamı, gcc -O2 | Dizi 0,59 ns/öğe; ardışık ayrılmış liste 6,35 ns; dağınık liste 157 ns (266 kat). 1.000 öğede dağınık liste 5 kat |
| DB-10 | Java, tek iş parçacıklı toplayıcı | Tam toplama: canlı 100 bin nesnede 58 ms, 1 milyonda 92 ms, 5 milyonda 211 ms. Yığın 1 GB'tan 2 GB'a: genç toplama 16'dan 8'e. Çöp 16 kat: 172 ve 170 ms |
| DB-11 | 32.768 öğe, 5.000 tur | Dallanan kod: karışık 0,515 s, sıralı 0,048 s. gcc -O2: 0,041 ve 0,040 s |
| DB-12 | İki iş parçacığı, 2 × 50 milyon atomik artırım | Aynı satır 1,98-2,09 s, ayrı satır 0,24 s; tek iş parçacığı 50 milyon için 0,24 s |
| DB-13 | PostgreSQL, 8 ms tutulan sayaç satırı, 1-16 istemci | Kilitli sayaç 103,5-105,4 işlem/s; dizi nesnesi 107'den 1.719'a; sekiz serili sayaç 16 istemcide 655 |
| DB-18 | Benzetim, 2.000 ve 20 tekrar | n=1.000: rastgele 5,52, iki aday 3,01. n=1 milyon: 8,75 ve 4,00 (en yüklü sunucu, ortalama) |
| DB-19 | Kuyruk benzetimi: kapasite 1.000, dalga 1.500, olağan 800, zaman aşımı 1 s, 3 yeniden deneme | Sınırsız kuyrukta dalga bitince faydalı iş 0'da kaldı. Yeniden deneme olmadan yaklaşık 12,5 dakikada toparlandı. 500'lük kuyrukla dalgada 1.000/s, hemen toparlanma |
| DB-21 | 200 baytlık kayıt, her yığında bir fsync | Yığın 1: 9.857; 10: 71.826; 100: 468.217; 1.000: 1.521.562 kayıt/s |
| DB-22 | SQLite, 2 milyon satır, 20 MB önbellek | Artan anahtar 801-828 bin satır/s; rastgele anahtar 314 binden 125 bine |
| DB-23 | SQLite, 1 milyon satır, 25.766 sayfa | 20 MB önbellekte %2,5: indeks 37, tarama 47 ms; %5: 74 ve 49 ms; %20: 292 ve 52 ms. Kapsayan indeks %5: 1 ms |

Yalnız hesapla denetlenenler: DB-01 ile DB-04, DB-08, DB-13 ile DB-17, DB-20, DB-21, DB-24, DB-25, DB-27.

## Durum tablosu

Geleceğe uzanan teknolojiler. Yazı üretilirken satır yeniden doğrulanır ve tarih değişir. "Aranmadı" yazan
satırdan iddia kurulmaz.

| Teknoloji | Yazı | Değişen varsayım | Yerinde kalan ilke | Yeni bedel | Durum, 24 Aralık 2026 | Tür |
|---|---|---|---|---|---|---|
| Özel amaçlı çip | DB-28 | Genel amaçlı işlemci kendiliğinden hızlanır | Pay sınırı; taşımak hesaplamaktan pahalıdır | Tasarım bedeli, üretim adedi, algoritmanın değişme hızı | Üretimde (Jouppi2017). Enerji sayıları 45 nm içindir (Horowitz2014); 7 nm'deki karşılıkları Jouppi2021'de | Ölçülmüş |
| Bellek içinde işlem | DB-29 | Veri işlemciye gelir | Taşınan bayt, pay sınırı | Veri yerleşimi, ana işlemciyle aktarım, yeni programlama modeli | Satırları süzen işte uçtan uca süreyi ana işlemciyle aktarım belirledi (PIM2511, PIMDAL2025); satır başına işi ağır beş veritabanı sorgusunun dördü, aktarım dahil öne geçti (PIMDAL2025) | Ölçülmüş, ön baskı |
| Havuzlanan bellek (CXL) | DB-29 | Bellek tek sunucunundur | Mesafe gecikmedir | Yüksek gecikme, dar bant, paylaşım denetimi | Meta'nın kendi ölçümünde genişletme belleği, yol %60 doluyken yerel bellekten %59 geç yanıt verdi, bandı 10,7 kat dardı (Vistara2026). Adı verilen tek havuz sağlayıcısı Alibaba Cloud (TomsCXL2026) | Genişletme ölçülmüş, havuz haber |

## Kavram sahipliği

Aynı olgu iki seride geçerse her seri kendi kararını işler ve kavramı en çok üç cümlede yeniden kurar. Hücredeki sayı, o serideki yazının sırasıdır.

| Olgu | Darboğaz | Değişmez | Kanıt Yükü |
|---|---|---|---|
| Yeniden deneme | 19: yükü nasıl büyütür | 10: etkiyi ne zaman ikiye katlar | 20: hatayı ne zaman azaltır |
| Olasılığın birikmesi | 3: gecikme | 24: kullanılabilirlik | 20: adım başarısı |
| Kilit ve sıra | 13, 14: iş hacmi tavanı | 5, 6, 7: kuralın korunması |  |
| Günlük ve kesinleştirme | 21: hız | 2, 3: dayanıklılık |  |
| Kopya ve önbellek | 8, 9: maliyet | 14: hangisi haklı | 3: fazlalığın miktarı |
| Yakınlık ve ışık hızı | 25 | 29 | 29 |

Komşu yayımlanmış konular: AI serisinde GPU, çatı çizgisi, istatistiksel test ve bilgi kuramı; Boğaziçi serisinde bellek hiyerarşisi, kilitler, yalıtım düzeyleri ve NP-tamlık; Güven Sınırı'nda hata yolları ve kriptografik kararlar. Yazmadan önce ilgili yazının kapsamına bak: metin ve örnek yinelenmez, gönderme de yapılmaz.

## Dondurulan harita

24 Aralık 2026'da, yazılar aynı anda yazılmaya başlamadan önce donduruldu. Yazan ve denetleyen buna göre çalışır; değişirse
yalnız ana oturum değiştirir ve değişiklik kaydına yazar.

- **Terim** yalnız yanında durduğu yazıda, Türkçe ve İngilizce adıyla açılır. Daha önceki yazı onu anmaz, sonraki yazı
  açıklamadan kullanır (öğretici özette `relies_on`).
- **Köprü** cümleleri kayıtlardaki hâliyle dondu: her yazı, bir sonraki kaydın Köprü sorusuyla biter.
- **Açılış** art arda iki yazıda aynı türden değildir; sahne tablodaki gibidir, koşullar araştırma kaydındaki gibi.
- **Bekler:** yalnız adı geçen yazıların metni bitince başlar, çünkü kapanışında onların sorularını yeni sayılarla sorar.
  Öteki yazılar kimseyi beklemez; geri çağırdıkları düşünceyi kayıttan alırlar.
- **Ortak sayılar:** 19 ve 20'de dalga saniyede 1.500, olağan yük 800, kapasite 1.000; 20'de istemciler yeniden denemez.
- **Ortak tanım:** planın *geçiş noktasını*, yani indeksle okumanın bütün tabloyu okumakla eşitlendiği satır sayısını 23 kurar,
  24 hazır bulur.
- Teknoloji Föyü'nün satırları: 5. satır 5'te, 2. satır 11'de, 3. satır 16'da, 4. satır 21'de, 1. satır 25'te doldurulur.

| Yazı | Açtığı terimler | Açılış türü ve sahnesi | Bekler |
|---|---|---|---|
| 6 | önbellek satırı (cache line), uzamsal yerellik (spatial locality), ön getirme (prefetching) | gözden geçirme: aynı toplamı alan iki sürüm | — |
| 7 | bellek hiyerarşisi (memory hierarchy), zamansal yerellik (temporal locality), bellek duvarı (memory wall) | kapasite toplantısında olmayacak gibi duran bir istek | — |
| 8 | ıska oranı (miss ratio), çalışma kümesi (working set), soğuk başlangıç (cold start) | pazartesi sabahı gösterge paneli | — |
| 9 | başabaş noktası (break-even point), yer kirası ve erişim ücreti (storage rent, access cost), son GiB'ın getirisi (marginal benefit) | fiyat teklifi | — |
| 10 | canlı küme (live set), kuşak varsayımı (generational hypothesis), duraklama (stop-the-world pause) | çalışan serviste tek bir ayar; fiyat servisi | — |
| 11 | dallanma tahmini (branch prediction), tahmini çalıştırma (speculative execution), yanlış tahminin bedeli (misprediction penalty) | tek satırlık kod; puanlama servisi | 8, 10 |
| 12 | önbellek tutarlılığı (cache coherence), yanlış paylaşım (false sharing), satır sahipliği (line ownership) | olay: geçiş kayıtlarının sayımı sekiz iş parçacığına bölündü; kod sonra gelir, kod incelemesi sahnesi kurulmaz | — |
| 13 | sıralı bölüm (serial section), kilit tutma süresi (lock hold time), performans aracı olarak iş kuralı (business rule as a performance lever) | yük testi raporu; fatura servisi | — |
| 14 | çekişme (contention), eşgüdüm bedeli (coherency), tepe noktası (peak) | büyütme planı; stok adetleri her sunucunun kendi belleğinde | — |
| 15 | bölümleme anahtarı (partition key), yük çarpıklığı (skew), geride kalan görev (straggler) | toplantıdaki tek öneri: gece hesabını ona bölmek | — |
| 16 | Little yasası (Little's law), eşzamanlılık ve paralellik (concurrency, parallelism), havuz (pool) | ekranda birbiriyle çelişen iki gösterge; sipariş sunucusu | 13, 15 |
| 17 | doluluk (utilization), değişkenlik (variability), bekleme eğrisi (waiting curve) | kampanya öncesi kapasite sorusu; kupon doğrulayan servis | — |
| 18 | iki seçeneğin gücü (the power of two choices), bayat bilgi ve sürü davranışı (stale information, herd behavior), yakınlık (affinity) | iki kod seçeneği | — |
| 19 | faydalı iş hacmi (goodput), büyütme çarpanı (amplification factor), metastabil arıza (metastable failure) | geçmişteki olayın kaydı: beş dakikalık kampanya; sipariş servisi | — |
| 20 | geri basınç (backpressure), sınırlı kuyruk (bounded queue), geçici dalga ile kalıcı fazlalık (transient burst, standing overload) | tasarım notu; bildirim gönderen servis | — |
| 21 | sabit ve değişken bedel (fixed and variable cost), grup kesinleştirme (group commit), uyarlamalı yığın (adaptive batching) | aynı programın yazdığı iki depo | 17, 20 |
| 22 | sayfa bölünmesi (page split), yazma yerelliği (write locality), LSM ağacı (LSM-tree) | izleme kaydı: tabloların biri ötekinden farklı olarak hafta hafta yavaşlıyor | — |
| 23 | seçicilik (selectivity), satır araması (key lookup), kapsayan indeks (covering index) | işe yaramayan iyileştirme: indeks eklendi, rapor hâlâ yavaş | — |
| 24 | satır sayısı tahmini (cardinality estimation), parametreye göre saklanan plan (parameter sniffing), sağlam seçim (robust plan choice) | aynı raporun dünkü ve bugünkü süresi | — |
| 25 | bant genişliği ile gecikme (bandwidth, latency), yavaş başlangıç (slow start), bant ile gecikmenin çarpımı (bandwidth-delay product) | uzaktaki müşteride ölçülen tek sayfa | 23, 24 |
| 26 | gecikme odaklı ve iş hacmi odaklı işlemci (latency-oriented, throughput-oriented processor), boşaltma başabaşı (offload break-even), dallanma ayrışması (branch divergence) | ekipten birinin denediği öneri; teklif servisi | — |
| 27 | işlem yoğunluğu (operational intensity), çatı çizgisi (roofline), bellekle ve hesapla sınırlı iş (memory-bound, compute-bound) | belgedeki hız ile ölçülen hız; talep tahmini ekibi | — |
| 28 | işlem başına enerji (energy per operation), güç duvarı (power wall), özelleşmenin başabaşı (specialization break-even) | barındırma faturası | — |
| 29 | bellek içinde işlem (processing-in-memory), değişen maliyet terimi (changed cost term), yer değiştiren darboğaz (shifting bottleneck) | satın alma notu | 26, 27, 28 |
| 30 | yeni terim yok | sınav dosyası | hepsi |

## Değişiklik kaydı

- **2026-12-24:** 30-30. yazılar tamamlandı.
- **2026-12-24:** 26-29. yazılar tamamlandı. Yayımlanan metnin kayıttan ayrıldığı yerler: 26: Kayıt başabaşı sabit bedelin işlemcinin satır süresine bölümü sayıyor ve veri karttaysa ya da hesap ağırsa kartın kazandığını koşulsuz söylüyor; yazı iki satır süresinin farkına bölüyor, fark yoksa başabaş olmadığını gösteriyor, bekleyen istekleri, boş kalan kartı ve vektör komutlarını hesaba katıyor. 27: Kayıt cevabı koşulsuz veriyor ve 5'lik eşiği tek ölçüt sayıyor; yazı yolun ve önbelleğin aynı kalmasını şart koşuyor, kazancı işlemcinin katı ile yol / akış oranının küçüğüyle sınırlıyor, yol boşken küçük veriyle ikinci bir sınama istiyor. 28: Kayıt tek bir oran soruyor ve 'yüzlerce' diyor; yazı toplama devresi ile komutun tamamını ayrı soruyor, kararı sayı başına koşan komuta bağlıyor, Esmaeilzadeh2011 ile HennessyPatterson2019'a dayanmıyor. 29: Kayıt az satır döndüren taramanın hızlandığını, eşleştirme isteyen sorgunun kazanmadığını söylüyor; yazı ölçütü yoldan geçen bayt, yerleşim ve bugünkü okuma yolu yapıyor, CXL sayılarını haberden değil Meta'nın makalesinden alıyor ve MutluPIM'e dayanmıyor.
- **2026-12-24:** 22-25. yazılar tamamlandı. Yayımlanan metnin kayıttan ayrıldığı yerler: 22: Kayıt taşan tabloda her eklemenin bir okuma getirdiğini, çekişmede dağınık anahtarın kazandığını söylüyor ve SQLite hızlarına dayanıyordu; yazı okumayı ayrı sayfa ile ıska oranının çarpımından buluyor, çekişmede GUID yerine indeks seçeneğini ve hash önekini öneriyor, SQL Server ölçümünü kullanıyor ve RUM sanısını anmıyor. 23: Kayıt geçişi iki okumayı aynı fiyata sayan %2,5'lik eşitlikle ve SQLite ölçümüyle veriyor, sıralı veriyi ve sütun deposunu kararı değiştiren durum sayıyor; yazı SQL Server'ın planından ölçülen %0,7'yi ve sayfa sayısının dörtte biri ile üçte biri kuralını kullanıyor, sıralı veride seçimin değişmediğini gösteriyor, sütun deposuna girmiyor. 24: Kayıt kararı saklanan tek plana ve "en kötüsü sınırlı plan" seçimine bağlıyor, plan geçiş noktasını yeni kavram sayıyor; yazı taramanın 2 saniyesini ve 50.000 satırlık geçişi hesaba katıyor, istatistiğin tanımadığı müşteriyi, yükü ve kapsayan indeksi ekliyor, yeni kavram olarak parametreye göre saklanan planı kuruyor. 25: Kayıt 100 KB'lık sayfayı 900 ms ve on kadar gidiş dönüşle anlatıyor, gigabaytlık yedekte bandı koşulsuz belirleyici sayıyor; yazı 150 KB, 670 ms ve altı turla hesaplıyor, yedekte pencereyi ve kaybı da koşul yapıyor, ışık hızı alt sınırı yerine yavaş başlangıcı kavram olarak açıyor.
- **2026-12-24:** 17-21. yazılar tamamlandı. Yayımlanan metnin kayıttan ayrıldığı yerler: 17: Kayıt %95 doluluk için gelişlerin planlı ya da işlerin yakın olmasını yeterli görüyor ve 1/(1 − doluluk) büyümesini beklemeye yazıyor; yazı ikisinin birden düzenli olmasını istiyor, o büyümeyi yanıta veriyor ve hesabın düz yük istediğini saklı bir dalgayla gösteriyor. 18: Kayıt tam bilgiyi gereksiz, bayat bilgide rastgele seçimi daha iyi sayıyor; yazı güncel tam bilgiyi en iyi, iki adayı tablonun orta sıklıkta yenilendiği aralıkta önde, rastgeleyi ancak çok seyrek yenilemede önde gösteriyor. 19: Kayıt 500'lük sınırı, bütçeyi ve talebin 250'nin altına inmesini koşulsuz çare sayıyor; yazı sınırı en kötü kapasite × zaman aşımının altına, bütçeyi olağan yükün 1,1 katının kapasiteyi aşmamasına bağlıyor ve talep düşse de birikimin saatlerce erimediğini gösteriyor. 20: Kayıt kuyruğu ortalama girişin çıkışın altında olmasına bağlıyor ve anlık fiyatta en yeniyi önce işlemeyi öneriyor; yazı birikimin sığması, beklemenin süre sınırına uyması ve erimesi diye üç soru soruyor, fiyatta ürün başına yalnız son değeri tutuyor. 21: Kayıt yüksek yükte beklemenin kısaldığını ve birikeni almanın iki durumda da çalıştığını koşulsuz söylüyor, disk sayılarını da başka bir makineden alıyor; yazı birincisini doluluğa, ikincisini sabit bedelin baskın olmasına bağlıyor, ölçümü kendi makinesinden veriyor ve Lampson1983'ü kullanmıyor.
- **2026-12-24:** 12-16. yazılar tamamlandı. Yayımlanan metnin kayıttan ayrıldığı yerler: 12: Kayıt iki iş parçacıklı eski denemenin saniyelerine dayanıyor ve düz artırımda etki görünmediğini yazıyor; yazı sekiz iş parçacıklı .NET ölçümünü kullanıyor, düz artırımda yönü belirsiz bırakıyor ve ne zaman dokunulmayacağını el değiştirme süresiyle hesaplıyor. 13: Kayıt tavanı koşulsuz sunucu sayısından bağımsız sayıyor ve Postgres denemesine dayanıyor; yazı bunu kilidin hep dolu olmasına bağlıyor, sunucu eklemenin işe yaradığı ikinci bir servis ile toplu numarayı ekliyor ve sayıları SQL Server'da ölçüyor. 14: Kayıt inişi çift sayısının büyümesine bağlıyor ve cevabı dört ölçüme oturan eğriden alıyor; yazı onu ortak kilidin içinde tek tek beklenen onaylarla, tur tur ilerleyen yük aracında kuruyor ve kilidin tavanını ayrıca hesaplıyor. 15: Kayıt trafiği bölüp yalnız hızlanma katını soruyor; yazı süresi bilinen bir gece hesabını bölüyor, en az makineyle en kısa süreyi veren yerleşimi ikinci soru yapıyor ve iş çalmayı kuyruğun sırasına bağlıyor. 16: Kayıt küçük havuzun bazen daha çok iş çıkardığını ve havuzu büyütmenin kuyruğu veritabanına taşıdığını koşulsuz söylüyor; yazı ikincisini veritabanının tavanda olmasına, birincisini ölçülen dağılan güncellemeye bağlıyor ve iç içe bağlantıda hesabın geçmediğini ekliyor.
- **2026-12-24:** 8-11. yazılar tamamlandı. Yayımlanan metnin kayıttan ayrıldığı yerler: 8: Kayıt artışı bütün yüke yazıyor ve önbelleği koşulsuz kapasite sayıyor; yazı artışı sorgu sayısıyla sınırlıyor, boş açılışı bir tavanla hesaplıyor ve kararı tavandan alçak bir sınırla veriyor. 9: Kayıt cevabı 1987 ve 2019 hesaplarına dayandırıp diskin ücretini erişim başına sayıyor; yazı güncel bulut fiyatlarıyla hesaplıyor, saniyelik okuma hakkını okuma başına ücretten ayırıyor ve son GiB'ın getirisini ekliyor. 10: Kayıt Java denemesine dayanıp çöpün süreyi değiştirmediğini, iki kat belleğin sayıyı yarıya indirdiğini söylüyor; yazı .NET 10'da ölçüyor, yaşlı alanda ölen kayıtları süreye katıyor, sayıyı boş yerin oranına bağlıyor ve arena ile sahiplik denetimini almıyor. 11: Kayıt eski gcc denemesinin saniyelerine dayanıyor ve iyileştirme açıkken farkın kaybolduğunu söylüyor; yazı .NET 10'da farkın sürdüğünü ölçüyor, seçimi yanılma payına bağlıyor ve sıralamanın yanına maskeyi koyuyor.
- **2026-12-24:** 6-7. yazılar tamamlandı. Yayımlanan metnin kayıttan ayrıldığı yerler: 6: Kayıt oranı 266 kat veriyor ve listeyi büyük öğelerde öne çıkarıyor; yazı .NET ölçümüyle yüzlerce kat diyor, listeyi ancak düğüm eldeyken, sıra korunacakken ve iki gezme arasında binlerce ekleme varken seçiyor. 7: Kayıt engeli ışığın yoluyla açıklıyor ve yığmanın bedelini kapasite sayıyor; yazı ışığın tek başına yetmediğini gösterip hesabı telin hızı, seçme ve okumayla kuruyor, yığmayı birkaç katlık büyütmede doğru seçim sayıyor.
- **2026-12-24:** 6-30 için harita donduruldu: terimlerin sahibi, açılış sahneleri, bekleyen yazılar. 12, 14, 17, 20, 22, 26 ve 27'nin
  sahnesi, art arda aynı tür açılış ya da aynı iş alanı gelmesin diye değişti; koşulları ve sayıları aynı.
- **2026-12-24:** 5. yazı tamamlandı. Yayımlanan metnin kayıttan ayrıldığı yer: kayıt gerekçeyi önbelleğe, silinen işe ve ilk turların derlemesine bağlıyor; yazı farkı denenen kaydın boyuyla açıklıyor, silinen işi ayrı bir kusur, ısınmayı ters yönde bir etki olarak anlatıyor, önbelleği hiç anmıyor.
- **2026-12-24:** 4. yazı yayımlandı. Açılışına ekibin öngörüsü, eşit yayılma, birbirini beklemeyen kayıtlar ve makinenin boyu
  eklendi; kararı değiştiren koşullar ölçümle yeniden yazıldı. Yöntemin dayanağı McSherry2015 değil, Lazowska1984 ve Bentley.
- **2026-12-24:** 1-3. yazılar yayımlandı. Açılışlarına, cevabı tek bir sayıya bağlayan koşullar eklendi; kayıttaki kısa
  hâlleri birden çok cevaba izin veriyordu. Yayımlanan metinle bu kayıt çelişirse metin ve
  [ARASTIRMA.md](ARASTIRMA.md) geçerlidir.
