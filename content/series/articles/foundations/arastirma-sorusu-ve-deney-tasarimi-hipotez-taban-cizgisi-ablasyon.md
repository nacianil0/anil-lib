---
article_id: article_5e078b0d-9ce4-4b43-a3bb-64d740c34c74
title: "Araştırma Sorusu ve Deney Tasarımı: Hipotez, Taban Çizgisi, Ablasyon"
slug: arastirma-sorusu-ve-deney-tasarimi-hipotez-taban-cizgisi-ablasyon
category: foundations
level: advanced
reading_order: 99
summary: "Aynı iki modeli aynı veride karşılaştıran iki kişi zıt sonuçlara varabilir. Yazı, bir merakın nasıl sınanabilir bir iddiaya çevrildiğini ve sonuçlar görülmeden verilen hangi kararların kazananı belirlediğini gösteriyor."
revised_at: "2026-12-24"
revision_note: "İki kural düzeldi: birbirini yedekleyen iki parça birlikte çıkınca düşüş toplamdan küçük değil büyük olur; ablasyon farkı tek koşunun sapmasıyla değil, ortalamaların belirsizliğiyle kıyaslanır."
tags:
  - deney-tasarimi
  - hipotez
  - taban-cizgisi
  - ablasyon
  - arama-butcesi
content_hash: sha256:ae5278897f82ef87901b50cd3585bfeee041e9fac7dee0c2f6bab212a8c8def3
classification_version: 1
classification_batch: 24
---
## Masanın öbür tarafı

Aynı duygu sınıflandırma verisinde iki modeli karşılaştırıyorsun. Biri lojistik regresyon: kelimeleri sayıp her birine bir ağırlık veren sade bir sınıflandırıcı. Öbürü evrişimli ağ: yan yana gelen kelimelerde örüntü arayan bir sinir ağı. Her birine tek bir ayar denemesi hakkı verirsen ortalamada lojistik regresyon 2,6 puan önde çıkıyor. Beşer deneme yapıp her modelin en iyisini alırsan evrişimli ağ öne geçiyor. Modeller, veri ve ölçü aynı. Değişen, sonuçlar görülmeden önce verilmiş bir karar.

98\. makalede bir çalışmayı okurken aradığımız kusurların sonradan düzeltilemeyenleri de böyle kararlardan doğuyor: taban çizgisine kaç deneme verildiği, hangi koşunun hiç çalıştırılmadığı. Yazım bunları gizleyebilir ama gideremez. O hâlde soru şu: **bir merak nasıl sınanabilir bir soruya, sınanabilir bir soru nasıl bir deneye çevrilir ve o deneyin hangi parçası sonucun kendisini belirler?** Elde edilen farkın gerçek olup olmadığına karar vermek ayrı bir iş; anlamlı farkı ve kaç koşu gerektiğini 101\. makale kuruyor.

## Sınanabilir soru ne yasaklar

Bir hipotezin gücü, hangi sonuçları dışarıda bıraktığıyla ölçülür. "Yeni yöntemimiz daha iyi çalışacak" cümlesi hiçbirini dışarıda bırakmaz. Fark küçük çıkarsa "yine de pozitif", bir kümede kaybederse "o küme farklı", hiç fark çıkmazsa "en azından daha ucuz" denebilir. Hiçbir sonuç bu cümleyle çelişemediği için cümle sınanamaz.

Aynı merakın sınanabilir hâli şöyle olabilir: "Bu duygu verisinde iki modele yirmişer ayar denemesi verip her birinin en iyisini alacağız ve bu aramayı baştan beş kez yineleyeceğiz. Evrişimli ağın doğrulama doğruluğu ortalamada lojistik regresyonunkini en az yarım puan geçmezse karmaşık modele geçmeyeceğiz."

Bu cümle deneyden **önce** altı şeyi sabitliyor: ölçü, veri kümesi, karşılaştırma, her yönteme verilecek deneme sayısı, koşu sayısı ve iddiayı düşürecek fark. 0,3 puanlık bir üstünlük artık "yine de pozitif" diye kurtarılamaz. Yarım puan da gelişigüzel seçilemez: eşik, hem koşuların kendi oynamasından ayrılabilecek hem de karmaşık modelin bedeline değecek kadar büyük olmalı.

