---
article_id: article_fa0b9232-7ac9-48db-b9c7-96670c5500cf
title: "Şeffaflık: Model Kartları ve Sistem Kartları"
slug: seffaflik-model-kartlari-ve-sistem-kartlari
category: safety-and-evaluation
level: intermediate
reading_order: 80
summary: "Bir puanı, onu ölçen kişi yanında yokken nasıl okursun? Model kartının, veri künyesinin ve sistem kartının içine bakıyor; hangi satırların boş kaldığını, yasanın kime ne okuttuğunu ve yazılanı kimin sınadığını soruyor."
tags:
  - seffaflik
  - model-karti
  - sistem-karti
  - belgeleme
  - denetim
content_hash: sha256:1cda0aec9853fdd5929640a254fc125c82291779cb66b5145c500d51fba09876
classification_version: 1
classification_batch: 19
revised_at: "2026-12-24"
revision_note: "Denetimden sonraki düşüş yüzde değil yüzde puandı. Kontrol grubu benzetmesi, lisans hatası oranı ve yasadaki belgeyi kimin okuduğu da düzeltildi."
---
## Sayının yanındaki belge

IBM 2018 başında, fotoğraftaki yüzü kadın ya da erkek diye etiketleyen hizmetinin yeni sürümünü kendisi sınadı ve koyu tenli kadınlarda yüzde 3,46 hata bildirdi. Aynı yılın ağustosunda iki araştırmacı aynı hizmeti aynı grup için dışarıdan ölçtü ve yüzde 16,97 buldu. Farkı inceleyince IBM'in yalnız modelin yüzde 99'dan emin olduğu yanlışları hata saydığını gördüler. Kendileri her fotoğrafta modelin daha olası bulduğu etiketi alıp bütün yanlışları saymıştı. Fotoğraflar da aynı değildi; IBM benzer bir kümeyi kendisi toplamıştı. Bu yüzden farkın ne kadarının eşikten geldiği bilinmiyor, ama eşiğin tek başına neler yapabileceğini görmek kolay.

Şu sayılar uydurma. Model 100 fotoğrafın 80'inde yüzde 99'dan emin olsun ve bunların 3'ünde yanılsın. Kararsız kaldığı 20 fotoğrafın 14'ünde yanılsın. IBM'in yaptığı gibi yalnız emin olduğu yanlışları sayarsan hata 3 ÷ 100, yani yüzde 3. Bütün yanlışları sayarsan 17 ÷ 100, yani yüzde 17. Model aynı; yanlışların çoğu kararsız kaldığı fotoğraflarda toplandığı için onları saymamak hatayı bu kadar düşürüyor.

İki sayı da doğru, ama her fotoğrafa cevap isteyen bir ürün kuruyorsan sana yalnız ikincisi gerekir. Birincisini, yanında eşik yazmadan gören kişi modeli olduğundan birkaç kat iyi sanır. Koşulu yazılmamış bir puan, taşındığı her yerde böyle yanlış okunur. 20\. makalede bir modelin belgesi var mı yok mu diye bakmıştık. Koşulların yazılıp yazılmadığını görmek için o belgenin içini açmak gerekiyor.

## Model kartı: hangi sınav, kimin için, hangi grupta

Margaret Mitchell ve arkadaşları 2019'da, yayımlanan her eğitilmiş modelin yanında bir iki sayfalık bir belge bulunmasını önerdi: **model kartı** (model card). Dokuz bölümü var ve her biri okurun soracağı bir soruyu karşılıyor:

- **Model ayrıntıları:** kim yaptı, hangi sürüm?
- **Amaçlanan kullanım** (intended use): ne için yapıldı, nerede kullanılmamalı?
- **Etkenler** (factors): sonuç hangi gruplara, araçlara, ortamlara bölünecek?
- **Ölçüler** (metrics): ne hata sayıldı, hangi eşikle?
- **Değerlendirme verisi** ve **eğitim verisi:** hangi örneklerle sınandı, hangileriyle öğrendi?
- **Nicel çözümleme:** bölünmüş sonuçlar ne?
- **Etik değerlendirmeler** ile **uyarılar:** kime zarar verebilir, sınanmamış ne kaldı?

Girişteki iki sayıyı ayıran bilgilerden eşik "ölçüler" bölümüne, fotoğrafların farkı "değerlendirme verisi" bölümüne yazılırdı.

