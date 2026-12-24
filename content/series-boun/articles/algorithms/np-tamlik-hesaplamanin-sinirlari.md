---
article_id: article_80eba0f5-067c-4906-b677-9bc6fc56922c
title: "NP-Tamlık: Hesaplamanın Sınırları"
slug: np-tamlik-hesaplamanin-sinirlari
category: algorithms
level: advanced
reading_order: 25
summary: "Hızlı bir algoritma bulamadığında sorunun sende mi problemde mi olduğunu nasıl gösterirsin? Yazı hiç çözülemeyen bir soruyu, zorluğu bir problemden ötekine taşıyan indirgemeyi ve tek bir sayı değişince neden bazı problemlerin zorlaştığını adım adım kuruyor."
tags:
  - np-tamlik
  - indirgeme
  - karar-verilemezlik
  - guclu-bagli-bilesenler
  - sozde-polinom
content_hash: sha256:d1e7f32faf1d4ed916b1a8a70971cba14140afbc3b71bb621aa8cf9e71df9ac3
classification_version: 1
classification_batch: 8
revised_at: "2026-12-24"
revision_note: "Artık doğrusu yazıyor: adayların çokluğu bir problemi zor yapmaz; negatif çevrimli grafta basit en kısa yol iyi tanımlıdır ama NP-zordur. Sözde polinomun gerekçesi düzeldi, 2-SAT ispatı eklendi."
---
## Sınır artık modelin değil, problemin

Bir problem için haftalardır hızlı bir algoritma arıyorsun ve bulamıyorsun. Yeterince uğraşmadın mı, yoksa aradığın şey yok mu?

Sıralamada aranan şeyin olmadığı ispatlanmıştı, ama sonuç modele bağlıydı: yalnız karşılaştırma yapan hiçbir algoritma en kötü durumda n log n'in altına inemez. Anahtarlar küçük tam sayılarsa sayma sıralaması onları dizi indisi olarak kullanıp doğrusal zamanda bitirir. Modeli değiştirince sınır kalkar.

Buradaki sınır problemin kendisine aittir ve üç yerde karşına çıkar. Bazı problemleri **hiçbir** program çözemez. Bazıları çözülür ama hızlı bir yolu **bilinmiyor**; binlerce problemin birden bu durumda olması tesadüf değildir, hepsi tek bir açık soruya bağlıdır. Üçüncüsü, kolay ile zor arasındaki ince çizgidir: aynı sorunun "2" sürümü hızla çözülürken "3" sürümü o binlerce problemden biri olabilir.

## Karar problemleri ve hiç çözülemeyenler

Bir **karar problemi (decision problem)**, her girdiyi EVET (1) ya da HAYIR (0) cevabına eşler. En kısa yolun karar sürümü "negatif çevrimi olmayan bu grafta s'den t'ye ağırlığı en fazla d olan bir yol var mı?", altküme toplamınınki "verilen pozitif tam sayılardan bazılarının toplamı tam T eder mi?" biçimindedir.

Evet ya da hayır demek, yolun kendisini bulmaktan çok daha kolay görünür. Çoğu doğal problemde fark bir polinom çarpanını geçmez. Karar sorusunu hızlı cevaplayan bir programın varsa d'yi ikili aramayla daraltıp en kısa uzunluğu bulursun. Sonra kenarları birer birer silip yeniden sorarsın: cevap EVET kaldıysa o kenar gerekmiyordur, HAYIR olduysa geri koyarsın. Sonunda elinde yolun kendisi kalır. Karmaşıklık kuramı bu yüzden rahatça evet/hayır soruları üzerinden konuşur.

Bir problem, her girdide sonlu zamanda doğru cevabı veren bir program varsa **karar verilebilirdir (decidable)**, yoksa **karar verilemezdir (undecidable)**. İkinci türün var olduğunu görmek için saymak yeter. Bir program sonlu bir bit dizgesidir. Kümeler makalesinde bu dizgeleri önce uzunluğa, sonra alfabeye göre tek bir listeye dizmiştik; her programın bir numarası olur, yani programlar sayılabilirdir. Girdiler de aynı yolla numaralanır. Bir karar problemi o zaman `p : N → {0, 1}` biçiminde bir fonksiyondur, yani **sonsuz** bir bit dizgesidir ve bu fonksiyonların kümesi sayılamazdır. Bir program en çok bir karar problemi çözebildiğine göre programlar problemlere yetmez: **problemlerin neredeyse hepsi hiçbir programla çözülemez.** Bunu fark etmeyiz, çünkü aklımıza gelenler çoğunlukla çözülebilir olanlardır.

Bu karşılaştırma **yapıcı olmayan bir ispattır**: çözülemeyen problemlerin var olduğunu gösterir, ama hiçbirini eline vermez. Örneği, o fonksiyonların sayılamadığını gösteren köşegen hamlesi verir. Programları satırlara, girdi numaralarını sütunlara koy ve şunu sor: "n numaralı program, n girdisinde EVET demiyor mu?" Bu soruyu çözen bir program olsaydı onun da bir numarası olurdu; m diyelim. Ona m verildiğinde, EVET derse sorunun doğru cevabı HAYIR olur, demezse EVET. İki durumda da yanılır, öyleyse böyle bir program yoktur.

Aynı hamle bir programcının gerçekten soracağı bir soruya da uygulanır. **Durma problemi (halting problem):** verilen bir program verilen bir girdide duruyor mu? Bir program bit dizgesi olduğu için başka bir programa girdi olarak verilebilir, kendisine bile; kendi kaynak kodunu derleyen derleyici bunu yapar.

