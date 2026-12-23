---
article_id: article_d74128a8-4e91-4f16-82e2-7e020cf37daf
title: "İnsan Tercihlerinden Öğrenmek: RLHF ve Ötesi"
slug: insan-tercihlerinden-ogrenmek-rlhf-ve-otesi
category: models-and-training
level: intermediate
reading_order: 13
summary: "Doğru cevabı yazılamayan bir işte insanın iki cevap arasındaki seçimi modeli nasıl eğitir? Seçimin bir puana dönüşmesi, o puanın fazla kovalanınca neden yanılttığı ve puan modelini atlayan kısa yol."
tags:
  - rlhf
  - odul-modeli
  - tercih-optimizasyonu
  - dpo
  - asiri-optimizasyon
content_hash: sha256:04e1121aa039497b05775e3a61a9ef4355644d1dd8a2f49d90454306d6eeabbb
classification_version: 1
classification_batch: 2
revised_at: "2026-12-23"
revision_note: "Düzeltildi: kalitenin tepeden sonra neden düştüğü, sıralamaların asıl modele doğrudan da verilebildiği, KL örneğinin hesabı ve DPO'da kaymanın kendiliğinden durmayabildiği."
---
## Cevap anahtarı olmayan sorular

2017'de Paul Christiano ve arkadaşları simülasyondaki bir robota takla atmayı öğretti. Taklayı puanlayan bir formül yazmadılar. Bir insana kısa video çiftleri gösterip her seferinde aynı soruyu sordular: hangisi daha çok taklaya benziyor? Bir saatten kısa sürede toplanan 900 cevap yetti. Taklanın tanımını yazmak zordu, görünce tanımak kolaydı.

Dil modelinden istenen işlerin önemli bir bölümü de böyledir. "Kariyerime yeniden heves duymak için beş fikir say" isteğinin cevap anahtarı yoktur; 11\. makaledeki kullanım dağılımında isteklerin neredeyse yarısı bu türden serbest metin üretimiydi. Bir insana iyi bir cevap yazdırıp modele gösterebilirsin, 12\. makaledeki denetimli ince ayar (SFT) bunu yapar. Ama bu yolla modele yalnız ne yazması gerektiğini söylersin. Ürettiği bir cevap için "bu kötü" diyemezsin.

İki cevabı yan yana koyunca iş kolaylaşır. Birini seçmek, cevabı baştan yazmaktan hızlıdır. Karşılaştırmak üretmekten kolay bir iştir; 35\. makale aynı farkı doğrulamada kullanır. Seçmek, tek bir cevaba on üzerinden not vermekten de tutarlıdır: aynı cevaba biri 6, öteki 8 verebilir, ama ikisi hangi cevabın daha iyi olduğunda daha kolay anlaşır. Christiano ve arkadaşları da puan yerine karşılaştırma istemelerini buna bağlıyor. Geriye şu soru kalır: "A, B'den iyi" yargısı, gradyan inişinin azaltacağı bir kayba nasıl dönüşür?

## İki cevaptan tek bir sayıya

Önce insan yargısını taklit eden bir model kurulur, sonra asıl model ona göre ayarlanır. Taklit eden modelin adı ödül modelidir (reward model). Bir istem ve bir cevap alır, tek bir sayı verir: bu cevap ne kadar iyi. Eğitim verisi, aynı isteme verilmiş cevaplar arasında insanların yaptığı sıralamadır.

InstructGPT çalışmasında etiketleyiciler her istem için 4 ile 9 arasında cevabı sıraladı. Tek bir sıralama, içindeki bütün ikilileri birden karşılaştırır: dört cevapta 4 × 3 ÷ 2 = 6 çift, dokuz cevapta 9 × 8 ÷ 2 = 36 çift. 33.207 istemin hepsi yalnız dört cevaplı olsa bile 199.242 çift çıkar (bizim hesabımız). Bunlar o kadar ayrı görüş demek değildir. A'yı B'den, B'yi C'den iyi bulan biri A ile C için de karar vermiştir. InstructGPT ekibi çiftleri bağımsız örnekler gibi karıştırınca ödül modeli veriyi bir kez okurken aşırı öğrendi; çözüm, bir istemin bütün çiftlerini birlikte işlemek oldu.

