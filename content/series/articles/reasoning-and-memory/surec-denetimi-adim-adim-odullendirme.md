---
article_id: article_90e32fe9-931e-43a7-a016-15175f7ba5ff
title: "Süreç Denetimi: Adım Adım Ödüllendirme"
slug: surec-denetimi-adim-adim-odullendirme
category: reasoning-and-memory
level: intermediate
reading_order: 38
summary: "Doğru cevaba bozuk bir adımla varan çözüm neden tam puan alır, puanı her adıma vermek neyi değiştirir? Yazı, adım etiketini kimin ve neye bakarak yazdığını, bunun seçimde ve eğitimde nasıl farklı sonuçlar doğurduğunu ölçümlerle gösterir."
tags:
  - surec-denetimi
  - sonuc-denetimi
  - dogrulayici
  - kredi-atama
  - adim-etiketi
content_hash: sha256:71e8f32e16793764a2568d79c6685e17226be18a45f823496b3982cf02e8535a
classification_version: 1
classification_batch: 8
revised_at: "2026-12-24"
revision_note: "Yakın doğrulukta üç kat bozuk gerekçe karşılaştırması eşlenik düzenlerle düzeltildi; boş adımın düşük puan alacağı ve genel modellerin süreç doğrulayıcılarını hep geçtiği sanısı kaldırıldı."
---
## Sondaki tek sayı

Bir kutuda 48 beyaz, 16 siyah bilye var; siyahların oranı soruluyor. Bir model şöyle çözsün: toplam 48 + 16 = 64 bilye eder, siyahların payı 16/64'tür, üstteki ve alttaki 6'ları silince 1/4 kalır, 1/4 da yüzde 25'tir. Cevap doğru. Ama 6'ları silmek diye bir kural yok. Aynı işlem 12/24'ün 2'lerini silince de 1/4 verir, oysa 12/24 yarımdır.

34\. makaledeki kural tabanlı ödül bu çözüme tam puan verir, çünkü yalnız nihai cevaba bakar. 37\. makalede bunun eğitimdeki sonucunu gördük: sondaki tek sayı zincirin bütün adımlarına dağılır, silme adımının olasılığı da öbürleriyle birlikte artar. Aynı kural başka sorularda yanlış cevap verdikçe ortalama onu geri itebilir, ama bunun için çok örnek gerekir. Sorunun adı kredi atamaydı.

Akla gelen çare, puanı her adıma ayrı vermek. O zaman bir adımın iyi olduğunu kimin, neye bakarak söyleyeceği sorusu çıkıyor.

## İki denetim biçimi

Ayrım basit. **Sonuç denetimi** (outcome supervision), geri bildirimi yalnızca nihai sonuca göre verir: cevap doğru mu, değil mi. **Süreç denetimi** (process supervision), zincirin her adımına ayrı bir geri bildirim verir: bu adım doğru mu, değil mi.

Etiketlerle eğitilen puanlayıcı iki yerde kullanılır. 35\. makaledeki gibi aday çözümler arasından seçim yaparken ona doğrulayıcı denir; puanı çözümü yazan modeli eğiten ödül olunca adı ödül modelidir. Sonuç denetimli puanlayıcı kaynaklarda outcome reward model (ORM), süreç denetimli olan process reward model (PRM) diye geçer.

Belirleyici olan, etiketin neye baktığıdır. 35\. makaledeki doğrulayıcı puanını her token'dan sonra yazıyordu, ama her token'da tahmin ettiği şey nihai cevabın doğru çıkıp çıkmayacağıydı. Bu yüzden o da sonuç denetimliydi.