Diyelim ki durma problemini çözen bir `D` programı var: `D(M, x)`, `M` programı `x` girdisinde duruyorsa EVET, sonsuza kadar çalışıyorsa HAYIR der ve kendisi her zaman durur. `D`'yi kullanan bir `Q` programı yazalım: `Q(M)`, `D(M, M)` sorusunu sorar, yani `M`'ye kendi metni girdi olarak verilince ne olacağını öğrenir ve tersini yapar. `M(M)` **duruyorsa sonsuza kadar çalışır**, `M(M)` sonsuza kadar çalışıyorsa **durur**. Şimdi `Q(Q)` ne yapar? Duruyorsa, tanımı gereği sonsuza kadar çalışması gerekir; sonsuza kadar çalışıyorsa, tanımı gereği durması gerekir. `Q`'yu yazarken `D` dışında kuşkulu bir şey kullanmadık, demek ki `D` yoktur. `Q` da tablonun köşegenini okuyup tersini yapmıştı.

Doğruluk makalesinde bir döngünün durduğunu azalan bir ölçüyle ayrıca ispatlamıştık. O ispatı her program için yapacak tek bir algoritma yoktur; ölçüyü bu yüzden her programda yeniden ararsın.

Sıralamanın sınırını model değiştirerek aşmıştık; durma problemi neden aynı yolla aşılmıyor? Çünkü bir makinenin yaptığı her işi, ötekinde bir yorumlayıcı yazarak yaparsın. Birinde çözülemeyen problem ötekinde de çözülemez. "Hesaplanabilir" dediğimiz her şeyin böyle bir makinede hesaplanabildiği görüşüne **Church–Turing tezi** denir; bir teorem değil, dayandığımız bir kabuldür. Yorumlayıcı işi yavaşlatır, ama alışılmış bilgisayar modelleri arasında en çok polinom kadar. "Polinom zamanda çözülür" sözü bu yüzden makineden makineye değişmez (kuantum bilgisayarlar buna istisna olabilir), n log n ile n arasındaki ince fark ise değişebilir.

Karar verilebilir problemler sürelerine göre iç içe dizilir. **P** polinom zamanda (n^O(1)), **EXP** üstel zamanda (2 üzeri n^O(1)), **R** sonlu zamanda karar verilebilenlerdir. P, EXP'in; EXP de R'nin **öz** altkümesidir: yeterince fazla zaman verince gerçekten daha çok problem çözülür (zaman hiyerarşisi teoremi). n × n tahtaya genelleştirilmiş satranç EXP'tedir ve P'de değildir. Olağan 8 × 8 satrancın konum sayısı sabittir; "n büyüdükçe ne olur" sorusu sorulamadığı için bu sınıflandırmanın konusu olmaz.

## P, NP ve doğrulayıcı

**P**, polinom zamanda **çözülebilen** karar problemleridir; bu yazıda "kolay" ve "hızlı" sözleri bu anlama gelir. Kaba bir ölçü bu: n¹⁰⁰ de polinomdur ve n = 2'de bile 10³⁰'u geçer. Yine de iki işi doğru yapar. İki polinom işi art arda yapınca sonuç polinom kalır ve ölçü kullandığın makineye göre değişmez.

**NP** ise polinom zamanda **doğrulanabilen** karar problemleridir ve tanımı, asimptotik analiz makalesinde kurduğumuz niceleyicili kalıpla yazılır:

> Bir X problemi NP'dedir, ancak ve ancak **öyle bir V doğrulayıcısı (verifier) vardır ki**, V, I girdisinin boyutunda polinom zamanda çalışır, okuduğu sertifikanın uzunluğu da I'nın boyutunda polinomdur ve şu iki koşul sağlanır: (a) I bir EVET girdisiyse, **öyle bir c sertifikası (certificate) vardır ki** V(I, c) EVET der; (b) I bir HAYIR girdisiyse, **her c sertifikası için** V(I, c) HAYIR der.

Sertifikayı, girdinin EVET girdisi olduğunun **ispatı** gibi düşün: gerçekten EVET ise ikna edici bir ispat vardır, HAYIR ise hiçbir ispat tutmaz. Kısa olması şarttır. Uzunluk sınırı olmasaydı sertifikaya bütün aramanın dökümünü koyabilirdin ve "hızla denetleniyor" sözü bir şey anlatmazdı.

En kısa yolun sertifikası yolun kendisidir; doğrulayıcı ağırlıkları toplar ve d ile karşılaştırır. Altküme toplamının sertifikası seçilen sayılardır, doğrulayıcı onları toplar. Üçüncü örnek **sağlanabilirliktir (satisfiability, SAT)**. **Literal**, bir değişkenin kendisi (x) ya da değilidir (¬x). **Clause**, VEYA ile bağlanmış literallerdir. Formül de VE ile bağlanmış clause'lardır:

```
(x ∨ y ∨ z)(x ∨ ¬y ∨ ¬z)(¬x ∨ y ∨ ¬z)(¬x ∨ ¬y ∨ z)
```

Soru, bütün clause'ları birden doğru yapan bir atama olup olmadığıdır. Sertifika o atamadır; doğrulayıcı clause'ları bir kez gezer. Her clause'u üç literalli olan biçimin adı **3SAT**'tır.

En kısa yolda çözümü bulmak da hızlıdır. Öteki ikisinde denetlemek ucuzdur, bulmak için ise bilinen genel ve hızlı bir yol yoktur.

Niceleyicilerin türüne dikkat et: EVET tarafında **bir tane vardır**, HAYIR tarafında **hepsi için**. Bu asimetrinin somut bir sonucu var. Formül sağlanabiliyorsa atamayı gösterirsin, karşındaki bir bakışta denetler. Sağlanamıyorsa elinde gösterecek kısa bir şey kalmaz: bütün atamaların dökümü üstel uzundur ve her formülde işe yarayan kısa bir kanıt türü bilinmiyor.

