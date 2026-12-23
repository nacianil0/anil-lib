# "Değişmez: Arıza, Eşzamanlılık ve Değişim Altında Doğru Kalmak" — Yol Haritası

> **Bu dosya yazıların cevaplarını içerir. Serinin okuruysan açma.** Cevap commit mesajına, PR'a ve sohbete
> yazılmaz.

Planın ve yazı başına tasarım kaydının sahibi bu dosyadır. Sitedeki yol haritasını
[roadmap.json](../../content/series-degismez/roadmap.json) gösterir; başlıklar ikisinde birebir aynı tutulur. Başlık ancak
iddiası doğrulanmıyorsa değişir, gerekçesi en alttaki değişiklik kaydına yazılır. Yayımlanmış yazının kimliği,
slug'ı, sırası ve başlığı değişmez.

Serinin sözleşmesi, Darboğaz serisinin beş yazılık pilotundan sonra yazılır. Yazım ve onay kuralları için:
[ortak standart](../seri-ortak/STANDART.md).

Plan: **30 yazı, 7 faz**; 30. yazı sınavdır.

## Serinin tanımı

Parçaları bozulan, geciken, yinelenen ve sürümü değişen sistemlerde hangi sözün tutulabileceğini, neye mal olduğunu ve nasıl kanıtlandığını kuran bir seri.

- **Tez:** Doğruluk kod satırının değil, sistemin ulaşabildiği durumların özelliğidir. Eşzamanlılık, arıza ve sürüm değişikliği aynı kuralı zorlayan üç ayrı baskıdır.
- **İşten bir örnek:** Masraf onayı üç sistemden geçiyor. "Aynı masraf iki kez ödenmez" kuralının hangi arızada bozulacağını ve korumanın en ucuza nereye konacağını göstermek.
- **30. yazıdan sonra okur şunu diyebilir:** Birden çok sistemden geçen bir iş sürecinde asla bozulmaması gereken kuralı tek cümleyle yazabilirim. Hangi arızada, hangi yarışta ya da hangi sürüm değişikliğinde bozulacağını adım adım gösterebilirim. Onu koruyan en ucuz mekanizmayı seçebilir ve tasarımı kod yazılmadan çürütmeye çalışabilirim.
- **Vermediği:** Dağıtık veritabanı yazmayı öğretmez ve ürün karşılaştırması yapmaz. Saldırgana karşı güvenlik konu dışıdır; burada karşı taraf arıza, gecikme ve değişimdir.

## Fazlar

| Faz | Başlık | Yazılar | Faz sonunda okurun yapabildiği |
|---|---|---|---|
| 1 | Söz ve Durum | 1-3 | Bir sistemin ne zaman "doğru" sayılacağını tek cümleyle yazar, "kaydedildi" sözünün hangi arızaya dayandığını söylersin. |
| 2 | Aynı Anda | 4-8 | İki işin iç içe geçebileceği sıraları yazar, kuralı bozan sırayı bulur ve onu engelleyen en ucuz ayarı seçersin. |
| 3 | Yarım Kalan İş | 9-13 | Zaman aşımı, yineleme ve yarım kalma karşısında, bir akışın her adımında neyi bildiğini ve neyi bilmediğini yazarsın. |
| 4 | Birden Çok Yer | 14-19 | Kopyalar ayrıştığında hangisinin haklı sayılacağını ve bunun bedelini tasarımdan okur, eşgüdüme gerçekten gerek olup olmadığını söylersin. |
| 5 | Değişim | 20-24 | Yaşayan bir sistemi verdiği sözleri bozmadan değiştirir, bir sınırın nereden geçmesi gerektiğini değişmezden çıkarırsın. |
| 6 | Kanıt ve Yarın | 25-29 | Bir sözün tutulduğuna dair hangi kanıtın neyi gösterdiğini söyler, kodu kimin yazdığından bağımsız bir denetim kurarsın. |
| 7 | Sınav | 30 | İlk kez gördüğün bir süreçte, ipucu olmadan kuralı yazar, bozar ve korursun. |

## Kayıtlar nasıl okunur

- **DG-01** gibi kodlar yalnız bu belgelerde kullanılır; okura yazı konu adıyla anılır.
- **Köprü:** bir önceki yazının son sorusu. Okur bu yazıya onunla gelir.
- **Açılış:** durum ve soru. Yazıda tahmin için gereken veriler genişletilir.
- **Cevap, Sezgi nerede yanılır, Karar ne zaman değişir:** tasarım notudur, yazı metni değildir. İçindeki iddia
  yazılmadan önce kaynağından doğrulanır.
- **Geri çağırır:** aynı serinin bu yazıda yeniden kullanılacak yazıları, sıra numarasıyla.
- **Kendin dene:** okurun yarım saatte yapabileceği deney ya da hesap.
- **Kaynak:** ✓ künyesi (yazar, başlık, yıl, yayın yeri) eşleşti; ○ aday, künyesi de doğrulanmadı. İki durumda da
  yazıya giren iddia kaynağın metninden okunur.