Bunları önce yazmanın nedenini Brian Nosek ve arkadaşlarının PNAS'ta 2018'de yayımladığı çalışma iki sözcükle kuruyor. **Öngörü** (prediction), ne olacağını söyleyip bunu sınamak için veri toplamaktır. **Sonradan açıklama** (postdiction), elde edilmiş sonuca bakıp neden böyle çıktığına dair bir hipotez kurmaktır. İkincisi de meşrudur; yeni fikirlerin çoğu oradan gelir. Ama fikri doğuran veri onu sınayamaz, çünkü fikir zaten o veriye uyacak biçimde seçilmiştir. Sınamak için yeni veri gerekir.

Seçici bildirim bu ayrımı görünmez kılar. Bir tedavinin "sağlığı iyileştireceğini" söyleyip beş sağlık ölçüsüne baktığını düşün. Tedavi işe yaramasa bile beşinden birinin rastlantıyla iyi çıkması, baştan seçilmiş tek bir ölçünün iyi çıkmasından daha olasıdır. "Asıl ölçümüz buydu" cümlesini sonradan kurarsan hiçbir sonucu yasaklamamış olursun, ama okur bunu göremez. **Ön kayıt** (preregistration) sırayı görünür yapar: çözümleme planı, sonuçlar bilinmeden bağımsız bir kayda yazılır ve orada saklanır; sonradan değişen bir karar kayıtla karşılaştırılınca ortaya çıkar.

Robert Kaplan ve Veronica Irvin'in PLOS ONE'da 2015'te yayımladığı çalışma, böyle bir kaydın zorunlu hâle geldiği bir alana bakıyor: ABD'nin ulusal kalp-akciğer-kan enstitüsünün 1970–2012 arasında desteklediği 55 büyük klinik deneme. Bir denemenin birincil sonuç değişkeni, başarısının hangi ölçüyle değerlendirileceğidir. 2000 öncesinde yayımlanan 30 denemenin 17'si (%57) bu ölçüde anlamlı bir yarar bildiriyor; 2000 ve sonrasında yayımlanan 25 denemenin yalnızca 2'si (%8). Tedavilerin kötüleşmiş olması gerekmiyor. Sonraki 25 denemenin 12'si, birincil olmayan bir kalp-damar ölçüsünde anlamlı yarar buldu; ölçü baştan ilan edilmemiş olsa bunlar da başarı diye sunulabilirdi. Yazarlar düşüşü kaydın zorunlu olmasıyla ilişkili buluyor, ama 2000 dolayında başka şeyler de değişmiş olabileceği için nedenin kayıt olduğunu söylemiyor.

Makine öğrenmesinde ön kayıt yerleşmiş değil: 2025 tarihli bir değerlendirme, NeurIPS'te 2020 ve 2021'de denenen ön kayıt çalıştaylarının ana konferansın yanında küçük kaldığını yazıyor. Yerleşen araç, NeurIPS'in zorunlu tuttuğu bildiri kontrol listesi; listeyi içermeyen bildiri incelenmeden reddediliyor. Liste sonuçlar çıktıktan sonra doldurulduğu için bir kararın ne zaman verildiğini göstermez ve sonradan seçilmiş bir ölçüyü yakalayamaz. Yine de yazara şunları sordurur: ayarlar nasıl seçildi, hata çubuğu neyi gösteriyor, makaleye girmeyen başarısız denemeler dahil toplam hesap ne kadar?

## Taban çizgisi bir sonuç değil, bir karar

Bir yöntemin kazancı, puanının **taban çizgisi** (baseline) denen bir karşılaştırma yönteminin puanından farkıdır. Bu yüzden taban çizgisini seçmek, sonucun ne kadarının kazanç sayılacağına önceden karar vermektir.