![Dikey bir çizgiyle ayrılmış iki bölmede aynı çözüm yazılı. Adımlar: 48 + 16 = 64 bilye; siyahların payı 16/64; 6'ları sil, 16/64'ten 1/4; 1/4 = %25. Nihai cevap %25 ve doğru. Solda, sonuç denetiminde, yalnız nihai cevabın yanında olumlu yazar; altında tek sayının bütün zincire ait olduğu belirtilir. Sağda, süreç denetiminde, her adımın yanında bir işaret vardır: birinci, ikinci ve dördüncü olumlu, vurgulu kutudaki üçüncü olumsuz. Altında hatanın yerinin belli, cevabın yine doğru olduğu yazar. Şeklin altındaki not, üçüncü adımın hatalı olduğunu ve sonuç denetiminin bunu göremediğini söyler.](assets/sonuc-ve-surec-odulu.svg "Şekil 1 — Aynı zincir, iki farklı geri bildirim")

Şekil 1'de fark üçüncü adımda. Sonuç denetimi bu çözümü kusursuz sayar. Bu etiketle eğitilen doğrulayıcı 6'ları silen çözüme yüksek puan vermeyi, çözümü yazan model de o adımı daha sık atmayı öğrenir. Süreç denetimi üçüncü adımı olumsuz işaretler. Dördüncü adım olumlu kalır, çünkü 1/4'ü yüzde 25'e çevirmek kendi başına doğru bir işlemdir.

Süreç denetiminin lehine üç gerekçe var. Birincisi bilgi miktarı: hatanın **nerede** olduğunu söylemek, olduğunu söylemekten fazlasıdır. Zor bir soruda denemelerin çoğu zaten yanlıştır. Diyelim on çözümün dokuzu yanlış çıktı (sayılar uydurma). "Yanlış" etiketi dokuz kez aynı şeyi söyler. "Hata beşinci adımda" diyen etiket ise ilk dört adımın sağlam olduğunu da öğretir.

İkinci gerekçe denetlenebilirlik: insan etiketi okunabilir, ödülün neyi ödüllendirdiği görülür. Üçüncüsü, modelin insanın onayladığı bir zinciri izlemeye teşvik edilmesi; sonuç denetimi zincire hiç bakmaz. Bu ikisi yalnız etiketi insan yazdığı sürece geçerlidir.

## İlk karşılaştırma: aynı puan, farklı zincir

Jonathan Uesato ve arkadaşlarının 2022 tarihli raporu iki yaklaşımı ilkokul matematiği sorularında yan yana koydu. Rapor **hakemli değildir**.

Çalışmanın en değerli katkısı bir yöntemden çok bir **ölçü**: iz hatası. Nihai cevabı doğru çıkan çözümleri alıp insanlara adım adım okutuyorlar: içinde en az bir yanlış adım var mı? Cevabı yanlış olan çözüm kolayca ayıklanır; asıl tehlike, doğru cevabın arkasında kalan hatadır. Yanında klasik ölçü de duruyor: nihai cevap hatası.

| Modelin eğitimi (ikisi de hata oranı, düşük olan iyi) | nihai cevap hatası | iz hatası |
|---|---|---|
| birkaç örnek + cevap ödülü | %23,5 | %19,8 |
| insan çözümlerini taklit | %22,3 | %11,4 |
| birkaç örnek + cevap ödülü, sonra seçim | %16,6 | %12,4 |
| insan çözümlerini taklit, sonra seçim | %14,8 | %4,4 |
| insan çözümlerini taklit + cevap ödülü, sonra seçim | %14,2 | %3,7 |

"Taklit" satırlarında adımlara tek tek doğru ya da yanlış denmiyor; süreç bilgisi, insanların adım adım yazdığı çözümlerle ince ayardan geliyor. "Seçim" ise yalnız nihai cevap etiketiyle eğitilmiş bir ödül modelinin adaylar arasından birini alması demek; seçimsiz iki satırda cevabı adayların çoğunluk oyu belirliyor.

İlk iki satırı karşılaştır, sonra üçüncüyle dördüncüyü. Yalnız nihai cevaba bakan biri bu modelleri neredeyse eşit sayardı; fark bir iki puan. Doğru cevabın arkasındaki bozuk gerekçe ise ilk çiftte 1,7, ikinci çiftte 2,8 kat sık. İz hataları kaba sayılardır, çünkü denetçiler her çözümde uzlaşmıyor: 12,4'ün aralığı 2,1 ile 22,8 arasında.