Önerinin merkezinde **ayrıştırılmış değerlendirme** (disaggregated evaluation) duruyor: tek bir puan yerine, gruplara ve grupların kesişimlerine bölünmüş puan. Neden gerektiğini IBM hizmetinin ilk ölçümü gösteriyor. Joy Buolamwini ile Timnit Gebru, üç şirketin cinsiyet etiketleyen hizmetini üç Afrika ve üç Avrupa ülkesinden 1.270 milletvekilinin fotoğrafıyla sınadı. Şirketlerin hiçbiri belgesinde, bilinen ölçütlerde ne kadar başarılı olduğunu yazmıyordu. IBM'in hizmeti şöyle çıktı; son sütun, birazdan geleceğimiz ikinci ölçüm:

| Grup | Fotoğraflardaki payı (%) | Hata, Mayıs 2017 (%) | Hata, Ağustos 2018 (%) |
|---|---|---|---|
| Açık tenli erkek | 30,3 | 0,3 | 0,3 |
| Açık tenli kadın | 23,3 | 7,1 | 2,4 |
| Koyu tenli erkek | 25,0 | 12,0 | 0,6 |
| Koyu tenli kadın | 21,3 | 34,7 | 17,0 |
| Hepsi | 100 | 12,1 | 4,4 |

Mayıs 2017'de kart yalnız yüzde 12,1 deseydi, okur dört satırın hiçbirini göremezdi. Koyu tenli kadınlar fotoğrafların yaklaşık beşte biriydi, ama bütün fotoğrafların 0,213 × 34,7 = yüzde 7,4'ü bu gruptaki yanlışlardı. 12,1'in 7,4'ü, yani yanlışların yüzde 61'i tek bir gruptaydı. 79\. makalede ortalama doğruluk 92,2 iken en kötü grupta 56,0 çıkmıştı; aynı gizlenme.

Kesişimler de bu yüzden ayrı yazılır. Bütün kadınlarda hata yüzde 20,3, bütün koyu tenlilerde yüzde 22,4'tü. Yalnız cinsiyete ya da yalnız ten rengine bölünmüş bir tablo 34,7'yi göstermezdi, çünkü iki özelliğin her biri kötü grubu daha iyi bir grupla ortalıyor.

Bu satırların herkesçe görülmesinden sonra ne olduğunu Inioluwa Deborah Raji ile Joy Buolamwini ölçtü. İlk sonuçlar şirketlere Aralık 2017'de bildirilmiş, Şubat 2018'de adlarıyla yayımlanmıştı. Bildirimden sonraki yedi ay içinde üç şirket de yeni sürüm çıkardı. Ağustos 2018'de koyu tenli kadınlardaki hata IBM'de yüzde 34,7'den 17,0'a (17,7 puan, yaklaşık yarısı), Microsoft'ta 20,8'den 1,5'e, Face++'ta 34,5'ten 4,1'e inmişti. En iyi ile en kötü grup arasındaki açık üçünde de küçüldü, ama en kötü grup üçünde de aynı kaldı.

Aynı gün, ilk denetimde adı geçmeyen iki şirket daha ölçüldü. Koyu tenli kadınlardaki hata Amazon'da yüzde 31,4, Kairos'ta 22,5'ti. İkisi daha önce ölçülmediği için bu süre içinde ne kadar değiştikleri bilinmiyor; aradaki farkın ne kadarının denetimden geldiğini bu sayılar söyleyemez.

Buradan "kart hatayı düşürür" sonucu da çıkmaz. Ortada şirketin kendi yazdığı bir belge yoktu. Dışarıdan biri ölçmüş, şirketlerin adını söylemiş, basın duymuştu. Kart, böyle bir sayının bundan sonra duracağı yeri tarif eder; oraya bakacak kişiyi getirmez.

Görünür kılınan sayının bir sınırı daha var. 2020'de yayımlanan bir ölçüm, bu kez ünlülerin fotoğraflarıyla, Microsoft'un başka görevlerine de baktı. En iyi ile en kötü grup arasındaki fark, daha önce denetlenmiş cinsiyet görevinde 0,25 puandı; yaş tahmininde 29,47 puan. 61\. makaledeki vekil sorunu burada da işliyor: baskı, ölçülen sayının üstüne biner. Kart yalnız yazdığı satırı görünür kılar, yanındaki görev için bir şey söylemez.