![İki gruplu yatay çubuk grafik. Başlık: aktivasyonu değiştirmek kaybı ne kadar düşürüyor; sağa uzun çubuk daha çok kazanç. Üst grup zayıf taban çizgisi: öğrenilmiş konum vektörleri, kayıp 2,245. GeLU kaybı 0,025, Swish 0,011 düşürüyor. Alt grup güçlü taban çizgisi: göreli dikkat, kayıp 2,182. GeLU kaybı 0,003 düşürüyor; Swish çubuğu sıfırın soluna uzanıyor, kayıp 0,004 artıyor. En altta kayıt: beş koşunun ortalaması, eğitimin sekizde birinde; fark hesabı Narang ve arkadaşlarının iki tablosundan.](assets/taban-cizgisi-secimi.svg "Şekil 1 — Aynı değişiklik, iki taban çizgisi")

Şekil 1'deki sayılar, Sharan Narang ve arkadaşlarının EMNLP 2021'de sunduğu taramadan geliyor. Çalışma, Transformer'a önerilmiş çok sayıda değişikliği ortak bir kurulumda yeniden ölçüyor. Buradaki değişiklik, ReLU aktivasyonunun yerine GeLU koymak. İki taban çizgisi yalnız konum bilgisini nasıl aldıklarıyla ayrılıyor: zayıf olanı her konuma öğrenilmiş bir vektör veriyor, güçlü olanı token'lar arasındaki uzaklığı dikkat hesabına katıyor. Aynı GeLU, zayıf taban çizgisinin kaybını 2,245'ten 2,220'ye, yani 0,025 düşürüyor; güçlü olanınkini 2,182'den 2,179'a, yani 0,003. Bir başka aktivasyon olan Swish'in zayıf olana karşı 0,011'lik kazancı, güçlü olana karşı kalmıyor; kayıp 0,004 artıyor. Yalnız zayıf taban çizgisini bildiren biri, ikisini de kazanç diye yazardı. Üstelik bunlar eğitimin sekizde birindeki kayıplar; eğitimin sonunda GeLU'nun farkı iki tabloda da 0,002'yi geçmiyor. Ne zaman ölçeceğin de sonuçtan önce verilecek bir karar.

Taban çizgisinin ne kadar gevşek seçilebildiğini Davis Blalock ve arkadaşları MLSys 2020'deki meta-çözümlemelerinde saydı. Sinir ağı budama, yani eğitilmiş ağdan az iş gören ağırlıkları silme üzerine 81 bildiriye baktılar. Bildirilerin dörtte birinden fazlası kendini hiçbir başka budama yöntemiyle, yaklaşık yarısı en çok bir yöntemle, neredeyse hepsi en çok üç yöntemle karşılaştırıyor. Hiçbir veri kümesi ve ağ çifti de bildirilerin üçte birinde bile görünmüyor, dolayısıyla iki çalışmanın sayıları çoğu zaman yan yana konamıyor. Böyle bir alanda "en iyi", bütün yöntemlerin değil, yan yana gelmiş birkaç yöntemin en iyisi demektir.

Taban çizgisinin adı kadar ona verilen emek de sonucu değiştirir. 97\. makaledeki kural buydu: iyi ayarlanmamış bir taban çizgisini geçmek bir sonuç sayılmaz. Mario Lucic ve arkadaşlarının NeurIPS 2018'de sunduğu çalışma, düşmanca üretken ağların (biri sahte örnek üreten, öbürü sahteyi yakalamaya çalışan iki ağ) önerilmiş varyantlarını tarafsız bir kurulumda karşılaştırıyor. Yeterli ayar araması ve yeterli yeniden başlatmayla modellerin **neredeyse hepsi benzer değerlere ulaşıyor**; hiçbir varyantın özgün tasarımı tutarlı biçimde geçtiğine dair kanıt çıkmıyor. Yazarların önerisi en iyi sonucu değil, sonuçların dağılımını bildirmek. Çünkü en iyi sonuç, yalnızca daha çok denendiği için de yükselir.

## Arama bütçesi deneyin içindedir

Girişteki iki modele dönelim. Jesse Dodge ve arkadaşlarının EMNLP 2019'da sunduğu çalışma, her biri için beşer rastgele ayarın doğrulama doğruluğunu örnek olarak veriyor (beş sınıflı duygu verisi, yüzde):

| Model | Beş deneme | Ortalama | En iyi |
| --- | --- | --- | --- |
| Lojistik regresyon | 39,8 · 32,0 · 38,8 · 31,1 · 39,5 | 36,2 | 39,8 |
| Evrişimli ağ | 38,9 · 26,1 · 26,4 · 40,5 · 36,1 | 33,6 | 40,5 |