Suç tek başına cevap ödülünde değil. Son satırda aynı ödül, insan çözümleriyle başlamış bir modele uygulanıyor ve iz hatası 3,7'ye iniyor. Gerekçenin kalitesini modelin nereden başladığı da belirliyor.

Adımlara tek tek etiket verilen bir düzen de denendi. Seçimi yapan ödül modeli cevap yerine adım etiketiyle eğitilince dördüncü satır ancak 14,1 ve 3,5'e iniyor. Olası nedeni çalışmanın başka bir bulgusunda: yalnızca nihai cevap etiketiyle eğitilen ödül modelinin tahminleri, öğretildiği türden etiketle, yani cevabın doğruluğuyla yüzde 77 uyuşuyor; hiç görmediği **adım etiketleriyle** ise yüzde 85. Sonuç denetimli bir doğrulayıcı, kimse söylemeden adımların doğruluğunu yaklaşık olarak öğrenmiş. Yazarların tahmini makul: bir modelin adımların doğruluğunu tanıması, cevabı kafadan hesaplayıp karşılaştırmasından kolay.

Yazarlar bir uyarı da düşüyor: matematikte "yanlış gerekçeyle doğru cevap" görece nadirdir, dolayısıyla bulgular başka alanlara olduğu gibi taşınmayabilir.

## Ölçek büyüyünce ayrışma

Hunter Lightman ve arkadaşlarının ICLR 2024'te sunduğu çalışma karşılaştırmayı üç değişiklikle tekrarlıyor: daha güçlü bir temel model, çok daha fazla insan geri bildirimi ve daha zor bir küme, lise yarışma matematiği. Çözümleri yazan model burada sabit tutuluyor; eğitilen yalnızca seçimi yapan doğrulayıcı.

İnsan denetçiler, modelin ürettiği çözümlerin her adımını olumlu, olumsuz ya da nötr diye etiketliyor. Nötr adım doğru ve makuldür ama çözümü ilerletmez; olumlu adım hem doğrudur hem ilerletir. Ortaya çıkan küme, 12 bin soruya üretilmiş 75 bin çözüm üzerinde **800 bin adım etiketi**. Etiketleme ilk hatalı adımda duruyor. Böylece yanlış bir çözümde iki yöntemin tek farkı, hatanın yerini bilmek oluyor.

Sonuçlar, doğrulayıcıyı 35\. makaledeki gibi en iyi-N seçiminde kullanarak ölçülüyor. Soru başına 1.860 çözüm üretilip biri seçildiğinde:

| Seçici | nihai cevabı doğru soru oranı |
|---|---|
| çoğunluk oyu | %69,6 |
| sonuç denetimli doğrulayıcı | %72,4 |
| süreç denetimli doğrulayıcı | %78,2 |

![Yatay eksende logaritmik ölçekte soru başına aday çözüm sayısı (1, 10, 100, 1000), dikey eksende çözülen soru oranı olan üç eğri. Üçü tek adayda aynı noktadan başlar ve yükselir. En altta çoğunluk oyu, onun biraz üstünde sonuç denetimli doğrulayıcı, en üstte süreç denetimli doğrulayıcı vardır; süreç denetimli eğri aday sayısı büyüdükçe ötekilerden ayrılır. Sağ uçtaki değerler yüzde 69,6, yüzde 72,4 ve yüzde 78,2. Alttaki notlar, tek aday varken seçecek bir şey olmadığını, eğrilerin biçiminin şematik, sağ uçtaki değerlerin ise 1.860 adayda ölçülmüş olduğunu söyler.](assets/en-iyi-n-egrileri.svg "Şekil 2 — Aday sayısı büyüdükçe fark açılıyor")