Öneri grup satırını istiyor, ama bir öneri olarak kalıyor; yazarlar bölümlerin modele ve bağlama göre uyarlanabileceğini kendileri söylüyor. Satırı yazmayan birini durduran bir şey yok.

## Verinin belgesi

Koşulların bir kısmı modelde değil veride saklıdır. Timnit Gebru ve arkadaşlarının 2018'de ön baskı olarak dolaşıma giren, 2021'de dergide yayımlanan önerisi **veri künyesi** (datasheet), elektronik parçaların künyesinden esinleniyor. Her veri kümesi, onu ortaya çıkaran kararları anlatan bir belgeyle gelsin: küme neden oluşturuldu, örnekler neyi temsil ediyor, kim topladı ve karşılığında ne aldı, nasıl etiketlendi, temizlikte ne atıldı, hangi kullanıma uygun değil, bakımını kim yapıyor?

Emily Bender ve Batya Friedman aynı işi dil verisi için daraltıyor. Onların **veri açıklaması** (data statement) kimin dilinin toplandığını soruyor: konuşanlar kim, hangi durumda konuşuyorlar, metin hangi türden, nerede üretilmiş? Bir sistemin hangi topluluğun dilinde çalıştığı bilinmiyorsa, "Türkçede çalışıyor" gibi bir genelleme de tanımsız kalır. Mahima Pushkarna ve arkadaşlarının **veri kartı** (data card) ise okunabilirliğe bakıyor: belge, sorularıyla değil cevaplarıyla, sabit bir satır ve sütun düzeninde, soldan sağa artan ayrıntıyla sunuluyor.

Belge yazılmayınca neyin kaçtığını, Jesse Dodge ve arkadaşlarının sonradan yazdığı bir belge gösteriyor. Ekip, 8 ve 14\. makalelerde gördüğün C4 derlemini kaynağına kadar inceledi. En çok token veren site bir patent arşiviydi. Bu arşiv başka ülkelerin patentlerini İngilizceye makineyle çevirdiği için, "internetten toplanmış İngilizce" sanılan metnin bir bölümünü hiçbir insan yazmamıştı. Kaynağı bilen, içindeki dilin türünü de tahmin eder. Aynı inceleme temizlikte ne atıldığına da baktı: yasak sözcük listesi, cinsel yönelim üzerine yazılmış ve Afrikalı Amerikalı İngilizcesiyle yazılmış metinleri orantısız biçimde çıkarıyordu. Temizlik için konan liste, kimin dilinin derleme gireceğine de karar veriyordu.

Çoğu kümede bu sorulardan en basiti bile cevapsız. Shayne Longpre ve arkadaşları 1.858 metin veri kümesinin lisansını asıl kaynağına kadar izledi. GitHub'da ve Hugging Face'te kümelerin yaklaşık yüzde 70'inde lisans hiç yazılmamıştı. Yazılmış olanlarda da etiket, elle incelemenin bulduğunu Hugging Face'te kabaca iki kümeden birinde, GitHub'da üç kümeden birinde tutmuyordu.

Bu boşluğun hepsi unutkanlık değil. GitHub'da lisansı boş duran 1.339 kümenin 881'inde, yani üçte ikisinde, ekip lisansı kaynağa gidince buldu. Kalan üçte birinde ortada yazılı bir lisans yoktu ve bunun unutulduğu için mi, bilerek mi boş bırakıldığını kimse söyleyemiyor. Belgeyi sonradan yazmak birinci grubu kurtarır, ikinciyi kurtarmaz.

Künye toplama tarihini de sorar, çünkü izinler değişir. C4, Nisan 2019'daki bir tarama kopyasından üretildi ve o kopya yerinde duruyor. Aynı siteleri Nisan 2024'te taramaya kalksaydın, C4'teki token'ların yüzde 5'inden fazlasının geldiği sitelerde, büyük yapay zekâ şirketlerinden en az birinin botuna konmuş tam bir yasak bulurdun. Yasak bir ricadır, bot uyduğu sürece işler (14\. makale).

## Sistem kartı: modelden sisteme

Model kartı bir modeli anlatır. Ama kullanıcının karşılaştığı şey bir model değil, bir sistem: modelin çevresindeki süzgeçler, sistem istemi, araçlar, kullanım politikası ve dağıtım kararı. **Sistem kartı** (system card) bu katmanı belgeler. Sağlayıcı kendisi yazar ve belge hakem denetiminden geçmez.