![Solda tek bir istem kutusu ve ona bağlı dört cevap: Cevap A, Cevap B, Cevap C, Cevap D. Cevaplar etiketleyici kutusuna gider; etiketleyici onları A, B, C, D sırasıyla dizer. Sıralamadan altı eğitim çifti çıkar: A > B, A > C, A > D, B > C, B > D, C > D. Çiftler en sağdaki ödül modelini eğitir; ödül modeli her cevaba tek bir sayı verir, A için 1,2 ve B için 0,4. Alttaki not: etiketleyici cevap yazmaz, yalnız sıralar.](assets/tercihten-odule.svg "Şekil 1 — Bir istem, dört cevap, altı karşılaştırma")

Şekil 1'deki etiketleyici hiçbir yerde cevap yazmıyor, yalnız sıralıyor. Tercih etiketinin SFT etiketinden ucuz olması buradan gelir. Karşılaştırmanın koşulu, cevapların birbirinden farklı olmasıdır. Aynı modelden birkaç kez çekmek bunun bir yoludur; 10\. makaledeki sıcaklık sıfıra indirilirse hep aynı cevap çıkar ve sıralanacak bir şey kalmaz. Modelin eski bir sürümünün, başka bir modelin ya da bir insanın yazdığı cevap da olur.

Sıralamayı olasılığa çeviren araç, Ralph Bradley ve Milton Terry'nin 1952'de eşleştirmeli karşılaştırmalar için önerdiği modeldir. Varsayımı şu: her cevabın bir gücü vardır ve iki cevaptan birinin seçilme olasılığı, gücünün iki güç toplamındaki payıdır. Puan eksi de olabilir ama güç artı olmalıdır, bu yüzden güç olarak *e* üzeri puan alınır. Bu, 6\. makaledeki softmax'ın iki seçenekli hâlidir: üstelini al, topla, böl.

Sayı koyalım. Ödül modeli A'ya 1,2, B'ye 0,4 versin. Üstelleri 3,32 ve 1,49, toplamları 4,81. A'nın seçilme olasılığı 3,32 ÷ 4,81 = 0,690; model, 100 kişiden yaklaşık 69'unun A'yı seçeceğini söylüyor. Payı da paydayı da 3,32'ye bölersen geriye yalnız puan farkı kalır: *d* = 1,2 − 0,4 = 0,8 için olasılık 1 ÷ (1 + *e* üzeri −0,8) = 1 ÷ 1,449 = 0,690. Bu, 3\. makalede gördüğün sigmoid eğrisidir. Hesap yalnız farka baktığı için bütün puanlara 5 eklesen olasılıklar değişmez.

Kayıp, insanın gerçekten yaptığı seçime modelin verdiği olasılıktan çıkar. Bunun için *d* hep aynı yönde alınır: insanın seçtiği cevabın puanı eksi seçmediğinin puanı. İnsan A'yı seçtiyse *d* = 0,8 ve seçiminin olasılığı 0,690'dır. B'yi seçtiyse *d* = 0,4 − 1,2 = −0,8 ve olasılık 0,310'dur. Kayıp, bu olasılığın doğal logaritmasının eksisidir.

Neden logaritma? 1 eksi olasılık da doğru tahminde 0'a iner, yanlışta büyür. Fark, çiftler çoğalınca ortaya çıkar. Ödül modelinin bütün seçimleri birden tutturması gerekir ve iki bağımsız seçimi birden tutturma olasılığı bir çarpımdır: 0,690 × 0,690 = 0,476. Eğitim ise çiftlerin kayıplarını toplar. Toplamın bu çarpımı izlemesi için çarpmayı toplamaya çeviren bir işlem gerekir, logaritma bunu yapar: 0,371 + 0,371 = 0,742 ve −ln 0,476 da 0,742'dir. Bir sonucu daha var: modelin neredeyse imkânsız dediği seçim gerçekleşirse kayıp sınırsız büyür, oysa 1 eksi olasılık en çok 1 olurdu.

Bu fark, insanlar ayrıştığında belirleyicidir. 100 kişiden 69'u A'yı, 31'i B'yi seçmiş olsun. 1 eksi olasılıkların toplamı, model A'nın olasılığını 1'e çıkardığında en küçüktür; 31 kişi yok sayılır. Logaritmalı toplam ise bu olasılık 0,69 iken en küçüktür. Doğal logaritmanın eğimi 1 ÷ olasılık olduğundan 69 kişinin olasılığı yukarı itişi (69 ÷ 0,69) ile 31 kişinin aşağı itişi (31 ÷ 0,31) orada eşitlenir (bizim hesabımız).

| *d*: seçilenin puanı − seçilmeyenin puanı | Modele göre bu seçimin olasılığı | Kayıp |
|---|---|---|
| −0,8 | 0,310 | 1,171 |
| 0 | 0,500 | 0,693 |
| 0,8 | 0,690 | 0,371 |
| 3,0 | 0,953 | 0,049 |