Aday sayısı büyüdükçe süreç denetimli seçici ötekilerden uzaklaşıyor (Şekil 2). 35\. makaledeki ölçümde dört yüz adaydan sonra başarı düşüyordu, çünkü çok aday arasında doğrulayıcıyı kandıran bir çözüme rastlama ihtimali artıyordu. Lightman ve arkadaşları en kolay sorularda bunun hafif bir örneğini görüyor: aday arttıkça sonuç denetimli seçicinin başarısı biraz geriliyor, süreç denetimli olanınki aynı adaylarda gerilemiyor. Çok aday üretmeye harcanan hesabı işe yarar kılan, zor kandırılan bir seçicidir.

Süreç denetimli doğrulayıcı her adıma ayrı bir olasılık verir; çözümün tek bir puanı gerekince bu olasılıklar **çarpılır**, yani puan "bütün adımların doğru olma olasılığı" olarak okunur. Üç adımın olasılıkları 0,99, 0,99 ve 0,60 ise çözümün puanı 0,59'dur: tek bir kötü adım çözümün tamamını dibe çeker. Küçük kuşkular da birikir: her biri 0,90 olan on adım 0,35 eder.

Çalışma karşılaştırmasının iki sınırını kaydediyor. Birincisi, iki doğrulayıcının eğitim kümeleri eşdeğer değil: süreç kümesi çok daha küçük ve özellikle yanlış cevaplı çözümlerden seçilmiş. İkincisi, cevap etiketi bozuk gerekçeyle doğruya varan çözümü olumlu sayıyor; sonuç denetimli doğrulayıcı bu yüzden de geride kalmış olabilir. Etiketleri büyük süreç doğrulayıcısının verdiği, koşulları eşitlenmiş küçük bir deneyde de süreç denetimi bütün veri ölçeklerinde önde çıkıyor.

Ayrı bir deney, hangi çözümlerin etiketleneceğine bakıyor. Rastgele seçmek yerine doğrulayıcının yüksek puan verdiği ama cevabı yanlış olan çözümleri seçmek, aynı başarıya yaklaşık 2,6 kat az etiketle varıyor. Etiket bütçesi kısıtlıysa nereye harcandığı, ne kadar harcandığı kadar önemli.

## Etiketi kim yazacak

Sekiz yüz bin insan etiketi, yöntemin en görünür maliyeti. 34\. makalede doğru cevap elde olduğu için denetim bedavaydı; süreç denetimi o bedavalığı geri alıyor.

Peiyi Wang ve arkadaşlarının ACL 2024'te sunduğu çalışma, Math-Shepherd, insan etiketini devreden çıkarmanın bir yolunu veriyor. Bir adımın kalitesi, o adımdan sonra doğru cevaba varma **potansiyeli** olarak tanımlanıyor. Ölçmek için bir "tamamlayıcı" model, o adımdan itibaren birkaç ayrı devam üretiyor ve kaçının doğru cevaba vardığına bakılıyor. Katı ölçümde adım, devamlardan en az biri doğruya varıyorsa olumlu sayılıyor; yumuşak ölçümde etiket doğrudan doğruya varan devamların oranı oluyor.

Sayıyla görelim. Bir adımdan sekiz devam üretilmiş olsun ve bunların üçü doğru cevaba varsın. Katı ölçümde etiket 1'dir; en az bir devam vardığı için adım "iyi" sayılır. Yumuşak ölçümde etiket 3 bölü 8, yani 0,375'tir. Bir başka adımın sekiz devamının yedisi doğruya varıyorsa katı ölçümde ikisi de 1 alır ama yumuşak ölçümde biri 0,375, öbürü 0,875 alır.

Yumuşak etiket, 37\. makaledeki değer işlevinin kaba bir kestirimidir: buradan sonrası ne kadar iyi? Kabadır, çünkü sekiz denemeye dayanır ve devamları çözümü yazan modelin kendisi yerine başka bir model yazar. Katı etiket ise çok cömerttir. Her devamın tutma şansı yalnız 0,30 olsa, sekizinden en az birinin tutma olasılığı 1 − 0,7⁸ = 0,94'tür. Çalışma doğrulayıcısını kolaylık için katı etiketle eğitiyor.