Tek deneme hakkın varsa hangi ayarın geleceğini bilmezsin; bekleyeceğin sonuç ortalamadır ve lojistik regresyon öndedir. Beş deneme yapıp en iyisini alırsan evrişimli ağ öne geçer. Bunu yapan, iki modelin sonuçlarının farklı yayılmasıdır. Evrişimli ağın denemeleri 26'ya kadar iniyor ama 40,5'e de çıkıyor. Çok denediğinde kötü sonuçları atarsın, ortalamayı düşüren 26'ların bir önemi kalmaz ve yarışı en üst değer belirler.

Aynı hesabı lojistik regresyonu kendisiyle yarıştırarak yap. Bir denemede beklenen sonuç 36,2; beş denemenin en iyisi 39,8. Yöntem hiç değişmeden 3,6 puan kazandı. Kendi yöntemine beş, taban çizgisine bir deneme veren biri, ikisi aynı yöntem olsa bile bu farkı kazanç diye bildirebilir. Arama bütçesi bu yüzden sonucun parçasıdır.

![Çizgi grafik. Yatay eksen deneme sayısı: 1, 2, 3, 5, 10, 20. Dikey eksen bulunan en iyi modelin beklenen doğrulama doğruluğu, yüzde. İki eğri de yükselir. Lojistik regresyon tek denemede 36,2 ile önde başlar ve 20 denemede 39,8'e düzleşerek varır. Evrişimli ağ 33,6'dan başlar, daha dik yükselir, dört ile beş deneme arasında öbür eğriyi keser ve 20 denemede 40,5'e çıkar. Kesişme noktası “kazanan değişiyor” diye işaretlidir. En altta kayıt: Dodge ve arkadaşlarının beşer örnek sonucundan kendi hesabımız.](assets/arama-butcesi-deneyin-parcasi.svg "Şekil 2 — Kazanan, bütçenin fonksiyonu")

Dodge ve arkadaşları tek bir en iyi puan yerine Şekil 2'deki gibi bir eğri bildirmeyi öneriyor: **belirli bir bütçeyle bulunan en iyi modelin beklenen doğrulama başarımı**. Aynı büyüklükte bir aramayı defalarca yaptığını, her seferinde en iyi sonucu seçtiğini ve bu en iyilerin ortalamasını aldığını düşün; eğrinin her noktası budur. Şekildeki eğrileri yukarıdaki beşer değerden, her denemede birini rastgele çekerek hesapladık. Dört denemede lojistik regresyon hâlâ önde (39,4'e 39,2), beşte evrişimli ağ geçiyor. Yazarların model başına elli denemeyle çizdiği asıl eğride de lojistik regresyon ondan az denemede önde.

Bütçe, yayımlanmış bir tartışmanın sonucunu da değiştirebiliyor. Matthew Peters ve arkadaşları 2019'da, önceden eğitilmiş ELMo kelime temsillerini dondurup olduğu gibi kullanmanın onlara yeni görevde ince ayar yapmaktan iyi olduğunu bildirmişti. Dodge ve arkadaşları soruyu eğitim süresine göre yeniden sordu. Altı saat ile bir gün arasında dondurulmuş temsil önde ve eski sonuç tutuyor; on gün dolayında ise ince ayar öne geçiyor.

Kazanan ayara ulaşmak için harcanan arama çoğu bildiride görünmüyor. Dodge ve arkadaşlarının rastgele seçtiği elli EMNLP 2018 bildirisinin %74'ü en iyi ayarların en az bir kısmını veriyor; hangi aralıkta arandığını, kaç deneme yapıldığını ya da sonuçların yayılımını verenler %10'u geçmiyor. Okur kazanan ayarı görüyor, ona ulaşmanın bedelini görmüyor. Oysa bu bedel çok değişken: aynı veri kümesindeki dört modelde, yayımlanmış puana ulaşmak için gereken beklenen deneme sayısı 2 ile 20 arasında; okuduğunu anlama üzerine bir başka çalışmada 55 deneme, yaklaşık 18 gün eğitim. Bütçe yazılmadan karşılaştırma tekrarlanamaz.

