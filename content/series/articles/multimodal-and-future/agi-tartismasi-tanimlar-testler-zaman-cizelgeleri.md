---
article_id: article_4f5d7963-b910-4600-b7fa-9fade6c4e80d
title: "AGI Tartışması: Tanımlar, Testler, Zaman Çizelgeleri"
slug: agi-tartismasi-tanimlar-testler-zaman-cizelgeleri
category: multimodal-and-future
level: advanced
reading_order: 117
summary: "İki araştırmacı aynı modelin AGI olup olmadığında anlaşamıyor, oysa ikisinin de elinde gerçek ölçüm var. Yazı, adın arkasındaki tanımları sınavları ve kıyas insanlarıyla yan yana koyuyor; Turing testinin, ARC'nin, görev ufkunun ve uzman anketlerinin neyi ölçtüğünü soruyor."
tags:
  - yapay-genel-zeka
  - tanim-ve-sinav
  - turing-testi
  - gorev-ufku
  - uzman-anketleri
content_hash: sha256:e6bd77d4a624bd655c4370822a7b809694b325494c4d857be3f8179565691eec
classification_version: 1
classification_batch: 28
revised_at: "2026-12-24"
revision_note: "Düzeltildi: görev ufkunun eğimi de seçilen yıllara ve görevlere bağlı; Turing deneyinde geçme kuralı da hükmü değiştiriyor; anketlerdeki uzman–uzman olmayan kıyası hatalı veriye dayanıyordu."
---
## Birinci makalenin sorusu, yeniden

İki araştırmacı aynı modelin **yapay genel zekâ** (artificial general intelligence, AGI) olup olmadığını tartışıyor. Biri modelin bir bulmaca sınavında yüzde 76 aldığını, kalabalıktan toplanan insan ortalamasının ise yüzde 66'da kaldığını gösteriyor: insan düzeyi aşılmış. Öbürü aynı yüzde 76'yı, aynı türden bulmacalarda yüzde 97 ve 98 alan iki kişinin yanına koyuyor: insan düzeyine varılmamış. Sayıların hepsi gerçek ölçüm, yine de anlaşamıyorlar.

Alan Turing, 1\. makalede gördüğümüz gibi, "makineler düşünebilir mi" sorusunu cevaplanamayacak kadar bulanık bulup yerine davranışa bakan bir sınama koymuştu. AGI sorusu da aynı yerde takılıyor. 71\. makalede ölçülmek istenen soyut şeye **yapı**, onu gözlenebilir bir işe çevirme adımına **görevleştirme** demiştik. AGI bir yapının adı; hangi sınavla, hangi eşikle ve hangi insanla kıyaslanarak ölçüleceğini söylemiyor. 116'daki "öz-düzeltme" adı da iki ayrı işlemi örtüyordu, modele kendini düzeltmesini söylemeyi ve modeli bunun için eğitmeyi; iki ölçüm bu yüzden çelişiyor görünmüştü.

## Bir ad, sekiz tanım

Tartışmada dolaşan sekiz tanımın hepsi AGI adını taşımıyor. İlk dördü onun yerine sık kullanılan komşu kavramlar, son dördü adın kendisini tanımlıyor.

**Ayırt edilemezlik.** Turing'in *Mind*'da 1950'de yayımlanan makalesi tanım vermez, bir oyun kurar: sorgucu, yazışarak konuştuğu iki tanıktan hangisinin makine olduğunu bulmaya çalışır. "Düşünmek" sözcüğünü gündelik kullanımına bakarak tanımlamayı ise, işi bir kamuoyu yoklamasına çevireceği için açıkça saçma bulur. Sınav oyunun kendisidir, kıyas da makinenin yanındaki insan tanık.

**Geniş bir ortamlar kümesinde hedefe ulaşma.** Shane Legg ile Marcus Hutter, *Minds and Machines*'te 2007'de yayımlanan makalelerinde zekâyı bir ajanın çok çeşitli ortamlarda hedeflerine ulaşma yeteneği sayıyor; insana hiç atıf yapmıyorlar. Biçimsel hâli, hesaplanabilir bütün ortamlardaki başarının ağırlıklı toplamı. Bir ortam ne kadar basitse ağırlığı o kadar büyük, basitliğin ölçüsü de ortamı üreten en kısa programın uzunluğu. En kısa programı her durumda bulan bir yöntem olmadığı için bu toplam yazılabiliyor ama hesaplanamıyor. Yazarlar tanımın bu yüzden doğrudan bir sınava çevrilemeyeceğini söylüyor ve rastgele üretilmiş ortamlarla yaklaşık bir sınav kurmayı öneriyor.