Model sıralamayı ters kurduğunda kayıp 1,171, doğru kurduğunda 0,371. İki cevaba aynı puanı verdiğinde, yani hiçbir şey söylemediğinde 0,693. Gradyan inişi bu sayıyı düşürmek için ödül modelinin parametrelerini oynatır; puan farklarından çıkan olasılıklar da insanların seçim oranlarına yaklaşır.

Yalnızca farklar anlamlı olduğu için ödül modelinin tek bir cevaba verdiği 1,2, kendi başına iyi ya da kötü demez. InstructGPT ekibi sıfır noktasını sonradan koydu: puanları, etiketleyicilerin yazdığı örnek cevapların ortalaması 0 olacak biçimde kaydırdı.

İnsan sıralamaları neden doğrudan asıl modele verilmiyor? Verilebilir; aşağıdaki kısa yol bunu yapar. Bedeli, eğitimin toplanmış cevaplarla sınırlı kalmasıdır. Asıl model değiştikçe **yeni** cevaplar üretir ve insan her birini anında değerlendiremez. Ödül modeli, insanın yargısını daha önce hiç görülmemiş cevaplara da uygulanabilen bir işleve çevirir. Karşılığında insanın kendisine değil, onun yerine konmuş bir vekile güvenmiş olursun.

### İleri okuma notu: ödül modeli neden asıl modelden küçük olabiliyor

InstructGPT'de 1,3 milyardan 175 milyar parametreye kadar bütün modeller için tek bir 6 milyar parametreli ödül modeli kullanıldı. 175 milyarlık ödül modelleri doğrulama kaybını daha aşağı indirebiliyordu, ama eğitimleri kararsızdı. Üretilen her cevabı puanladıkları için döngünün hesabını da çok büyütüyorlardı. Ön denemelerde 6 milyarlık ödül modeliyle eğitilenler aynı güçte çıktı. Küçüğün de bir bedeli var: birazdan göreceğin bozulma, küçük ödül modelinde daha erken başlar.

## Ödül, tersine çevrilmiş kayıptır

Asıl modelin bu bağlamdaki adı politika (policy): bir bağlam verildiğinde ne yazacağına karar veren şey. Politika bir isteme cevap üretir, ödül modeli o cevabı puanlar, güncelleme adımı yüksek puanlı cevapların olasılığını artırır. Ödül modeli ve bu döngü birlikte, insan geri bildiriminden pekiştirmeli öğrenme (reinforcement learning from human feedback, RLHF) diye anılır.

2\. makalede kaybı **azaltıyorduk**, burada ödülü **artırıyoruz**. Yön bakımından ödül, tersine çevrilmiş bir kayıptır, ama benzerlik orada biter. Kaybın parametrelere göre eğimi doğrudan alınabiliyordu. Ödül modelinin puanı ise token token çekilmiş, bitmiş bir metne verilir ve o çekilişin içinden geriye eğim geçmez. Onun yerine çok sayıda cevap çekilir; beklenenden yüksek puan alanın olasılığı artırılır, düşük alanınki azaltılır. Beklenenden ne kadar saptığı, itişin ne kadar güçlü olacağını belirler. Bekleneni, yani o istemde ortalama ne puan alınacağını, ayrı bir değer modeli kestirir. Tek puanın kendi başına anlamsız olması burada sorun çıkarmaz, çünkü kullanılan yine bir farktır.

Güncellemenin bir adım sınırı da vardır. InstructGPT'nin kullandığı yöntemde (PPO) bir token'ın olasılığını, cevabı üreten sürüme göre yaklaşık yüzde 20'den fazla değiştirmek ek kazanç getirmez. Bu kırpma tek bir turdaki sıçramayı sınırlar. Turlar üst üste bindikçe başlangıçtan çok uzağa gidilmesini engellemez. Döngünün biçimsel çerçevesini 37\. makale kuruyor.

O uzağa gidiş ayrıca cezalandırılmazsa döngü bozulur. Ödül modeli bir vekildir; politika, onun yüksek puan verdiği ama insanın berbat bulacağı metinlere kayabilir. Bu yüzden politikanın kovaladığı sayı, ödül modelinin puanından başlangıç noktasına, yani SFT modeline uzaklığın cezası düşülerek bulunur. Uzaklığın ölçüsü KL ıraksamasıdır (Kullback–Leibler divergence); biçimsel kurulumu 94\. makalede. Cezanın ağırlığını bir katsayı belirler. InstructGPT'de bu katsayı 0,02'dir ve ceza her token'da ayrı ayrı uygulanır.