Taban çizgisi için "yeterli bütçe" sabit bir sayı değil, eğrinin artık kayda değer yükselmediği yerdir. İki yönteme eşit sayıda deneme vermek de tek başına adil değildir. Yıllardır kullanılan bir modelin arama aralığı eski deneyimle daraltılmışsa onun on denemesi, aralığı henüz bilinmeyen bir modelin on denemesinden daha çok iş görür. Bu yüzden arama aralığı, deneme sayısı ve eğri birlikte yazılır.

Bütçenin nasıl harcandığı da bir tasarım kararı. James Bergstra ve Yoshua Bengio'nun JMLR'de 2012'de yayımladığı çalışma, ızgara aramayı ayarları her denemede bağımsız çeken **rastgele arama** ile karşılaştırıyor. İki hiperparametreden yalnız birinin sonucu etkilediğini düşün. 3 × 3 = 9 denemelik ızgarada önemli eksenin her değeri üç kez yinelenir ve o eksen yalnızca **üç** farklı değerde yoklanır; dokuz rastgele nokta aynı ekseni dokuz farklı değerde yoklar. Yazarların yedi hiperparametreli sinir ağında sekiz rastgele deneme, ortalama yüz denemelik ızgaraların sonucuna ulaşıyor ya da onu geçiyor.

Önemli ekseni bilseydik ızgarayı orada sıklaştırırdık. Ama aynı çalışmada yedi hiperparametreden yalnız bir ile dördü etkili ve hangileri olduğu **veri kümesine göre değişiyor**. Taban çizgisini önceki makalede bildirilen ayarlarla çalıştırmak da bu yüzden yanıltır: o ayarlar başka bir kümenin önemli eksenlerine göre seçilmişti. Rastgele aramanın da sınırı var. Bir iki hiperparametre varken ızgara iş görür; çok boyutlu bir uzayda ise her sonuca bakıp aramayı yönlendiren bir uzman rastgele aramayı geçebiliyor, çünkü rastgele arama önceki denemelerden öğrenmez.

## Ablasyonun kanıt yükü

Deney kurulduysa sıradaki soru, kazancın nereden geldiği. 98\. makalede ablasyonu bir bileşeni çıkarıp aynı ölçümü tekrarlamak diye tanımlamıştık. Ekleyerek de ölçülebilir: taban çizgisi sabit durur, her seferinde tek bir değişiklik uygulanır. Ama soru değişir. Çıkarmak, öteki parçalar yerindeyken bu parçaya gerek olup olmadığını gösterir; eklemek, parçanın yalın modele ne kattığını. İki yolda da puan oynar; oynamanın bir kısmı bileşenden, bir kısmı aynı kurulumun kendi değişkenliğinden gelir.

![Beş satırlık tablo ve altında üç kutu. Başlık: aynı taban çizgisine tek değişiklik; kayıp, düşük olan iyi. Taban çizgisi: 2,182, artı eksi 0,005. GeLU: 2,179, artı eksi 0,003. SwiGLU: 2,127, artı eksi 0,003. ELU: 2,270, artı eksi 0,007. Dördü de 223 milyon parametre. Switch Transformer: 2,135, artı eksi 0,007, 1,1 milyar parametre. Birinci kutu: evrensel Transformer 25 ayar denemesiyle 2,40'tan 2,265'e indi, taban çizgisine yetişemedi. İkinci kutu: GeLU'nun 0,003'lük farkı beş koşuyla gürültüden ayrılmıyor. Üçüncü kutu: tek tek ablasyon etkileşimi görmez; iki parçayı birlikte çıkaran ayrı bir koşu gerekir. Altta: artı eksi, beş koşunun standart sapması; Narang ve arkadaşlarının tablosu.](assets/ablasyonun-kanit-yuku.svg "Şekil 3 — Fark, gürültüden ayrılıyor mu")

Şekil 3, Narang ve arkadaşlarının taramasından ekleyerek ölçülmüş bir kesit; taban çizgisi Şekil 1'deki güçlü olan. Görev ve hiperparametreler sabit, parametre ya da işlem sayısı olabildiğince eşit tutuluyor. Her kurulum beş kez baştan eğitiliyor: kayıp bu beş koşunun ortalaması, ± ise standart sapması, yani tek bir koşunun ortalamadan tipik olarak ne kadar oynadığı.