Çevrenin neden ayrıca ölçülmesi gerektiğini, Anthropic'in 2025 tarihli 123 sayfalık Claude Opus 4 ve Sonnet 4 kartındaki bir satır gösteriyor. Model bir bilgisayarı kullanırken 58\. makaledeki istem enjeksiyonuyla kandırılmaya çalışılıyor. Claude Opus 4 önlemler kapalıyken saldırıların yüzde 71'ini, açıkken yüzde 89'unu durduruyor. Yüz saldırıda 29 başarı ile 11 başarı arasındaki fark modelin adında görünmez; kartı okuyan, hangi sayıya baktığını bilmek zorunda.

Aynı satır, kartın neyi yazmadığını da gösteriyor. Önlemler arasında modele verilen ek eğitim de var, saldırıyı fark edince çalışmayı durduran bir algılama sistemi de. Kart ikisini birlikte ölçüyor, 18 puanın ne kadarının hangisinden geldiğini söylemiyor. Modeli o algılama sistemi olmadan kendi ürününe koyarsan 89'a güvenemezsin.

Kartın geri kalanı da böyle sistem düzeyinde sorulara ayrılmış: ajan güvenliği, aldatma sınamaları, 70\. makaledeki eşiklere bakılarak verilen yayımlama kararı. OpenAI'ın 33 sayfalık GPT-4o kartı da yüzden fazla dış kırmızı takım üyesinin bulgularını ve onlara karşı alınan önlemleri taşıyor. Şekil 1, model kartı önerisinin istedikleriyle bu iki kartta bulunanları yan yana koyuyor.

![Üç sütunlu tablo; sütunlar konu, model kartı önerisi ne istiyor, iki sistem kartında ne var. Kimlik ve amaç: öneri model ayrıntılarını, amaçlanan ve amaçlanmayan kullanımı istiyor; sistem kartlarında kullanım politikası ve yayımlama kararı var. Veri: öneri eğitim ve sınama verisini, verilemiyorsa grup dağılımını istiyor; sistem kartlarında kaynak türleri var, küme listesi yok. Performans: öneri gruplara ve kesişimlere bölünmüş sonuç istiyor; sistem kartlarında güvenlik ölçümleri ile yer yer dil ve aksan kırılımı var. Risk: öneri etik değerlendirme ve uyarı istiyor; sistem kartlarında kırmızı takım, ajan güvenliği, aldatma sınamaları var. Denetim: öneride bölüm yok; sistem kartlarında dış ekipler var, koşulları yalnız bazıları için yazılı. Altta: ikisini de geliştirici yazar, ikisi de beyandır.](assets/model-karti-sistem-karti.svg "Şekil 1 — Önerinin istediği ile sistem kartlarının yazdığı")

Sistem kartı model kartının yerini tutmaz. En açık eksik veride: GPT-4o kartı kamuya açık veri ile ortaklıklardan alınan, herkese açık olmayan içeriği (ücretli yayınlar, arşivler) ayırıyor, ama hangi küme, ne kadar, hangi lisansla sorusunu cevaplamıyor. Bu soruyu veri künyesi sorar. Model kartı önerisi de veri açıklanamıyorsa hiç değilse içindeki grupların dağılımını ister; bu sistem kartında o da yok.

Bir başlığın varlığına da aldanma. Claude 4 kartında "karbon ayak izi" başlığı var, altında salım rakamı yok; her yıl dışarıdan uzmanlarla bir çözümleme yapıldığı yazıyor.

## Ne yazılıyor, ne yazılmıyor

Boş kalan bölümlerin ne kadar yaygın olduğu ölçüldü. Weixin Liang ve arkadaşları Hugging Face'teki 74.970 model deposunu Ekim 2022'deki hâliyle taradı ve 32.111 model kartı buldu. Kartlı depolar bütün depoların yarısından azdı, ama indirmelerin yüzde 90,5'i onlardan yapılıyordu. Yani kullandığın modelin büyük olasılıkla bir kartı vardı; asıl soru içinde ne yazdığıydı. Şekil 2 bölümlerin ne kadarının dolu olduğunu gösteriyor.

