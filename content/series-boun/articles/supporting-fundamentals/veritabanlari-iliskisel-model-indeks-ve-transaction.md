---
article_id: article_c7710554-6339-4421-93a4-575e15abc1bb
title: "Veritabanları: İlişkisel Model, İndeks ve Transaction"
slug: veritabanlari-iliskisel-model-indeks-ve-transaction
category: supporting-fundamentals
level: advanced
reading_order: 39
summary: "Aynı indeks bir müşterinin siparişlerini hemen bulur, başka bir müşteride tablonun tamamını okutur. Bir indeksin ne zaman kazandırdığını blok sayarak, aynı anda çalışan transaction'ların sonucuna ne zaman güvenebileceğini iki banka hesabı üzerinden araştırır."
tags:
  - veritabani
  - iliskisel-model
  - b-agaci-indeks
  - transaction
  - yalitim-duzeyi
content_hash: sha256:eed4ddb6ec6e61464b0a46e44e45960c84039b8f2010942352df3e0ae79ff02e
classification_version: 1
classification_batch: 12
revised_at: "2026-12-24"
revision_note: "Yüzde 2,5 indekslerin genel eşiği değildir; satır boyuna ve dağınık okumanın fiyatına bağlıdır. Toptancı örneğinde hata eski istatistikten değil, eşit dağılım varsayımından doğar."
---
## Bütün mekanizmaların buluştuğu yer

Bir sipariş tablosunda iki müşterinin siparişlerini arıyorsun. Sorgu aynı, indeks aynı, yalnız müşteri numarası farklı; yine de birinde indeksi izlemek, tabloyu baştan sona okumaktan pahalıya çıkıyor. Sorguyu yazarken bu farkı düşünmezsin; düşünmek veritabanının işidir.

Veritabanı sana iki söz verir. Birincisi: ne istediğini söyle, nasıl bulunacağını ben seçerim. İkincisi: hangi adımların birlikte olacağını söyle, yarıda kalmasını ve aynı anda çalışan başkalarını ben üstlenirim. İki sözün de bir bedeli ve tutmadığı bir yer var. Veritabanı sınavın konu listesinde yer almaz, ama bu iki söz listedeki konulara dayanır: bağıntı ayrık yapılardan, blok okuması veri yapılarından, kilit ve kilitlenme işletim sistemlerinden, dağılım varsayımı olasılıktan gelir.

## Tablo aslında bir bağıntıdır

Kümeler, fonksiyonlar ve bağıntılar makalesindeki ikili bağıntı, iki kümenin çarpımının bir alt kümesiydi. Tablo aynı tanımı n sütuna taşır: S₁, S₂, …, S_n kümeleri üzerindeki bir **bağıntı (relation)**, S₁ × S₂ × … × S_n çarpımının bir alt kümesidir. "İlişkisel model" adındaki ilişki, bu bağıntının kendisidir. Bir siparişin satırı (17, 4217, 250) ise bu üçlü, sipariş_no × müşteri × tutar çarpımının bir elemanıdır; tablo da böyle üçlülerin kümesidir. Satıra **n-li (tuple)**, bir sütunun alabileceği değerlerin kümesine **değer alanı (domain)**, sütun sayısına **derece (degree)** denir.

Küme olmanın iki sonucu var: aynı satır iki kez bulunmaz ve satırların sırası bir anlam taşımaz. İkincisi sistemi serbest bırakır; satırları diske istediği düzende yazabilir. SQL'in tablosu bu tanımdan gevşektir: anahtar tanımlamazsan aynı satırı iki kez tutmana izin verir.

Satırları birbirinden ayıran, anahtardır. Bir satırı tek başına belirleyen sütun kümesine **süper anahtar (superkey)** denir. İçinden hiçbir sütun atılamıyorsa **anahtar adayıdır (candidate key)**; adaylardan biri seçilir ve **birincil anahtar (primary key)** olur. Çalışanlar tablosunda (sicil_no, ad) süper anahtardır ama aday değildir, çünkü `ad` fazladır. **Yabancı anahtar (foreign key)** ise bir satırın birincil anahtarını başka bir satırda taşıyan sütundur. Siparişteki müşteri numarası, müşteriler tablosundaki bir satırı gösterir; çalışandaki `yönetici_no`, aynı tablodaki başka bir çalışanı gösterebilir.

Şimdi bir sorgu yaz:

```sql
SELECT * FROM sipariş WHERE müşteri = 4217
```

Bu satırda ne dosya adı var ne indeks ne de okuma sırası. Codd modeli 1970'te önerirken, o günkü programları depolama biçimine bağlayan üç şeyi kaldırmak istiyordu. **Sıralama bağımlılığında** program, kayıtların diskteki sırasına güvenir. **İndeksleme bağımlılığında** hangi indekslerin bulunduğunu bilmek zorundadır. **Erişim yolu bağımlılığında** veriye hangi bağları izleyerek ulaşacağını kodunda taşır. Yukarıdaki sorguda üçü de yok: satırları başka bir sırayla yaz, indeksi sil, sorgu yine aynı satırları getirir; yalnız süresi değişir. Buna **veri bağımsızlığı (data independence)** denir. Sorgu ne istediğini söyler, nasıl bulunacağını söylemez.