**Beceri edinme verimliliği.** Kurulmuş bir örnek: iki program aynı bulmacada aynı puanı alıyor, ama biri milyon örnek görmüş, öbürü üç. Puan ikisini eşit gösterir, oysa ikincisi çok daha azından öğrenmiştir. François Chollet'nin 2019 tarihli, hakemli olmayan çalışması zekâyı bu farkla tanımlıyor: seçilmiş bir görev kapsamında, önsel bilgi, deneyim ve genelleme zorluğu hesaba katılarak, beceri edinmenin verimliliği (skill-acquisition efficiency). Tek bir işteki beceri yetmez, çünkü sınırsız veriyle satın alınabilir. Sınavı ARC (Abstraction and Reasoning Corpus): kuralı birkaç örnekten çıkarılan ızgara bulmacaları. Önceki makalelerde geçen aynı kısaltmalı fen sorusu kümesiyle ilgisi yok. Kıyas, özel bilgisi olmayan sıradan insanlar. Chollet aynı yazıda genel zekâyı var ya da yok denecek bir özellik saymıyor; kapsamını seçmeden "yapay genel zekâ"yı hedef koymayı da tutarsız buluyor.

**Anket soruları.** Katja Grace ve arkadaşlarının uzman anketleri iki ayrı olayı soruyor. Biri, makinelerin **her görevi** insanlardan daha iyi ve daha ucuz yapabilmesi, yani **yüksek düzey makine zekâsı** (high-level machine intelligence, HLMI). Öbürü, **her mesleğin** tam otomatikleştirilebilir olması (full automation of labor, FAOL). İkisi de bunun mümkün olduğu günü soruyor, işyerlerinin geçtiği günü değil. Tanım verilmiş, ama karşılandığını gösterecek bir sınav yok; katılımcıdan istenen, ne zaman karşılanacağına dair bir tahmin.

**Ekonomik ikame.** OpenAI'ın 9 Nisan 2018 tarihli tüzüğü (Charter) AGI'yi ekonomik açıdan değerli işlerin çoğunda insanları geride bırakan, büyük ölçüde özerk sistemler diye tanımlıyor. Bu bir kurum beyanı; hangi işlerin sayılacağını ve kimin nasıl ölçeceğini söyleyen bir sınav eklenmemiş.

**Seviyeler.** Meredith Ringel Morris ve arkadaşlarının ICML 2024'teki konum bildirisi tanımı iki eksenli bir tabloya çeviriyor: genellik (dar ya da genel) ve performans. Performansın ilk basamağı niteliksiz bir insanla, sonrakiler o işi bilen yetişkinlerin yüzde 50'lik, 90'lık ve 99'luk dilimleriyle kıyaslanıyor; yüzde 99'luk dilim, işi bilen yüz yetişkinin doksan dokuzundan iyi olmak demek. Aynı tablo 2023'ün sohbet modellerine "beliren AGI" derken bir üstteki "yetkin AGI" hücresini boş bırakıyor. Yani tek bir tanımın içinde bile cevap basamağa göre evet ya da hayır.

Bu tablonun sınavı 2024'te kurulmamıştı. Aralarında Morris ile Legg'in de bulunduğu bir ekip Mart 2026'da bir yordam önerdi: on bilişsel yeti ve aynı görevleri aynı koşullarda çözen bir insan örneklemi. Kıyas insanı bu arada değişti. Artık işi bilen yetişkinler değil, en az lise düzeyinde eğitim almış, nüfusu temsil eden yetişkinler ölçü alınıyor.

**Bilişsel profil.** Dan Hendrycks ve arkadaşlarının 2025'te yayımladığı, hakemli olmayan tanım, iyi eğitim görmüş bir yetişkinin bilişsel çok yönlülüğüne ve yetkinliğine yetişmeyi ölçü alıyor. Bunu, zihinsel yetileri ölçen psikometrinin on bilişsel alanına bölüp her alana 10 puan veriyor. Yazarların 2025'te elle yaptığı değerlendirmede GPT-4 yüzde 27, GPT-5 yüzde 57 alıyor; ikisi de uzun süreli belleğe yeni bilgi yazma alanında sıfırda. Yüksek bir toplam, böyle sıfır kalan bir alanı gizleyebilir; yazarlar bu uyarıyı kendileri yapıyor.

**Karşıt bir üretim yordamı.** Chollet'nin Aralık 2024'te yazdığı tanım sabit bir sınava bağlanmıyor: sıradan insanlar için kolay ama yapay zekâ için zor görevler üretmek imkânsız hâle geldiğinde AGI gelmiş olacak.