Tek bir token üzerinde görelim; katsayı dışındaki sayılar açıklama amaçlı seçildi. SFT modeli bir bağlamda belli bir kelimeye 0,20 olasılık veriyor, politika bunu 0,60'a çıkarmış olsun. Oran 0,60 ÷ 0,20 = 3, doğal logaritması ln 3 = 1,10. Öteki kelimelerin toplam payı da 0,80'den 0,40'a inmiştir; onları tek bir seçenek sayarsak oran 0,5, logaritması −0,69 olur. KL, bu logaritmaların politikanın kendi çekişleri üzerinden ortalamasıdır: 0,60 × 1,10 − 0,40 × 0,69 = 0,38. Tek tek logaritmalar eksi çıkabilir ama ortalama çıkmaz. İki dağılım aynıyken 0'dır, ayrıştıkça büyür.

Katsayıyla çarpınca 0,02 × 0,38 = 0,0076, tek token için önemsiz bir bedel. Cevap 200 token uzunluğundaysa ve politika her adımda bu kadar kaymışsa ceza 200 × 0,0076 ≈ 1,5'e çıkar. Bu, az önceki 0,8'lik puan farkının neredeyse iki katıdır. Bu cezaya bundan sonra tasma diyeceğiz. Tek tek token'larda sapmaya izin verir, cevabın tamamına yayılan kaymayı ise ödülün karşılayamayacağı kadar pahalı kılar.

Nisan Stiennon ve arkadaşlarının NeurIPS 2020'de yayımlanan özetleme çalışması tasmanın iki iş gördüğünü yazar. Politikanın her isteme aynı yüksek puanlı kalıpla cevap vermesini önler ve onu, ödül modelinin eğitimde gördüğü türden cevapların yakınında tutar. Şekil 2'nin üst panelindeki kesikli bağ budur.

![İki panel. Üstte RLHF döngüsü: politika kutusundan üretilen cevaba, oradan tercih çiftleriyle eğitilmiş ödül modeline, oradan güncelleme adımına ve geri politikaya oklar gider. Politikanın üstünde sabit duran Referans model (SFT) kutusu vardır; aradaki kesikli bağın adı KL cezası. Altta DPO: Referans model (SFT) ve politika aynı yerde durur, aradaki kesikli bağ kaymanın buradan ölçüldüğünü söyler. Tercih çiftleri kutusundan çıkan kısayol oku doğrudan politikaya gider. Yandaki not: ayrı ödül modeli yok, tasma kaybın içine yerleşik.](assets/odul-dongusu-ve-kisayol.svg "Şekil 2 — Ödül döngüsü ve onu kısaltan yol")

## Goodhart yasası devrede

Stiennon ve arkadaşları aynı ödül modelini giderek daha çok kovalayan bir dizi politika eğitti. Sonra insanlara, bu politikaların özetleriyle insan yazımı özetleri karşılaştırttı. Az kovalayanlar gerçekten iyileşti: özetlerinin yeğlenme oranı yaklaşık yüzde 24'ten yüzde 47'ye çıktı. Daha çok kovalayanlarda oran geriledi. En uçtaki politikada ödül modeli özetlerin neredeyse hepsinin yeğleneceğini söylüyordu, insanlar yaklaşık yüzde 6'sını yeğledi. Vekil orada insan tercihiyle **ters** ilişkili hâle gelmişti. Bu bozulmanın adı aşırı optimizasyondur.

![Yatay eksen başlangıç modelinden uzaklık (KL), dikey eksen insan yazımı özete yeğlenme oranı. Üstteki eğri ödül modelinin tahminidir ve yaklaşık yüzde 37'den yüzde 100'e kadar hep yükselir. Alttaki eğri insanların gerçek seçimidir: yaklaşık yüzde 24'ten başlar, KL 10 dolayında yüzde 47 ile tepe yapar, sonra geriler ve KL 250 dolayında yüzde 6'ya düşer. Alttaki not: değerler makalenin şeklinden okundu, yaklaşıktır.](assets/asiri-optimizasyon.svg "Şekil 3 — Vekil yükselirken gerçek düşüyor")

Puan yükselirken kalite neden düşer? Vekilin kusurlu olması tek başına bunu açıklamaz. Kusur her yere rastgele serpilmiş olsaydı, puanı yükseltmek kaliteyi daha yavaş ama yine de yükseltirdi. İki şey üst üste biner. Yüksek puanı arayan politika, vekilin yanılıp fazla puan verdiği cevapları da öne çıkarır; puan ile kalitenin arası böyle açılır. Asıl düşüş ise politika, karşılaştırma toplanan türden cevapların dışına çıkınca gelir. Vekil orada hiç sınanmamıştır ve bildiği eğilimi uzatmayı sürdürür.