İki kapsama doğrudan tanımdan çıkar. **P ⊆ NP:** doğrulayıcı sertifikayı yok sayıp problemi kendisi çözer. **NP ⊆ EXP:** bütün sertifikaları tek tek dene; polinom uzunluktaki sertifikaların sayısı en fazla 2 üzeri n^O(1)'dir. Ortadaki soru, **P = NP mi?**, Aralık 2026 itibarıyla açıktır. Konuyu çalışanların çoğu eşit olmadıklarını, yani çözüm **üretmenin** doğrulamaktan gerçekten zor olduğunu düşünür.

Bu inancın gerekçesi aday sayısının büyüklüğü olamaz. n = 100 değişkenli bir formülde 2¹⁰⁰ ≈ 1,27 × 10³⁰ atama vardır; saniyede 10⁹ atama deneyen bir makine bunu yaklaşık 4 × 10¹³ yılda bitirir. Bu hesap yalnız kaba kuvvetin işe yaramadığını gösterir. Her clause'u iki literalli olan 100 değişkenli formülün de 2¹⁰⁰ ataması var ve aşağıdaki yöntem onu doğrusal zamanda çözer. İnancın dayanağı deneyimdir, ispat değildir: birbirine çevrilebilen binlerce problem için çok farklı alanlardan insanlar onlarca yıldır hızlı bir çözüm arıyor; biri için bulunsa hepsi çözülürdü ve kimse bulamadı.

![İki panelli küme şeması. Sol panel, P ≠ NP varsayımı altında: NP elipsinin içinde küçük P elipsi, örneği 2-boyama. Kesik çizgili NP-zor dikdörtgeni NP'nin sağ kısmını örtüp dışarı taşıyor; kesişim vurgulu NP-tam bölgesi. Altında örnekler: P'de 2-SAT, 2-boyama, ağırlıksız en kısa yol; NP-tam olarak 3SAT, altküme toplamı, 3-boyama; NP-zor olup NP'de olmayan durma problemi. P ile NP-tam arasındaki bölge boş değil. Sağ panel, P = NP olsaydı: NP-zor dikdörtgeninin içinde tek P = NP elipsi, dışında durma problemi. Her NP problemi polinom zamanda çözülür, durma problemi yine çözülemez, cevabı hep aynı olan iki problem dışında NP'deki her problem NP-tam olur](assets/p-np-kapsama.svg "Şekil 1 — İki panel: P ≠ NP varsayımı altında ve P = NP durumunda sınıfların yerleşimi")

Şekil 1'deki **NP-zor**, "en az NP'nin en zorları kadar zor" demektir; **NP-tam** ise hem NP-zor hem NP'de olandır. Sol panelde **NP-zor bölgesi NP'nin dışına taşar.** Durma problemi oradadır: NP'deki her problem bütün sertifikalar denenerek sonunda cevap alır, durma problemi almaz, öyleyse NP'de olamaz. P ile NP-tam arasında kalan bölge de P ≠ NP ise boş değildir. Çarpanlara ayırmanın ne hızlı bir algoritması ne de NP-tam olduğunun ispatı biliniyor; "hızlısını bulamadım, demek ki NP-tam" çıkarımı bu yüzden tutmaz.

Sağ panelin en bilinen sonucu şifrelerle ilgilidir. Büyük bir sayının çarpanını bulmak zordur, sana verilen çarpanı denetlemek ise tek bölmedir; yani soru NP'dedir. P = NP olsaydı bulmak da polinom olurdu ve güvenliğini bu zorluğa dayandıran şifrelerin kuramsal temeli çökerdi. Pratikte ne olacağı, bulunan algoritmanın derecesine ve sabitlerine bağlıdır. P ≠ NP olması ise şifreleri tek başına güvenli yapmaz: NP-zorluk en kötü girdiden söz eder, şifre rastgele seçilmiş anahtarın kırılmamasına dayanır.

## İndirgeme: zorluğu taşımak

Yeni bir problemin zorluğunu, zor olduğunu bildiğin bir probleme bağlayarak gösterirsin. Bunun aracı **indirgemedir (reduction)**. A probleminden B problemine bir indirgeme, A'nın girdilerini B'nin **aynı cevaplı** girdilerine çeviren polinom zamanlı bir algoritmadır: A'daki girdinin cevabı EVET ise çevrilmiş girdininki de EVET, HAYIR ise HAYIR'dır. Gösterimi `A ≤p B`'dir.

Bu ilişki iki yönde okunur. **B kolaysa A da kolaydır:** girdiyi çevir, B'nin algoritmasını çalıştır, cevabı aynen ver. Karşıt tersi de **A zorsa B de zordur**. "Kolay" burada polinom demektir ve hesap bunu korur. Çeviri n² adımda n² boyutlu bir örnek üretsin, B'nin algoritması m boyutlu girdide m³ sürsün; toplam n² + (n²)³, yani n⁶ mertebesindedir. Polinomun polinomu yine polinomdur.

Bunun üstüne iki tanım oturur. Bir X problemi **NP-zordur (NP-hard)**, eğer NP'deki **her** problem X'e polinom zamanda indirgenebiliyorsa. Bir X problemi **NP-tamdır (NP-complete)**, eğer hem X ∈ NP hem de X NP-zorsa. NP-tam problemler NP'nin en zorlarıdır ve hepsi birbirine indirgenebildiği için biri için polinom algoritma bulunursa hepsi için bulunmuş olur.

İlk örnek durma probleminin NP-zorluğu olsun. NP'deki bir problemin I girdisini al ve şu programı yaz: "bütün kısa sertifikaları sırayla dene; doğrulayıcı EVET derse dur, hiçbiri tutmazsa sonsuza kadar dön." Program ancak I'nın cevabı EVET ise durur. Çeviri onu yalnız yazar, çalıştırmaz; bu yüzden hızlıdır.