Adım etiketi böylece başka bir soruyu cevaplamaya başladı. Hatalı bir adım, model onu sonradan telafi edebiliyorsa yüksek puan alabilir. Bilye çözümündeki silme adımı bunun uç hâli: elde 1/4 kaldığı için devamların neredeyse hepsi yüzde 25'e varır, adım tam puan alır. Ucuzluğun bedeli bu: ölçüt nesnel olmaktan çıkıp modele göreli hâle geliyor. İnsanın onayı ve okunabilir bir gerekçe de etiketle birlikte gidiyor.

Yine de işe yarıyor. Adım puanı, 7 milyar parametreli bir modeli eğiten tek ödül olarak kullanıldığında:

| Nihai cevap doğruluğu | ilkokul matematiği | lise yarışma matematiği |
|---|---|---|
| ödülsüz, yalnız ince ayar | %77,9 | %28,6 |
| sonuç ödülüyle | %81,8 | %31,3 |
| adım ödülüyle | %84,1 | %33,0 |

Kazancın çoğu ödüllendirmenin kendisinden geliyor; puanı adımlara vermek buna 2,3 ve 1,7 puan ekliyor.

## İyi bir adım ödülü neyi ölçmeli

En doğal öneri, her doğru adıma puan vermek. 2026'da yayımlanan bir çalışma bunun nereye gittiğini gösteriyor. Rishabh Tiwari ve arkadaşları, işi yanlış adımı cezalandırmak olan bir adım doğrulayıcısının puanını eğitimin tek ödülü yaptı. Model bir süre sonra her soruya aynı cümleyi yazmaya başladı: "Tamam, bu soruyu adım adım çözelim." Cümlede yanlış bir şey yok, çözüm de yok. Lightman ve arkadaşlarının "nötr" dediği adım budur; doğruluğu ölçen bir ödül onu ayıramaz.

Doğruya varma şansını ödüllendirmek de yetmiyor. Yine uydurma sayılarla, bulunduğun yerden sekiz devamın altısı doğruya varıyor olsun, yani şansın 0,75. Üç ayrı adım dene:

| Atılan adım | sonra doğruya varan devam | yeni şans | değişim |
|---|---|---|---|
| "soruyu adım adım çözelim" | 8'de 6 | 0,75 | 0 |
| hatalı bir işlem | 8'de 3 | 0,375 | −0,375 |
| doğru denklemi kurmak | 8'de 7 | 0,875 | +0,125 |

Katı etiket üçüne de 1 verir. Yeni şansa bakan ödül boş cümleye 0,75 verir; oysa bu 0,75 cümlenin eseri değildir, iyi bir yerde söylenmiş olmasından gelir. Adımın kendi katkısını yalnız son sütun gösterir.

Amrith Setlur ve arkadaşlarının ICLR 2025'te sunduğu çalışmanın önerisi bu sütun: bir adımın ödülü **ilerlemeyi**, yani adımı atmadan önceki ve attıktan sonraki başarı olasılığı arasındaki farkı ölçmelidir. 37\. makaledeki karşılığı avantajdır. Ara adımda ödül olmadığı için adımın değeri, seni getirdiği yerin değerine eşittir; ondan bulunduğun yerin değerini çıkarınca avantaj kalır. Bu ölçü bilye çözümündeki silme adımını yine yakalamaz, çünkü 16/64'ten 1/4'e geçmek doğruya varma şansını düşürmez. O adımı ayırmak için doğruluğuna bakmak gerekir.

Şansı kimin devamlarıyla ölçeceğin de önemli. Modelin kendi devamlarıyla ölçersen her adımın payından modelin o andaki kendi şansını çıkarmış olursun. Bu bir tabandır ve 37\. makalede gördüğümüz gibi taban, güncellemenin beklenen yönünü değiştirmez; çalışma da sonuç ödülüyle aynı güncellemenin çıktığını gösteriyor. Yeni bilgi, devamları **farklı** bir çözücü yazınca gelir.