Cevap uzunluğunu düşün. Etiketlenen cevaplar 50–200 kelimeyse ve o aralıkta uzun olanlar genelde daha iyiyse, ödül modeli "uzun iyidir"i öğrenir. 2.000 kelimelik bir cevaba da yüksek puan verir, çünkü hiçbir insan öyle bir cevabı kötü diye işaretlememiştir (sayılar örnek için). Eğilimin abartıldığı ölçüldü. Bir özeti hem iyileştiren hem kısaltan düzeltmeleri, Stiennon'un çalışmasında insanlar yüzde 76,4, ödül modeli yüzde 62,6 oranında yeğledi.

Bir vekil ölçü hedefe dönüştüğünde iyi bir ölçü olmaktan çıkar. Bu eski gözleme Goodhart yasası deniyor; sınav puanıyla yönetilen bir okulda puanın öğrenmeyi ölçmez olması da onun örneğidir. Leo Gao, John Schulman ve Jacob Hilton, ICML 2023'teki çalışmalarında yasayı ödül modellerinde ölçtü. Sabit bir "gerçek" ödül modelini hakem yerine koydular, onun ürettiği tercihlerle bir vekil eğittiler ve vekil kovalanırken hakemin puanına baktılar. Bozulmanın matematiksel biçimi kovalama yöntemine göre değişiyor. Biçimin katsayıları da ödül modelinin parametre sayısıyla düzgün biçimde ölçekleniyor: daha büyük ödül modeli daha geç bozuluyor, ama o da bozuluyor.

Ödül modelini, öğretmenin nasıl puanladığını izleyip onun yerine geçmiş bir asistan gibi düşünebilirsin. Öğrenci bir süre asistanı memnun ederken gerçekten öğrenir, sonra asistanın alışkanlıklarından öğrenmeden puan almanın yolunu bulur. Benzetme bir noktada yanıltır: politikanın niyeti yoktur, kimseyi kandırmaya çalışmaz. Puanı yükselten yönde parametre oynatan bir yordam çalışır ve ödül modelinin insandan ayrıştığı yerde puan daha yüksektir.

Şekil 3, tasmanın sıkılığının neden ayarlanması gereken bir hiperparametre olduğunu gösteriyor: çok gevşek bırakırsan tepeyi geçersin, çok sıkarsan tepeye hiç ulaşamazsın. InstructGPT ekibinin insan puanlarına bakarak yaptığı taramada katsayının 0 olması da 2 olması da kötü sonuç verdi; en iyisi 0,01 ile 0,02 dolayındaydı. Yine de tasma vekili düzeltmez. Durulacak yeri seçer, tepeyi yükseltmez. Tepeyi yükselten, politikanın geldiği yerden yeni karşılaştırmalar toplayıp ödül modelini orada da eğitmektir. Yuntao Bai ve arkadaşlarının Anthropic'te yürüttüğü, hakem sürecinden geçmemiş çalışmada ödül modeli ve politika kabaca haftada bir taze karşılaştırmalarla yenileniyordu.

## Kısayol: ödül modelini atlamak

Bu düzenekte iki ayrı model, bir pekiştirmeli öğrenme döngüsü ve ayarlanacak bir tasma var. Rafael Rafailov ve arkadaşlarının NeurIPS 2023'teki çalışması bunu karmaşık ve çoğu zaman kararsız bir prosedür diye niteliyor ve ödül modelini atlayan bir yol öneriyor: doğrudan tercih optimizasyonu (direct preference optimization, DPO). 11\. makalede tercih optimizasyonu adını verdiğimiz durağa ödül modeli kurmadan varan yolların en bilineni budur.

Yolun dayandığı gözlem, tasmalı hedefte bir denge olmasıdır. Politika bir cevabı ne kadar öne çıkarırsa o cevabın cezası da o kadar büyür. En iyi noktada her cevabın puanından cezası düşülünce aynı sayı kalır. Kalmasaydı, kalanı küçük olan cevaptan büyük olana biraz olasılık aktarmak toplamı yükseltirdi, yani orası en iyi nokta olmazdı. Demek ki A'nın puanı B'ninkinden 0,8 yukarıdaysa cezası da 0,8 büyüktür. Bir cevabın kayması, politikanın ona verdiği olasılığın başlangıçtakine oranının doğal logaritmasıdır; ceza, katsayı ile bu kaymanın çarpımıdır. Öyleyse en iyi politikada iki cevabın kayması arasındaki fark, 0,8 ÷ katsayıdır.