GeLU aktivasyonunun kaybı 2,179; taban çizgisinin kaybı 2,182. Fark 0,003, taban çizgisinin kendi koşular arası sapması ise 0,005. İlk bakışta fark bu oynamanın içinde kayboluyor. Aktivasyonun çıktısını öğrenilen bir kapıyla çarpan SwiGLU'da durum başka: aynı parametre sayısıyla kayıp 0,055 düşüyor, sapmanın on katından fazla. ELU ise kaybı 0,088 artırıyor; orada da bir etki var, yönü ters.

Farkı ±'yla yan yana koymak bir ilk bakıştır, kural değildir. ± tek bir koşunun oynamasını gösterir; biz ortalamaları karşılaştırıyoruz ve ortalama daha az oynar, çünkü koşuların yukarı ve aşağı sapmaları birbirini kısmen götürür. 71\. makaledeki standart hata bunu sayıya döker: sapma, koşu sayısının kareköküne bölünür. İki ortalamanın farkı için hesap √(0,005²/5 + 0,003²/5) ≈ 0,0026 veriyor. GeLU'nun 0,003'ü bununla aynı boyda, yani beş koşuyla hâlâ bir kazanç kanıtı değil. Aynı fark yüzer koşudan gelseydi belirsizlik 0,0006'ya iner ve 0,003, tek koşunun sapmasından küçük olduğu hâlde ciddiye alınırdı. Tersi de olur: tek koşuda sapmadan büyük bir fark rastlantı olabilir. Bir ablasyon farkı bu yüzden karşılaştırılan ortalamaların belirsizliğiyle birlikte okunur; ±'nın neyi gösterdiği ve kaç koşudan geldiği yazılmadıysa okunamaz.

Son satırda birden çok şey değişiyor. Switch Transformer, 85\. makaledeki uzmanlar karışımının her token'ı tek bir uzmana gönderen türü. Kaybı 2,135, ama parametre sayısı 223 milyondan 1,1 milyara çıkmış; işlem sayısı yalnızca %5 artmış. Kazancın uzman seçiminden mi, eklenen parametrelerden mi geldiğini bu satır ayıramaz.

Taramanın bütününde değişikliklerin çoğu anlamlı bir iyileşme sağlamıyor. İşe yarayanlar üç sınıfa düşüyor: görece basit değişiklikler, deneylerin yapıldığı kod tabanında geliştirilmiş olanlar ve parametre ya da işlem sayısını artıranlar. İkinci sınıf bir kuşku doğuruyor: öbürleri işe yaramadığı için mi kaybetti, yanlış kurulduğu için mi? Yazarlar on iki tekniğin sahiplerinden, yeniden yazdıkları kodu incelemelerini istemiş; altısı cevap vermiş, altısı da kurulumu doğru bulmuş. Ablasyonun kolay atlanan ön koşulu bu: denenen parçanın gerçekten o parça olduğu ayrıca gösterilmelidir.

Bir itiraz daha var. Değişiklikler taban çizgisinin ayarlarıyla ölçüldü; kendi ayarları aransaydı belki kazanırlardı. Yazarlar bunu, aynı katmanı tekrar tekrar uygulayan evrensel Transformer üzerinde sınıyor. Model standart ayarlarla 2,40 veriyor. Yirmi beş farklı yapılandırma deneniyor, bunlardan yalnızca ikisi ilk sonucu geçiyor ve en iyi hâl 2,265'te, taban çizgisinin 0,083 gerisinde kalıyor. O iki ayar da tekrar sayısını 16'dan 2'ye indirip modeli biraz büyütenler: model en iyi sonucunu, kendi fikrinden neredeyse vazgeçtiği yerde veriyor. İyileşmenin ne kadarının büyümeden geldiğini bu deneme de ayıramıyor.