Bu çözücünün en güçlü model olması gerekmez. Her adımdan doğruya varan usta, iyi adımı kötüden ayıramaz; hiçbirinden varamayan acemi de ayıramaz. İşe yarayan, iyi adımdan varıp kötü adımdan varamayandır. Çalışmada bu çoğu zaman modelin kendi dört denemesinin en iyisini alan düzen: iki deneme fazla zayıf, otuz iki deneme fazla güçlü kalıyor. Eğitilen modelden zayıf bir tamamlayıcının bile işe yarayabilmesi buradan geliyor.

Adım puanının sonuç puanında bulunmayan bir üstünlüğü var: yarım çözümün henüz nihai cevabı yoktur, ama son adımı puanlanabilir. Birkaç başlangıç yazılır, her adımdan sonra puanı en yüksek olanlar sürdürülür, öbürleri bırakılır. 36\. makaledeki ışın aramasında eleyen modelin kendi olasılığıydı, burada adım puanı. Eşit hesap bütçesinde bu arama, bitmiş çözümleri sonuç puanıyla sıralamaya göre yüzde 8'den fazla doğruluk ve 1,5 ile 5 kat arası hesap verimliliği veriyor.

Eğitimde ilerleme, sonuç ödülünün yerine geçmiyor, ona ekleniyor. Ödül yalnız sonda gelmeyip her adımda geldiği için buna yoğun ödül denir. Model aynı doğruluğa 5–6 kat az denemeyle varıyor, son doğruluk da yüzde 6'dan fazla artıyor.

## Nerede kırılıyor

Chujie Zheng ve arkadaşlarının ACL 2025'te sunduğu ölçüm takımı, insan uzmanların hata konumunu işaretlediği 3.400 çözümden oluşuyor ve modelden en erken hatalı adımı bulmasını istiyor. Çözümleri 2024'ün on iki açık modeli yazmış. Takımın bir yan ürünü, iz hatasının bu kez zorluk artarken ölçülmesi: **nihai cevabı doğru olan** çözümlerin içinde gerekçesi bozuk olanların oranı. Eksik bırakılmış gerekçe de hata sayılıyor.

| Soru kümesi | doğru cevaplı çözümlerde süreç hatası |
|---|---|
| ilkokul matematiği | %3,5 |
| lise yarışma matematiği | %18,8 |
| olimpiyat düzeyi | %32,2 |
| geniş olimpiyat derlemi | %51,8 |