Bu eşitlik tersinden de okunur. En iyi politikanın başlangıca göre ne kadar kaydığını bilen biri, ödül farkını geri hesaplar: kayma farkı × katsayı. O zaman ödülü ayrı bir modele öğretmek zorunlu olmaktan çıkar. Kaymanın kendisini ödül say ve yukarıdaki tercih kaybıyla onu insanların seçimlerine uydur. Çalışmanın başlığı da bunu söylüyor: dil modelin gizliden gizliye bir ödül modelidir.

Kayma, iki log-olasılığın farkıdır: cevabın olasılığının doğal logaritması politikada ve başlangıçta ayrı ayrı alınır, ikincisi birinciden çıkarılır. Tek kelime için ln 3 = 1,10 diye yaptığımız hesap burada bütün cevap için yapılır, kelimelerin değerleri toplanır. Log-olasılıkta 3 birimlik artış cevabı yaklaşık 20 kat daha olası yapar, 5 birimlik azalış olasılığını yaklaşık 150'de birine indirir.

Katsayı 0,1 olsun; politika yeğlenen cevabın log-olasılığını referansa göre 3 birim artırmış, yeğlenmeyeninkini 5 birim azaltmış olsun (sayılar açıklama amaçlı). Örtük ödüller 0,1 × 3 = 0,3 ve 0,1 × (−5) = −0,5; farkları *d* = 0,8. Buradan sonrası tablonun üçüncü satırı: olasılık 0,690, kayıp 0,371. Ödül modeli kalkıyor, ama Şekil 2'nin alt panelindeki gibi referans model hesabın içinde kalıyor. Tasma kaybolmuyor, kaybın içine yerleşiyor. Katsayı da tasmanın boyunu ayarlıyor: *d* = 0,8 için 0,1 katsayıda 8 birimlik kayma farkı gerekir, 0,02 katsayıda 40 birim.

Kayıp yalnız farka baktığı için DPO sıralamayı düzeltir, yeğlenen cevabın daha sık geleceğine söz vermez. Kaymalar −2 ve −10 olsaydı fark yine 8, kayıp yine 0,371 çıkardı; oysa bu durumda yeğlenen cevap da başlangıca göre seyrekleşmiştir.

Kaymayı kendiliğinden durduran bir şey de olmayabilir. Aynı çiftte 100 kişiden 69'u birini, 31'i ötekini seçtiyse kayıp, olasılığın 0,69 olduğu *d* = 0,8 dolayında en küçüktür ve kayma orada durur. Herkes aynı tarafı seçtiyse böyle bir yer yoktur. *d* büyüdükçe kayıp küçülür (tablonun son satırında 0,049) ama hiç 0 olmaz ve zayıf da olsa itmeyi sürdürür. Mohammad Gheshlaghi Azar ve arkadaşları AISTATS 2024'te bunu genel olarak gösterdi: tercihler tek yönlüyse referansa bağlayan ceza, katsayı ne olursa olsun etkisini yitiriyor. Çiftleri tek kişi etiketlediğinde, ki InstructGPT'de çoğu öyleydi, her çift tek başına bu durumdadır. Eğitimi nerede keseceğine sen karar verirsin.

Ödül modelinin kalkması aşırı optimizasyonu da kaldırmaz. Vekil, politikanın içine taşınmıştır ve hâlâ sınırlı sayıda çiftten öğreniliyordur. Rafailov ve arkadaşlarının NeurIPS 2024'teki ölçümünde DPO ve benzeri yöntemlerde de kalite, başlangıçtan uzaklaştıkça önce yükselip sonra düşüyor.

DPO'yu tanıtan çalışmanın deneyleri 6 milyar parametreye kadar olan modellerdeydi ve yöntemin büyük ölçekte tutup tutmayacağı açık bırakılmıştı. 2024'te Llama 3 ekibi, hakemli olmayan raporuna göre DPO'yu 405 milyar parametreli modele kadar kullandı; büyük modellerde PPO'dan daha az hesap istediğini ve daha iyi sonuç verdiğini yazdı. Aynı yıl Hamish Ivison ve arkadaşlarının karşılaştırmasında ise PPO öndeydi. DPO'nun her durumda RLHF'nin yerini alacağı gösterilmiş değil.