## Normal biçim: neden bölüyoruz

Bağıntının her hücresinde tek bir değer durur. Çalışan satırının içinde bir iş geçmişi listesi varsa listeyi ayrı bir tabloya çıkarır, ait olduğu çalışanın anahtarını da yanına yazarsın:

```
çalışan      (sicil_no, ad, doğum_tarihi)    anahtar: sicil_no
iş_geçmişi   (sicil_no, iş_tarihi, unvan)    anahtar: sicil_no, iş_tarihi
```

Tabloyu böyle kurallara göre bölmeye **normalleştirme (normalization)** denir. Hücreleri bölünmez değerler taşıyan tablo **birinci normal biçimdedir (first normal form, 1NF)**. Bu biçim listeleri kaldırır, tekrarı kaldırmaz.

Öğretim üyelerini bölümleriyle birlikte tek tabloda tut: `öğretim_üyesi_bölüm(sicil_no, ad, maaş, bölüm_adı, bina, bütçe)`. Anahtar `sicil_no`. Ama bölümün adı, binasını ve bütçesini tek başına belirler: `bölüm_adı → bina, bütçe`. Böyle bir kurala **işlevsel bağımlılık (functional dependency)** denir: iki satır sol taraftaki sütunlarda aynıysa sağ taraftakilerde de aynı olmak zorundadır. Bölümde kırk öğretim üyesi varsa bütçe kırk kez yazılır ve kopyaların aynı kalmasını tabloda hiçbir şey zorlamaz. Üç sorun çıkar:

- **Güncelleme anomalisi (update anomaly):** bütçeyi değiştiren program otuz dokuz satıra uğrayıp birini unutursa tablo kendisiyle çelişir.
- **Ekleme anomalisi (insertion anomaly):** henüz öğretim üyesi olmayan bir bölüm yazılamaz, çünkü birincil anahtar olan `sicil_no` boş kalamaz.
- **Silme anomalisi (deletion anomaly):** bölümün son öğretim üyesi silinince bütçesi de silinir.

Çözüm, bağımlılığı kendi tablosuna taşımaktır: `öğretim_üyesi(sicil_no, ad, maaş, bölüm_adı)` ve `bölüm(bölüm_adı, bina, bütçe)`. Bütçe artık bir kez yazılır. Bölmek bilgi de kaybettirmez: iki tabloyu bağlayan `bölüm_adı` ikinci tablonun anahtarıdır, bu yüzden birleştirirken her öğretim üyesi tam bir bölüm satırıyla eşleşir. Bağlayan sütun iki tarafta da anahtar değilse bu güvence kalkar. Aynı adı taşıyan iki kişi varken tabloyu `ad` üzerinden bölersen, birleştirdiğinde her birinin satırı ötekinin bilgileriyle de eşleşir; iki kişiden dört satır çıkar ve ikisi uydurmadır.

Bölmeyi ne zaman bırakacağını **Boyce–Codd normal biçimi (Boyce–Codd normal form, BCNF)** söyler: her işlevsel bağımlılığın sol tarafı bir süper anahtar olmalıdır. (`ad, maaş → ad` gibi, sağı zaten solunda bulunan bağımlılıklar sayılmaz.) Nedeni kısa: süper anahtarın aynı değeri iki satırda bulunamaz, öyleyse ona bağlı bilgi de ikinci kez yazılamaz.

Bazen bu kurala uymanın bedeli vardır. `danışman(öğrenci, hoca, bölüm)` tablosunda her hoca tek bir bölümdedir (`hoca → bölüm`) ve öğrencinin her bölümde tek danışmanı olur (`öğrenci, bölüm → hoca`). `hoca` süper anahtar olmadığı için bölümü her öğrencisinde yinelenir, BCNF bozulur. Tabloyu hoca–bölüm ve öğrenci–hoca diye ayırırsan tekrar biter, ama ikinci kural iki tabloya dağılır ve tek tabloya bakarak denetlenemez. **Üçüncü normal biçim (third normal form, 3NF)** burada bölmeyi zorunlu tutmaz: sağdaki sütun bir anahtar adayının parçasıysa bağımlılığa izin verir ve bu kadar tekrara razı olur.

## İndeks tam olarak nedir

**İndeks (index)**, tablonun yanında duran ayrı bir yapıdır ve bir değerden, o değeri taşıyan satırların yerine götürür. Tablodaki veriyi değiştirmez, ona giden yeni bir **erişim yolu (access path)** açar. Bedeli yazarken ödenir: her ekleme, her silme ve indeksteki sütunda her değişiklik indekse de yazılır. İndeks ayrıca yer kaplar. Bu yüzden her sütuna bir indeks koymak bedava bir önlem sayılmaz.

Dengeli arama makalesi indekslerin neden B-ağacıyla kurulduğunu göstermişti: düğüm bir bloğu doldurur, kök dışındaki her iç düğümün en az yüz çocuğu varsa bir milyar anahtarda arama otuz yerine beş blok okur. Veritabanlarında kullanılan biçim bunun bir varyantıdır. Farkı görmek için tek bir anahtar yerine bir aralık iste: 22 ile 61 arasındaki bütün anahtarlar.