![Beş model kartı bölümünün doldurulma oranını veren çubuk grafik; her bölümde iki çubuk var. Üstteki çubuk incelenen 32.111 kartın tümünü, alttaki en çok indirilen 100 modelin kartlarını gösteriyor. Eğitim: tümünde yüzde 74,3, ilk 100'de 81. Sınırlar: 17,4 ve 39. Değerlendirme: 15,4 ve 47. Atıf: 14,4 ve 67. Çevresel etki: 2,0 ve 9. Eğitim dışındaki bütün bölümlerde en çok indirilen modeller belirgin biçimde daha dolu, ama sınırlar ve değerlendirme onlarda bile yarının altında.](assets/ne-yaziliyor-ne-yazilmiyor.svg "Şekil 2 — Model kartının bölümleri ne sıklıkta dolduruluyor, Ekim 2022")

Kartların dörtte üçünde eğitim bölümü dolu, değerlendirme bölümü yüzde 15,4'ünde, sınırlar yüzde 17,4'ünde. En çok indirilen 100 modelde oranlar yükseliyor, ama sınırlar bölümü orada da beşte üçünde boş.

Dolu olması da yetmiyor. Değerlendirme bölümü yazılmış kartların yaklaşık dörtte birinde başarım sonucu geçiyor ve bunlar genellikle bütün test kümesi için tek puan veriyor. Yazarlar bunun alt gruplardaki hatayı gizleyebileceğini ayrıca not ediyor. Model kartının yazılma nedeni olan grup satırına uygulamada az rastlanıyor.

Çalışma bunun nedenini ölçmüyor, ama iki ipucu var. Eğitim bölümlerinde en sık geçen konu, öğrenme oranı gibi, eğitim kodunda zaten yazılı olan ayar değerleri; sınırları yazmak içinse modeli ayrıca sınaman gerekir. İkinci ipucu çevresel etki bölümünde. Onu dolduran 639 kartın 542'sinde metni model kuran araçlar kendiliğinden yazmış görünüyor. Elle yazmaya kalınca 32 bin kartın yüzden azında dolmuş.

Avinash Bhat ve arkadaşları, bölümleri geliştirme sırasında hatırlatan bir araç denedi. On altı kişilik denemede aracı kullanan sekiz kişiden üçü kartın etik bölümüne bir şey ekledi, araçsız sekiz kişiden hiçbiri eklemedi. Küçük ve kısa bir deneme bu; etkinin gerçek işte sürüp sürmediğini göstermiyor.

## Öneriden yükümlülüğe

Gönüllü belge boş kalıyorsa zorunlu tutmak akla gelir. Yasalar bunu yapmaya başladı, ama belgenin okurunu da değiştirdiler. Aralık 2026 itibarıyla durum şöyle:

| Belge | Kim okur | Başlangıç |
|---|---|---|
| AB: genel amaçlı modelin teknik belgesi (Ek XI) | İstek üzerine Yapay Zekâ Ofisi ve ulusal makamlar | 2 Ağustos 2025 |
| AB: eğitim içeriğinin özeti | Herkes | 2 Ağustos 2025 |
| AB: yüksek riskli sistemin teknik belgesi (Ek IV) | Makamlar ve onaylanmış kuruluşlar | 2 Aralık 2027 |
| AB: yüksek riskli sistemin kullanım talimatı | Sistemi kullanan kurum; işe alım ve eğitim gibi alanlarda herkes | 2 Aralık 2027 |
| Kaliforniya: çok büyük hesapla eğitilmiş modelin şeffaflık raporu | Herkes | 1 Ocak 2026 |

"Yüksek riskli", yasanın kullanım yerine göre koyduğu bir sınıf: iş başvurularını eleyen ya da sınav değerlendiren sistemler gibi. Bir ürünün güvenlik parçası olanlarda tarih 2 Ağustos 2028. Genel amaçlı modellerden 2 Ağustos 2025'ten önce piyasaya çıkmış olanların uyum için 2 Ağustos 2027'ye kadar süresi var; açık kaynak muafiyeti ve hesap eşikleri 69\. makalede.

Ek IV, bu yazıda gördüğün belgeleri tanıdık bir biçimde istiyor. Veri için, gereken yerde künye: kümelerin kökeni, kapsamı, nasıl seçilip etiketlendiği, nasıl temizlendiği. Sonuç için, sistemin kullanılacağı belirli kişi ve gruplardaki doğruluk dereceleri. Kanıt için, tarihli ve sorumlusunun imzaladığı sınama raporları. IBM tablosundaki grup satırı burada bir yasanın ekinde duruyor.

Ek IV'teki belgenin kendisini sen okumazsın. Yayımlanmaz; makama verilir ve gizlilik kurallarıyla korunur. Ama gruplardaki başarım, uygun olduğunda sistemin kullanım talimatına da girer. İşe alım ve eğitim gibi alanlarda bu talimat herkese açık bir AB veri tabanına konacak; kolluk, göç ve sınır denetimi sistemlerininki konmayacak. Genel amaçlı modelde herkesin görebildiği parça ise modelin hangi içerikle eğitildiğinin özeti.

Kaliforniya'nın yasası doğrudan herkesin okuyacağı bir belge istiyor: rapor şirketin sitesinde durur ve bir sistem kartının ya da model kartının içinde yayımlanabilir. Amaçlanan kullanımı ve kısıtları yazar; büyük geliştiriciler felaket riski sonuçlarını ve dış değerlendiricilerin ne ölçüde katıldığını da ekler. Buna karşılık yasa sonucun gruplara bölünmesini istemez.

## Belgeye kim bakıyor

Bu belgelerin hepsi, geliştiricinin kendi beyanı. Zorunlu tutmak onları çoğaltır, doğru yapmaz. Yine de yazılmış bir beyan boşuna değildir: IBM yüzde 3,46'yı eşiğiyle birlikte yazdığı için araştırmacılar onu kendi sonuçlarıyla karşılaştırıp sayım farkını görebildi. Yazmak iddiayı sınanabilir yapar. Kanıta dönüşmesi için bağımsız birinin aynı koşulda yinelemesi gerekir.

Raji ve arkadaşlarının 2020'deki önerisi bu işe şirketin içinden başlıyor: ayrı bir ekip, model yayımlanmadan önce, kapsamı belirleyerek, model kartı ve veri künyesi gibi kayıtları toplayarak ve sınayarak ilerler. İçerideki denetçi her kayda ulaşır, ama denetlediği şirketle aynı çıkarı paylaşır. Dışarıdaki bağımsızdır, ama çoğu zaman yalnız arayüzü görür. Yazarlar da iç denetimi dış denetimin yerine değil yanına koyuyor.

Denetimin neye baktığı da değişir. Jakob Mökander ve arkadaşları üç katman ayırıyor. **Yönetişim denetimi** kurumun kendi süreçlerine ve hesap verme düzenine bakar; 70\. makaledeki koşullu taahhütler buraya düşer. **Model denetimi** yayımdan önce modelin yeteneklerini ve sınırlarını ölçer; 79\. makaledeki sağlamlık ölçümleri buradadır. **Uygulama denetimi** modelin bir ürüne gömülmüş hâlini, o bağlamdaki etkisiyle inceler. Sistem kartı bu denetimlerden hiçbirinin sonucu değildir; denetçinin bakacağı kayıtlardan biridir.

Peki kartta dış ekiplerin bulguları da varsa? Claude 4 kartı hem bunun değerini hem sınırını gösteriyor. Apollo Research, Claude Opus 4'ün erken bir sürümünü sınadı, sık sık aldatmaya başvurduğunu gördü ve o sürümün şirket içinde de dışarıda da kullanılmamasını önerdi. Kart bunu yazıyor; ekibin istemlerinin çoğunda modele bir hedefi ne pahasına olursa olsun izlemesinin söylendiğini de. Ardından aynı sınamanın son sürümle yapılmadığını, davranışın düzeldiği kanısının şirketin kendi incelemesine dayandığını ekliyor. Dış ekip sorunu gördü; giderildiğini söyleyen ise yine şirket.

Dış bir değerlendirme gördüğünde şunları sor. Ekip ağırlıklara mı, kayıtlara mı, yoksa yalnız arayüze mi erişti? Kaç saat, hangi sürümle, hangi önlemler açıkken çalıştı? Bulgularının hangileri yayımlandı? Kartlar bunu bazı ekipler için yazıyor, bazıları için yazmıyor ve seçimi sağlayıcı yapıyor. Değerlendirme bir ölçüm sonucu verir. Denetim o sonucu önceden konmuş bir ölçütle karşılaştırır, sonuç kötüyse birinden bir şey yapmasını ister.

Bu ikinci yarının araçları az. Victor Ojewale ve arkadaşlarının taradığı 435 denetim aracından 206'sı ölçüt koymaya, 48'i zararı bulmaya, 8'i bulguyu duyurmaya yarıyor. Bir araç birden çok işte sayılabiliyor. Abeba Birhane ve arkadaşları da denetimlerin yalnız bir bölümünün hesap vermeye yol açtığını buldu. Akademik denetimlerde en görünür değişimi, hedefin adını açıkça söyleyen ve basına, düzenleyiciye ulaşanlar yaratıyor. IBM, Microsoft ve Face++'ın yeni sürümlerinden önce gelen denetim de böyleydi.

Bunun bir bedeli oldu. IBM 2019'da yüz tanıma özelliğini herkese açık arayüzünden kaldırdı; Kairos, ölçüldükten sonra hizmetini pahalı bir ücret duvarının arkasına aldı. Kusurlu bir ürünün çekilmesi iyi olabilir, ama ücret duvarının arkasındaki hizmeti şirketler kullanmayı sürdürürken dışarıdan ölçmek zorlaşır.

## Şeffaflığın disiplini

Bir kartı ya da kartsız dolaşan bir puanı okurken dört soru işin çoğunu görür:

- **Sonuç bölünmüş mü?** Tek sayı varsa en kötü grubu bilmiyorsun. Gruplar ayrı ayrı yazılmış ama kesişimleri yoksa yine bilmiyorsun.
- **Hata nasıl sayılmış?** Eşik kaç, cevapsız bırakılanlar ne oldu?
- **Ne ölçülmüş?** Model tek başına mı, önlemleriyle mi, hangi sürüm? Senin kullanacağın hangisi?
- **Kim ölçmüş?** Sağlayıcının kendisiyse elindeki bir beyan. Dışarıdan biriyse neye eriştiği yazıyor mu?

Cevabı yazılmamış bir soru puanın yanlış olduğunu göstermez. O puanı kendi durumuna taşıyamayacağını gösterir ve ölçümü kendi verinle yeniden yapman gerekir.

## Kaynakça

- IBM (2018). *IBM Response to "Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification"*. Sağlayıcı yayını; hakemli değildir. [Bağlantı](http://gendershades.org/docs/ibm.pdf)
- Raji, I. D. & Buolamwini, J. (2019). *Actionable Auditing: Investigating the Impact of Publicly Naming Biased Performance Results of Commercial AI Products*. AAAI/ACM AIES 2019. [Bağlantı](https://doi.org/10.1145/3306618.3314244)
- Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., Hutchinson, B., Spitzer, E., Raji, I. D. & Gebru, T. (2019). *Model Cards for Model Reporting*. ACM FAT* 2019. [Bağlantı](https://doi.org/10.1145/3287560.3287596)
- Buolamwini, J. & Gebru, T. (2018). *Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification*. FAT* 2018, Proceedings of Machine Learning Research 81. [Bağlantı](https://proceedings.mlr.press/v81/buolamwini18a.html)
- Raji, I. D., Gebru, T., Mitchell, M., Buolamwini, J., Lee, J. & Denton, E. (2020). *Saving Face: Investigating the Ethical Concerns of Facial Recognition Auditing*. AAAI/ACM AIES 2020, s. 145–151. [Bağlantı](https://doi.org/10.1145/3375627.3375820)
- Gebru, T., Morgenstern, J., Vecchione, B., Wortman Vaughan, J., Wallach, H., Daumé III, H. & Crawford, K. (2021). *Datasheets for Datasets*. Communications of the ACM 64(12). [Bağlantı](https://doi.org/10.1145/3458723)
- Bender, E. M. & Friedman, B. (2018). *Data Statements for Natural Language Processing: Toward Mitigating System Bias and Enabling Better Science*. Transactions of the Association for Computational Linguistics 6. [Bağlantı](https://doi.org/10.1162/tacl_a_00041)
- Pushkarna, M., Zaldivar, A. & Kjartansson, O. (2022). *Data Cards: Purposeful and Transparent Dataset Documentation for Responsible AI*. ACM FAccT 2022. [Bağlantı](https://doi.org/10.1145/3531146.3533231)
- Dodge, J., Sap, M., Marasović, A., Agnew, W., Ilharco, G., Groeneveld, D., Mitchell, M. & Gardner, M. (2021). *Documenting Large Webtext Corpora: A Case Study on the Colossal Clean Crawled Corpus*. EMNLP 2021. [Bağlantı](https://doi.org/10.18653/v1/2021.emnlp-main.98)
- Longpre, S., Mahari, R., Chen, A., Obeng-Marnu, N., Sileo, D., Brannon, W., Muennighoff, N., Khazam, N., Kabbara, J., Perisetla, K., Wu, X., Shippole, E., Bollacker, K., Wu, T., Villa, L., Pentland, S. & Hooker, S. (2024). *A large-scale audit of dataset licensing and attribution in AI*. Nature Machine Intelligence. [Bağlantı](https://doi.org/10.1038/s42256-024-00878-8)
- Longpre, S., Mahari, R., Lee, A., Lund, C., Oderinwale, H., Brannon, W., Saxena, N., Obeng-Marnu, N., South, T., Hunter, C., Klyman, K., Klamm, C., Schoelkopf, H., Singh, N., Cherep, M. ve ark. (2024). *Consent in Crisis: The Rapid Decline of the AI Data Commons*. NeurIPS 2024 Datasets and Benchmarks. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/c3738949a80306cc48a8ea8ba0560f9d-Abstract-Datasets_and_Benchmarks_Track.html)
- Anthropic (2025). *System Card: Claude Opus 4 & Claude Sonnet 4*. Sağlayıcı yayını; hakemli değildir. [Bağlantı](https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf)
- OpenAI (2024). *GPT-4o System Card*. Sağlayıcı yayını; hakemli değildir. [Bağlantı](https://arxiv.org/abs/2410.21276)
- Liang, W., Rajani, N., Yang, X., Ozoani, E., Wu, E., Chen, Y., Smith, D. S. & Zou, J. (2024). *Systematic analysis of 32,111 AI model cards characterizes documentation practice in AI*. Nature Machine Intelligence. [Bağlantı](https://doi.org/10.1038/s42256-024-00857-z)
- Bhat, A., Coursey, A., Hu, G., Li, S., Nahar, N., Zhou, S., Kästner, C. & Guo, J. L. C. (2023). *Aspirations and Practice of ML Model Documentation: Moving the Needle with Nudging and Traceability*. ACM CHI 2023. [Bağlantı](https://doi.org/10.1145/3544548.3581518)
- Avrupa Parlamentosu ve Konseyi (2024). *Regulation (EU) 2024/1689 — Yapay Zekâ Yasası, Ek IV: Madde 11(1)'de anılan teknik dokümantasyon; Ek XI: Madde 53(1)(a)'da anılan teknik dokümantasyon; Ek VIII: kayıtta verilecek bilgiler; Madde 13, 49, 53, 71 ve 78*. 13 Haziran 2024 tarihli; Avrupa Birliği Resmî Gazetesi'nde 12 Temmuz 2024'te yayımlandı (resmî belge). [Bağlantı](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- Avrupa Parlamentosu ve Konseyi (2026). *(AB) 2026/1744 sayılı Tüzük*. Yapay Zekâ Yasası'nı değiştirir; Resmî Gazete 24 Temmuz 2026 (resmî belge). [Bağlantı](http://publications.europa.eu/resource/celex/32026R1744)
- California Legislature (2025). *SB 53, Transparency in Frontier Artificial Intelligence Act*. 1 Ocak 2026'da yürürlüğe girdi (resmî belge; İş ve Meslekler Kanunu 22757.12 maddesi açık bir kanun kopyasından okundu). [Bağlantı](https://california.public.law/codes/business_and_professions_code_section_22757.12)
- Raji, I. D., Smart, A., White, R. N., Mitchell, M., Gebru, T., Hutchinson, B., Smith-Loud, J., Theron, D. & Barnes, P. (2020). *Closing the AI Accountability Gap: Defining an End-to-End Framework for Internal Algorithmic Auditing*. ACM FAT* 2020. [Bağlantı](https://doi.org/10.1145/3351095.3372873)
- Mökander, J., Schuett, J., Kirk, H. R. & Floridi, L. (2024). *Auditing large language models: a three-layered approach*. AI and Ethics 4, s. 1085–1115. [Bağlantı](https://doi.org/10.1007/s43681-023-00289-2)
- Ojewale, V., Steed, R., Vecchione, B., Birhane, A. & Raji, I. D. (2025). *Towards AI Accountability Infrastructure: Gaps and Opportunities in AI Audit Tooling*. ACM CHI 2025. [Bağlantı](https://doi.org/10.1145/3706598.3713301)
- Birhane, A., Steed, R., Ojewale, V., Vecchione, B. & Raji, I. D. (2024). *AI auditing: The Broken Bus on the Road to AI Accountability*. IEEE SaTML 2024. [Bağlantı](https://doi.org/10.1109/SaTML59370.2024.00037)