![İki gruba ayrılmış sekiz satırlık tablo; sütunlar tanım, sınav ve kimle kıyas. Üst grup, adın yerine kullanılan kavramlar. Turing 1950, ayırt edilemezlik: üç kişilik yazılı oyun; insan tanık. Legg ile Hutter 2007, geniş ortamlarda hedef: yok, hesaplanamaz; insan yok. Chollet 2019, beceri edinme verimliliği: ARC bulmacaları; sıradan insanlar. Anket soruları: yok, tahmin sorusu; çalışanlar. Alt grup, yapay genel zekâ. OpenAI tüzüğü 2018: yok; insanlar. Morris ve ark. 2024, seviye tablosu: 2024'te kurulmamıştı; işi bilen yetişkin, %50, %90, %99. Hendrycks ve ark. 2025, on bilişsel alan: elle değerlendirme; iyi eğitimli yetişkin. Chollet 2024: sürekli yenilenen görev arayışı; sıradan insanlar. Sınavı olmayan dört hücre vurgulu.](assets/bir-ad-sekiz-tanim.svg "Şekil 1 — Aynı tartışma, başka sınav, başka insan")

Şekil 1'deki sekiz tanımın dördünün ekinde çalıştırılabilir bir sınav yok. Tanımın hükmü nasıl değiştirdiği ise tek bir model kuşağında görülüyor. Morris ve arkadaşlarının aktardığına göre Blaise Agüera y Arcas ile Peter Norvig belirleyici olanın genellik olduğunu savunuyor ve 2023'ün en gelişmiş dil modellerini zaten AGI sayıyor. Genelliğin yanında performans da isteyen seviye tablosunda aynı kuşak ilk basamakta. On bilişsel alanın toplamında GPT-4 yüzde 27. OpenAI'ın eşiğini Morris ve arkadaşları tablonun yüzde 99'luk basamağına koyuyor; oradan bakınca aynı kuşak AGI değil. Tüzüğün kendi sınavı olmadığı için, bu eşiğe yaklaşan bir sistemde hükmü neyin vereceği ise belirsiz. "AGI geldi mi" sorusu, hangi satırın kastedildiği söylenmeden sorulduğunda, bir ölçüm sorusu değil.

## Tanım sınava dönünce: iki taraf aynı çalışmada

Tek bir tanımda ve sınavda anlaşmak da yetmiyor. Cameron Jones ile Benjamin Bergen'in *PNAS*'ta 2026'da yayımlanan, önceden kaydedilmiş deneyi Turing'in üç kişilik oyununu kuruyor: bir sorgucu beş dakika boyunca biri insan biri model iki tanıkla aynı anda yazışıyor ve hangisinin insan olduğuna karar veriyor. Hiç ayırt edemeyen bir sorgucu yarı yarıya yanılır; yüzde 50 bu yüzden "insandan ayırt edilemiyor" çizgisidir.

Dil modellerinin hepsine, sorgucuyu insan olduğuna ikna etmesi söylendi. Kimisine ayrıca nasıl biri olacağı da anlatıldı: genç, içe dönük, internet kültürünü bilen, argo kullanan biri. Bu karakterle GPT-4.5 oyunların yüzde 73'ünde insan sanıldı. Karakter tarifi verilmeyen GPT-4.5 yüzde 36'da, LLaMa-3.1-405B yüzde 38'de kaldı. Demek ki sınanan, tek başına model değil, modelle istemin birlikte kurduğu sistem. 1960'ların kurallı sohbet programı ELIZA'nın aldığı yüzde 23 ise bir denetim. O da yüzde 50'ye yaklaşsaydı, sorgucuların zaten rastgele seçtiğini düşünürdük.

Beş dakikanın az olduğu söylenebilir. Aynı ekip oyunu on beş dakikaya çıkardığında karakter tarifli LLaMa yüzde 56, kullanımdan kalkan GPT-4.5'in yerine konan GPT-5 yüzde 59 insan sanıldı; ELIZA yüzde 17'de kaldı.

Bir model gerçek insandan daha çok insan sanılabiliyorsa test insana benzerliği doğrudan ölçmüyor demektir. Yazarların yorumuna göre ölçülen, tanığın sorgucunun aklındaki insan ve yapay zekâ tarifine ne kadar uyduğu. Rahat yazan, argo kullanan bir karakter bu tarife bazı gerçek insanlardan daha iyi uyabilir. İnsanlar modellerin nasıl yazdığını öğrendikçe tarif değişir ve aynı model aynı testte daha kötü alabilir. Turing'in öngördüğü türden bilgi ve akıl yürütme sorularını da sorgucuların yalnız yüzde 12'si sordu; çoğu sohbet etti.

Geçme kuralı da bir seçim. 1\. makalede Turing'in bir **öngörüsünü** görmüştük: 2000'e gelindiğinde ortalama bir sorgucunun beş dakikalık sorgudan sonra doğru teşhis şansı yüzde 70'i geçmeyecekti. Bu cümle bir geçme kuralı değildi, ama öyle okunursa modelin insan sanılma oranı en az yüzde 30 olmalı. Yazarların ölçütü daha sıkı: sorgucu, modeli insandan şanstan iyi ayırt edememeli. Karakter tarifi verilmeyen iki model yüzde 36 ve 38 ile birinci kuralı geçiyor, ikincisinde kalıyor (birleşik oranlara uygulayan biziz).

Kıyas insanı da hükmü değiştiriyor. Aynı iki model çevrim içi katılımcılarla yüzde 42,1 ve 47,1 alıp yazarların ölçütünü geçti, üniversite öğrencileriyle 27,7 ve 26,4'te kalıp geçemedi. Yazarlar öğrencilerin ortak bir geçmişe yaslanmış olabileceğini düşünüyor: kampüste öğle yemeğinin nerede yendiğini bilen tanık, modelin kolay kolay veremeyeceği bir işaret verir. Bu açıklama sınanmadı. "Geçti" sözü oyun sayısına da bağlı, çünkü ayırt edilemediğinin kanıtı değil, ayırt edildiğinin gösterilememesi. Yüzde 42,1'lik oran 76 oyunda şanstan ayrılmıyor; 110 kadar oyunda ayrılırdı (yalnız yüzde 50'nin altına düşmeyi arayan sınamayla, yüzde 5 eşiğinde; bizim hesabımız).

ARC'de tartışma kıyas insanında düğümleniyor. Sonradan ARC-AGI-1 diye anılan ilk sürümün özgün gizli görevlerini ilk çözen iki kişi yüzde 97 ve 98 almıştı. Solim LeGris ve arkadaşlarının *Scientific Data*'da 2025'te yayımlanan çalışması ise 400 açık değerlendirme görevini, kişi başına rastgele beşer tane, 946 çevrim içi katılımcıya dağıttı. Görev başına ortalama doğruluk ilk denemede yüzde 49, üç deneme hakkıyla yüzde 66 civarında. Kümeler farklı olduğu için 97 ile 66 birbirinden çıkarılamaz. Ama insanların da görevlerin de aynı kaldığı yerde bile, yalnız deneme hakkı "insan düzeyi"ni 17 puan oynatıyor.

Asıl insan düzeyini bulup tartışmayı kapatmak da mümkün değil, çünkü insan başarısı tek bir nokta değil. Aynı çalışmada katılımcıların yüzde 34'ü denediği bütün görevleri çözdü, yüzde 17'si hiçbirini çözemedi. Çizginin bu dağılımın neresine çekileceğini ölçüm söylemez, sorunun ne için sorulduğu belirler. İşi makineye devredecek olan o işi bugün yapanı ölçü alır, olağan insan aklını merak eden sıradan bir yetişkini.

Girişteki yüzde 76, OpenAI'ın Aralık 2024'te duyurulan o3 önizlemesine ait: kalabalığın üstünde, o iki çözücünün altında. Görevleri yayımlanmamış, ama modeller sağlayıcının sunucusunda sınandığı için dışarı sızmış olabilecek "yarı gizli" bir kümeden geliyordu. Puanın yanında iki koşul daha gerekiyor. Biri hesap bütçesi: aynı model yaklaşık 172 kat hesapla yüzde 88'e çıktı. ARC ekibinin 2024 raporu da bir puanın ancak bütçesiyle birlikte anlamlı olduğunu yazıyor. Öbürü sürüm: önizleme modeli açık eğitim görevlerinin dörtte üçüyle eğitilmişti, sonradan aynı adla yayımlanan o3 ise orta ayarda yüzde 53 aldı.

Ekibin 2025 raporu daha sinsi bir sızmayı anlatıyor. Soruların kendisi gizli kalsa da sınavın biçimi öğrenilebiliyor: açık ve gizli görevler birbirine çok benzediği için, bu türden bulmacalarla bolca eğitilmiş bir model yeni bir şey öğrenmeden puan alabiliyor. Bilgi aşırı uyumu (knowledge overfitting) dedikleri bu durum, 2'deki aşırı öğrenmenin sınav düzeyindeki hâli. Etkinin büyüklüğünü ölçemediklerini de yazıyorlar.

Bir sınavın ömrü de sınırlı. Aralık 2026 itibarıyla en güçlü modellerden üçü ARC-AGI-1, 2 ve 3'te tama yakın puan alıyor. Etkileşimli oyunlardan oluşan üçüncü sürümde koşum düzeneği bile sonucu değiştiriyor: GPT-6 Astra, aynı görevlerde ve aynı düşünme ayarında, bütün modellere uygulanan standart düzenekle yüzde 62,7, sağlayıcısının bağlam yönetimini kullanan düzenekle 98,6 aldı. Sınavı kuranlar buna AGI demiyor. Tek başına hiçbir sürümün kesin bir AGI sınavı olmadığını yazıyor ve dördüncüsünü hazırlıyorlar. Chollet'nin 2024 tanımı da bunu gerektiriyor: insana kolay, modele zor yeni görevler bulunabildiği sürece eski sınavın dolması yetmez.

Long Phan ve geniş bir yazar grubunun *Nature*'da 2026'da yayımlanan 2.500 soruluk sınavı Humanity's Last Exam ise puanın iki yönde de yanıltabileceğini gösteriyor. Uzmanların yazdığı sorular önce 2024'ün en güçlü modellerine sorulmuş, modellerin bildikleri elenmiş; ilk puanların düşük çıkması kısmen bu elemenin ürünü. Yazarlar yüksek bir puanın da tek başına özerk araştırma yeteneğini ya da AGI'yi göstermeyeceğini yazıyor.

## İnsan süresiyle ölçülen eksen: görev ufku

Görev ufku bir AGI tanımı değil. Tanımlardan birinin, insanın işini yapabilmenin, yazılım görevlerindeki tek bir eksenini yıllar boyunca izliyor. 40\. makaledeki **yüzde 50 görev tamamlama ufku**, modelin yarı yarıya başarabildiği görevlerin uzman bir insanın ne kadar zamanını aldığıdır. 110 dakikalık ufuk, modelin 110 dakika kendi başına çalıştığı ya da bir mesleğin o kadarını devraldığı anlamına gelmez. Bu cetvelin üstünde bir AGI çizgisi de yok, çünkü her uzman görevini yapabilen bir sistemin ufku sonsuz olurdu.

Thomas Kwa ve arkadaşlarının NeurIPS 2025'teki ölçümünde ufuk, Şubat 2019'un GPT-2'sinde 2 saniye, Nisan 2025'in o3'ünde 110 dakika. 110 dakika 6.600 saniye; 6.600 ÷ 2 = 3.300 kat büyüme; 2 tabanında logaritması 11,7, yani altı yılda on iki kadar ikiye katlanma (bizim hesabımız). Bütün modellere uydurulan eğri 207 günde bir ikiye katlanma veriyor, yüzde 95 güven aralığı 166–240 gün.

Yazarlar tek tek noktalardan çok eğime güveniyor. Görev kümesi kolay seçilmişse bütün modellerin ufku birlikte şişer. Logaritmik eksende bu, bütün noktaları aynı miktar yukarı taşır ve doğrunun eğimini değiştirmez. Güvence, kayma herkeste aynı olduğu sürece geçerli. Ekip Ocak 2026'da görev kümesini yenilediğinde kayma aynı olmadı: GPT-4 sürümlerinin ufku kısaldı, daha yeni modellerinki uzadı. Yenilenen kümede yalnız 2023 sonrasına bakınca süre 129 güne iniyor (104–158). Bu açık veriye Mayıs 2026'dan sonra model eklenmedi, ufku 16 saati aşan ölçümler de hesaba katılmadı. Üstel büyüme iki hesapta da var, hızı ise hangi yıldan başladığına ve hangi görevleri seçtiğine bağlı. Eğriyi bir yıl ileri uzatırsan 207 gün 3,4 kat, 129 gün 7,1 kat büyüme söyler (bizim hesabımız). Bu yüzden tek bir eğriyi geleceğe uzatmak ölçüm sayılmaz.

Ufkun **seviyesi** de iki seçime bağlı. Birincisi başarı eşiği. Yenilenen kümede o3'ün yüzde 50 ufku 120 dakika, yüzde 80 ufku 30 dakika; Kwa ve arkadaşları modeller genelinde 4 ile 6 kat arası bir kısalma bildiriyor. Her adımın aynı olasılıkla ve bağımsız başarısız olduğu basit bir modelde, adım hatası ne olursa olsun bu oran ln 0,5 ÷ ln 0,8 ≈ 3,1 çıkardı. Fazlasını görevlerin eşit zorlukta olmaması açıklayabilir. Görevlerin yarısında adım başına hata yüzde 0,5, öbür yarısında yüzde 5 olsun. Yarı yarıya başarının büyük bölümünü kolay yarı sağlar ve ufuk 35 adıma uzanır. Onda sekiz istediğinde zor yarının da çoğunu çözmek gerekir; bu ancak 9 adımlık görevlerde olur ve oran 4,1'e çıkar (iki hesap da bizim). Ekibin bir gözlemi aynı yönde: GPT-5, uzmanın 90 dakika ile 3 saatte bitirdiği görevlerin üçte birini her seferinde çözüyor, üçte birinde her seferinde başarısız oluyor.

İkincisi kıyas insanı. Yazarların küçük bir iç deneyinde aynı iş, deponun bakımını yapan geliştiricinin elinde 5 dakika, depoyu tanımayan yüklenicinin elinde 81 dakika sürüyor. Dört işte fark 5 ile 18 kat arasında, modellerin sonuçları da yüklenicilerin süresiyle örtüşüyor. Demek ki 110 dakika, işin bağlamını bilmeyen birinin 110 dakikası. Bakımcının saatiyle yazılsa aynı model 6 ile 22 dakika arasında bir ufka sahip görünürdü (dört işe dayanan kaba hesabımız).

Görev kümesi de gerçek işten daha derli toplu: yazarların on altı maddelik "dağınıklık" puanında kümenin ortalaması 16'da 3,2, hiçbir görev 8'i geçmiyor; iyi bir araştırma makalesi yazmak gibi bir işi 9 ile 15 arasında puanlıyorlar. Koşullar değişince sonucun da değiştiğini 55'teki deney gösteriyor. Aynı ekibin ölçümünde deneyimli geliştiriciler, 2025 başının araçlarıyla, yıllardır tanıdıkları depolarda yüzde 19 yavaşlamıştı. Ağustos 2025'te başlayan tekrarın Şubat 2026'da duyurulan tahminleri hızlanma yönünde, ama aralıkları sıfırı da içeriyor. Yapay zekâsız çalışmak istemeyenler deneye girmediği için ekip bu yeni veriyi güvenilir bulmuyor.

## Anketler neyi ölçer

Anketler gerçekten bir şey ölçüyor: olayın tarihini değil, bir topluluğun o tarihe dair inancını. Grace ve arkadaşlarının *Journal of Artificial Intelligence Research*'te 2025'te yayımlanan anketi Ekim 2023'te yapıldı ve altı büyük mecrada yayını olan 2.778 araştırmacı katıldı. Rastgele ayrılan gruplardan 1.714 kişi her görev sorusunu, 774 kişi her meslek sorusunu yanıtladı.

Her görev sorusu iki biçimde soruldu. "Şu yıla kadar olasılık kaç" diye sorulanlarda yüzde 50 noktası 34 yıl sonrasına, "şu olasılığa hangi yılda ulaşılır" diye sorulanlarda 17 yıl sonrasına düşüyor. Olay aynı ve katılımcılar rastgele ayrıldı; farkı ancak sorunun söylenişi yaratmış olabilir. İçerik aynıyken söylenişin cevabı değiştirmesine **çerçeveleme etkisi** (framing effect) deniyor. Anketin öne çıkan sayısı, 24 yıl sonrası yani 2047, bu iki biçimin birleşimi.

İki sorunun arasındaki fark daha da büyük. Her görev için yüzde 50 noktası 24 yıl sonra, her mesleğin tam otomatikleştirilebilmesi için 93 yıl sonra. Oysa kamyon şoförlüğü de cerrahlık da görevlerden oluşuyor. Bir meslek görevlerinin toplamıysa, her görevi yapabilen makine her mesleği de yapabilir ve ikinci tarih birinciden geç olamaz. Katılımcılar onu 69 yıl sonraya koydu; 2016 ve 2022 anketlerinde de ara altmış yıldan fazlaydı. "Yayılması zaman alır" açıklaması soruya uymuyor, çünkü iki soru da uygulamayı değil olanağı düşünmeyi istiyordu. Yazarlar yine de kimi katılımcının yayılmayı düşünmüş olabileceğini ekliyor ve farkın nedenini bilmediklerini yazıyor. Soruların önü de farklıydı: yalnız birincisinde "bilimsel etkinliğin büyük bir kesintiye uğramadığını varsay" deniyor, meslek sorusundan önce ise tek tek mesleklerin otomasyonu soruluyordu.

Söylenişe bu kadar bağlı bir sayının değişimi yine de okunabilir, yeter ki soru aynı biçimde sorulsun. Her görev için yüzde 50 noktası 2022 anketinde 2060, 2023'te 2047'ydi. Bir yıldaki bu 13 yıllık kayma, yalnız "şu olasılığa hangi yılda ulaşılır" diye sorulanlara bakıldığında da duruyor. 2023'te iki yerine altı mecranın yazarlarına sorulmuştu, ama eski iki mecrada yayını olanların görüşleri, bakılan yerlerde bütün gruba çok benziyordu. Kayanın topluluğun inancı olması bu yüzden en olası açıklama.

İnancın isabetli olup olmadığı ayrı bir konu. Ulaşılanların yüzde 15'i yanıt verdi; yazarlar yanıt vermeyenlerle karşılaştırınca güçlü bir sapma bulmadı, ama bunu dışlayamıyor. Katılımcıların genelde isabetli öngörücüler olmadığına dair işaretler bulunduğunu da kendileri yazıyor. Stuart Armstrong ve arkadaşlarının *Journal of Experimental & Theoretical Artificial Intelligence*'ta 2014'te yayımlanan çalışması, 1950–2012 arasında yapılmış 95 tahminin üçte birinden fazlasının, yapıldığı günden 15–25 yıl sonrasını gösterdiğini buldu. Hem 1970'te hem 2000'de "yirmi yıl kadar sonra" deniyorsa, hedef tahmin edenle birlikte ilerliyordur.

## Tanımların ölçmediği

Bu tanımların hepsi bir sistemin ne yapabildiğini soruyor, kimin hedefi için çalıştığını hiçbiri sormuyor. 61\. makalede hizalama sorununu, sistemin kovaladığı hedefin bizim istediğimizden nerede ve neden ayrıldığı sorusu olarak kurmuştuk. Oradaki tekne beceriksiz değildi, yanlış şeyi çok iyi yapıyordu. Bir sistem seviye tablosunun en üst hücresine girse bile hangi hedefi izlediği ayrı bir soru olarak kalır.

Tanımlar neyin "genel" sayılacağında da ayrışıyor. Hendrycks ve arkadaşları fiziksel yetenekleri tanımın dışında bırakıyor; Morris ve arkadaşları fiziksel görevleri ön koşul saymıyor, ama bir sistemin genelliğini artırdığını söylüyor. Bu seçim de hükmü oynatabilir. 111\. makaledeki robot modeli internetten hangi nesneye gideceğini öğreniyor, robot kayıtlarında olmayan bir hareketi yapamıyordu. Fiziksel görevler sayılırsa böyle bir sistemin genelliği daralır, sayılmazsa daralmaz.

Hendrycks ve arkadaşları bir de **yetenek çarpıtmasına** (capability contortion) işaret ediyor: bir eksiği başka bir güçle örtmek. Uzun süreli belleği olmayan bir sisteme dev bir bağlam penceresi verebilir ya da onu 42'deki gibi bir getirme sistemine bağlayabilirsin. İkisinde de doğru cevabı bulabilir. Ama yaşadığından bir şey öğrenip saklamaz; yarın aynı işe aynı yerden başlar. Modelin kendisini güncellemenin ise 112'de gördüğümüz gibi yola göre değişen bir faturası var. On alanlı profil bu eksiği örtmüyor, sıfır puanlık bir alan olarak gösteriyor.

## Şu an söylenebilecekler

110'da "model dünya modeli kurdu mu" sorusu, "hangi derinlikte sınadın" sorusuna dönüşmüştü. Burada da "AGI geldi mi" sorusu, "hangi tanımın hangi sınavıyla, hangi insanla kıyaslanarak" sorusuna dönüşüyor. Baştaki iki araştırmacı bunu birbirine sorsaydı, aynı yüzde 76'dan neden iki hüküm çıktığını görürdü.

Her anlaşmazlık böyle çözülmez. İki taraf tanımda, sınavda, eşikte ve kıyas insanında anlaştığı hâlde ayrışıyorsa sorun adda değil ölçümdedir: örnek az olabilir, sınav sızmış olabilir, sınav başka bir şeyi ölçüyor olabilir. Bir sistem makul bütün seçimlerde aynı yanda kalıyorsa "tanıma bağlı" demek de kaçamak olur. ELIZA'ya bu sekiz satırın hangisinden bakarsan bak AGI demezsin.

Bu okumanın da sınırları var. Tanım listesi eksiksiz değil ve bir kısmı hakemli değil: Chollet'nin 2019 çalışması, Hendrycks ve arkadaşlarının tanımı, ARC ekibinin raporları ve kurum beyanı öyle; tanımları temsil ettikleri için kullanıldılar, kanıt oldukları için değil. Ölçüm sayıları çoğunlukla 2022–2026'ya ait ve hızla eskiyor.

## Kaynakça

- Turing, A. M. (1950). *Computing Machinery and Intelligence*. Mind, 59(236), s. 433–460. [Bağlantı](https://doi.org/10.1093/mind/LIX.236.433)
- Legg, S. & Hutter, M. (2007). *Universal Intelligence: A Definition of Machine Intelligence*. Minds and Machines, 17(4), s. 391–444. [Bağlantı](https://doi.org/10.1007/s11023-007-9079-x)
- Chollet, F. (2019). *On the Measure of Intelligence*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/1911.01547)
- Grace, K., Sandkühler, J. F., Stewart, H., Weinstein-Raun, B., Thomas, S., Stein-Perlman, Z. ve ark. (2025). *Thousands of AI Authors on the Future of AI*. Journal of Artificial Intelligence Research, 84. [Bağlantı](https://doi.org/10.1613/jair.1.19087)
- OpenAI (2018). *OpenAI Charter*, 9 Nisan 2018. Kurum beyanı (hakemli bir yayın değildir). [Bağlantı](https://openai.com/charter/)
- Morris, M. R., Sohl-Dickstein, J., Fiedel, N., Warkentin, T., Dafoe, A., Faust, A. ve ark. (2024). *Position: Levels of AGI for Operationalizing Progress on the Path to AGI*. Proceedings of the 41st International Conference on Machine Learning, PMLR 235, s. 36308–36321. [Bağlantı](https://proceedings.mlr.press/v235/morris24b.html)
- Burnell, R. ve ark. (2026). *Measuring Progress Toward AGI: A Cognitive Framework*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2605.28405)
- Hendrycks, D., Song, D., Szegedy, C., Lee, H., Gal, Y., Brynjolfsson, E. ve ark. (2025). *A Definition of AGI*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2510.18212)
- Chollet, F. (2024). *OpenAI o3 Breakthrough High Score on ARC-AGI-Pub*. ARC Prize, 20 Aralık 2024 (sonradan güncellendi; hakemli değildir). [Bağlantı](https://arcprize.org/blog/oai-o3-pub-breakthrough)
- Jones, C. R. & Bergen, B. K. (2026). *Large Language Models Pass a Standard Three-Party Turing Test*. Proceedings of the National Academy of Sciences, 123, e2524472123. [Bağlantı](https://doi.org/10.1073/pnas.2524472123)
- Chollet, F., Knoop, M., Kamradt, G. & Landers, B. (2025). *ARC Prize 2024: Technical Report*. Düzenleyicilerin teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2412.04604)
- LeGris, S., Vong, W. K., Lake, B. M. & Gureckis, T. M. (2025). *A Comprehensive Behavioral Dataset for the Abstraction and Reasoning Corpus*. Scientific Data, 12, 1380. [Bağlantı](https://doi.org/10.1038/s41597-025-05687-1)
- Kamradt, G. (2025). *Analyzing o3 and o4-mini with ARC-AGI*. ARC Prize, 22 Nisan 2025 (hakemli değildir). [Bağlantı](https://arcprize.org/blog/analyzing-o3-with-arc-agi)
- Chollet, F., Knoop, M., Kamradt, G. & Landers, B. (2026). *ARC Prize 2025: Technical Report*. Düzenleyicilerin teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2601.10904)
- Knoop, M. (2026). *ARC Prize 2026 Results & Analysis*. ARC Prize, 4 Aralık 2026 (hakemli değildir). [Bağlantı](https://arcprize.org/blog/arc-prize-2026-results-analysis)
- Kamradt, G. (2026). *OpenAI's GPT-6 Astra on ARC-AGI-3*. ARC Prize, 3 Eylül 2026 (hakemli değildir). [Bağlantı](https://arcprize.org/blog/astra)
- Phan, L., Gatti, A., Li, N., Khoja, A. ve ark. (2026). *A Benchmark of Expert-Level Academic Questions to Assess AI Capabilities*. Nature, 649, s. 1139–1146. [Bağlantı](https://doi.org/10.1038/s41586-025-09962-4)
- Kwa, T., West, B., Becker, J., Deng, A. ve ark. (2025). *Measuring AI Ability to Complete Long Software Tasks*. Advances in Neural Information Processing Systems 38 (NeurIPS 2025). [Bağlantı](https://doi.org/10.52202/085713-3086)
- METR (2026). *Time Horizon 1.1*, 29 Ocak 2026. Araştırma kurumunun duyurusu (hakemli değildir). [Bağlantı](https://metr.org/blog/2026-01-29-time-horizon-1-1/)
- METR (2026). *Task-Completion Time Horizons of Frontier AI Models*. Açık veri ve sık sorulan sorular, son güncelleme 8 Eylül 2026 (hakemli değildir). [Bağlantı](https://metr.org/time-horizons/)
- METR (2026). *We are Changing our Developer Productivity Experiment Design*, 24 Şubat 2026. Araştırma kurumunun duyurusu (hakemli değildir). [Bağlantı](https://metr.org/blog/2026-02-24-uplift-update/)
- Armstrong, S., Sotala, K. & Ó hÉigeartaigh, S. S. (2014). *The Errors, Insights and Lessons of Famous AI Predictions – and What They Mean for the Future*. Journal of Experimental & Theoretical Artificial Intelligence, 26(3), s. 317–342. [Bağlantı](https://doi.org/10.1080/0952813X.2014.895105)