- Kayıtta sözü geçen durum tablosu: [Durum tablosu](#durum-tablosu).

## Faz 1. Söz ve Durum

### DG-01. Her Yerde Kontrol Vardı, Bütçe Yine Aşıldı: Hata Hangi Satırda?

- **Açılış:** Kural basit: harcanan, ayrılanı aşamaz. Onay ekranı, gece işi ve entegrasyon, yazmadan önce bu kontrolü yapıyor. Yine de bütçe eksiye düştü. Kuralın bozulması için bu üç koddan en az kaçının hatalı olması gerekir?
- **Cevap:** Hiçbirinin. Kontrol tek bir ana aittir; değişmez (invariant) ise sistemin ulaşabildiği her duruma. İki doğru kontrol ile iki yazma iç içe geçince kural bozulur. Doğruluk satırın değil, durum geçişlerinin özelliğidir.
- **Sezgi nerede yanılır:** Kuralı `if` sanmak; kural bozulduysa mutlaka hatalı bir satır aramak.
- **Karar ne zaman değişir:** Kuralı değiştiren tek yazıcı varsa ve işleri sırayla yapıyorsa kontrol yeter. Kuralın geçici bozulması kabulse (limit aşımı ertesi gün düzeltilebiliyorsa) engellemek yerine izleyip düzeltmek ucuzdur.
- **Kavramlar:** durum; değişmez; kuralın tek sahibi
- **Kendin dene:** Okur işindeki bir süreç için tek cümlelik değişmezi ve onu değiştirebilen bütün yazıcıların listesini yazar.
- **Kaynak:** ✓ AlpernSchneider1985; ✓ Hoare1969
  - ✓ **AlpernSchneider1985:** Alpern, B., Schneider, F. (1985). Defining Liveness. Information Processing Letters 21. doi:10.1016/0020-0190(85)90056-0
  - ✓ **Hoare1969:** Hoare, C. A. R. (1969). An Axiomatic Basis for Computer Programming. CACM 12. doi:10.1145/363235.363259

### DG-02. Elektrik Tam Ortada Gitti: "Ya Hep ya Hiç" Nasıl Yapılır?

- **Köprü:** Kuralı tek yere topladın. Ama para bir hesaptan çıkıp ötekine girerken toplam bir an için eksik. Tam o anda elektrik giderse?
- **Açılış:** Maaş günü 5.000 hesaba para dağıtılırken elektrik gitti; kimine yazıldı, kimine yazılmadı. Disk ancak küçük bir bloğu bölünmeden yazabiliyor; senin değişikliğin 500 sayfaya dokunuyor. Nasıl "ya hepsi ya hiçbiri" olur?
- **Cevap:** Büyük değişiklik tek bir küçük yazmaya indirgenir: önce niyet günlüğe yazılır, sonra tek bir kesinleştirme kaydı. Açılışta o kayıt varsa iş yinelenir, yoksa yok sayılır.
- **Sezgi nerede yanılır:** Veritabanının 500 sayfayı aynı anda yazdığını sanmak; `try/catch` ile geri alınacağını düşünmek (geri alacak süreç de öldü).
- **Karar ne zaman değişir:** Değişiklik bütünü yeniliyorsa (dosya yayını, yeni sürüm) yeni kopyayı hazırlayıp işaretçiyi çevirmek günlükten basittir. Yarım kalan iş baştan ve zararsızca yinelenebiliyorsa günlük gerekmez.
- **Kavramlar:** kesinleştirme noktası; önden yazmalı günlük; kurtarma · **Geri çağırır:** 1
- **Kendin dene:** Dosya tabanlı küçük bir defterde programı rastgele noktalarda öldürüp kurtarma yordamını yazmak.
- **Kaynak:** ✓ Gray1981; ✓ Mohan1992
  - ✓ **Gray1981:** Gray, J. (1981). The Transaction Concept: Virtues and Limitations. VLDB.
  - ✓ **Mohan1992:** Mohan, C. ve ark. (1992). ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking. ACM TODS 17, 94-162.

### DG-03. "Kaydedildi" Dedin, Kayıt Yok: Kim Yalan Söyledi?

- **Köprü:** Yarım kalma derdi bitti. "Bitti" denen bir iş nasıl kaybolur?
- **Açılış:** Commit başarıyla döndü, kullanıcıya "kaydedildi" yazdın. Elektrik gidip geldi; kayıt yok. Veri şu duraklardan hangisine varınca "kaydedildi" diyebilirsin: uygulama tamponu, işletim sistemi önbelleği, diskin önbelleği, kalıcı ortam, ikinci makine?
- **Cevap:** Hangi arızaya karşı söz verdiğine bağlı. Süreç çökmesine işletim sistemi önbelleği yeter; elektrik kesintisine yetmez; diskin ölmesine tek disk yetmez. Dayanıklılık, adı konmuş bir arıza modeline göre tanımlanır.
- **Sezgi nerede yanılır:** Yazma çağrısının dönmesini diske varmak sanmak; "kalıcı" sözünü koşulsuz okumak.
- **Karar ne zaman değişir:** Birkaç saniyelik kayıp kabulse her kaydı diske zorlamak gereksizdir. Ortak elektrikleri olmayan üç makinenin belleği, tek bir diskten daha dayanıklı olabilir.
- **Kavramlar:** arıza modeli; diske zorlama (fsync); kayıp penceresi · **Geri çağırır:** 2
- **Kendin dene:** Aynı kaydı üç ayarla yazıp önce süreci, sonra sanal makineyi öldürmek ve hangisinde ne kaldığını tabloya dökmek.
- **Kaynak:** ✓ Pillai2014; ○ Rebello2020
  - ✓ **Pillai2014:** Pillai, T. S. ve ark. (2014). All File Systems Are Not Created Equal. OSDI.
  - ○ **Rebello2020:** Rebello, A. ve ark. (2020). Can Applications Recover from fsync Failures? USENIX ATC.

## Faz 2. Aynı Anda

### DG-04. İki İş Parçacığı Biner Kez Artırdı: Sayaç En Az Kaç Gösterir?

- **Köprü:** Tek işlem artık sağlam. İki yönetici aynı anda onayladı, ikisi de eksiksiz kaydedildi; sonuç neden yanlış?
- **Açılış:** İki iş parçacığı ortak bir sayacı kilitsiz, biner kez artırıyor (oku, bir ekle, yaz). Sayaç sıfırdan başladı. Son değer en az kaç olabilir?
- **Cevap:** 2. Birinci sıfırı okuyup bekler; ikinci 999 artırım yapar; birinci 1 yazar; ikinci bu 1'i okuyup bekler; birinci kalan işini bitirir; ikinci 2 yazar. Bütün sıralar taranarak doğrulandı: 2 ile 20 artırım arasında en az değer hep 2.
- **Sezgi nerede yanılır:** "En kötü yarısı kaybolur"; kaybın sınırlı olduğunu sanmak.
- **Karar ne zaman değişir:** Değişiklik "yeni değer" yerine "fark" olarak tek adımda gönderilirse kayıp olmaz. Toplama gibi sırası önemsiz işlemler bu yüzden değerlidir. Yaklaşık sayı yetiyorsa (görüntülenme sayısı) kayıp kabul edilir.
- **Kavramlar:** serpiştirme; kayıp güncelleme; bölünmez oku-değiştir-yaz · **Geri çağırır:** 1
- **Kendin dene:** Dört satırlık modeli kâğıtta oynatmak, sonra küçük bir programla bütün sıraları taramak.
- **Kaynak:** ○ BenAri; ○ Dijkstra1965
  - ○ **BenAri:** Ben-Ari, M. Principles of Concurrent and Distributed Programming (sayaç bilmecesi).
  - ○ **Dijkstra1965:** Dijkstra, E. W. (1965). Solution of a Problem in Concurrent Programming Control. CACM.

### DG-05. İki Onay Aynı Anda Geldi: Transaction Neye Karşı Korur?

- **Köprü:** Öyleyse her şeyi transaction'a aldın. Veritabanı "yalıtılmış" diyor. Neye karşı?
- **Açılış:** Ayrılan 100, harcanan 0. İki onay aynı anda geliyor; ikisi de kendi transaction'ında harcananı okuyor, 70 eklemenin sığdığını görüyor ve yeni toplamı yazıyor. Varsayılan ayarla iş bittiğinde tabloda ne yazar? Kaç onay geçmiştir?
- **Cevap:** Tabloda 70 yazar, iki onay da geçmiştir: gerçekte 140 harcandı. Varsayılan düzey yalnız kesinleşmemiş veriyi okumamayı garanti eder. PostgreSQL 16'da denendi; bir üst düzeyde ikinci onay hata aldı.
- **Sezgi nerede yanılır:** "Transaction içindeyim, demek sırayla çalışıyoruz."
- **Karar ne zaman değişir:** Kontrol ile yazma tek koşullu güncellemeye sığıyorsa varsayılan düzey yeter; denemede yalnız bir onay geçti. Kural birden çok satıra yayılıyorsa yetmez.
- **Kavramlar:** yalıtım düzeyi; anomali; sıralanabilirlik · **Geri çağırır:** 1, 4
- **Kendin dene:** Aynı senaryoyu iki oturumla SQL Server'ın dört düzeyinde koşup sonuç tablosu çıkarmak.
- **Kaynak:** ✓ Berenson1995; ✓ Bailis2014HAT; ✓ MSIsolation
  - ✓ **Berenson1995:** Berenson, H. ve ark. (1995). A Critique of ANSI SQL Isolation Levels. SIGMOD.
  - ✓ **Bailis2014HAT:** Bailis, P. ve ark. (2014). Highly Available Transactions: Virtues and Limitations. VLDB. arXiv:1302.0309
  - ✓ **MSIsolation:** Microsoft Learn. Transaction locking and row versioning guide; Snapshot Isolation in SQL Server (READ_COMMITTED_SNAPSHOT: SQL Server'da varsayılan kapalı, Azure SQL Database'de açık).

### DG-06. Herkes Doğru Fotoğrafa Baktı, Nöbette Kimse Kalmadı

- **Köprü:** Bir üst düzeye geçtin: her transaction verinin tutarlı bir fotoğrafını görüyor. Bu yeter mi?
- **Açılış:** Kural: nöbette en az bir doktor kalacak. İki nöbetçi aynı anda izin istedi. İkisi de verinin tutarlı bir fotoğrafına baktı, "öteki var" gördü ve çıktı. Fotoğraf doğruydu, kimse kimsenin satırına dokunmadı. Yanlış olan ne?
- **Cevap:** Kural iki satıra yayılmış, çakışma denetimi ise satır satır yapılıyor (yazma çarpıklığı). PostgreSQL denemesinde anlık görüntü yalıtımında nöbette 0 kişi kaldı; sıralanabilir düzeyde biri geri çevrildi ve 1 kişi kaldı.
- **Sezgi nerede yanılır:** "Aynı satıra yazmadık, demek çakışmadık."
- **Karar ne zaman değişir:** Kural tek satırda ifade edilebiliyorsa anlık görüntü yeter. Edilemiyorsa ya ortak bir satır kilitlenir ya da sıralanabilir düzeyin geri çevirme ve yeniden deneme bedeli ödenir.
- **Kavramlar:** yazma çarpıklığı; kuralın kapsadığı satırlar; çakışmayı somutlaştırmak · **Geri çağırır:** 1, 5
- **Kendin dene:** Kendi sisteminden birden çok satıra yayılan üç kural bulup hangisinin korumasız olduğunu göstermek.
- **Kaynak:** ✓ Fekete2005; ✓ Cahill2008; ✓ PortsGrittner2012
  - ✓ **Fekete2005:** Fekete, A. ve ark. (2005). Making Snapshot Isolation Serializable. ACM TODS 30(2). doi:10.1145/1071610.1071615
  - ✓ **Cahill2008:** Cahill, M., Röhm, U., Fekete, A. (2008). Serializable Isolation for Snapshot Databases. SIGMOD. doi:10.1145/1376616.1376690
  - ✓ **PortsGrittner2012:** Ports, D., Grittner, K. (2012). Serializable Snapshot Isolation in PostgreSQL. VLDB.

### DG-07. Kilitleyip Beklemek mi, Deneyip Geri Almak mı?

- **Köprü:** Kural birden çok satıra yayılınca ya baştan kilitleyeceksin ya da çakışınca geri alacaksın. Hangisi ucuz?
- **Açılış:** İşlem 10 ms sürüyor, işlemlerin %1'i çakışıyor. Baştan kilitlemeyi mi seçersin, çakışınca geri alıp yinelemeyi mi? Çakışma %80'e çıkarsa?
- **Cevap:** Çakışma seyrekse denemek ucuzdur, çünkü yalnız çakışanın işi boşa gider: beklenen iş %1'de 1,01 kat, %80'de 5 kat. Sıklaşınca kilitlemek israfı önler; karşılığında herkes bekler ve kilit sırası bozulursa kilitlenme doğar.
- **Sezgi nerede yanılır:** "İyimser yöntem moderndir, kilit eskidir"; kararı çakışma oranına değil alışkanlığa bırakmak.
- **Karar ne zaman değişir:** Arada insan varsa (yirmi dakika açık kalan form) kilit tutulamaz, sürüm numarası kullanılır. Geri alınan iş pahalıysa ya da dışarıya etkisi varsa kilit öne geçer.
- **Kavramlar:** iyimser ve kötümser denetim; sürüm numarası; kilitlenme ve kilit sırası · **Geri çağırır:** 4, 6
- **Kendin dene:** EF Core eşzamanlılık belirteci ile kilitli sürümü, çakışma oranını artırarak karşılaştırmak.
- **Kaynak:** ✓ KungRobinson1981; ✓ Agrawal1987
  - ✓ **KungRobinson1981:** Kung, H. T., Robinson, J. (1981). On Optimistic Methods for Concurrency Control. ACM TODS 6. doi:10.1145/319566.319567
  - ✓ **Agrawal1987:** Agrawal, R., Carey, M., Livny, M. (1987). Concurrency Control Performance Modeling: Alternatives and Implications. ACM TODS 12(4). doi:10.1145/32204.32220

### DG-08. Önce Yazdın, Sonra Haber Verdin: Haber Önce Varabilir mi?

- **Köprü:** Kilitten bütünüyle kurtulmak istedin: iki iş parçacığı değişkenlerle haberleşsin. Önce yazdığını karşı taraf önce mi görür?
- **Açılış:** x ve y sıfır. Birinci iş parçacığı x=1 yazıp y'yi okuyor, ikinci y=1 yazıp x'i okuyor. İkisi de 0 okuyabilir mi?
- **Cevap:** Evet. Bu ortamda 3 milyon denemede 74 kez görüldü; araya bellek bariyeri konunca hiç görülmedi. İşlemci yazmayı tamponda bekletirken sonraki okumayı yapar. Sıra, kod satırlarından değil eşzamanlama noktalarından doğar.
- **Sezgi nerede yanılır:** "Kod yazıldığı sırayla görünür."
- **Karar ne zaman değişir:** Aynı kilidi ya da atomik değişkeni kullanan iş parçacıkları arasında sıra vardır. Kilitsiz kod ancak kilidin darboğaz olduğu ölçülmüşse anlamlıdır.
- **Kavramlar:** bellek modeli; önce-olur ilişkisi (happens-before); eşzamanlama noktası · **Geri çağırır:** 4
- **Kendin dene:** Aynı bilmeceyi C#'ta düz alan, volatile ve Interlocked ile koşmak; volatile'ın bu sırayı engelleyip engellemediğini belgeden ve ölçümden okumak.
- **Kaynak:** ○ AdveGharachorloo1996; ○ Lamport1979; ○ DotnetMM
  - ○ **AdveGharachorloo1996:** Adve, S., Gharachorloo, K. (1996). Shared Memory Consistency Models: A Tutorial. IEEE Computer.
  - ○ **Lamport1979:** Lamport, L. (1979). How to Make a Multiprocessor Computer That Correctly Executes Multiprocess Programs. IEEE ToC.
  - ○ **DotnetMM:** .NET bellek modeli belgesi (dotnet/runtime deposu, memory-model.md).

## Faz 3. Yarım Kalan İş

### DG-09. Ödeme Zaman Aşımına Uğradı: Para Çekildi mi?

- **Köprü:** Tek makinede bile sıra kendiliğinden gelmiyorsa, başka bir makineden cevap gelmemesi ne anlatır?
- **Açılış:** Ödeme isteği 30 saniyede cevapsız kaldı. Kaç olası durum var? Hangilerinde para çekilmiştir?
- **Cevap:** En az üç: istek hiç varmadı, işlendi ama cevap kayboldu, hâlâ işleniyor ve birazdan çekilecek. Zaman aşımı arıza bilgisi değil, beklemeyi bırakma kararıdır. Yavaş ile ölü dışarıdan ayırt edilemez.
- **Sezgi nerede yanılır:** "Hata aldım, demek olmadı"; kullanıcıya "ödeme başarısız" yazmak.
- **Karar ne zaman değişir:** İşlemin kimliği varsa belirsizlik sonradan sorularak azaltılır; ama "kayıt yok" cevabı da isteğin hâlâ yolda olabileceğini dışlamaz. Süreyi uzatmak belirsizliği azaltır, kaynağı tutar.
- **Kavramlar:** üç sonuç (oldu, olmadı, bilinmiyor); zaman aşımı; kısmi başarısızlık · **Geri çağırır:** 3
- **Kendin dene:** Kendi entegrasyonunda "bilinmiyor" durumunun ekranda ve veritabanında nasıl göründüğünü yazmak.
- **Kaynak:** ✓ Waldo1994; ✓ FLP1985; ✓ Gray1978
  - ✓ **Waldo1994:** Waldo, J. ve ark. (1994). A Note on Distributed Computing. Sun TR-94-29.
  - ✓ **FLP1985:** Fischer, M., Lynch, N., Paterson, M. (1985). Impossibility of Distributed Consensus with One Faulty Process. JACM 32(2). doi:10.1145/3149.214121
  - ✓ **Gray1978:** Gray, J. (1978). Notes on Data Base Operating Systems. LNCS 60, 393-481.

### DG-10. Aynı İsteği Yeniden Göndermek Ne Zaman Güvenlidir?

- **Köprü:** Ne olduğunu bilemeyeceğini kabul ettin. Öyleyse isteği bir daha mı göndereceksin?
- **Açılış:** Sunucu aynı ödemeyi iki kez yapmasın diye her isteğe bir kimlik eklediniz. Kimliği kim üretmeli: istemci mi, sunucu mu? Kimlik ödemeden önce mi kaydedilmeli, sonra mı?
- **Cevap:** Kimliği niyetin sahibi, yani istemci üretir ve her denemede aynısını gönderir. Kimlik ile ödeme aynı transaction'da kesinleşir; ayrı ayrı kaydedilirse arada çökünce ya ödeme kaybolur ya iki kez yapılır. Böylece aynı niyetin tekrarları aynı etkiyi verir (eşgüçlülük).
- **Sezgi nerede yanılır:** Her denemede yeni kimlik üretmek; yalnız HTTP yöntemine bakıp güvenli saymak.
- **Karar ne zaman değişir:** Kimlik, yeniden deneme penceresinden kısa süre saklanırsa koruma biter. Aynı kimlik başka tutarla gelirse hata dönülür. Etkiyi üçüncü taraf yapıyorsa kimlik ona da taşınır. "Değeri şuna eşitle" diyen işlem kimlik istemez.
- **Kavramlar:** eşgüçlülük; niyet kimliği; tekrar penceresi · **Geri çağırır:** 2, 9
- **Kendin dene:** Çökme noktasını üç yere koyup (kimlikten önce, arada, sonra) sonucu tabloyla göstermek.
- **Kaynak:** ✓ Helland2012; ✓ IdemDraft; ○ RFC9110
  - ✓ **Helland2012:** Helland, P. (2012). Idempotence Is Not a Medical Condition. CACM 55(5). doi:10.1145/2160718.2160734
  - ✓ **IdemDraft:** IETF. The Idempotency-Key HTTP Header Field (draft-ietf-httpapi-idempotency-key-header). Aralık 2026'da taslak, RFC değil.
  - ○ **RFC9110:** RFC 9110. HTTP Semantics (eşgüçlü yöntemler).

### DG-11. Önce Veritabanı mı, Önce Mesaj mı?

- **Köprü:** Kimlik ile ödeme birlikte kesinleşti. Bir de müşteriye gidecek mesaj var ve o transaction'a girmiyor. Onu ne zaman göndermeli?
- **Açılış:** Ödeme veritabanına yazılacak, müşteriye mesaj kuyruğu üzerinden haber gidecek; ikisi tek transaction'a sığmıyor. Önce hangisini yaparsan güvendesin?
- **Cevap:** Hiçbirini. Önce veritabanı dersen çökünce mesaj kaybolur; önce mesaj dersen olmamış ödemenin haberi gider. Çare iki yazmayı bire indirmektir: mesaj aynı transaction'da giden kutusuna yazılır, ayrı bir süreç iletir. İletim yinelenebilir; alıcı eşgüçlüyse etki bir kez olur.
- **Sezgi nerede yanılır:** Doğru sırayı arayıp bulacağını sanmak; "tam bir kez teslim" sözünü olduğu gibi almak.
- **Karar ne zaman değişir:** Mesajın kaybı önemsizse (sayaç, ölçüm) doğrudan göndermek yeter. Olay günlüğü zaten gerçeğin kaynağıysa yalnız oraya yazılır, veritabanı ondan türetilir.
- **Kavramlar:** ikili yazma; giden kutusu; en az bir kez teslim · **Geri çağırır:** 2, 10
- **Kendin dene:** İki sırayı da çökme noktasıyla canlandırmak, sonra giden kutusunu ekleyip tekrar denemek.
- **Kaynak:** ✓ Helland2007; ✓ Saltzer1984
  - ✓ **Helland2007:** Helland, P. (2007). Life Beyond Distributed Transactions: An Apostate's Opinion. CIDR.
  - ✓ **Saltzer1984:** Saltzer, J., Reed, D., Clark, D. (1984). End-to-End Arguments in System Design. ACM TOCS 2(4). doi:10.1145/357401.357402

### DG-12. İptal Siparişten Önce Geldi: Sırayı Saatler Söyler mi?

- **Köprü:** Mesajlar artık kaybolmuyor, ama sıraları karışıyor. Hangisinin önce olduğunu kim bilir?
- **Açılış:** İptal siparişten önce işlendi. "Zaman damgasına göre sıralayalım" dediler. A sunucusu 10:00:00,100'de fiyatı 120 yaptı. Gerçekte 50 ms sonra B fiyatı 130 yaptı; B'nin saati 200 ms geri. "Son yazan kazanır" kuralında fiyat kaç olur?
- **Cevap:** 120. B'nin damgası 09:59:59,950; sonraki değişiklik sessizce kaybolur. Duvar saati kayar ve geri alınır. Sırayı olaylar arasındaki bağ taşır: sürüm numarası, tek sıralayıcı, mantıksal saat.
- **Sezgi nerede yanılır:** "Damga büyükse sonradır."
- **Karar ne zaman değişir:** Kaydı tek yer yazıyorsa sıra numarası yeter. Saatin hata payı sınırlı ve biliniyorsa o pay kadar bekleyip saat kullanılabilir.
- **Kavramlar:** saat kayması; nedensel sıra; sürüm numarası · **Geri çağırır:** 8, 11
- **Kendin dene:** Kendi tablolarında değişiklik tarihine bakarak verilen üç kararı bulmak, hangisinin bozulabileceğini göstermek.
- **Kaynak:** ✓ Lamport1978; ✓ Corbett2012
  - ✓ **Lamport1978:** Lamport, L. (1978). Time, Clocks, and the Ordering of Events in a Distributed System. CACM 21(7). doi:10.1145/359545.359563
  - ✓ **Corbett2012:** Corbett, J. ve ark. (2012). Spanner: Google's Globally-Distributed Database. OSDI.

### DG-13. Kargo Reddetti, Ödeme Çoktan Geçti: Geri Al Düğmesi Nerede?

- **Köprü:** Sırayı kurdun. Bu kez iş, üç ayrı servisin ortasında kaldı. Kesinleşmiş olanı kim geri alacak?
- **Açılış:** Rezervasyon ve ödeme kesinleşti, kargo servisi "olmaz" dedi. Toplantıda bir öneri geldi: herkes önce "hazırım" desin, sonra hep birlikte kesinleştirelim. Herkes hazırım dedikten sonra yöneten süreç çökerse katılımcılar ne yapabilir?
- **Cevap:** Bekleyebilir. Hazırım diyen ne kendi başına kesinleştirebilir ne geri alabilir; kilitleri elinde tutar. Uzun işte yol telafidir: her adımın iş dilindeki karşılığı (iade, iptal). Telafi geçmişi silmez; ara durumlar görünür ve değişmez "eninde sonunda" diye yazılır.
- **Sezgi nerede yanılır:** Telafiyi geri alma sanmak: giden e-posta geri gelmez, iade "hiç çekilmedi" demek değildir.
- **Karar ne zaman değişir:** Adımlar kısa ve aynı ekibin elindeyse ortak kesinleştirme makuldür. Telafisi olmayan adım (gönderim, bildirim) en sona konur.
- **Kavramlar:** telafi; engellenen ortak kesinleştirme; geri dönülmez adım · **Geri çağırır:** 9, 11
- **Kendin dene:** Kendi sürecinin her adımına telafisini ya da "geri dönülmez" işaretini yazmak.
- **Kaynak:** ✓ GarciaMolina1987; ✓ Skeen1981; ✓ Gray1978
  - ✓ **GarciaMolina1987:** Garcia-Molina, H., Salem, K. (1987). Sagas. SIGMOD. doi:10.1145/38713.38742
  - ✓ **Skeen1981:** Skeen, D. (1981). Nonblocking Commit Protocols. SIGMOD. doi:10.1145/582318.582339
  - ✓ **Gray1978:** Gray, J. (1978). Notes on Data Base Operating Systems. LNCS 60, 393-481.

## Faz 4. Birden Çok Yer

### DG-14. Yedeğe Geçtik, Son Beş Saniye Yok: Yedek Ne Zaman Yedektir?

- **Köprü:** Süreç sağlam; ama hepsi tek bir veritabanı sunucusunda duruyor. O sunucu ölürse geriye ne kalır?
- **Açılış:** Veritabanı sunucusu öldü. Yedeğe geçtiniz ve son beş saniyenin siparişleri yok. Kopyayı eşzamanlı yapsaydınız bu kayıp olmazdı. O zaman neyi kaybederdiniz?
- **Cevap:** Yazma hızını en yavaş kopyaya, yazabilmeyi de kopyanın ayakta olmasına bağlardınız. Eşzamansız kopya hızlıdır ama bir kayıp penceresi bırakır. Kopyadan okuyan kullanıcı, kendi kaydettiğini göremeyebilir.
- **Sezgi nerede yanılır:** "Yedeğimiz var, veri güvende"; canlı kopyayı yedek sanmak (yanlış DELETE de kopyalanır).
- **Karar ne zaman değişir:** Kayıp kabul edilemiyorsa eşzamanlı ve birden çok kopya; uzaklık büyükse eşzamansız. Kullanıcı kendi yazdığını görmeliyse okuma lidere ya da yeterince güncel kopyaya yönlendirilir.
- **Kavramlar:** eşzamanlı ve eşzamansız kopya; kayıp ve kesinti hedefi; kendi yazdığını okuma · **Geri çağırır:** 3
- **Kendin dene:** Kendi sisteminin kayıp penceresini ve geçiş süresini tek cümleyle yazmak; bilinmiyorsa nasıl ölçüleceğini.
- **Kaynak:** ✓ Terry1994; ✓ Terry2011; ✓ GrayHelland1996
  - ✓ **Terry1994:** Terry, D. ve ark. (1994). Session Guarantees for Weakly Consistent Replicated Data. PDIS. doi:10.1109/PDIS.1994.331722
  - ✓ **Terry2011:** Terry, D. (2011). Replicated Data Consistency Explained Through Baseball. MSR-TR-2011-137.
  - ✓ **GrayHelland1996:** Gray, J. ve ark. (1996). The Dangers of Replication and a Solution. SIGMOD.

### DG-15. Eski Lider Uyandı, Kilidi Hâlâ Kendisinde Sanıyor: Onu Kim Durdurur?

- **Köprü:** Yedeğe geçiş bitti derken eski sunucu geri geldi: ölmemiş, donmuş. İkisi birden yazarsa ne olur?
- **Açılış:** Eski liderin kilidi 30 saniyelikti. 40 saniye dondu, uyandı ve yazmaya devam etti. Bu arada yerine yenisi seçilmişti. Yanlış yazmayı kim engelleyebilir: kilit servisi mi, eski lider mi, yazılan kaynak mı?
- **Cevap:** Yalnız kaynak. Eski lider donduğunu bilmez, kilit servisi yazmayı görmez. Her sahiplik artan bir numarayla verilir; kaynak, gördüğünden küçük numarayı reddeder (çit numarası).
- **Sezgi nerede yanılır:** "Dağıtık kilidi aldım, tekim"; süreyi kendi saatinden denetlemenin yeteceğini sanmak.
- **Karar ne zaman değişir:** Kilit yalnız aynı işi iki kez yapmamak içinse ve iki kez yapılması zararsızsa basit kilit yeter. Yanlış sonuç doğuruyorsa çit gerekir.
- **Kavramlar:** süreli sahiplik (lease); çit numarası (fencing token); bölünmüş beyin (split brain) · **Geri çağırır:** 9, 12
- **Kendin dene:** Duraklamayı canlandırıp numarasız ve numaralı sürümü karşılaştırmak.
- **Kaynak:** ✓ GrayCheriton1989; ✓ Burrows2006
  - ✓ **GrayCheriton1989:** Gray, C., Cheriton, D. (1989). Leases: An Efficient Fault-Tolerant Mechanism for Distributed File Cache Consistency. SOSP. doi:10.1145/74850.74870
  - ✓ **Burrows2006:** Burrows, M. (2006). The Chubby Lock Service for Loosely-Coupled Distributed Systems. OSDI.

### DG-16. Dört Sunucu Üçten Dayanıklı mı?

- **Köprü:** O artan numarayı kim veriyor? "Çoğunluk karar versin" dediniz. Çoğunluk neden yetsin?
- **Açılış:** Lideri üç sunuculu bir küme, oy çokluğuyla seçiyor. Daha dayanıklı olsun diye kümeyi dörde çıkarmayı öneriyorlar. Her sunucu %99 ayakta. Küme daha mı dayanıklı olur?
- **Cevap:** Hayır. Üçün çoğunluğu 2, dördünki 3; ikisi de tek kayba dayanır ve dördün karar alabilme olasılığı daha düşüktür: %99,941'e karşı %99,970. Beş sunucuda %99,999. Çoğunluk yeter, çünkü iki çoğunluk mutlaka kesişir ve kesişen üye eski kararı hatırlar.
- **Sezgi nerede yanılır:** "Çok sunucu, çok dayanıklılık."
- **Karar ne zaman değişir:** Beş sunucu iki kayba dayanır ama her karar üç onay bekler; uzak bölgelere yayılırsa bekleme mesafe kadar uzar. Sırası önemsiz işlemler için uzlaşma gereksizdir.
- **Kavramlar:** yeter sayı (quorum); kesişim; uzlaşma (consensus) · **Geri çağırır:** 14, 15
- **Kendin dene:** 3, 4 ve 5 sunucu için dayanıklılığı elle hesaplamak; iki çoğunluğun kesişmediği bir örnek aramak.
- **Kaynak:** ✓ Gifford1979; ✓ Ongaro2014; ✓ Lamport2001; ✓ FLP1985
  - ✓ **Gifford1979:** Gifford, D. (1979). Weighted Voting for Replicated Data. SOSP. doi:10.1145/800215.806583
  - ✓ **Ongaro2014:** Ongaro, D., Ousterhout, J. (2014). In Search of an Understandable Consensus Algorithm. USENIX ATC.
  - ✓ **Lamport2001:** Lamport, L. (2001). Paxos Made Simple. ACM SIGACT News 32(4).
  - ✓ **FLP1985:** Fischer, M., Lynch, N., Paterson, M. (1985). Impossibility of Distributed Consensus with One Faulty Process. JACM 32(2). doi:10.1145/3149.214121

### DG-17. Bağlantı Koptu, Kasada Müşteri Var: Satmalı mısın?

- **Köprü:** Çoğunluk çalışıyor; ta ki ağ ikiye bölünüp çoğunluk karşı tarafta kalana kadar. Azınlıkta kalan ne yapsın?
- **Açılış:** Mağazanın merkezle bağlantısı koptu. Müşteri ürünü almış, kasada bekliyor; merkezdeki stoku soramıyorsun. Satışı durdurmak mı, satıp sonra düzeltmek mi? Üçüncü bir yol var mı?
- **Cevap:** Var: kararı önceden paylaştırmak. Her mağazaya stoktan bir pay ayrılır; pay bitene dek sormadan satar ve toplam kural bozulmaz (kota). Bölünme anında seçim ya beklemek ya sonradan düzeltmektir; kota bu seçimi bölünmeden önceye alır.
- **Sezgi nerede yanılır:** CAP'i "üçünden ikisini seç" diye okumak; seçimi yalnız teknik sanmak.
- **Karar ne zaman değişir:** Yanlışın bedeli beklemenin bedelinden küçükse sat ve düzelt. Telafisi yoksa bekle. Talep dengesizse kota bir mağazada boşta kalırken öbüründe biter.
- **Kavramlar:** ağ bölünmesi; tutarlılık ile hizmet; kota (escrow) · **Geri çağırır:** 13, 16
- **Kendin dene:** Üç iş kuralı için yanlışın ve beklemenin bedelini lira olarak yazmak.
- **Kaynak:** ✓ GilbertLynch2002; ✓ Brewer2012; ✓ Abadi2012; ✓ HellandCampbell2009; ✓ ONeil1986
  - ✓ **GilbertLynch2002:** Gilbert, S., Lynch, N. (2002). Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services. SIGACT News 33(2). doi:10.1145/564585.564601
  - ✓ **Brewer2012:** Brewer, E. (2012). CAP Twelve Years Later: How the "Rules" Have Changed. IEEE Computer 45(2). doi:10.1109/MC.2012.37
  - ✓ **Abadi2012:** Abadi, D. (2012). Consistency Tradeoffs in Modern Distributed Database System Design. IEEE Computer 45(2). doi:10.1109/MC.2012.33
  - ✓ **HellandCampbell2009:** Helland, P., Campbell, D. (2009). Building on Quicksand. CIDR.
  - ✓ **ONeil1986:** O'Neil, P. (1986). The Escrow Transactional Method. ACM TODS 11. doi:10.1145/7239.7265

### DG-18. Hangi Kurallar Konuşmadan Korunabilir?

- **Köprü:** Kota işe yaradı, çünkü mağazalar birbirine sormadı. Başka hangi kurallar sorulmadan korunur?
- **Açılış:** Birbirine ulaşamayan iki kopya var ve ikisi de yazmaya devam ediyor. Şu altı kuraldan hangileri konuşmadan korunur? Beğeni sayısı doğru birikir; bakiye eksiye düşmez; kullanıcı adı tektir; kayıt kimliği tektir; sepete eklenen kaybolmaz; her siparişin müşterisi vardır.
- **Cevap:** Beğeni, kimlik ve sepet korunur: birleştirme sırası sonucu değiştirmez ya da değerler ayrık alanlardan seçilir. Bakiye ve kullanıcı adı konuşma ister, çünkü ikisi de "başka kimse şunu yapmadı" bilgisine dayanır. Müşterili sipariş, müşteri silinmediği sürece korunur.
- **Sezgi nerede yanılır:** "Eninde sonunda tutarlı" olmayı "kural korunur" sanmak: kopyalar aynı yanlışta da birleşebilir.
- **Karar ne zaman değişir:** Kuralı yeniden yazmak eşgüdümü kaldırabilir: görünen ad yinelenebilir, kimlik tek kalır. Kopyalar seyrek ve kısa süre ayrı kalıyorsa beklemek kuralı yeniden yazmaktan ucuzdur.
- **Kavramlar:** sıradan bağımsız birleştirme (CRDT); monotonluk; kuralı yeniden yazmak · **Geri çağırır:** 4, 17
- **Kendin dene:** Kendi sistemindeki on kuralı "konuşma ister" ve "istemez" diye iki sütuna ayırmak.
- **Kaynak:** ✓ Alvaro2011; ✓ Shapiro2011; ○ Bailis2014CA
  - ✓ **Alvaro2011:** Alvaro, P. ve ark. (2011). Consistency Analysis in Bloom: A CALM and Collected Approach. CIDR.
  - ✓ **Shapiro2011:** Shapiro, M. ve ark. (2011). A Comprehensive Study of Convergent and Commutative Replicated Data Types. INRIA 7506.
  - ○ **Bailis2014CA:** Bailis, P. ve ark. (2014). Coordination Avoidance in Database Systems. PVLDB 8.

### DG-19. Birbirine Güvenmeyen Beş Şirket Aynı Deftere Yazabilir mi?

- **Köprü:** Buraya kadar makineler bozuluyordu ama yalan söylemiyordu. Karşı taraf yalan söyleyebiliyorsa?
- **Açılış:** Bir üretici ve dört bayi ortak stok defteri istiyor; kimse ötekine güvenmiyor. Blok zinciri mi, üreticinin veritabanı mı, herkesin kaydını imzaladığı ortak bir günlük mü?
- **Cevap:** Taraflar belli ve aralarında sözleşme varsa imzalı, yalnız eklenen günlük yeter: kimin ne yazdığı inkâr edilemez. Blok zincirinin çözdüğü problem daha dardır: tarafların belli olmadığı ve kimsenin hakem kabul edilmediği yerde aynı varlığın iki kez harcanmasını önlemek. Bedeli, yalan söyleyebilen katılımcıya karşı daha çok kopya (f yalancı için 3f+1) ya da bilerek pahalı yapılmış yazma hakkıdır.
- **Sezgi nerede yanılır:** "Değiştirilemez, öyleyse doğru": defter, kolinin gerçekten geldiğini bilmez.
- **Karar ne zaman değişir:** Üyelik açık, varlık bütünüyle dijital ve hakem kabul edilmiyorsa (kripto para) bu bedelin karşılığı vardır. Taraflar birini hakem kabul ediyorsa onun veritabanı en ucuzudur.
- **Kavramlar:** yalan söyleyen katılımcı (Byzantine fault); sahte kimlikle oy çoğaltma (Sybil); dış dünya köprüsü · **Geri çağırır:** 16, 17
- **Kendin dene:** Beş soruluk bir karar ağacıyla üç seçenekten birine varmak; sonra tek cevabı değiştirip sonucun nerede döndüğünü bulmak.
- **Kaynak:** ✓ LamportShostak1982; ✓ CastroLiskov2002; ✓ WustGervais2017; ○ Nakamoto2008; ○ NarayananClark2017
  - ✓ **LamportShostak1982:** Lamport, L., Shostak, R., Pease, M. (1982). The Byzantine Generals Problem. ACM TOPLAS 4. doi:10.1145/357172.357176
  - ✓ **CastroLiskov2002:** Castro, M., Liskov, B. (2002). Practical Byzantine Fault Tolerance and Proactive Recovery. ACM TOCS 20. doi:10.1145/571637.571640
  - ✓ **WustGervais2017:** Wüst, K., Gervais, A. (2017). Do you need a Blockchain? IACR ePrint.
  - ○ **Nakamoto2008:** Nakamoto, S. (2008). Bitcoin: A Peer-to-Peer Electronic Cash System.
  - ○ **NarayananClark2017:** Narayanan, A., Clark, J. (2017). Bitcoin's Academic Pedigree. ACM Queue / CACM.

## Faz 5. Değişim

### DG-20. Üç Aydır Yanlış Hesaplamışız: Geçmişi Silmeden Nasıl Düzeltirsin?

- **Köprü:** Defteri kimse gizlice değiştiremiyor; ama içindeki hesap baştan yanlışmış. Silinemeyen bir yanlış nasıl düzeltilir?
- **Açılış:** Üç aydır vergiyi yanlış hesapladığınızı bugün fark ettiniz. Tablonuzda yalnız son bakiyeler var. Hangi soruları artık cevaplayamazsın? Muhasebeci bu durumda ne yapar?
- **Cevap:** Hangi kaydın hangi oranla hesaplandığını söyleyemezsin. Muhasebeci silmez, ters kayıt atar. Olayları saklarsan durum olaylardan türetilir ve düzeltilmiş hesapla yeniden oynatılır; dışarıya etki eden adımlar (e-posta, ödeme) oynatılmaz.
- **Sezgi nerede yanılır:** Son durum ile değişiklik tarihi kolonunun geçmişi tuttuğunu sanmak.
- **Karar ne zaman değişir:** Basit kayıt ekranı, kişisel veriyi silme yükümlülüğü ya da yıllarca taşınacak olay biçimleri varsa yalnız durum saklamak daha ucuzdur.
- **Kavramlar:** olay günlüğü ve türetilmiş durum; ters kayıt; yeniden oynatma · **Geri çağırır:** 2, 10
- **Kendin dene:** Küçük bir hesap defterini iki biçimde tutup hatalı oranı iki biçimde de düzeltmeye çalışmak.
- **Kaynak:** ✓ Helland2015; ✓ Kreps2013
  - ✓ **Helland2015:** Helland, P. (2015). Immutability Changes Everything. CIDR.
  - ✓ **Kreps2013:** Kreps, J. (2013). The Log: What Every Software Engineer Should Know About Real-Time Data's Unifying Abstraction. (Mühendislik yazısı, hakemli değil.)

### DG-21. Kolonun Adını Kesintisiz Değiştirmek Kaç Dağıtım İster?

- **Köprü:** Üç ay önceki olayı bugünün koduyla okudun; alanın adı değişmiş. Aynı dert, kullanıcılar çalışırken tabloda çıkarsa?
- **Açılış:** Kesintisiz dağıtımda eski ve yeni kod on dakika birlikte çalışıyor. Bir kolonun adını tek hata vermeden değiştirmek için en az kaç kod dağıtımı gerekir?
- **Cevap:** Veritabanı iki kolonu kendisi eşitlemiyorsa üç; ayrıca iki şema değişikliği ve bir geri doldurma. Yeni kolonu ekle. İkisine yaz, eski kolondan oku. Geçmiş satırları doldur. İkisine yaz, yeni kolondan oku. Yalnız yeni kolona yaz. Eski kolonu sil. Küçük bir tarama, bu sıradaki her komşu sürüm çiftinin güvenli, atlanan her çiftin hatalı olduğunu gösterdi.
- **Sezgi nerede yanılır:** "Şema ve kod aynı anda çıkar"; dağıtımı bir an sanmak.
- **Karar ne zaman değişir:** Bakım penceresi kabulse tek adım yeter. Tek kopya çalışan iç araçta bu tören gereksizdir.
- **Kavramlar:** karışık sürüm penceresi; ileri ve geri uyumluluk; genişlet, taşı, daralt · **Geri çağırır:** 4, 20
- **Kendin dene:** Dört sürümün ikili birleşimlerini tabloya döküp hangisinin neyi bozduğunu bulmak.
- **Kaynak:** ✓ Rae2013; ○ AmblerSadalage2006
  - ✓ **Rae2013:** Rae, I. ve ark. (2013). Online, Asynchronous Schema Change in F1. VLDB.
  - ○ **AmblerSadalage2006:** Ambler, S., Sadalage, P. (2006). Refactoring Databases. Addison-Wesley.

### DG-22. Belgede Yazmıyordu, Üç Entegrasyon Bozuldu: Söz Vermiş miydin?

- **Köprü:** Kendi kodunun iki sürümü uyumlu. Başkasının kodu ne olacak?
- **Açılış:** Bir listeyi hep kayıt sırasıyla döndürüyordun; belgede sıra hiç yazmıyordu. Sorguyu hızlandırdın, sıra değişti, üç entegrasyon durdu. Kırıcı bir değişiklik mi yaptın?
- **Cevap:** Fiilen evet. Yeterince kullanıcı varsa gözlenebilen her davranışa biri bağlanır (Hyrum yasası). Sözün ne olduğunu belge değil, kullanım belirler.
- **Sezgi nerede yanılır:** "Belgede yoksa söz değildir."
- **Karar ne zaman değişir:** Bütün tüketicileri aynı anda değiştirebiliyorsan söz küçülür. Davranışı baştan bilerek değişken yapmak (sırayı karıştırmak) sahte sözün doğmasını önler.
- **Kavramlar:** örtük sözleşme; tüketiciyle sınanan sözleşme; bilerek değişkenlik · **Geri çağırır:** 21
- **Kendin dene:** Kendi API'sinin bir cevabında belgede yazmayan beş gözlenebilir özellik bulmak.
- **Kaynak:** ○ Hyrum; ○ RFC9413; ○ RFC8701
  - ○ **Hyrum:** Hyrum's Law (hyrumslaw.com); Winters, T. ve ark. (2020). Software Engineering at Google. (Uygulama görüşü.)
  - ○ **RFC9413:** RFC 9413. Maintaining Robust Protocols.
  - ○ **RFC8701:** RFC 8701. Applying GREASE to TLS Extensibility.

### DG-23. Sipariş ile Stok Ayrı Servis Olmalı mı?

- **Köprü:** Her sınır bir söz demekse, sınırı nereden geçirmeli?
- **Açılış:** Sistemi bölmek istiyorsunuz; ilk aday sipariş ile stok. Elindeki tek kural: satılan, stoktakini aşamaz. Bu kural bölme kararını nasıl etkiler?
- **Cevap:** Birlikte korunması gereken değişmez aynı kesinleştirme sınırında kalmalıdır. Ayrılırsa kural ağ üzerinden korunur ve zaman aşımı, yineleme, sıra ve telafi bedellerinin hepsi geri gelir. İyi sınır, birlikte değişeni birlikte tutar ve bir kararı içinde saklar.
- **Sezgi nerede yanılır:** "Küçük servis, gevşek bağ": birlikte dağıtılmak zorunda olan on servis, tek parçadan kötüdür.
- **Karar ne zaman değişir:** Kural gevşetilebiliyorsa (önce rezervasyon, sonra kesin satış) ya da ekipler ayrı hızda değişmek zorundaysa bölmek kazanır.
- **Kavramlar:** bilgi gizleme; değişmezin sınırı; ekip yapısının tasarıma yansıması (Conway) · **Geri çağırır:** 1, 13, 22
- **Kendin dene:** Son altı ayın değişiklik geçmişinden birlikte değişen dosyaları çıkarıp önerilen sınırla karşılaştırmak.
- **Kaynak:** ✓ Parnas1972; ○ Conway1968
  - ✓ **Parnas1972:** Parnas, D. (1972). On the Criteria to Be Used in Decomposing Systems into Modules. CACM 15. doi:10.1145/361598.361623
  - ○ **Conway1968:** Conway, M. (1968). How Do Committees Invent? Datamation. (Görüş yazısı.)

### DG-24. Her Parça %99,9 Ayakta: Bütün Neden Daha Sık Çöküyor?

- **Köprü:** Parçaları ayırdın, her birini ayrı ayrı sağlamlaştırdın. Toplam kesinti neden arttı?
- **Açılış:** Sayfa otuz servise zorunlu olarak bağlı, her biri %99,9 ayakta. Ayda toplam ne kadar kesinti beklersin? Her servise bir yedek koymak bunu ne kadar düzeltir?
- **Cevap:** Bütün %97,0 ayakta kalır: ayda yaklaşık 21 saat. Tek servisin payı 43 dakikaydı. Yedek ancak arızalar bağımsızsa dokuz ekler; aynı yapılandırma, aynı hata ve aynı sertifika ikisini birlikte düşürür.
- **Sezgi nerede yanılır:** "Yedek ekledik, dokuz ekledik."
- **Karar ne zaman değişir:** Bağımlılık isteğe bağlı hâle gelirse (öneri servisi yoksa sayfa yine açılır) çarpımdan çıkar. Sistemi hücrelere bölmek arızayı azaltmaz, etkilenen müşteri sayısını azaltır.
- **Kavramlar:** zincirleme kullanılabilirlik; ortak nedenli arıza; etki alanı · **Geri çağırır:** 14, 16
- **Kendin dene:** Kendi sisteminin zorunlu bağımlılıklarını sayıp çarpımı yapmak; ikisini isteğe bağlı kılıp yeniden hesaplamak.
- **Kaynak:** ✓ Ford2010; ○ Gray1985; ✓ Treynor2017
  - ✓ **Ford2010:** Ford, D. ve ark. (2010). Availability in Globally Distributed Storage Systems. OSDI.
  - ○ **Gray1985:** Gray, J. (1985). Why Do Computers Stop and What Can Be Done About It? Tandem TR 85.7.
  - ✓ **Treynor2017:** Treynor, B. ve ark. (2017). The Calculus of Service Availability. ACM Queue.

## Faz 6. Kanıt ve Yarın

### DG-25. Kapsam %100, Testler Yeşil: Hata Nerede Saklanıyor?

- **Köprü:** Bütün parçalar ayakta, sonuç yanlış. Bunu hangi test yakalardı?
- **Açılış:** İndirim hesabının her satırı testte çalıştı, testler yeşil. Geriye hata kalabilir mi? Kaç örnek yazarsan için rahat eder?
- **Cevap:** Kalabilir: kapsam çalışan satırı sayar, sınanan durumu değil. Örnek test bir noktayı, özellik testi bir kuralı yüzlerce rastgele girdide sınar ve kuralı bozan en küçük girdiyi gösterir. Değişmez burada teste dönüşür.
- **Sezgi nerede yanılır:** Kapsam oranını doğruluk oranı sanmak.
- **Karar ne zaman değişir:** Doğru sonucu söyleyen bir kural yazamıyorsan (ekran görünümü) örnekle ve onayla gidilir. Saf hesapta özellik testi ucuz, dış sistemde pahalıdır.
- **Kavramlar:** özellik tabanlı test; karşı örneği küçültme; doğru cevabı kim biliyor sorusu (oracle) · **Geri çağırır:** 1
- **Kendin dene:** Tam kapsamlı ama hatalı bir işleve üç kural yazıp karşı örnek buldurmak.
- **Kaynak:** ✓ ClaessenHughes2000; ✓ InozemtsevaHolmes2014; ○ Barr2015
  - ✓ **ClaessenHughes2000:** Claessen, K., Hughes, J. (2000). QuickCheck: A Lightweight Tool for Random Testing of Haskell Programs. ICFP. doi:10.1145/351240.351266
  - ✓ **InozemtsevaHolmes2014:** Inozemtseva, L., Holmes, R. (2014). Coverage Is Not Strongly Correlated with Test Suite Effectiveness. ICSE. doi:10.1145/2568225.2568271
  - ○ **Barr2015:** Barr, E. ve ark. (2015). The Oracle Problem in Software Testing: A Survey. IEEE TSE.

### DG-26. Milyonda Bir Görülen Hatayı Bugün Bulabilir misin?

- **Köprü:** Kuralı rastgele girdilerle sınadın, temiz çıktı. Üretimdeki hata girdiye değil sıraya bağlıysa onu kim yakalar?
- **Açılış:** Hata milyonda bir, yalnız üç olay belirli bir sırayla gelince çıkıyor. Beş adımlı dört süreç kaç farklı sırayla iç içe geçebilir? Yük testi bunların ne kadarını görür?
- **Cevap:** Yaklaşık 11,7 milyar; üç süreçte 756.756. Yük testi hep benzer sıraları görür. Tasarımın küçük bir modeli yazılırsa bilgisayar bütün sıraları tarar ve kuralı bozan en kısa sırayı verir. Sayaç bilmecesinin cevabı da böyle doğrulandı.
- **Sezgi nerede yanılır:** "Yeterince yük verirsek yarış ortaya çıkar."
- **Karar ne zaman değişir:** Model kod değildir; kod modelden sapınca güvence biter, o zaman kodun kendisini denetimli zamanla koşturan benzetim gerekir. Basit kayıt ekranı için gereksiz, ödeme ve stok için ucuzdur.
- **Kavramlar:** model denetimi; durum patlaması; denetimli benzetim · **Geri çağırır:** 4, 11, 21
- **Kendin dene:** Giden kutusu akışını kısa bir modelle taratmak; bir adımı bozup aracın bulduğu sırayı okumak.
- **Kaynak:** ○ Newcombe2015; ○ LamportTLA
  - ○ **Newcombe2015:** Newcombe, C. ve ark. (2015). How Amazon Web Services Uses Formal Methods. CACM.
  - ○ **LamportTLA:** Lamport, L. (2002). Specifying Systems (TLA+).

### DG-27. Üç Ajan Yazdı, İkisi Aynı Cevabı Verdi: Çoğunluk Haklı mı?

- **Köprü:** Tasarım doğru, ama kodu artık sen yazmıyorsun. Yazanın yanılmadığını nereden bileceksin?
- **Açılış:** Kodu bir ajan saniyeler içinde yazıyor. Güvenmek için işi üç ayrı ajana verdin. İkisi aynı sonucu buldu, üçüncüsü başka. Çoğunluğa ne kadar güvenirsin?
- **Cevap:** Göründüğünden az. Bağımsız yazılan sürümlerin aynı zor girdilerde birlikte yanıldığı 1986'da deneyle gösterildi. 2025'te bir ölçümde, iki dil modeli birlikte yanıldığında aynı yanlışta buluşma oranı %60 çıktı. Güven, üretenden bağımsız bir denetimden gelir: değişmez, mutabakat, kanıt.
- **Sezgi nerede yanılır:** Uyuşmayı doğruluk sanmak; testi de aynı ajana yazdırıp yeşile güvenmek.
- **Karar ne zaman değişir:** Sonucu denetlemek üretmekten ucuzsa kimin ürettiği önemsizleşir. Gereksinim belirsizse yazma hızı, inceleme kuyruğuna dönüşür.
- **Kavramlar:** ortak kökenli hata; belirtim; üretme ile denetleme farkı · **Geri çağırır:** 24, 25
- **Kendin dene:** Bir iş kuralını ajana yazdırmadan önce beş kabul cümlesi ve bir mutabakat sorgusu yazmak.
- **Kaynak:** ✓ KnightLeveson1986; ✓ Kim2025
  - ✓ **KnightLeveson1986:** Knight, J., Leveson, N. (1986). An Experimental Evaluation of the Assumption of Independence in Multiversion Programming. IEEE TSE 12. doi:10.1109/TSE.1986.6312924
  - ✓ **Kim2025:** Kim, E. ve ark. (2025). Correlated Errors in Large Language Models. ICML, PMLR 267, 30038-30066. (%60, tek bir liderlik tablosu verisi için.)

### DG-28. Doğruluğu Kanıtlanmış Programda Hata Bulunabilir mi?

- **Köprü:** Güven bağımsız denetimden geliyorsa, denetimi de makineye verebilir miyiz?
- **Açılış:** Bir C derleyicisinin doğruluğu matematikle kanıtlandı. Araştırmacılar onu rastgele üretilmiş programlarla uzun süre sınadı. Hata buldular mı? Bulduysalar nerede?
- **Cevap:** Buldular, ama kanıtın kapsamadığı parçalarda; kanıtlanan bölümde bulamadılar. Kanıt "kod belirtime uyar" der. Belirtimin istediğin şey olduğunu ve altındaki varsayımların tuttuğunu söylemez.
- **Sezgi nerede yanılır:** "Kanıtlandıysa hatasızdır" ve tersi, "kanıt kâğıt üstündedir".
- **Karar ne zaman değişir:** Küçük, yavaş değişen ve hatası pahalı çekirdekte kanıt karşılığını verir; her hafta değişen iş kuralında vermez. Yapay zekâ kanıt yazma bedelini düşürüyor; belirtimi kimin yazacağı sorusu kalıyor (öngörü, durum tablosuna bak).
- **Kavramlar:** belirtim; güvenilen taban; kanıtın kapsamı · **Geri çağırır:** 26, 27
- **Kendin dene:** On satırlık bir işleve önce zayıf, sonra doğru belirtim yazıp denetleyicinin ikisini de kabul ettiğini görmek.
- **Kaynak:** ✓ Leroy2009; ✓ Yang2011; ✓ Klein2010; ✓ Vericoding2025; ✓ Vero2026; ○ Fonseca2017
  - ✓ **Leroy2009:** Leroy, X. (2009). Formal Verification of a Realistic Compiler. CACM 52. doi:10.1145/1538788.1538814
  - ✓ **Yang2011:** Yang, X. ve ark. (2011). Finding and Understanding Bugs in C Compilers. PLDI. doi:10.1145/1993316.1993532. CompCert'in kanıtlanmış bölümünde hata bulunamadığını ayrıca arXiv:2003.06458 ve arXiv:2201.10280 aktarıyor.
  - ✓ **Klein2010:** Klein, G. ve ark. (2010). seL4: Formal Verification of an Operating-System Kernel. CACM 53. doi:10.1145/1743546.1743574
  - ✓ **Vericoding2025:** A benchmark for vericoding: formally verified program synthesis. arXiv:2509.22908 (ön baskı).
  - ✓ **Vero2026:** Vero: Can AI Agents Build Formally Verified Software Repositories? arXiv:2608.13522 (ön baskı).
  - ○ **Fonseca2017:** Fonseca, P. ve ark. (2017). An Empirical Study on the Correctness of Formally Verified Distributed Systems. EuroSys.

### DG-29. Varsayımlar Değişince Hangi Söz Ayakta Kalır?

- **Köprü:** Kanıt da varsayımları kadar sağlam. Varsayımlar değişirse?
- **Açılış:** Bugünkü sistemler üç varsayıma yaslanıyor: bellek elektrikle silinir, makineler yakındır, isteği bir insan başlatır. Şimdi bellek silinmiyor, makineler dakikalarca uzak, isteği, her seferinde başka karar verebilen bir ajan başlatıyor. Hangi söz önce bozulur?
- **Cevap:** Kesişim, kesinleştirme noktası ve "cevap yoksa bilmiyorsun" ilkeleri kalır; onlar ürüne değil bilgiye dayanır. Bedelleri değişir: silinmeyen bellekte yarım kalan yazma da silinmez; uzak makinede uzlaşma ışık hızını bekler; ajan aynı niyeti iki farklı istekle gönderebildiği için niyet kimliği ajandan önce, süreçte kurulmalıdır.
- **Sezgi nerede yanılır:** Yeni teknolojinin eski arızayı kaldırdığını sanmak; arızanın yer değiştirdiğini görmemek.
- **Karar ne zaman değişir:** İsteği yine insan onaylıyorsa kimlik onay anında kurulur, ajan yalnız taşır. Uzak taraf ortak kararı bekleyemiyorsa karar önceden paylaştırılır. Her ilkenin yanına onu geçersiz kılacak gözlem yazılır; kanıtlanmış sonuç, ölçüm ve öngörü ayrı sütunda durur.
- **Kavramlar:** varsayım listesi; yer değiştiren arıza; niyet kimliğinin sahibi · **Geri çağırır:** 3, 9, 10, 16
- **Kendin dene:** Kendi sürecinde isteği ajan başlatsa hangi üç değişmezin korumasız kalacağını yazmak.
- **Kaynak:** ✓ FLP1985; ✓ GilbertLynch2002; ○ Kleppmann2019
  - ✓ **FLP1985:** Fischer, M., Lynch, N., Paterson, M. (1985). Impossibility of Distributed Consensus with One Faulty Process. JACM 32(2). doi:10.1145/3149.214121
  - ✓ **GilbertLynch2002:** Gilbert, S., Lynch, N. (2002). Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services. SIGACT News 33(2). doi:10.1145/564585.564601
  - ○ **Kleppmann2019:** Kleppmann, M. ve ark. (2019). Local-First Software: You Own Your Data, in Spite of the Cloud. Onward!

## Faz 7. Sınav

### DG-30. Sınav: Hiç Görmediğin Bir Süreçte Sözü Korumak

**Sınav problemi, yazı yayımlanana kadar hiçbir kayda yazılmaz.** Burada yalnız şartname durur.

- **Köprü:** Söz föyün hazır. Tanımadığın bir süreçte işe yarıyor mu?
- **Okurdan istenen:** Değişmez, onu bozan üç senaryo (arıza, yarış, sürüm değişikliği), koruma ve bedeli, kanıt planı.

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
| DG-04 | Bütün serpiştirmelerin taranması, n = 2-20 | En az değer hep 2 |
| DG-05 | PostgreSQL, iki oturum, oku-sonra-yaz | READ COMMITTED: iki onay da geçti, tabloda 70. REPEATABLE READ: biri hata aldı. Tek koşullu UPDATE: yalnız biri geçti |
| DG-06 | PostgreSQL, nöbet örneği | READ COMMITTED ve REPEATABLE READ: nöbette 0. SERIALIZABLE: biri geri çevrildi, nöbette 1 |
| DG-08 | C, iki çekirdek, 3 milyon tur | Bariyersiz 74 kez r1=r2=0; bariyerli 0 |
| DG-21 | Dört kod sürümünün ikili birleşimlerinin taranması | Yalnız komşu çiftler güvenli; geri doldurma yapılmazsa ikinci geçiş de hatalı |

Yalnız hesapla denetlenenler: DG-07, DG-12, DG-16, DG-24, DG-26.

## Durum tablosu

Geleceğe uzanan teknolojiler. Yazı üretilirken satır yeniden doğrulanır ve tarih değişir. "Aranmadı" yazan
satırdan iddia kurulmaz.

| Teknoloji | Yazı | Değişen varsayım | Yerinde kalan ilke | Yeni bedel | Durum, 23 Aralık 2026 | Tür |
|---|---|---|---|---|---|---|
| Kanıt yazan yapay zekâ | DG-28 | Kanıt yazmak pahalıdır | Kanıt ancak belirtim kadar iyidir | Belirtimi yazmak ve bakımını yapmak | Hazır modellerde başarı Lean %27, Verus %44, Dafny %82 (Vericoding2025). Depo ölçeğinde tek tek belirtimlerin %87,3'ü geçiyor; başarısızlık modüller arası değişmezlerde toplanıyor (Vero2026) | Ölçülmüş, ön baskı |
| Kendi adına işlem yapan ajan | DG-29, KY-20 | İstemci aynı niyeti aynı istekle yineler | Niyet kimliği, geri dönülmez adım, denetim | Denetim, kota, yetki sınırı | Aranmadı | Öngörü |
| Silinmeyen bellek | DG-29 | Elektrik gidince bellek boşalır | Kesinleştirme noktası | Sıralı ve kalıcı yazmanın denetimi | Aranmadı; ticari ürünlerin akıbeti dahil | Doğrulanacak |
| Çok uzak makineler | DG-29 | Makineler birbirine yakındır | Işık hızı alt sınırı; çoğunlukların kesişimi | Uzlaşmayı beklemek dakikalara çıkar | Bilinen fiziğin sonucu; bir sistem örneği aranmadı | Kanıtlanmış |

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
| Soyutlama ve uçtan uca |  | 11: yineleme | 23: katmanın primi |
| Üretilen kod |  | 27, 28: neye göre güvenilir | 16: gerçekten hızlandırıyor mu |

Komşu yayımlanmış konular: AI serisinde GPU, çatı çizgisi, istatistiksel test ve bilgi kuramı; Boğaziçi serisinde bellek hiyerarşisi, kilitler, yalıtım düzeyleri ve NP-tamlık; Güven Sınırı'nda hata yolları ve kriptografik kararlar. Yazmadan önce ilgili yazının kapsamına bak: metin ve örnek yinelenmez, gönderme de yapılmaz.

## Değişiklik kaydı

Henüz yok.