NP'deki sonsuz çoklukta problemi tek bir probleme nasıl çevirirsin? Bunu 1971'de Cook yaptı ve ilk NP-tam problemleri, **SAT** ile **3SAT**'ı buldu. Kullandığı ortak yan, hepsinin bir doğrulayıcısı olmasıdır. Altküme toplamını düşün. Sertifika, her sayı için bir bittir: aldım ya da almadım. Doğrulayıcı VE/VEYA/DEĞİL kapılarından oluşan polinom boyutlu bir devre olarak yazılır. Sayılar ile T bu devreye sabit yazılır, açık kalan girişler sertifikanın bitleridir, çıkış "toplam T mi?" sorusunun cevabıdır. "Çıkışı 1 yapan bir giriş var mı?" sorusu hem altküme toplamının kendisidir hem de bir sağlanabilirlik sorusu. Doğrulayıcısı olan her problem için aynı kurulum yapılır.

Devreyi formüle çevirirken bir incelik var. Boolean cebiri makalesindeki dağılma kuralıyla eşdeğer bir formüle açarsan formül üstel büyüyebilir: (x₁ ∧ y₁) ∨ (x₂ ∧ y₂) ∨ … ∨ (x₂₀ ∧ y₂₀) ifadesi her çiftten birini seçen 2²⁰ = 1.048.576 clause'a açılır. Çeviri bunun yerine devrenin her teline yeni bir değişken verir ve her kapıyı küçük bir koşul olarak yazar. t = a ∧ b kapısı üç clause eder: (¬t ∨ a)(¬t ∨ b)(t ∨ ¬a ∨ ¬b). Aynı ifade benim sayımımla böylece 39 yeni değişken ve 118 clause tutar. (Kısa clause'da bir literali yineleyerek üçe tamamlarsın.) Ortaya çıkan formül yeni değişkenler taşıdığı için devreyle eşdeğer değil **eş-sağlanabilirdir (equisatisfiable)**: devreyi 1 yapan bir girdi varsa formül sağlanabilir, yoksa sağlanamaz. İndirgemenin istediği de bu kadardır.

İlk NP-tam problem bulununca sonrakilerin ispatı iki adıma iner ve **ikinci adımın yönü kritiktir**:

1. **X ∈ NP olduğunu göster:** bir sertifika ve polinom zamanlı doğrulayıcı ver.
2. **X'in NP-zor olduğunu göster:** bilinen bir NP-tam Y probleminden X'e indirgeme kur, yani `Y ≤p X`. Üç şey ispatlanır: (a) Y girdilerinden X girdilerine polinom zamanlı bir çeviri; (b) Y'nin cevabı EVET ise X'inki de EVET; (c) X'in cevabı EVET ise Y'ninki de EVET.

Tek bir Y yeter. NP'deki her problem zaten Y'ye çevrilebiliyor, sen de Y'yi X'e çevirdin; iki çeviriyi art arda uygulayınca hepsi X'e çevrilmiş olur.