Bu denemede fazladan arama, 98\. makaledeki asimetride olduğu gibi sınanan yönteme verildi. O taraf yine de kaybettiği için sonuç bu yirmi beş fazladan denemeyle açıklanamaz. Bu sonuç itirazı zayıflatır ama bütünüyle kapatmaz, çünkü standart ayarlar baştan taban çizgisine uyuyor olabilir. Aynı ölçütü her tabloda kullanabilirsin: fazla bütçe alan taraf kazandıysa fark bütçeden gelmiş olabilir, kaybettiyse sonuç güçlenir.

Tek tek ablasyonların göremediği bir şey kalıyor: parçalar arasındaki etkileşim. Kurgusal bir tabloda tam model 80 puan alsın; yalnız A'yı çıkarınca 79, yalnız B'yi çıkarınca yine 79. İkisini birden çıkarırsan puan kaça iner?

Tablodan bilinemez. 78 demek, iki parçanın bağımsız çalıştığını varsaymaktır. A ile B birbirini yedekliyorsa puan 70'e düşebilir: tek parça gidince kalan onun işini üstleniyordu, ikisi birden gidince üstlenecek kimse kalmaz. Aynı A, ikisi de olmayan 70 puanlık modele eklenseydi 9 puan kazandırırdı. A ile B o 1 puanı ancak birlikte getiriyorsa puan 79'da durur, çünkü ilk parça gittiğinde 1 puan zaten gitmiştir. Ayrı ayrı küçük çıkan iki düşüş bu yüzden iki parçanın da gereksiz olduğunu göstermez. 74\. makaledeki yedek başlar böyle bir örnekti: asıl başlar bozulunca işi üstleniyor ve onları gereksizmiş gibi gösteriyorlardı. Etkileşim ancak o koşu gerçekten çalıştırılırsa ölçülür.

## Bozarak sormak

Ablasyon bir parçayı çıkarır. Bozma deneyi ise bir bağı koparır, sonra neyin değiştiğine ve neyin aynı kaldığına bakar.

96\. makaledeki rastgele etiket deneyi, görüntü ile etiketi arasındaki bağı koparıyordu. Aynı ağ, aynı eğitim ayarlarıyla iki durumda da eğitim verisini eksiksiz öğreniyor; test doğruluğu ise %85,75'ten %9,78'e, on sınıfta şans düzeyine iniyor. Demek ki bir ağın veriyi ezberleyebilecek kapasitede olması, gerçek etiketlerde neden genellediğini açıklamıyor. 97\. makaledeki rastgele döndürme deneyi tablo verisinde her sütunun tek başına taşıdığı anlamı bozuyordu. Sütunlar birbirine karışınca ağaçların sinir ağlarına üstünlüğü kayboluyor ve sıralama tersine dönüyordu; demek ki üstünlük, sütunların tek tek anlamlı olmasına dayanıyordu.

Rastgelelik bu deneylerde araç, hedef tek bir bağ. Etiketleri karıştırınca ağ, görüntüler ve ayarlar aynı kalır, yalnız eşleşme gider. Sonuç çökerse kopan bağın gerekli olduğunu öğrenirsin, ama bozma başka bir şeyi de götürmüş olabilir. Bu yüzden neyin aynı kaldığı da ölçülür: eğitim doğruluğunun değişmemesi, ağın öğrenme yeteneğini yitirmediğini gösteriyor.

Bozulmamış koşu da **aynı kurulumda** çalıştırılmalı. %9,78 tek başına "bu ağ kötü" diye okunabilirdi; yanına %85,75 konunca ezber ile öğrenme ayrışıyor. Tek başına bozulmuş koşu bir gözlemdir; karşılaştırma ise bir deneydir.

## Deney tasarımının disiplini

Bu kararları baştan sabitlemek, sınanacak bir iddian varsa işe yarar. Veriye bakıp hipotez aradığın keşif aşamasında ölçüyü ve eşiği önceden seçmek, görebileceğin şeyi daraltır. Orada serbestçe bakarsın; bulduğun fikri yeni veriyle sınamaya geçtiğinde plan gerekir.

Önceden yazmak yanlış seçilmiş bir ölçüyü de düzeltmez. Duygu verisindeki doğruluk, senin müşteri yorumlarında yakalamak istediğin şeyi temsil etmiyorsa kusursuz kurulmuş deney yanlış soruyu cevaplar. Şekil 2'deki kesişme de seçilen arama aralığına bağlı: aralığı değiştirirsen kazanan yeniden değişebilir.