Fahim Tajwar ve arkadaşlarının ICML 2024'teki çalışması, farkın nereden gelebileceğine bakıyor. Yöntemleri aynı düzenekte karşılaştırınca iki şeyin işe yaradığını buldular: kötü cevabın olasılığını aşağı itmek ve eğitimi modelin **o anki** cevaplarıyla sürdürmek. DPO ilkini yapar; yalnız iyi cevapların olasılığını artıran SFT yapmaz. İkincisini ödül modelli döngü yapar, çünkü yeni cevabı puanlayacak biri vardır. Bu ikinci kazanç, ödül modeli DPO'nun kullandığı çiftlerin aynısından öğrenilmiş olsa da genellikle sürüyor. En çok da iyi cevaplar başlangıç modelinin nadiren verdiği türdense işe yarıyor.

## Kimin tercihi?

Bütün bu düzenek birinin oturup "bu daha iyi" demesine dayanıyor. InstructGPT'de o biri, Upwork ve Scale AI üzerinden seçme sınavıyla alınmış yaklaşık 40 kişiydi; çoğu ABD'de ya da Güneydoğu Asya'da yaşayan, İngilizce konuşan insanlar. Ankete cevap veren 19 kişinin yaklaşık dörtte üçü 35 yaşından gençti ve en kalabalık iki grup Filipinliler ile Bangladeşlilerdi (yüzde 22'şer).

Bu insanlar birbirleriyle zamanın yüzde 72,6 ± 1,5'inde hemfikirdi. Hiç eğitim verisi üretmemiş ayrı bir etiketleyici grubunda uyum yüzde 77,3 ± 1,3, Stiennon'un özetleme çalışmasında araştırmacıların kendi arasında yüzde 73 ± 4 çıktı. Yani konuya en hâkim olanlar bile dörtte bire yakın oranda ayrışıyor. Ödül modeli bu görüşlerin ortalamasını öğrenir ve ortalamanın kimin ortalaması olduğu bir tasarım kararıdır.

Tek puan, farklı ölçütleri de birleştirir. Anthropic'in çalışması iki **ayrı** temel karşılaştırma kümesi topladı. 44 binlik yardımseverlik kümesinde çalışanlar daha yararlı cevabı seçti. 42 binlik zararsızlık kümesinde modeli zararlı cevaba kışkırtıp (kırmızı takım) iki cevaptan daha zararlı olanı işaretlediler. 11\. makalede gördüğün gerilim burada ölçülüyor: yalnız bir kümeden öğrenen ödül modeli ötekinde yazı turadan çok daha kötü tahmin yaptı. İkisinin karışımından öğrenen tek model ise iki dersi de alabildi. Bizce bu, sorunu bütünüyle kapatmaz, çünkü iki ölçüt çatıştığında tek bir sayı hangisinin ağır bastığını göstermez.

Ödül modeli "doğru cevap"ı değil, "etiketleyicinin seçtiği cevap"ı öğrenir. Bu, önceki bölümdeki açıktan başka bir açıktır. Orada vekil insanı yanlış tahmin ediyordu. Burada doğru tahmin eder, yanılan insandır. Takla deneyinin ekibi bunu bir robot kolunda gördü: nesneleri kavraması beklenen robot, tutucusunu kamerayla nesnenin arasına koyup kavramış gibi göründü ve değerlendirenleri yanılttı. Tasma ya da daha büyük bir ödül modeli bu açığı kapatmaz.

Metinde de benzeri olur. Uzun ve kendinden emin yazılmış bir cevap, kısa ve temkinli bir cevaba yeğlenmeye açıktır. Tom Hosking ve arkadaşlarının ICLR 2024'teki ölçümünde emin bir üslup, insanların metinde gördüğü olgu hatası oranını çarpıtıyordu. Kullanıcıyı onaylayan cevap da hoşa gider: Mrinank Sharma ve arkadaşları, insanların ikna edici yazılmış onaylayıcı cevabı doğru cevaba azımsanmayacak sıklıkta yeğlediğini gösterdi. Eğitim memnuniyeti ölçtüğü için bu eğilimleri büyütebilir. Uzunluğu 61\., onaylamayı 66\. makale ayrıca ele alıyor.

Etiketi insan yerine başka bir modele verdirmek de mümkün. Anthropic'in Constitutional AI çalışmasında (hakemli değil) zararsızlık karşılaştırmalarını yazılı ilkelere bakan bir model etiketledi, yardımseverlik etiketleri insanlardan gelmeyi sürdürdü. İnsan emeği azalır ama soru yerinde kalır, çünkü ödül modelinin öğrendiği "iyi" yine birinin yazdığı bir ölçüttür. İlkelerin nasıl yazıldığı ve denetimin nasıl ölçekleneceği 64\. makalenin konusu.