![Üst bölümde iki panel. Solda doğru yön, bilinen zordan yeniye: 3SAT kutusundan vurgulu X kutusuna polinom çeviri etiketli kalın ok, 3SAT ≤p X. X kolaysa 3SAT de kolaydır, 3SAT zorsa X de zordur; bu yön X'in NP-zor olduğunu gösterir. Sağda yanlış yön: X'ten 3SAT'a giden okun üstünde çarpı; yalnızca X'in NP'de olduğunu gösterir. Alt bölümde doğru yönde iki örnek. 3SAT ≤p bağımsız küme: 4 clause ve 3 değişken 12 düğüm ve 24 kenar olur; formül sağlanabilir ancak ve ancak boyutu 4 olan bağımsız küme varsa. Bağımsız küme ≤p düğüm örtüsü: beşgende 2 dolu düğüm bağımsız küme, 3 boş düğüm örtü](assets/indirgeme-yonu.svg "Şekil 2 — İndirgemenin yönü: bilinen zor problemden yeni probleme")

Şekil 2'nin sağındaki ters yön zorluğu neden göstermez? X'i 3SAT'a çevirmek, 3SAT çözücüsüyle X'i de çözebileceğini söyler. Bu, NP'deki her problem için doğrudur, kolay olanlar için de. X hakkında öğrendiğin tek şey NP'de olduğudur.

**3SAT ≤p bağımsız küme.** **Bağımsız küme (independent set)**, aralarında hiç kenar olmayan düğümlerdir; k düğümlük böyle bir küme var mı? Her clause için bir üçgen kur, üç köşesine clause'un literallerini yaz. Çelişen her literal çiftini (x ile ¬x) kenarla bağla. k, clause sayısı olsun. Üçgen "bu clause'dan en çok birini seç" der, x–¬x kenarı "ikisini birden seçme" der.

Formül sağlanabiliyorsa küme vardır: sağlayan atama her clause'da en az bir literali doğru yapar, her üçgenden doğru olan bir tanesini al. x ile ¬x aynı anda doğru olamayacağı için seçilenler arasında kenar yoktur. Küme varsa formül sağlanabilir: k düğüm k üçgene dağılmıştır ve bir üçgenden iki düğüm alınamaz, demek ki her üçgenden tam bir düğüm seçilmiştir. Seçilen literalleri doğru yap; içlerinde çelişen çift yok, adı geçmeyen değişkene istediğini ver. Her clause'un seçilmiş bir literali doğru olur.

Yukarıdaki dört clause'lı formülde graf 12 düğüm ve 24 kenardır: dört üçgende 12 kenar; her değişken iki clause'da olumlu, ikisinde olumsuz geçtiği için 3 × 2 × 2 = 12 çelişki kenarı. İlk iki üçgenden x'i, üçüncüden y'yi, dördüncüden z'yi seçersen dört düğümlük bağımsız küme elde edersin ve atamayı okursun: x, y, z üçü de doğru. Üç değişkenin sekiz işaret düzenini de clause yaparsan formül sağlanamaz, çünkü her atama bir clause'u bozar. O grafta en büyük bağımsız kümede 7 düğüm vardır; istenen 8'dir.

**Bağımsız küme ≤p düğüm örtüsü.** **Düğüm örtüsü (vertex cover)**, her kenarın en az bir ucunu içeren düğüm kümesidir. Bir S kümesi bağımsızsa hiçbir kenarın iki ucu birden S'te değildir, yani her kenarın en az bir ucu V∖S'tedir; tersi de aynı cümledir. Öyleyse "boyutu k olan bağımsız küme var mı?" sorusu, aynı grafta "boyutu |V| − k olan düğüm örtüsü var mı?" sorusudur. Çeviri grafı kopyalayıp tek bir sayı değiştirir ve O(|V| + |E|) sürer. Beş düğümlü bir çevrimde en büyük bağımsız küme 2, en küçük düğüm örtüsü 3, toplamları 5'tir.

İki problemde de sertifika kümenin kendisidir ve denetimi kenarları bir kez gezmektir, yani ikisi de NP'dedir. 3SAT bağımsız kümeye, o da düğüm örtüsüne çevrildi; ikisi de NP-tamdır.

## Sözde polinom neden kolaylık değildir

Dinamik programlama makalesi 0/1 sırt çantasını O(nC) zamanda çözmüş ve bunun polinom sayılmadığı uyarısını yapmıştı. Altküme toplamının O(nT) tablosu da aynı durumdadır; (i, c) hücresi "ilk i sayıdan seçerek c toplamı elde edilir mi?" sorusunun cevabını tutar.

Girdi boyutu, sayıların toplam kaç **bit** tuttuğudur. n = 100 tane 64 bitlik sayı ve 64 bitlik bir hedef 6.464 bit, yani 808 bayt yer kaplar. Hedef T ise 2⁶⁴ ≈ 1,8 × 10¹⁹'a yaklaşabilir ve tablo n·T ≈ 1,8 × 10²¹ hücre ister. Karmaşıklık makalesindeki "n sayının kendisi mi, yoksa basamak sayısı mı?" sorusu burada belirleyici olur: **T girdinin uzunluğunda üsteldir**, dolayısıyla O(nT) girdi boyutunda polinom değildir. Sayının değerinde polinom, uzunluğunda üstel olan süreye **sözde polinom (pseudo-polynomial)** denir.

Sırt çantasının gerçek polinom bir algoritması olabilir mi? Altküme toplamının NP-tam olduğu 3SAT'tan başlayan bir çeviri zinciriyle biliniyor. Okumadan önce dene: hangisini hangisine çevirirsin, ağırlıklarla değerler ne olur?

Altküme toplamını sırt çantasına çevirirsin. Her sayı bir eşya olsun, ağırlığı da değeri de o sayı olsun; kapasite T olsun ve "değeri en az T olan bir seçim var mı?" diye sor. Seçilenlerin ağırlığı T'yi geçemez, değeri T'nin altında kalamaz; ikisi aynı sayı olduğu için toplam tam T'dir. Tersine, toplamı T olan bir altküme bu iki koşulu da sağlar. Seçimin kendisi sertifikadır, öyleyse sırt çantasının karar sürümü NP-tamdır. O(nC)'yi gerçek polinoma indirmek P = NP'yi ispatlamak olurdu.

NP-tam problemlerin hepsi büyük sayılar karşısında aynı davranmaz. Altküme toplamında T, n'nin bir polinomuysa O(nT) tablosu zaten polinomdur; zorluk ancak sayılar çok büyüyünce ortaya çıkar. Buna **zayıf NP-tam (weakly NP-complete)** denir; sayıları toplamı eşit iki gruba ayırma sorusu olan bölüntü (partition) de öyledir. **3-bölüntü (3-partition)** ise sayıları, toplamları eşit üçlülere ayırma sorusudur ve sayılar küçük tutulsa da NP-tam kalır. Buna **güçlü NP-tam (strongly NP-complete)** denir. Sözde polinom bir algoritma küçük sayılı örneklerde polinom çalışırdı; güçlü NP-tam bir problem için bulunsaydı P = NP çıkardı.

Pratikte hangi tarafta olduğunu sayılar belirler. n = 50 için kaba kuvvet 2⁵⁰ ≈ 1,13 × 10¹⁵ altküme dener. T = 10³ ise tablo 50.000 hücredir, T = 10⁹ ise 5 × 10¹⁰; ikisinde de tablo açık ara öndedir. Hedefe eklenen her bit ise girdiyi bir bit uzatır, tabloyu iki katına çıkarır. 45 bitlik bir hedefte tablo 50 × 2⁴⁵ ≈ 1,8 × 10¹⁵ hücreye varır ve bütün altkümeleri denemekten pahalı olur. "Sırt çantası dinamik programlamayla polinom zamanda çözülür" cümlesi bu yüzden eksiktir: süre kapasitenin değerinde polinomdur, bit sayısında değil.

## Eşik ne kadar ince: 2 ile 3 arasında

Bazı problemlerde tek bir sayı büyüyünce kolaydan NP-tama geçilir; en bilinen iki örnek şunlar.

**Boyama.** Bir grafın düğümleri, komşular farklı renkte olacak biçimde iki renge boyanabilir mi? BFS ile Θ(|V| + |E|) zamanda karar verilir: bir düğümü boya, komşularını öteki renge boya, böyle ilerle; aynı renkte iki komşu çıkarsa cevap hayırdır. Graf birkaç parçaysa her parçada yeniden başla. İki renkte hiçbir adımda seçim yoktur, bir düğümün rengi belli olunca komşularınınki de bellidir; çakışma bu yüzden kesin hayırdır. Beş düğümlü çevrimde renkler sırayla değişir ve son düğüm ilkiyle aynı renge zorlanır, altı düğümlü çevrimde zorlanmaz. Üç renkte ise komşuya iki seçenek kalır, yanlış seçince geri dönmen gerekir. **3-boyama NP-tamdır.**

**Sağlanabilirlik.** 3SAT NP-tamdır; her clause'un iki literali olduğu **2-SAT ise polinom zamanda çözülür**. Neden aynıdır: a yanlışsa (a ∨ b) b'yi zorlar, (a ∨ b ∨ c) ise b ile c arasında seçim bırakır.

Seçimin kalması kolay yöntemin neden taşınmadığını açıklar; zorluğu ispatlayan indirgemedir. "2 kolay, 3 zor" da bir kural değildir. Clause'ları yine iki literalli tutup soruyu "en az k tanesini birden sağlayan atama var mı?" yaparsan problem NP-tam olur.

### Güçlü bağlı bileşenler ve ters bitiş sırası

2-SAT'ı çözmek için graf temsilleri makalesinin dışarıda bıraktığı bir algoritma gerekir. Yönlü bir grafta u'dan v'ye ve v'den u'ya yol varsa ikisi aynı **güçlü bağlı bileşendedir (strongly connected component)**. Karşılıklı erişilebilirlik bir denklik bağıntısı olduğu için düğümleri parçalar. (Okların yönünü yok sayınca tek parça kalan grafa **zayıf bağlı** denir; bu daha gevşek bir koşuldur.)

Bir düğümden başlayan düz bir DFS'in gördüğü kümeyi bileşen sayamazsın, çünkü dolaşma bir bileşenden çıkan oku izleyip ötekine taşar. Kosaraju–Sharir algoritması taşmayı iki geçişle önler ve topolojik sıralamadaki **ters bitiş sırasını** kullanır. Dayandığı gözlem şudur: C bileşeninden C′ bileşenine ok varsa, C'nin en son biten düğümü C′ düğümlerinin hepsinden sonra biter. DFS önce C'ye girdiyse girdiği düğüm C′'nün tamamını görmeden kapanmaz. Önce C′'ye girdiyse oradan C'ye dönüş yolu yoktur; C′ biter, C sonra başlar. Demek ki en son biten düğüm, dışarıdan ok almayan bir bileşendedir. Okların hepsini ters çevirince o bileşenden dışarı ok kalmaz ve oradan başlayan dolaşma yalnız o bileşeni toplar. Onu ayırıp kalanların en son biteniyle devam edersin.

```
1  guclu_bilesenler(G)
2      birinci geçiş: G üzerinde tam DFS yap             # bitiş sırasını üret
3          her düğümü, özyinelemeli çağrıları bittikten
4          sonra bir listeye ekle                        # bitiş (postorder) sırası
5      G_R = G'nin bütün kenarları ters çevrilmiş hâli   # Θ(|V| + |E|)
6      ikinci geçiş: düğümleri bitiş sırasının TERSİNDEN al
7          düğüm ziyaret edilmediyse
8              G_R üzerinde ondan yeni bir DFS başlat
9              bu DFS'in ilk kez ziyaret ettiği düğümler bir bileşendir
```

Sekiz düğümlü, on bir kenarlı bir grafta izle: a→b, b→c, b→d, c→a, c→f, d→e, e→d, e→f, f→g, g→h, h→f. Düğümleri ve komşuları alfabetik alırsan birinci geçiş `h, g, f, c, e, d, b, a` sırasıyla bitirir. Ters grafta önce a'dan başlarsın ve a, c, b toplanır; oradan başka ok çıkmaz. Sıradaki b görülmüştür, d'den başlayınca d ile e gelir. e ve c de görülmüştür; f'den başlayınca f, h, g gelir. Bileşenler `{a, b, c}`, `{d, e}`, `{f, g, h}`. Okları ters çevirmeyi unutup ikinci geçişi asıl grafta yaparsan a'dan başlayan ilk dolaşma sekiz düğümü birden toplar.

İki DFS geçişi ve ters grafın kurulması, üçü de Θ(|V| + |E|) sürer; toplam da öyledir. Bileşenleri tek düğüme büzersen **yoğunlaştırma (condensation)** grafını elde edersin ve bu graf **her zaman bir DAG'dır**. İki bileşen arasında hem gidiş hem dönüş olsaydı düğümleri birbirine erişirdi, yani baştan tek bileşen olurlardı. Örnekte {a, b, c}'den öteki ikisine, {d, e}'den de {f, g, h}'ye ok vardır. Çevrim kalmadığı için bileşenler topolojik sıraya dizilebilir; 2-SAT bu sırayı kullanır.

### 2-SAT'ı bileşenlerle çözmek

Formülü **imalar grafına (implication graph)** çevir: her değişken için iki düğüm (x ve ¬x), her `(a ∨ b)` clause'u için iki kenar, `¬a → b` ve `¬b → a`, çünkü a yanlışsa b doğru olmak zorundadır, b yanlışsa a. n değişken ve m clause, 2n düğüm ve 2m kenar verir. Bir okun çıktığı literal doğruysa vardığı literal de doğru olmak zorundadır.

Teorem: **formül sağlanabilir, ancak ve ancak hiçbir x değişkeni kendi değiliyle aynı güçlü bağlı bileşende değilse.**

Aynı bileşendelerse x'ten ¬x'e ve ¬x'ten x'e zorunluluk zinciri vardır, bu yüzden formül sağlanamaz. En küçük örneği şu dört clause: (x ∨ y)(x ∨ ¬y)(¬x ∨ y)(¬x ∨ ¬y). Üçüncü clause x → y verir, dördüncü y → ¬x; x'i doğru seçmek onu yanlışa zorlar. İlk ikisi ¬x → y → x verir; yanlış seçmek de doğruya zorlar. İki seçim de kendini çürütür.

Öteki yön bir atama kurarak gösterilir. Bileşenleri topolojik sıraya diz ve her değişkende **sırada sonra gelen literali doğru yap**: x'in bileşeni ¬x'inkinden sonraysa x doğru, önceyse yanlış. Bu atama hiçbir clause'u bozmaz. Bozsaydı doğru bir a'dan yanlış bir b'ye giden bir a → b oku olurdu. a doğru olduğu için ¬a sırada a'dan öncedir; b yanlış olduğu için b, ¬b'den öncedir. Oklar sırada geriye gitmez, öyleyse a, b'den sonra gelemez. Her okun bir de ikizi vardır, ¬b → ¬a, çünkü ikisi aynı clause'dan doğar; ¬b de ¬a'dan sonra gelemez. Dördünü yan yana koy:

```
¬a  <  a  ≤  b  <  ¬b  ≤  ¬a
```

¬a kendinden önce gelmiş olur. Çelişki, demek ki atama her clause'u sağlar.

(x ∨ y)(¬x ∨ y)(¬y ∨ z) formülünde bir topolojik sıra ¬z, ¬y, ¬x, x, y, z'dir. Sonra gelenler x, y, z; üçünü de doğru yapınca üç clause sağlanır. Bileşenleri bulmak doğrusal olduğu için karar da atama da Θ(n + m) sürer.

## Mülakatta nasıl görünür

"Bunun daha hızlısı olmaz mı?" sorusuna bir sınırla karşılık verirken sınırın ne kadar kesin olduğunu söylemen gerekir. Durma problemini hiçbir program çözemez; bu kesindir. Karşılaştırmayla sıralamanın n log n'in altına inmemesi kendi modelinde kesindir. NP-tamlık ise koşullu konuşur: **bu problem için hızlı bir algoritma, binlerce başka problemi de aynı anda çözerdi** ve kimse bulamadı. Aralık 2026 itibarıyla sınavın yayımlanan konu listesinde "Data Structures and Algorithms" var, NP-tamlık adıyla geçmiyor; vaktin azsa önce sıralama, graf ve dinamik programlama konularını sağlamlaştır.

Dört hata sık yapılır. **NP'yi "polinom zamanda çözülemeyen" diye tanımlamak:** NP doğrulanabilirlik sınıfıdır ve P'yi içerir, en kısa yol da NP'dedir. **NP-zor ile NP-tamı karıştırmak:** durma problemi NP-zordur ama NP'de olmadığı için NP-tam değildir. **P ≠ NP'yi ispatlanmış gibi konuşmak:** "hızlı algoritması yoktur" yerine "P ≠ NP ise yoktur" de. **NP-tamlığı "çözülemez" diye okumak:** kaba kuvvet her zaman sonunda cevap verir. Vazgeçtiğin şey, algoritmanın her girdide çalışmasını, kesin cevap vermesini ve hızlı olmasını birden garanti etmektir. Girdi küçükse üstel süreyi göze alırsın; en iyi cevap şart değilse en iyiye yakın olanla yetinirsin; ya da SAT çözücüleri gibi, kendi girdilerinin çoğunda hızlı olan ama her girdide olmayan bir program kullanırsın.

Bir problemin **iyi tanımlı olmaması** ile **zor olması** da ayrı şeylerdir ve aynı graf ikisini birden gösterir. Kenarlar s→a (2), a→b (−1), b→a (−1), b→t (3), a→t (4) olsun. s'den t'ye en ucuz gidişi sorarsan ve düğümler tekrar edebiliyorsa cevap yoktur: a ile b arasındaki her tur toplamı 2 düşürür. Doğru cevap bir sayı değil, o negatif çevrimi göstermektir. "Hiçbir düğümden iki kez geçme" koşulunu eklersen soru iyi tanımlı olur: s, a, b, t yolu 2 − 1 + 3 = 4 eder, öteki yol s, a, t ise 6. Ama genel hâli bu kez NP-zordur, çünkü ağırlıkların işaretini çevirince NP-zor olduğu bilinen en uzun basit yol sorusu gelir.

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 19: Complexity — **karar problemi** tanımı ("assignment of inputs to YES (1) or NO (0)") ve örnek tablosu (s-t Shortest Path, Negative Cycle, Longest Simple Path, Subset Sum, Tetris, Chess, Halting problem); **karar verilebilirlik**: "Program is finite (constant) string of bits, i.e., a nonnegative integer ∈ N. Problem is function p : N → {0, 1}, i.e., infinite string of bits", program sayısının sayılabilir, problem sayısının sayılamaz olması ve buradan "most decision problems not solvable by any program (undecidable)" sonucu; **R, EXP, P** tanımları ve P ⊊ EXP ⊊ R kesin kapsamaları; **NP'nin doğrulayıcı tanımı** üç koşuluyla birlikte ve "You can think of the certificate as a proof that I is a YES input"; P ⊆ NP ile NP ⊆ EXP gerekçeleri; **indirgeme** ("Because B can be used to solve A, B is at least as hard as A"), **NP-hard** ve **NP-complete = NP ∩ NP-hard** tanımları; NP-tam problem listesi ve **Subset Sum'ın "weakly NP-complete" olması** ("which is what allows a pseudopolynomial-time algorithm, but no polynomial algorithm unless P = NP") ile 3-Partition'ın "strongly NP-complete" olması; 2-boyamanın P'de, 3-boyamanın NP-tam olması. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Aaronson, S. (ders veren) & Kishore, A. (yazıcı). *6.045J / 18.400J Automata, Computability, and Complexity*, Lecture 6: Turing machines — Turing makinesinin sonlu otomattan farkı (banda yazabilme ve istediği anda durabilme) ve makinenin her adımda verdiği üç karar (durum değiştir, banda yaz, sola/sağa git ya da dur); **evrensel Turing makinesi** ve Turing'in 1936 tarihli *On Computable Numbers* makalesi; **Church-Turing tezi** ("anything we would naturally regard as 'computable' is actually computable by a Turing machine"); **durma probleminin karar verilemezliği**, birebir aktarılan ispatıyla: "Let P be a Turing machine that solves the halting problem… we can easily modify P to produce a new Turing machine Q, such that Q(M) runs forever if M(M) halts, or halts if M(M) runs forever. Then the question becomes: what happens with Q(Q)?"; **Cantor'un köşegen argümanı** ve gerçel sayıların tam sayılardan çok olması; Turing makinelerinin sayısının sayılabilir, problemlerin sayısının sayılamaz olması. MIT OpenCourseWare, Bahar 2011. [Bağlantı](https://ocw.mit.edu/courses/6-045j-automata-computability-and-complexity-spring-2011/)
- Cook, S. *The P versus NP Problem* — Clay Matematik Enstitüsü'nün resmî problem tanımı. Turing makinelerinin daha verimli modelleri "by at most squaring or cubing the computation time" taklit etmesi, bu yüzden P'nin modelden modele değişmemesi ve kuantum bilgisayarların olası istisna sayılması; sertifika uzunluğunun polinom sınırı; P ≠ NP inancının dayandığı deneyim; P = NP olsaydı kriptografinin dayandığı varsayımların yanlış çıkması; en kötü durum ile ortalama durum zorluğunun ayrı sorular olması. [Bağlantı](https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 6.6 Intractability — P ve NP'nin arama problemi (search problem) çerçevesiyle tanımı, NP adının kaynağı ("solved in polynomial-time on a nondeterministic Turing machine"), poli-zaman indirgeme tanımı, Cook-Levin teoremi ve SAT'ın NP-tamlığı, NP-tam problem ailesi ve "P = NP?" sorusunun konumu; durma probleminin NP'de olmaması ("undecidable, so they are not in NP"); P ≠ NP ise ne P'de ne NP-tam olan NP problemlerinin bulunması ve çarpanlara ayırmanın durumu; NP-tam bir problem karşısında hangi istekten vazgeçileceği. Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/66intractability/)
- Demaine, E., Devadas, S. & Lynch, N. *6.046J Design and Analysis of Algorithms*, Lecture 16: NP-Completeness — **indirgeme** tanımı ("a polynomial-time algorithm that converts inputs to problem A into equivalent inputs to problem B") ve üç sonucu; **NP-hard** tanımı ("every problem Y ∈ NP reduces to X") ile "If P ≠ NP, then X ∉ P"; NP-tamlık ispatının iki adımı ve indirgemenin üç ispat yükümlülüğü (polinom çeviri, EVET → EVET, EVET ← EVET); **3SAT'ın Cook tarafından 1971'de NP-tam bulunması** ve NP-zorluğunun devre argümanıyla sezgisi ("The verifier is an algorithm that can be implemented as a circuit… converted to 3SAT form"); 3SAT'ın NP'de olmasının sertifika/doğrulayıcı gerekçesi; 3DM'nin 3SAT'tan, **Subset Sum'ın 3DM'den indirgenmesi** ve "only weakly NP-hard… the values of the numbers used in the reduction are exponential in input"; güçlü NP-zorluğun tanımı ("must only use number values that are polynomial in the size of the input"); Partition'ın Subset Sum'dan indirgenmesi ve "we can reduce Partition to Subset Sum, though this is not the direction we want for the reduction" uyarısı. MIT OpenCourseWare, Bahar 2015. [Bağlantı](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 34. bölüm (NP-Completeness) — polinom zamanlı doğrulama, NP-tamlık ve indirgenebilirlik tanımları; 34.4 (NP-completeness proofs) bölümünde devre sağlanabilirliğinden formül sağlanabilirliğine indirgemenin, devreyi doğrudan açmanın üstel büyüklükte formül verebileceği için her tele yeni bir değişken atayarak kurulması ve 3-CNF sağlanabilirliğinin NP-tamlığı. MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- Garey, M. R., Johnson, D. S. & Stockmeyer, L. *Some Simplified NP-Complete Graph Problems* — clause'larda en çok iki literal varken en az k tanesini birden sağlama sorusunun NP-tam olması. Theoretical Computer Science 1, 1976, 237–267. [Bağlantı](https://doi.org/10.1016/0304-3975%2876%2990059-1)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 4.2 Directed Graphs — **güçlü bağlılığın bir denklik bağıntısı olması** (yansıma, simetri, geçişlilik açıkça listelenir) ve düğümleri denklik sınıflarına, yani **güçlü bileşenlere** parçalaması; **derinlik öncelikli sıralar** (preorder, postorder, reverse postorder) ve "a reverse postorder in a DAG provides a topological order"; **Kosaraju-Sharir algoritması**: ters grafın ters bitiş sırasını hesapla, sonra standart DFS'i o sırayla çalıştır, yeni başlatılan her dolaşmanın ilk kez ziyaret ettiği düğümler bir güçlü bileşendir; **maliyet**: "uses preprocessing time and space proportional to V + E"; iki geçişin sırasının değiştirilebilir olması ("True, the strong components of a digraph are the same as the strong components of its reverse") — bu makaledeki sunum bu değişkeni kullanır; **2-sağlanabilirlik**: imalar grafının kurulumu ("For each clause x + y, include edges from y' to x and from x' to y") ve karar ölçütü ("The formula is satisfiable if and only if no variable x is in the same strong component as its negation x'"), ayrıca yoğunlaştırma grafının ("kernel DAG (contract each strong component to a single vertex)") topolojik sıralamasının bir atama vermesi. Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/42digraph/)
- Aspvall, B., Plass, M. F. & Tarjan, R. E. *A Linear-Time Algorithm for Testing the Truth of Certain Quantified Boolean Formulas* — 2-SAT teoreminin ispatı: imalar grafında her okun değillenmiş ikizi olması ve atamanın bileşen sırasından okunması; doğrusal süre. Information Processing Letters 8(3), 1979, 121–123. [Bağlantı](https://mathweb.ucsd.edu/~sbuss/CourseWeb/Math268_2007WS/2SAT.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *MS Program* — yazılı bilimsel sınavın yayımlanan konu listesi; "Data Structures and Algorithms" listede, NP-tamlık adıyla geçmiyor. Sayfa 23 Aralık 2026'da açıldı. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