Bir boşluk da bilerek açık kaldı. Buradaki bütün kararlar deneyi **kurmakla** ilgili; hiçbiri elde edilen iki sayıya bakıp "bu fark gerçek mi" sorusunu cevaplamıyor. Şekil 3'teki 0,003 ile 0,005'i yan yana koyup bir hüküm verdiğimizde aslında sezgiyle davrandık. Ortalamaların belirsizliğine geçmek karşılaştırmayı düzeltti, ama farkın o belirsizliğin kaç katı olması gerektiğini ve bunun için kaç koşu yapılacağını söylemedi.

## Kaynakça

- Nosek, B. A., Ebersole, C. R., DeHaven, A. C. & Mellor, D. T. (2018). *The preregistration revolution*. Proceedings of the National Academy of Sciences 115(11), 2600–2606. [Bağlantı](https://doi.org/10.1073/pnas.1708274114)
- Kaplan, R. M. & Irvin, V. L. (2015). *Likelihood of Null Effects of Large NHLBI Clinical Trials Has Increased over Time*. PLOS ONE 10(8), e0132382. [Bağlantı](https://doi.org/10.1371/journal.pone.0132382)
- Mason-Williams, I. & Mason-Williams, G. (2025). *Reproducibility: The New Frontier in AI Governance*. arXiv:2510.11595. [Bağlantı](https://arxiv.org/abs/2510.11595)
- NeurIPS. *NeurIPS Paper Checklist Guidelines*. Konferansın gönderi kuralları belgesi; hakemli bir çalışma değildir. [Bağlantı](https://neurips.cc/public/guides/PaperChecklist)
- Narang, S., Chung, H. W., Tay, Y., Fedus, W., Fevry, T., Matena, M., Malkan, K., Fiedel, N., Shazeer, N., Lan, Z., Zhou, Y., Li, W., Ding, N., Marcus, J., Roberts, A. & Raffel, C. (2021). *Do Transformer Modifications Transfer Across Implementations and Applications?*. EMNLP 2021, 5758–5773. [Bağlantı](https://doi.org/10.18653/v1/2021.emnlp-main.465)
- Blalock, D., Gonzalez Ortiz, J. J., Frankle, J. & Guttag, J. (2020). *What is the State of Neural Network Pruning?*. MLSys 2020. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2020/hash/6c44dc73014d66ba49b28d483a8f8b0d-Abstract.html)
- Lucic, M., Kurach, K., Michalski, M., Bousquet, O. & Gelly, S. (2018). *Are GANs Created Equal? A Large-Scale Study*. NeurIPS 2018. [Bağlantı](https://papers.nips.cc/paper_files/paper/2018/hash/e46de7e1bcaaced9a54f1e9d0d2f800d-Abstract.html)
- Dodge, J., Gururangan, S., Card, D., Schwartz, R. & Smith, N. A. (2019). *Show Your Work: Improved Reporting of Experimental Results*. EMNLP-IJCNLP 2019, 2185–2194. [Bağlantı](https://doi.org/10.18653/v1/D19-1224)
- Peters, M. E., Ruder, S. & Smith, N. A. (2019). *To Tune or Not to Tune? Adapting Pretrained Representations to Diverse Tasks*. RepL4NLP-2019, 7–14. [Bağlantı](https://doi.org/10.18653/v1/W19-4302)
- Bergstra, J. & Bengio, Y. (2012). *Random Search for Hyper-Parameter Optimization*. Journal of Machine Learning Research 13, 281–305. [Bağlantı](https://jmlr.org/papers/v13/bergstra12a.html)
- Zhang, C., Bengio, S., Hardt, M., Recht, B. & Vinyals, O. (2017). *Understanding deep learning requires rethinking generalization*. ICLR 2017. [Bağlantı](https://arxiv.org/abs/1611.03530)
- Grinsztajn, L., Oyallon, E. & Varoquaux, G. (2022). *Why do tree-based models still outperform deep learning on typical tabular data?* NeurIPS 2022, Datasets and Benchmarks Track. [Bağlantı](https://openreview.net/forum?id=Fp7__phQszn)