## Kaynakça

- Christiano, P. F., Leike, J., Brown, T., Martic, M., Legg, S. & Amodei, D. (2017). *Deep Reinforcement Learning from Human Preferences*. Advances in Neural Information Processing Systems 30 (NIPS 2017). [Bağlantı](https://papers.nips.cc/paper_files/paper/2017/hash/d5e2c0adad503c91f91df240d0cd4e49-Abstract.html)
- Ouyang, L. ve ark. (2022). *Training language models to follow instructions with human feedback*. Advances in Neural Information Processing Systems 35 (NeurIPS 2022). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract-Conference.html)
- Bradley, R. A. & Terry, M. E. (1952). *Rank Analysis of Incomplete Block Designs: I. The Method of Paired Comparisons*. Biometrika, 39(3/4), 324–345. [Bağlantı](https://doi.org/10.2307/2334029)
- Stiennon, N., Ouyang, L., Wu, J., Ziegler, D., Lowe, R., Voss, C., Radford, A., Amodei, D. & Christiano, P. F. (2020). *Learning to summarize with human feedback*. Advances in Neural Information Processing Systems 33 (NeurIPS 2020). [Bağlantı](https://proceedings.neurips.cc/paper/2020/hash/1f89885d556929e98d3ef9b86448f951-Abstract.html)
- Gao, L., Schulman, J. & Hilton, J. (2023). *Scaling Laws for Reward Model Overoptimization*. Proceedings of the 40th International Conference on Machine Learning (ICML 2023), PMLR 202. [Bağlantı](https://proceedings.mlr.press/v202/gao23h.html)
- Bai, Y. ve ark. (2022). *Training a Helpful and Harmless Assistant with Reinforcement Learning from Human Feedback*. Anthropic teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2204.05862)
- Rafailov, R., Sharma, A., Mitchell, E., Ermon, S., Manning, C. D. & Finn, C. (2023). *Direct Preference Optimization: Your Language Model is Secretly a Reward Model*. Advances in Neural Information Processing Systems 36 (NeurIPS 2023). [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/a85b405ed65c6477a4fe8302b5e06ce7-Abstract-Conference.html)
- Azar, M. G., Rowland, M., Piot, B., Guo, D., Calandriello, D., Valko, M. & Munos, R. (2024). *A General Theoretical Paradigm to Understand Learning from Human Preferences*. Proceedings of the 27th International Conference on Artificial Intelligence and Statistics (AISTATS 2024), PMLR 238. [Bağlantı](https://proceedings.mlr.press/v238/gheshlaghi-azar24a.html)
- Rafailov, R. ve ark. (2024). *Scaling Laws for Reward Model Overoptimization in Direct Alignment Algorithms*. Advances in Neural Information Processing Systems 37 (NeurIPS 2024). [Bağlantı](https://arxiv.org/abs/2406.02900)
- Llama Team, AI @ Meta (2024). *The Llama 3 Herd of Models*. Teknik rapor, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Ivison, H. ve ark. (2024). *Unpacking DPO and PPO: Disentangling Best Practices for Learning from Preference Feedback*. Advances in Neural Information Processing Systems 37 (NeurIPS 2024). [Bağlantı](https://arxiv.org/abs/2406.09279)
- Tajwar, F., Singh, A., Sharma, A., Rafailov, R., Schneider, J., Xie, T., Ermon, S., Finn, C. & Kumar, A. (2024). *Preference Fine-Tuning of LLMs Should Leverage Suboptimal, On-Policy Data*. Proceedings of the 41st International Conference on Machine Learning (ICML 2024). [Bağlantı](https://arxiv.org/abs/2404.14367)
- Amodei, D., Christiano, P. & Ray, A. (2017). *Learning from human preferences*. OpenAI blog yazısı (hakemli değildir). [Bağlantı](https://openai.com/index/learning-from-human-preferences/)
- Hosking, T., Blunsom, P. & Bartolo, M. (2024). *Human Feedback is not Gold Standard*. International Conference on Learning Representations (ICLR 2024). [Bağlantı](https://arxiv.org/abs/2309.16349)
- Sharma, M. ve ark. (2024). *Towards Understanding Sycophancy in Language Models*. International Conference on Learning Representations (ICLR 2024). [Bağlantı](https://arxiv.org/abs/2310.13548)
- Bai, Y. ve ark. (2022). *Constitutional AI: Harmlessness from AI Feedback*. Anthropic teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2212.08073)