22'yi bulduktan sonra sırayla ilerlemen gerekir. Düz B-ağacında anahtarların bir kısmı üst düğümlerde durur; sıradaki anahtar bazen aynı yaprakta, bazen birkaç kat yukarıdadır. Yaprakları birbirine bağlasan da üstte kalan anahtarlar zincirde eksik olur. **B+-ağacı (B+-tree)** bu yüzden iki şeyi birlikte yapar. Önce bütün anahtarları yapraklara indirir; üst düğümler yalnız yol gösterir ve içlerindeki değerin gerçek bir anahtar olması bile gerekmez. Sonra yaprakları soldan sağa bağlar; bu zincire **sıra kümesi (sequence set)** denir. Şekil 1'de köke bir kez iner, 22'nin yaprağından sağa yürür ve üç yaprakta altı anahtarı toplarsın.

![Üç seviyeli B+-ağacı ve altında tablo blokları. Kökte 55, altında 25 ve 80 var; 25 yapraklarda bulunmayan bir ayraç. Yapraklar soldan sağa 12, 15, 22; 28, 33, 40; 55, 61, 68; 80, 88, 92. Kalın çizgi kökten 25 üzerinden ilk yaprağa iniyor, sonra oklarla ikinci ve üçüncü yaprağa geçiyor; 22'den 61'e kadar altı anahtar koyu yazılmış. İkinci yaprağın üç anahtarından üç ayrı kesik çizgi çıkıyor: 28 blok 214'e, 33 blok 7'ye, 40 blok 991'e gidiyor. Altta iki not: köke bir kez inilir, üç yaprak okunur; komşu anahtarların satırları ayrı bloklarda olabilir, bu yüzden her satır ayrı bir okuma ister.](assets/b-arti-agaci-indeks.svg "Şekil 1 — B+-ağacında 22 ile 61 arasını okumak: köke bir iniş, sonra yapraklar boyunca yürüyüş")

Kazancı doğru yerde ara. Tek bir "sıradaki anahtar" adımı düz B-ağacında en kötü durumda ağacın yüksekliği kadar okuma isteyebilir, B+-ağacında en fazla bir okuma ister. Uzun bir taramada ise toplam neredeyse aynıdır; düz ağaç da kökten inen yolu bellekte tutarsa her düğümü bir kez okur. B+-ağacı yolu tutmak zorunda kalmaz. Üst düğümlerinde satır yeri taşımadığı için bloğa daha çok ayraç sığdırır ve daha geniş dallanır. Yalnız eşitlik arıyorsan hash tablosuyla kurulan bir indeks de iş görür. Aralık isteyince yaramaz, çünkü hash anahtarları bilerek dağıtır ve sıralarını korumaz.

Anahtarı bulmak işin bir yarısıdır; öbür yarısı satırlara gitmektir. Orada belirleyici soru, eşleşen satırların diskte yan yana mı yoksa dağınık mı durduğudur. **Kümelenmiş indekste (clustered index)** tablo, indeksin sırasında yazılmıştır ve eşleşen satırlar yan yanadır. **Kümelenmemiş indekste (non-clustered index)** tablonun kendi düzeni vardır; komşu anahtarların satırları, Şekil 1'deki gibi, ayrı bloklarda olabilir. Tablo tek bir sırada durabildiği için en çok bir kümelenmiş indeksi olur.

İndeksin adından çok bu düzene bak. Siparişler geldikçe tablonun sonuna yazılıyorsa tarih indeksi, adı kümelenmemiş olsa da kümelenmiş gibi davranır: aynı haftanın siparişleri zaten yan yanadır. Müşteri numarası indeksinde böyle bir şans yoktur; bir müşterinin siparişleri yıllara yayılır.

## İndeks her zaman hızlandırır mı

Sorgu nasıl bulunacağını söylemediği için yolu sistem seçer. Seçen parçaya **iyileştirici (query optimizer)** denir: olası yolların maliyetini kestirir ve en ucuz görüneni çalıştırır. Disk üstündeki bir tabloda maliyetin büyük kısmı okunan bloklardır.

Sipariş tablosunda bir milyon satır olsun, satır 100 bayt, blok 4 KB. Bir bloğa 40 satır sığar, tablo **25.000 blok** tutar. İndeks girdisi 16 bayt ise bir bloğa 256 girdi sığar; dolu sayfalarla yapraklar 3.907 blok, üstündeki kat 16 blok, kök 1 bloktur, yani ağaç üç seviyelidir. Hesabı kendim yapıyorum ve üç şeyi sadeleştiriyorum:

- Eşleşen her satır için ayrı bir blok okunuyor, okunan blok bellekte tutulmuyor.
- Dağınık okuma ile art arda okuma aynı fiyatta.
- Eşleşmeler birden çok yaprağa yayılınca gereken ek yaprak okumaları sayılmıyor (200.000 eşleşmede yaklaşık 780 blok).

| Erişim yolu | Blok okuma maliyeti | k = 10 eşleşme | k = 200.000 eşleşme |
|---|---|---|---|
| Tam tarama | 25.000 | 25.000 | 25.000 |
| Kümelenmemiş indeks | 3 + k | 13 | 200.003 |
| Kümelenmiş indeks | 3 + ⌈k / 40⌉ | 4 | 5.003 |

Eşiğin nereden geldiğini harflerle gör. Tabloda N satır, blokta b satır varsa tam tarama N/b blok okur. Dağınık satırlara giden indeks, k satır için yaklaşık k blok okur. İkisi k = N/b olunca eşitlenir; pay olarak yazarsan k/N = 1/b. Sözle söylersen: tam tarama her okumada 40 satır getirir, indeks bir satır. Öyleyse indeks ancak 40 satırda birden azı aranıyorsa kazanır. Bu tabloda eşik yaklaşık **25.000 satır**, yani **yüzde 2,5**. Sayı indekslerin genel kuralı değildir, satır boyundan çıkar. Satır 400 bayt olsaydı bloğa on satır sığar, eşik yüzde 10'a yükselirdi.

Kümelenmiş indekste kırk satır tek bir okumayla gelir. `3 + k/40 = 25.000` eşitliği yaklaşık 999.880 satır verir, yani eşik pratikte **yüzde 100'e** çıkar. Aynı sorgu, aynı indeks, yalnızca fiziksel sıralama farklı.

Şekil 2'de yatay doğru, aranan satır sayısından etkilenmez; indeksin doğrusu her satırla yükselir. Karar ikisinin kesiştiği yerde değişir ve doğru dikleştikçe bu nokta sola kayar.

![Çizgi grafiği. Yatay eksen eşleşen satır sayısı, sıfırdan 50.000'e; dikey eksen maliyet, art arda okunan blok cinsinden, sıfırdan 50.000'e. Tam tarama 25.000 hizasında yatay bir doğru. Kümelenmemiş indeksin düzgün yükselen doğrusu onu 25.000 satırda, yani tablonun yüzde 2,5'inde kesiyor. Kesik çizgili daha dik bir doğru, dağınık okumanın dört kat pahalı olduğu durumu gösteriyor; tam taramayı yaklaşık 6.250 satırda, yüzde 0,6'da kesiyor. Kümelenmiş indeksin doğrusu neredeyse yatay kalıyor; onun eşiği yüzde 100'e yakın. Altta not: eşiği, bir bloğa kaç satır sığdığı ve dağınık okumanın fiyatı belirler; tablo bir milyon satır, blokta 40 satır.](assets/erisim-yolu-maliyeti.svg "Şekil 2 — Tam tarama ile indeksin maliyeti: eşik, iki doğrunun kesiştiği yer")

Sadeleştirmeleri tek tek kaldırınca eşik yer değiştirir:

- **Dağınık okuma pahalıysa düşer.** Dağınık bir blok, art arda okunandan r kat pahalıysa eşik 1/(40r) olur. PostgreSQL'in varsayılan ayarı bu oranı 4 alır; eşik yüzde 0,6'ya iner. Kafanın her okumada yer değiştirdiği dönen diskte oran çok daha büyük, eşik çok daha küçüktür.
- **Okunan bloklar bellekte kalıyorsa yükselir.** Diskten gelen blokların tutulduğu yere **tampon havuzu (buffer pool)** denir. Rastgele dağılmış 25.000 eşleşme aslında 15.900 kadar ayrı bloğa düşer; gerisi, daha önce okunmuş bloklara dönüştür. Hepsi bellekte kalabilseydi eşik, yaprak okumaları da sayılınca, yüzde 10 dolayına çıkardı. Tablonun tamamı baştan bellekteyse blok saymak anlamını yitirir; maliyeti o zaman işlenen satırlar belirler.
- **İstenen her şey indeksin içindeyse kalkar.** Müşteri başına sipariş sayısını bulmak için satırlara gitmen gerekmez; 3.907 yaprağı okursun ve bütün satırları saydığın hâlde 25.000 bloktan ucuza gelir. Sorgunun istediği bütün sütunları taşıyan indekse **kapsayan indeks (covering index)** denir. PostgreSQL yakında değişmiş sayfalar için yine tabloya bakabilir; o zaman kazanç azalır.

Peki sistem k'yı nereden biliyor? Bilmiyor, **kestiriyor**. Bir koşulun satırların ne kadarını tutacağına dair kestirime **seçicilik çarpanı (selectivity factor)** denir. IBM'in System R'ı (1979), indeksi olan bir sütunda `sütun = değer` koşulu için bu payı, indeksteki farklı değer sayısının tersi alıyordu. Bu bir olasılık iddiasıdır ve bir dağılım varsayımı taşır: satırlar değerlere eşit dağılmıştır.

Sipariş tablosunda 100.000 farklı müşteri varsa herkese 10 satır düşer. 4217 numaralı müşteri için bu doğrudur ve indeks 13 blokla işi bitirir. Ama siparişlerin 300.000'i tek bir toptancınınsa sistem onun için de 10 satır bekler ve yine indeksi seçer. Toptancının satırları tablonun bütün bloklarına dağılmıştır. İndeks satırları tablo sırasıyla verip her bloğu bir kez okutsa bile kökten iniş 3, kalan yapraklar 1.171 (300.000 / 256, ilki inişte sayıldı), tablo 25.000 blok, toplam 26.174 okuma eder; tam taramayı geçemez. Satırlar karışık sırayla gelir ve hiçbir blok bellekte kalmazsa bedel **300.003** bloğa, tam taramanın on iki katına çıkar.

İstatistiği yenilemek bu hatayı düzeltmez. 100.000 farklı müşteri olduğu bilgisi zaten doğruydu; yanlış olan, siparişlerin onlara eşit dağıldığını varsaymaktı. Bu yüzden birçok sistem en sık geçen değerleri paylarıyla birlikte ayrıca tutar. PostgreSQL böyle bir liste tutar ve toptancıyı orada görürse payını doğru bilir. Birbirine bağlı iki koşul ise orada da yanıltabilir: şehrin payı ile posta kodunun payını bağımsız sayıp çarpan sistem, gelecek olandan çok daha az satır bekler.

Sonucun sıralı istenmesi de indeksi çekici gösterir, çünkü yapraklar sırayı hazır verir. Ama satırlar dağınıksa bütün tabloyu müşteri sırasıyla gezmek satır başına bir blok, yani yaklaşık bir milyon okuma ister. Sıralama algoritmaları makalesindeki **dış sıralama (external sort)** çok daha ucuzdur. 256 blokluk bellekle tabloyu 256'şar blokluk parçalar hâlinde oku, her parçayı bellekte sırala, geri yaz: 25.000 / 256 yukarı yuvarlanınca **98 parça** eder. Sonra her parçadan bir blok bellekte dursun ve 98 parçayı tek geçişte birleştir. Çıktıya bir blok ayırınca 255 parçaya kadar yer vardır; daha fazlası bir geçiş daha isterdi. Her geçiş tabloyu bir kez okur, bir kez yazar. İki geçiş 2 × 2 × 25.000 = **100.000** blok giriş/çıkışıdır.

## Transaction: sözleşme hukukundan gelen kavram

A hesabından B hesabına 100 lira gönderiyorsun. Veritabanı için bu iki yazmadır: A'dan düş, B'ye ekle. Birincisi olur, ikincisi olmazsa 100 lira kaybolur. Birlikte olması gereken adımları tek birim yapan şeye **transaction** denir. ("İşlem" tek bir okuma ya da yazmayı da anlattığı için sözcüğü çevirmiyorum.) Veritabanının ikinci sözü budur: sen birimin nerede başlayıp nerede bittiğini söylersin, bütünlüğünü o korur.

Her transaction iki sonuçtan biriyle biter: **kesinleşir (commit)** ya da **geri alınır (abort)**. Geri alınanın izi kalmamalıdır; tanım gereği etkilerini başka hiçbir transaction görmemiş olmalıdır. Kesinleşen ise silinmez. Jim Gray bunu sözleşme hukukuna benzetir: imzalanmış bir anlaşma yok sayılamaz, yanlışsa yeni bir anlaşmayla düzeltilir. Yanlış kişiye giden 100 lira da yeni bir transaction'la geri gönderilir.

Bu birimden beklenen dört özelliğe, İngilizce baş harfleriyle, **ACID** denir. Kısaltmayı 1983'te Haerder ve Reuter koydu. Dördü ayrı sorulara bakar:

- **Atomiklik (atomicity)** yarım kalan işle ilgilenir. Makine çökse de, bakiye yetmediği için iş iptal edilse de adımların ya hepsi olur ya hiçbiri.
- **Tutarlılık (consistency)** kuralla ilgilenir: transaction, "havalede toplam para değişmez" gibi kurallara uyan bir durumdan yine uyan bir duruma götürür. Bunun büyük kısmı programcıya kalır. A'dan düşüp B'ye eklemeyi unutan kodu sistem kurtaramaz.
- **Yalıtım (isolation)** aynı anda çalışmayla ilgilenir: transaction'lar birbirinin ara durumunu görmez.
- **Dayanıklılık (durability)** çökmeyle ilgilenir: kesinleşen iş kaybolmaz.

Atomikliği ve dayanıklılığı aynı araç taşıyabilir. Dosya sistemleri makalesindeki gibi, işletim sistemi yazmayı saniyelerce bellekte bekletebilir; veritabanı bu yüzden verinin diske indiğini `fsync()` çağrısıyla kendisi sağlar. Ama değişen her sayfayı ayrı ayrı indirmek yerine **önden yazmalı günlük (write-ahead log)** tutar. Değişiklik, tablodaki sayfaya inmeden önce eski ve yeni değeriyle bir günlüğün sonuna yazılır. Kesinleşme kaydı da günlüğe girip diske inince iş kesinleşmiş sayılır.

Havaleye dön: A'dan 100 lira düştü, B'ye eklenmeden makine kapandı. Açılışta sistem günlüğe bakar. Kesinleşme kaydı yoksa A'nın eski değerini geri yazar. Kayıt varsa tabloya inememiş değişiklikleri günlükten yeniden uygular. İki durumda da havalenin yarısı ortada kalmaz.

Günlük ucuzdur, çünkü on dağınık sayfaya on ayrı gidiş yerine günlüğün sonuna tek gidiş yeter. Dosya sistemleri makalesindeki diskte bu, 60 ms'ye karşı yaklaşık 6 ms demektir. Aynı anda biten birçok transaction o tek gidişi paylaşabilir.

## Yalıtım düzeyleri ve dikkatli okunması gereken tablo

Birçok transaction aynı anda çalışırken çıkan sonuca ne zaman doğru dersin? Sistem senin kuralını bilmez. Ama şunu bilir: her transaction tek başına çalıştığında kuralı koruyorsa, art arda çalıştıklarında da kural korunur. Doğruluk makalesindeki döngü değişmezi gibi, her adım koruyorsa bütün zincir korur. Öyleyse adımları birbirine karışmış bir çalışma, transaction'ları **herhangi bir sırayla** teker teker çalıştırınca çıkabilecek bir sonuç veriyorsa kural yine korunmuştur. Sonuca, her birinin okuduğu değerler de girer. Bu ölçüte **sıralanabilirlik (serializability)** denir. "Kötü bir şey asla olmaz" biçiminde yazıldığı için bir güvenlik özelliğidir. Kuralı tek başına bozan bir transaction'ı ise kurtarmaz.

Sıralanabilirliği kilitle sağlarken okuduğunu sonuna kadar kilitleyen, yazmak isteyeni bekletir. SQL standardı bu yüzden daha az bekleten **yalıtım düzeyleri (isolation levels)** de tanımlar ve onları yasakladıkları olgularla ayırır:

- **Kirli okuma (dirty read):** bir transaction bir veriyi değiştirir, ikincisi bu değeri kesinleşmeden okur; birincisi geri alınırsa ikincisi hiç var olmamış bir değer okumuştur.
- **Yinelenemez okuma (non-repeatable read):** bir transaction bir veriyi okur, ikincisi onu değiştirip kesinleşir; birincisi yeniden okuduğunda başka bir değer görür ya da verinin silindiğini fark eder.
- **Hayalet (phantom):** bir transaction bir koşulu sağlayan satır kümesini okur, ikincisi o koşulu sağlayan yeni satırlar ekler; birincisi aynı koşulu yeniden çalıştırdığında farklı bir küme görür.

Hayalet, yinelenemez okumadan şu yüzden ayrı durur: "Bu gece kaç nöbetçi var?" diye sorduğunda gördüğün satırları kilitleyebilirsin, henüz eklenmemiş nöbetçinin satırını kilitleyemezsin. Koşulun kendisini kilitlemek gerekir. İndeks bunu kolaylaştırır; yapraklar sıralı olduğu için iki komşu anahtarın arasını kilitlemek, araya yeni satır girmesini önler.

| Yalıtım düzeyi | Kirli okuma | Yinelenemez okuma | Hayalet |
|---|---|---|---|
| READ UNCOMMITTED | mümkün | mümkün | mümkün |
| READ COMMITTED | yasak | mümkün | mümkün |
| REPEATABLE READ | yasak | yasak | mümkün |
| En üst düzey | yasak | yasak | yasak |

Aralık 2026 itibarıyla PostgreSQL, Oracle ve SQL Server'da düzey seçmezsen READ COMMITTED çalışır. REPEATABLE READ adı da yanıltıcıdır: hayalete izin verdiği için okumalar aslında yinelenebilir **değildir**. Üstelik sistemler adları kendilerine göre doldurur; PostgreSQL'in aynı adlı düzeyi hayaleti de engeller.

Asıl tuzak son satırdadır: **üç olguyu birden yasaklamak sıralanabilirliği vermez.** Standart, SERIALIZABLE düzeyi için bu üçüne ek olarak tam sıralanabilir yürütme şartı koyar. Berenson ve arkadaşları 1995'te, yalnız üç olguyu yasaklayan satıra bu yüzden "ANOMALY SERIALIZABLE" adını verdi.

Bir müşterinin x ve y adlı iki hesabı var, ikisinde de 50 lira. Hesaplardan biri eksiye düşebilir, ama toplam sıfırın üstünde kalmalı. İki transaction aynı anda iki bakiyeyi de okur, toplamı 100 görür ve "90 çekersem 10 kalır, izin var" der. Birincisi 90 lirayı y'den çeker, ikincisi x'ten. İkisi de kesinleşir; x de y de −40 olur, toplam −80. Oysa hangi sırayla teker teker çalıştırırsan çalıştır, ikinci gelen toplamı 10 görür ve çekmez. −80 hiçbir sıradan çıkmaz, demek ki bu çalışma sıralanabilir değildir. Buna **yazma çarpıklığı (write skew)** denir.

Üç olgu bunu neden yakalamadı? Kimse kesinleşmemiş bir değer okumadı, kimse aynı veriyi ya da koşulu iki kez okuyup farklı bulmadı. Yinelenemez okumayı "başkasının okuduğu veriye, o bitmeden yazmak" diye geniş anlarsan bu örnek yakalanır. 1995'teki çalışma, geniş okumanın da sıralanabilirliği tek başına güvence altına almadığını gösterir.

Yukarıdaki üç sistemde düzey seçmezsen çalışan READ COMMITTED bu hatayı önlemez: yalnız okunan değerin kesinleşmiş olmasını ister, buradaki 50'ler de kesinleşmiştir. Ondan sıkı olan **anlık görüntü yalıtımı (snapshot isolation)** da önlemez. Bu düzeyde sistem değişen satırların eski sürümlerini saklar; her transaction başladığı andaki hâli okur ve okurken kimseyi beklemez. Biterken yalnız şuna bakılır: yazdığım satırı ben çalışırken başkası yazıp kesinleştirdi mi? Örnekte biri x'e, öbürü y'ye yazdığı için ikisi de geçer. PostgreSQL'de REPEATABLE READ seçersen bunu seçmiş olursun.

Hatayı kilitle önlemek için okuduğun ve yazdığın her şeyi, koşullar da içinde, önce kilitlersin. Aynı veride iki okuma kilidi yan yana durabilir; biri yazma kilidiyse öbür transaction bekler. Bir kural daha gerekir: herhangi bir kilidi bıraktıktan sonra yeni kilit isteme. Buna **iki fazlı kilitleme (two-phase locking)** denir ve sonucu bir sıraya denk tutar. Nedenini görmek için her transaction'ın bütün kilitlerini aldığı anı işaretle. İkisi aynı veride çakışıyorsa ve veriyi önce T1 kullandıysa, T2 kilidi ancak T1 bırakınca almıştır. T1 bırakmaya başladığında bütün kilitlerini almıştı, T2 ise henüz almamıştı. Demek ki bütün çakışmalar, işareti erken olandan geç olana doğru gider. Transaction'ları bu işaretlerin sırasıyla teker teker çalıştırsan aynı sonucu bulursun. (Adı benzeyen iki fazlı kilit, two-phase lock, başka bir şeydir: tek bir kilidi beklerken önce kısa süre döner, sonra uyur.)

Örneği bu kuralla yeniden yürüt. İki transaction da x'i ve y'yi okuma kilidiyle okur. Birincisi y'ye yazmak ister, ikincinin okuma kilidini bekler; ikincisi x'e yazmak ister, birinciyi bekler. Yanlış sonuç çıkmaz, ama ikisi kilitlenir. Çoğu veritabanı bunu baştan önlemek yerine beklenenler grafında döngü arar ve döngüdeki bir transaction'ı geri alır. Öbürü çekimini yapar; geri alınan yeniden denendiğinde toplamı 10 görür ve çekmez. Kilitlenme makalesindeki dört koşuldan kırılan, kilidin sahibinden zorla alınamamasıdır. Veritabanı bunu yapabilir, çünkü geri alma atomiklik için zaten vardır: işletim sistemi bir süreci ortasından geri alamaz, veritabanı bir transaction'ı geri alabilir. Yeniden denemek ise çoğu zaman uygulamaya kalır; hatayı yakalayıp transaction'ı baştan başlatmalısın.

Düzeyler arasındaki farkı da buradan okuyabilirsin. Okurken kilit alan sistemde READ COMMITTED okuma kilidini hemen bırakır, REPEATABLE READ okunan satırınkini sona kadar tutar, SERIALIZABLE koşulunkini de tutar. Sürüm tutan sistemde fark, hangi andaki hâlin okunduğudur: PostgreSQL'in READ COMMITTED düzeyi her sorguda yeni bir görüntü alır, REPEATABLE READ düzeyi ilk sorgudakini sona kadar kullanır.

## Mülakatta nasıl görünür

Veritabanının adı geçmese de buradaki üç iş başka bir kılıkla karşına çıkabilir.

**Eşiği hesaplamak.** Satır 1.000 bayt, blok 4 KB, dağınık okuma art arda okumanın dört katı pahalı. İndeks hangi paya kadar kazanır? Bloğa dört satır sığar. Tam tarama satır başına 1/4, indeks eşleşen satır başına 4 birim öder. k · 4 = N/4 eşitliği k/N = 1/16 verir, yani yüzde 6,25. Satırlar büyüdüğü için eşik yükseldi, dağınık okuma pahalı olduğu için düştü.

**Yavaş bir sorgunun nedenini ayırmak.** Üç sayıya bak: okunan blok, dönen satır, sistemin beklediği satır. PostgreSQL'de `EXPLAIN (ANALYZE, BUFFERS)` üçünü yan yana verir. Çok blok okunmuş, az satır dönmüşse uygun bir indeks eksik olabilir. Beklenen ile dönen birbirinden çok uzaksa kestirim yanlıştır ve üç nedeni olabilir: istatistik eskimiştir, değerler eşit dağılmamıştır ya da koşullar birbirine bağlıdır. Yenilemek yalnız birincisini düzeltir.

**Bir sonucun hiçbir sıraya denk olmadığını göstermek.** Sayaç 5'te. İki transaction da sayacı okuyor, bir ekleyip geri yazıyor; sonuç 6. İki transaction'ın yalnız iki sırası vardır, ikisini de yürüt: hangisi önce çalışırsa çalışsın öbürü 6'yı okur ve 7 yazar. 6 ikisinden de çıkmaz, demek ki çalışma sıralanabilir değildir. Denk olduğunu göstermek için ise tek bir sıra bulman yeter, ama transaction'ları o sırayla çalıştırınca son değerlerle birlikte her birinin okuduğu değerler de aynı çıkmalıdır. Havalede para A'dan düşmüş, B'ye henüz eklenmemişken iki bakiyeyi toplayan bir transaction son bakiyeleri değiştirmez; yine de 100 lira eksik bir toplam görür ve bu toplam hiçbir sıradan çıkmaz.

## Kaynakça

- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü, yüksek lisans programı sayfası (erişim: 23 Aralık 2026). Yazılı bilimsel sınavın konu listesi; veritabanı listede yok. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
- Codd, E. F. *A Relational Model of Data for Large Shared Data Banks*, Communications of the ACM, cilt 13, sayı 6, Haziran 1970, s. 377–387. Bağıntının tanımı; satır sırasının önemsiz, satırların farklı olması; birincil ve yabancı anahtar; kaldırılması hedeflenen üç bağımlılık; iç içe listelerin ayrı tablolara çıkarılması ve çalışan örneği. [Bağlantı](https://www.engineering.upenn.edu/~zives/03f/cis550/codd.pdf)
- PostgreSQL belgeleri, sürüm 19 (erişim: 24 Aralık 2026). [Kısıtlar](https://www.postgresql.org/docs/current/ddl-constraints.html): anahtarsız tablo, boş kalamayan birincil anahtar, kendi tablosunu gösteren yabancı anahtar. [Maliyet ayarları](https://www.postgresql.org/docs/current/runtime-config-query.html): ardışık sayfa 1, rastgele sayfa 4. [Yalnız indeks taraması](https://www.postgresql.org/docs/current/indexes-index-only-scans.html). [Kestirim örnekleri](https://www.postgresql.org/docs/current/row-estimation-examples.html) ve [istatistikler](https://www.postgresql.org/docs/current/planner-stats.html): en sık değerler, birbirine bağlı sütunlar. [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html). [Önden yazmalı günlük](https://www.postgresql.org/docs/current/wal-intro.html): tek `fsync` ile birçok transaction'ın kesinleşmesi. [Yalıtım düzeyleri](https://www.postgresql.org/docs/current/transaction-iso.html). [Kilitlenme](https://www.postgresql.org/docs/current/explicit-locking.html).
- Silberschatz, A., Korth, H. F. & Sudarshan, S. *Database System Concepts*, yedinci baskı, ders slaytları. [7. bölüm](https://www.db-book.com/slides-dir/PDF-dir/ch7.pdf): öğretim üyesi–bölüm ve danışman örnekleri, kayıpsız bölme, BCNF ve 3NF. [15. bölüm](https://www.db-book.com/slides-dir/PDF-dir/ch15.pdf): okuma fiyatı ve dış sıralama; slaytlar son yazmayı saymaz, buradaki 100.000 onu da içerir. [18. bölüm](https://www.db-book.com/slides-dir/PDF-dir/ch18.pdf): iki fazlı kilitleme, indeks üzerinden hayaleti önleme, kilitlenmede geri alma.
- Comer, D. *The Ubiquitous B-Tree*, ACM Computing Surveys, cilt 11, sayı 2, Haziran 1979, s. 121–137. B+-ağacında bütün anahtarların yapraklarda olması, üst kısmın yol haritası sayılması, sıra kümesi ve "sıradaki" adımının maliyeti. [Bağlantı](https://carlosproal.com/ir/papers/p121-comer.pdf)
- Selinger, P. G., Astrahan, M. M., Chamberlin, D. D., Lorie, R. A. & Price, T. G. *Access Path Selection in a Relational Database Management System*, ACM SIGMOD 1979, s. 23–34. System R'ın erişim yolu seçimi, seçicilik çarpanı ve satırların anahtar değerlerine eşit dağıldığı varsayımı. Buradaki blok sayıları, eşikler ve toptancı örneği bu kaynaktan değil, kendi hesabımdır. [Bağlantı](https://courses.cs.washington.edu/courses/cse444/25wi/papers/selinger79.pdf)
- Gray, J. *The Transaction Concept: Virtues and Limitations*, Tandem Technical Report TR 81.3, 1981. Sözleşme hukuku benzetmesi, iki sonuç, geri alınanın etkilerinin görülmemesi, kesinleşenin yeni bir transaction'la düzeltilmesi. [Bağlantı](https://jimgray.azurewebsites.net/papers/thetransactionconcept.pdf)
- Haerder, T. & Reuter, A. *Principles of Transaction-Oriented Database Recovery*, ACM Computing Surveys, cilt 15, sayı 4, Aralık 1983, s. 287–317. Dört özelliğin tanımı ve ACID kısaltması (s. 289–290); geri alma ve yeniden uygulama bilgisinin günlüğe ne zaman yazılacağı. [Bağlantı](https://www.cs.cmu.edu/afs/cs.cmu.edu/academic/class/15712-s05/www/readings/haerder83.pdf)
- Berenson, H., Bernstein, P., Gray, J., Melton, J., O'Neil, E. & O'Neil, P. *A Critique of ANSI SQL Isolation Levels*, ACM SIGMOD 1995, s. 1–10. Üç olgunun metni, dar ve geniş okunuşları, düzey tablosu ve "ANOMALY SERIALIZABLE" adı; REPEATABLE READ adının yanıltıcılığı; x = y = 50 örneği; yarım havaleyi okuyan transaction'ın sıralanabilirliği bozması; anlık görüntü yalıtımı; kilit süreleri ve iki fazlı kilitlemenin sıralanabilirliği sağlaması. [Bağlantı](https://arxiv.org/pdf/cs/0701157)
- Varsayılan düzey READ COMMITTED: Microsoft, [SET TRANSACTION ISOLATION LEVEL](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql); Oracle Database 19c, [Data Concurrency and Consistency](https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html) (erişim: 23 Aralık 2026).