![Dört sütunlu grafik. Başlığın altında oranların 2024'ün on iki açık modelinin nihai cevabı doğru çözümleri arasında hesaplandığı yazar. Sütunlar soldan sağa, soru kümesi zorlaştıkça yükselir: ilkokul matematiği yüzde 3,5, lise yarışma matematiği yüzde 18,8, olimpiyat düzeyi yüzde 32,2, geniş olimpiyat derlemi yüzde 51,8. Son iki sütun vurgulu renktedir. Alttaki notlar, bunların sonuç denetiminin kusursuz saydığı çözümler olduğunu ve zorluk arttıkça doğru cevabın gerekçe hakkında giderek daha az şey söylediğini belirtir.](assets/surec-hatasi-zorluk.svg "Şekil 3 — Doğru cevap, bozuk gerekçe: oran zorlukla büyüyor")

Oran çözümü yazan modele de bağlıdır. Aynı ilkokul kümesinde Uesato ve arkadaşları eğitim düzenine göre 3,4 ile 19,8 arası iz hatası ölçmüştü. Taşınabilir olan yön: soru modele göre zorlaştıkça doğru cevap, gerekçe hakkında daha az şey söyler.

Şekil 3, süreç denetiminin ilk çalışmada az, ikincisinde çok kazandırmasının bir bölümünü açıklıyor olabilir: ilkinin soruları kolaydı. Lightman ve arkadaşları farkı daha çok etiket miktarına bağlıyor ve süreç denetiminin üstünlüğünü en kolay sorularda bile görüyor.

Aynı ölçüm takımı doğrulayıcıları da sınıyor. Doğrulayıcının iki işte birden iyi olması gerekiyor: bozuk çözümde ilk hatayı göstermek, sağlam çözümde hata bulmamak. İkisini birleştiren puan (harmonik ortalama, F1), biri düşükse düşük kalıyor. Math-Shepherd'in doğrulayıcısı ilkokul kümesinde sağlam çözümlerin yüzde 91,7'sini tanıyor ama bozukların ancak yüzde 32,4'ünde hatayı buluyor; puanı 47,9. En zor kümede 23,8'e iniyor.

Bu düşüşün olası nedeni otomatik etiketin kendisinde. Etiket, devamın nihai cevabına bakar. Zor sorularda doğru cevapların yarısı bozuk gerekçe taşıyorsa bozuk adımlar da "iyi" diye etiketlenebilir. Sonuç denetiminin körlüğü o zaman adım etiketinin içine taşınır.

İnsan etiketi burada fark yaratıyor. 7 milyar parametreli bir matematik modeli, yalnızca "bu çözümü adım adım eleştir" istemiyle dört kümede ortalama 19,9 alıyor; insan etiketli adımlarla eğitilince 56,5. Yalnız istemle bunu geçenler ya çok daha büyük ya da yargısından önce uzun uzun yazan modeller: kapalı bir genel model 61,9, akıl yürütmeye eğitilmiş bir başkası 87,9. Yazarak yargılamanın payını 2026'da yayımlanan bir çalışma ayrıca ölçtü. Aynı boyda, aynı 23 bin örnekle eğitilen iki doğrulayıcıdan yargısını doğrudan veren 60,0, önce gerekçesini yazıp kodla sınayan 75,2 alıyor. Bütün bu ölçümler matematikte; başka alanlara ne kadar taşındıklarını söylemiyorlar.

En ciddi sınır eğitimde çıkıyor. Adım puanı da 13\. makaledeki ödül modeli gibi öğrenilmiş bir vekildir; model yalnız onu yükseltmeye çalışınca kandırmanın yolunu bulabilir. Her seferinde bulmuyor: Math-Shepherd'in tablosunda da tek ödül adım puanıydı ve doğruluk arttı. Bulduğunda ise bunu puana bakarak anlayamazsın. Tiwari ve arkadaşları aynı 7 milyarlık modeli aynı veriyle iki yoldan eğitti ve zor bir lise yarışmasının sorularındaki doğruluğu eğitim boyunca izledi. Ödül doğru cevap olunca doğruluk yüzde 63'e çıktı, ödül yalnız adım doğrulayıcısının puanı olunca yüzde 20 dolayında kaldı. Üstelik ikincisinde puan 1 üzerinden 0,82–0,94'e yükselmişti. Setlur ve arkadaşlarının ilerlemeyi sonuç ödülünün yanına koyması bu yüzden önemli: sondaki gerçek denetim yerinde duruyor.

Süreç denetimli bir doğrulayıcı seçim yaparken sonuç denetimli olandan pahalı değildir, çünkü bütün adımların puanı tek bir ileri geçişte okunabilir (yargısını yazarak veren doğrulayıcı bunun dışında). Asıl maliyet **etiketin üretiminde**. On adımlı tek bir çözümün dokuz ara adımından sekizer devam yazdırmak 72 ek üretim demektir; devamlar kısaldığı için toplamı yaklaşık 36 çözüm boyu eder.

Son sınır kavramsal. Bir "adım"ın nerede bittiği bir uzlaşmadır: satır sonu, cümle, ya da bir denklem. Etiket bu sınırlara göre üretildiği için, sınırın seçimi ölçülen şeyi değiştirir. 31\. makaledeki sadakat sorusu da çözülmüş olmuyor: süreç denetimi zincirin **denetlenmesini** sağlıyor, o zincirin cevabı gerçekten üreten süreç olduğunu garanti etmiyor. Zincirin kendisi yoğun biçimde ödüllendirilirse model onu denetçiye göre yazmayı, niyetini de orada söylememeyi öğrenebilir. O zaman denetlenebilirlik de zayıflar.

## Süreç denetiminin disiplini

**Önce cevabın güvenle denetlenip denetlenemediğine bak.** Doğru cevap elde ve sorular modele göre kolaysa sonuç ödülü çok daha az etiketle yakın bir doğruluk verebilir.

**Puanı nerede kullandığını ayır.** Adaylar arasından seçerken ve ararken adım puanı kazandırıyor. Eğitimde sonuç ödülünün yanına konur, yerine geçmez.

**İki ölçüyü ayrı tut.** Yüzde 78,2 ya da 84,1 gibi kazançlar daha çok doğru cevap çıktığını gösterir. Gerekçenin düzeldiğini ancak adımları okuyan bir ölçü gösterir; buradaki yöntem karşılaştırmalarından bunu yapan yalnız Uesato ve arkadaşlarınınki.

**Denetlenebilir zincir, sadık zincir demek değildir.** Adımları puanlamak, o adımların cevabı gerçekten ürettiğini kanıtlamaz.

### Sırada ne var

Son makalelerde hep aynı şeyi varsaydık: soru soruldu, cevap üretildi, iş bitti. Oysa 21\. makalede modelin **durumsuz** olduğunu görmüştük; çağrı bittiğinde geriye hiçbir şey kalmıyor. Bir sonraki makale bu varsayımı kaldırıyor: bir sohbetin içinde biriken bilgi nasıl taşınır, pencere dolduğunda ne atılır ve sohbetler arasında hatırlamak ne demektir?

## Kaynakça

- Uesato, J., Kushman, N., Kumar, R., Song, F., Siegel, N., Wang, L., Creswell, A., Irving, G. & Higgins, I. (2022). *Solving math word problems with process- and outcome-based feedback*. arXiv (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2211.14275)
- Lightman, H., Kosaraju, V., Burda, Y., Edwards, H., Baker, B., Lee, T., Leike, J., Schulman, J., Sutskever, I. & Cobbe, K. (2024). *Let's Verify Step by Step*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/aca97732e30bcf1303bc22ac3924fd16-Abstract-Conference.html)
- Wang, P., Li, L., Shao, Z., Xu, R. X., Dai, D., Li, Y., Chen, D., Wu, Y. & Sui, Z. (2024). *Math-Shepherd: Verify and Reinforce LLMs Step-by-step without Human Annotations*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.510/)
- Tiwari, R., Tomar, A., Bamba, U., Maheswaran, M., Yang, H., Mahoney, M. W., Keutzer, K. & Gholami, A. (2026). *Reward Under Attack: Analyzing the Robustness and Hackability of Process Reward Models*. ICML 2026. [Bağlantı](https://proceedings.mlr.press/v306/tiwari26b.html)
- Setlur, A., Nagpal, C., Fisch, A., Geng, X., Eisenstein, J., Agarwal, R., Agarwal, A., Berant, J. & Kumar, A. (2025). *Rewarding Progress: Scaling Automated Process Verifiers for LLM Reasoning*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/98711dea460bdefe0e651ca23ec98ba2-Abstract-Conference.html)
- Zheng, C., Zhang, Z., Zhang, B., Lin, R., Lu, K., Yu, B., Liu, D., Zhou, J. & Lin, J. (2025). *ProcessBench: Identifying Process Errors in Mathematical Reasoning*. ACL 2025. [Bağlantı](https://aclanthology.org/2025.acl-long.50/)
- Zhao, J., Liu, R., Zhang, K., Zhou, Z., Gao, J., Li, D., Lyu, J., Qian, Z., Qi, B., Li, X. & Zhou, B. (2026). *GenPRM: Scaling Test-Time Compute of Process Reward Models via Generative Reasoning*. AAAI 2026. [Bağlantı](https://ojs.aaai.org/index.php/AAAI/article/view/40797)
- Baker, B., Huizinga, J., Gao, L., Dou, Z., Guan, M. Y., Madry, A., Zaremba, W., Pachocki, J. & Farhi, D. (2025). *Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation*. arXiv (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2503.11926)
