---
article_id: article_50c7623c-ebdb-4c81-ab42-8835193ad1d4
title: "Açık Ağırlıklar ve Model Ekosistemi"
slug: acik-agirliklar-ve-model-ekosistemi
category: models-and-training
level: intermediate
reading_order: 20
summary: "Bir modelin ağırlıklarını indirebilmek onun hakkında neyi garanti eder? Bu yazı, ağırlığı üretmenin bedelinden başlayıp 'açık' denen modellerde hangi parçaların gerçekten açık olduğunu ayırıyor ve her parçanın sana ne kazandırdığını gösteriyor."
tags:
  - acik-agirlik
  - acik-kaynak
  - lisans
  - seffaflik
  - model-ekosistemi
content_hash: sha256:3bea5864112b433d2ab27e6a0f06f4e4cc8a22a75b5277c251435a73adba86c6
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "Açık kaynak tanımı düzeltildi. DeepSeek-V3'ün ucuzluğu artık daha az işlemle açıklanıyor; kapalı modele adaptör takılamadığı ve şeffaflık puanlarının bir eğilim gösterdiği iddiaları kaldırıldı."
---
## Ağırlıklar kimin elinde

Ağırlık dosyasını indirip kendi diskine koyabildiğin bir modele çoğu zaman "açık" denir. Kapalı bir modelde o dosya sağlayıcının sunucusunda kalır; sen internetten metin gönderirsin, sunucu cevabı geri yollar. Bu kapıya **arayüz** (API) denir. 19\. makaledeki LoRA adaptörünü böyle bir modele sen takamazsın, çünkü yanına küçük matrisler ekleyeceğin ağırlıklar sende değil. Sağlayıcı isterse kendi sunucusunda, kendi koyduğu sınırlarla takar; Google kapalı Gemini modelleri için bunu hizmet olarak sunuyor.

Geriye iki soru kalıyor. Bu ağırlıkları kim üretebiliyor, bedeli nedir? Paylaşılan ağırlıklara "açık" demek ne kadar doğru? İkincisi bir ad tartışmasından fazlası, çünkü "açık kaynak" yazılımda 1998'den beri belirli bir ölçüte bağlı: lisans hiç kimseyi ve hiçbir kullanım alanını dışlayamaz.

## Kim üretebilir

DeepSeek-AI ekibinin 2024 sonunda yayımladığı DeepSeek-V3 teknik raporu, kendi eğitim maliyetini açıkça bildiren ender belgelerden biri. Model 671 milyar parametre taşıyor, ama her token için bunların yalnızca 37 milyarı çalışıyor, çünkü mimarisi **uzmanlar karışımı** (mixture of experts): her token, her uzman katmanında o katmandaki uzmanlardan yalnız birkaçına gönderilir. Bu mimarinin nasıl kurulduğu 85\. makalenin konusu. Burada gereken tek şey, hesabın toplam parametreye göre değil çalışan parametreye göre yapılması; çalışmayan ağırlık o token için ne çarpma ne toplama yapar.

8\. makaledeki kural şuydu: eğitim hesabı, kabaca parametre sayısı ile token sayısının çarpımının altı katıdır. Model 14,8 trilyon token görmüş:

6 × 37×10⁹ × 14,8×10¹² ≈ 3,3×10²⁴ işlem.

671 milyarı koysaydın sonucu 18 kat büyütürdün. 8\. makalenin tablosunda GPT-3'ün ön eğitimi 3,14×10²³ işlemdi; yeni koşu bunun on katından biraz fazla. Bunu alanın büyüme hızı diye okuma: DeepSeek-V3 döneminin en büyük koşusu değildi. Aynı tablodaki Llama 3 405B, 3,8×10²⁵ işlemle bunun on bir katından fazlasıydı; GPT-3'ten o koşuya kadar büyüme yüz kattan fazla.

Rapor bu koşuya 5,576 milyon dolar biçiyor: 2,788 milyon kart-saati, saati 2 dolardan. Bir kart-saati, bir hızlandırıcı kartın bir saatlik çalışmasıdır; 2.048 kart birlikte çalışınca bu iş yaklaşık 57 günde biter. Saat ücreti raporun varsayımı. Yazarların kendi kaydı da önemli: tutar yalnızca nihai eğitim koşusunu kapsıyor; mimari, algoritma ve veri üzerine önceden yapılan araştırma ve deneyler sayılmıyor. Raporun kendisi de hakemli bir yayın değil, yani bağımsız uzmanlar onu yayımdan önce denetlemedi.

Aynı kira varsayımıyla Llama 3.1 405B'nin 30,84 milyon kart-saati yaklaşık 62 milyon dolar ederdi. On bir katlık fark nereden geliyor? Akla ilk gelen, DeepSeek'in kartlarının aynı sürede daha çok iş yaptığı. Toplam işi kart-saatine bölünce öyle olmadığı görülüyor:

- DeepSeek-V3'ün ön eğitimi: 3,3×10²⁴ işlem ÷ 2,664 milyon kart-saati ≈ 1,2×10¹⁸ işlem.
- Llama 3.1 405B: 3,8×10²⁵ işlem ÷ 30,84 milyon kart-saati ≈ 1,2×10¹⁸ işlem.

Şekil 1'de görüldüğü gibi bir kart-saatinde yapılan iş neredeyse aynı; farklı olan, yapılacak işin miktarı. İki model yakın sayıda token okudu (14,8 ve 15,6 trilyon), ama birinde her token için 37 milyar, öbüründe 405 milyar parametre çalıştı. Bölmeler bu yazının hesabı; kartların modeli ve sayı biçimi aynı olmadığı için eşitliği kabaca oku. Az parametre çalıştırıp iyi bir model çıkarmak yine de kolay değil; rapor bunu mimari, yazılım ve donanımın birlikte tasarlanmasına bağlıyor.

![Üç karşılaştırma alt alta, her birinde DeepSeek-V3 ve Llama 3.1 405B için birer çubuk var. Toplam iş 3,3×10²⁴ ve 3,8×10²⁵ işlem; ikinci çubuk on bir kattan uzun. Kart-saati 2,66 ve 30,84 milyon; oran yine aynı. Bir kart-saatinde yapılan iş ikisinde de yaklaşık 1,2×10¹⁸ işlem; çubuklar eşit. Altta her token için çalışan parametre yazıyor: 37 milyar ve 405 milyar.](assets/ayni-hizda-daha-az-is.svg "Şekil 1 — Aynı hızda çalışan kartlar, on bir kat az iş")

Birkaç milyon dolar böylece yalnız son koşunun kirası. Ona varan denemeler, ekip, binlerce kartlık bir küme ve 14\. makaledeki veri hattı bunun üstüne gelir. En büyük ölçekte üretici bu yüzden az: Epoch AI, Haziran 2025'te 10²⁵ işlemi aşan otuzdan fazla modelin arkasında yalnız 12 geliştirici saydı. Kural, küçük modeller için kapının daha geniş olduğunu da söylüyor: parametre ve token azaldıkça hesap ikisinin çarpımı kadar küçülür.

## "Açık" tek bir eksen değil

Milyonlara mal olan bir dosya neden bedava verilir? David Gray Widder, Meredith Whittaker ve Sarah Myers West'in 2024'te *Nature*'da çıkan görüş yazısı, yazılımdan iki örnek hatırlatıyor: Google, Android'i açarak telefonda bir platformu denetler hâle geldi; Meta, PyTorch'u açınca dışarıda geliştirilen fikirlerden bedelsiz yararlandı. Ağırlıkta da benzer bir hesap düşünülebilir: herkes aracını ve uyarlamasını senin modeline göre yaparsa, dışarıda bulunan iyileştirmeler senin modelinde de çalışır ve sonraki sürümün hazır kullanıcı bulur. Kazanç garanti değil; aynı yazı, açık kaynaklı MongoDB veritabanının kendi sürümünü yapıp hizmet olarak satan Amazon'u da anlatıyor. Bu hesap için ağırlık dosyasını paylaşmak yeter, eğitim verisini ya da eğitim kodunu paylaşmak gerekmez.

Dosyayı almak, bir programın kaynak kodunu almaya benzemez. Kaynak kodu elindeyse programı baştan kurabilir, neyi neden yaptığını satırlarından okuyabilirsin. Ağırlık ise eğitimin ürünüdür; dosyadaki milyarlarca sayı, hangi metinden ve hangi kodla çıktığını söylemez. Bir parçanın açılması ötekileri açmadığı için "açık mı?" yerine beş soru sorulur:

- **Ağırlık:** Dosyayı indirebiliyor musun?
- **Veri:** Neyle eğitildiğini görebiliyor musun?
- **Kod:** Eğitimde kullanılan kod yayımlanmış mı?
- **Lisans:** Modelle ne yapmana izin veriyor?
- **Belge:** Nasıl yapıldığı yazılmış mı?

Andreas Liesenfeld ve Mark Dingemanse'nin ACM FAccT 2024'te yayımladığı çalışma bu soruları **on dört ayrı açıklık boyutuna** açtı ve kendilerini "açık" olarak tanıtan 40 metin üreteci ile 6 görsel üretecini tek tek değerlendirdi. Örneğin ağırlığı taban model ve son model için ayrı sordu; Şekil 2'deki ağırlık sütunu taban modeli gösteriyor. Belgeyi de altıya böldü; aralarında modelin ne için yapıldığını ve sınırlarını anlatan **model kartı** (model card), veri kümesinin nereden geldiğini anlatan **veri künyesi** (datasheet) ve hakemli makale var.

![Dört model satır, beş soru sütun olan bir tablo. OLMo 7B Instruct: ağırlık, veri, kod ve lisans açık, belge 5/6. BloomZ: ağırlık, veri ve kod açık, lisans kısmi, belge 6/6. Mistral 7B-Instruct: ağırlık ve lisans açık, veri kapalı, kod kısmi, belge 0/6. Llama 2 Chat: ağırlık kısmi, veri, kod ve lisans kapalı, belge 0/6. BloomZ ile Mistral satırları çerçeve içinde: veri birinde, lisans öbüründe açık. Belge sütunu, altı belgeden kaçının tam açık olduğunu sayar.](assets/acikligin-eksenleri.svg "Şekil 2 — Hangisi daha açık? FAccT 2024 taramasından dört model")

Şekil 2'nin uçları kolay: OLMo neredeyse her yerde açık, Llama 2 hiçbir yerde tam açık değil. Ortadaki iki satır ise birbirini kesiyor. BloomZ'nin verisi ve kodu açık, lisansı kısıtlı. Mistral 7B'nin lisansı serbest (Apache 2.0), verisi kapalı; kodu da "kısmi", çünkü yayımlanan yalnız modeli çalıştıran kod. Eğitim metinlerini inceleyen bir araştırmacı birincisini, modeli ürününe koyacak bir geliştirici ikincisini daha açık bulur. "Hangisi daha açık?" sorusunun tek cevabı olmadığı için açıklık, azdan çoğa giden tek bir çizgiye sığmaz.

DeepSeek-R1 bunun daha yeni bir örneği. Cevaptan önce uzun ara adımlar yazan bu modelin ağırlığı serbest bir lisansla (MIT) indiriliyor, onu anlatan çalışma da hakem denetiminden geçip *Nature*'da yayımlandı. Eğitim verisi ve eğitim kodu ise kapalı.

Adlar buradan geliyor. **Açık ağırlıklı** (open weight), ağırlık dosyası indirilebilen modeldir; veri, kod ve lisans hakkında bir şey söylemez. **Açık kaynak** (open source) demek için ağırlığın yanında eğitim kodu, yeterli veri bilgisi ve kimseyi dışlamayan bir lisans gerekir. Birincisini ikincisinin adıyla sunmaya yazarlar **açıklık cilası** (open-washing) diyor: en anlaşılmaz bileşen, yani ağırlık paylaşılıp geri kalan her şey kapalı tutulduğunda terim bir pazarlama etiketine dönüşüyor.

Adlar henüz oturmuş değil. G7 ülkelerinin Mayıs 2026'da önerdiği adlandırmada "açık ağırlık" serbest bir lisans da istiyor, kısıtlı lisansla verilen ağırlık ayrı bir ad alıyor. Bu seride ağırlığı indirilebilen her modele açık ağırlıklı diyoruz.

Belgenin neden ayrı bir soru olduğunu çalışmanın ikinci gözlemi gösteriyor. Yazarların "blog yazısıyla duyurma" dediği düzende bir model, hakemli bir makale yerine bir kurumsal blog gönderisiyle tanıtılıyor; gönderi, seçilmiş rakiplerle seçilmiş değerlendirme kümelerinde karşılaştırma tabloları içeriyor. Tablolar bilimsel yayının görüntüsünü taşıyor ama denetimini taşımıyor.

2024 taramasında en açık uçta üniversite ve araştırma girişimlerinin modelleri vardı; Meta, Google, Cohere, Microsoft ve Mistral'in hepsi alt sıralardaydı. Aynı grubun sürdürdüğü dizinin Ağustos 2026 sürümünde de başta YuLan, Apertus, BLOOMZ ve OLMo duruyor.

## Lisans neyi kısıtlıyor

Ağırlıklar indirilebiliyorsa iş bitmiş sayılmıyor; hangi koşullarla kullanabileceğini lisans söylüyor.

Örnek olarak Meta'nın 2024'te Llama 3.1 için yayımladığı Community License'a bak; sonraki sürümlerin lisansı ayrıca okunmalı. Adında "topluluk" geçmesine rağmen standart bir açık kaynak lisansı değil. İki maddesi karakteristik. Birincisi ölçek eşiği: sürümün yayımlandığı tarihte aylık etkin kullanıcısı 700 milyonu aşan bir kuruluş, modeli kullanmak için ayrıca izin almak zorunda. İkincisi görünürlük: modeli kullanan ürünlerin "Built with Llama" ibaresini göstermesi gerekiyor. Llama'yla ya da Llama'nın ürettiği metinle eğitilip dağıtılan her modelin adı da "Llama" ile başlamak zorunda.

Bu maddeler ticari olarak anlaşılır, ama yazılımdaki açık kaynak ölçütleriyle uyuşmuyor. O ölçütlerin beşinci ve altıncı maddeleri, lisansın kişilere, gruplara ya da kullanım alanlarına göre ayrım yapmasını yasaklar. Yasak olmasaydı kullanma hakkı kim olduğuna bağlanır, herkese açık denen şey izinle kullanılan bir şeye dönerdi. Kullanıcıyı büyüklüğüne göre ayıran bir madde bu yüzden açık kaynak sayılmıyor.

Kısıt, verisini paylaşan modellerde de olabiliyor. BloomZ'nin kodu serbest bir lisans taşıyor (Apache 2.0), ağırlığı ise RAIL adlı, bazı kullanımları yasaklayan bir lisansla veriliyor.

## Tanım kavgası

Open Source Initiative (OSI), 28 Ekim 2024'te bir yıl süren bir ortak tasarım sürecinin ardından **Açık Kaynak Yapay Zekâ Tanımı**'nın 1.0 sürümünü yayımladı. Tanım dört özgürlük istiyor: sistemi herhangi bir amaçla izin almadan kullanmak, nasıl çalıştığını inceleyip bileşenlerini görmek, çıktısını değiştirmek de dâhil olmak üzere değiştirmek ve değiştirilmiş ya da değiştirilmemiş hâlini paylaşmak.

Bu özgürlüklerin kâğıt üzerinde kalmaması için üç şeyin verilmesi gerekiyor: ağırlıklar, veriyi hazırlayan ve modeli eğiten kodun tamamı, bir de veri bilgisi. Tartışmayı üçüncüsü yaratıyor. Tanım, eğitim verisinin tamamının yayımlanmasını **istemiyor**; onun yerine "yetkin bir kişinin esasen eşdeğer bir sistem kurabileceği kadar ayrıntılı" veri bilgisi istiyor: verinin kaynağı, kapsamı, nasıl toplandığı, nasıl seçildiği, nasıl işlendiği. Paylaşılabilen veri paylaşılacak, paylaşılamayan ayrıntısıyla anlatılacak. OSI'nin denemesinde OLMo bu ölçütü geçti, Llama 2 geçemedi; BLOOM'un geçmesi için lisansının değişmesi gerekiyor.

Maddenin bir gerekçesi, bir de itirazı var. Gerekçe hukuki. Derlemlerin büyük kısmı web'den toplanır, içinde telifli ve kişisel metin bulunur; bir metni eğitimde kullanabilmek, onu yeniden dağıtabilmek demek değildir. Aleph Alpha adlı şirket, Alman telif yasası gereği veriyi kullandıktan sonra sildiğini, bu yüzden kimseyle paylaşamayacağını bildirdi. İtirazı Software Freedom Conservancy dile getiriyor: tanım, eğitim verisinin açıklanmasını yeterince istemediği için modelin başkalarınca yeniden üretilebilmesini de şart koşmamış oluyor.

Veri kapalı kalınca ne kaybedildiğini bir soruyla ölçebilirsin: bir modelin ağırlıkları herkese açıksa, davranışını bilimsel olarak inceleyebilir miyiz? Kısmen. Ağırlıklar elindeyse modelin bir girdiye ne yanıt verdiğini istediğin kadar ölçebilir, iç hesaplarına bakabilirsin. Ama "bu davranış nereden geliyor" sorusu eğitim verisine bakmayı gerektirir; veri yayımlanmamışsa o soru kapalı kalır. Bir kitabın ezberlenip ezberlenmediğini ağırlıkla sınayabilirsin. 18\. makalede ezberi artırdığını gördüğümüz tekrarı, yani kitabın derlemde kaç kez geçtiğini ağırlık söylemez; 14\. makaledeki filtrelerin neyi attığını da.

Tam açık bir modelin de çözmediği bir şey var. Widder, Whittaker ve West açıklığın üç kazanımını sayıyor: şeffaflık, yeniden kullanılabilirlik ve genişletilebilirlik. Savları şu: bunlar tek başına alandaki güç yoğunlaşmasını dağıtmıyor, çünkü sıfırdan üretmek için gereken hesap, veri ve emek büyük ölçüde birkaç şirketin elinde.

## Şeffaflığı ölçmek

Ağırlığı indirebilmek başka, modelin nasıl yapıldığını öğrenebilmek başka. Rishi Bommasani ve arkadaşlarının Stanford'da başlattığı Temel Model Şeffaflık Endeksi ikincisini puanlıyor: şirketin modeli hakkında ne kadar bilgi yayımladığını. Yüz gösterge var ve her biri bir soru: veriyi etiketleyenlere ne ödendiği açıklanmış mı, eğitimde ne kadar hesap harcandığı yazılmış mı? Karşılanan her gösterge bir puan.

İki kavramın ayrı olduğu puanlarda görünüyor. 2025 turunda ağırlığını yayımlayan DeepSeek, Meta ve Alibaba yüz üzerinden 32, 31 ve 26 aldı; puanlanan modelinin ağırlığı kapalı olan Writer 72. Ağırlığını yayımlayan beş şirketin ortalaması yine de daha yüksek, 50'ye karşı 34,9. Ama farkı IBM'in 95'i ile AI21 Labs'in 66'sı yaratıyor; az önceki üç şirket, kapalıların ortalamasının altında. İndirilebilen bir dosya, modelin iyi anlatıldığının kanıtı değil.

Turların ortalamasını okurken dikkat gerekiyor. 2023'te on sağlayıcının ortalaması 37'ydi, Mayıs 2024'te on dört sağlayıcınınki **58**, 2025'te on üç şirketinki 40. Bunlardan "önce açıldılar, sonra kapandılar" diye bir eğilim çıkmaz, çünkü her turda puanlanan şirketler değişti; katılanlar değişince, kimse davranışını değiştirmese de ortalama oynar. Aynı şirketlere bakmak gerekir, ama o da tek başına yetmiyor. İlk iki turda da bulunan sekiz sağlayıcının sekizi de yükseldi, ortalama 19 puan. O arada yöntem de değişmişti: 2023'te ekip kamuya açık bilgiyi kendisi aradı, 2024'te şirketlerden rapor istedi. 2024 ve 2025'te bulunan dokuzun yedisi düştü, Meta 60'tan 31'e indi; bu kez de göstergeler değişmişti. İki karşılaştırmada da farkın ne kadarının şirketlerden, ne kadarının ölçme biçiminden geldiği bu sayılardan ayrılamıyor.

2024 için rapor bunu ayrıca saymış: sağlayıcılar ortalama 16,6 göstergede, daha önce kamuya açıklamadıkları bir bilgiyi ilk kez bu süreçte açıkladı. Artışın büyük bölümü böyle, sorulunca geldi. Eğitim hesabıyla ilgili göstergelerin karşılanma oranı %17'den %51'e çıktı. Veriye erişim ise %20'den %7'ye geriledi; yazarlar bunu telifli, kişisel ya da yasa dışı içeriğin doğurabileceği hukuki sorumluluğa bağlıyor. Ölçülmek birçok alanı açtırdı, dava riski taşıyan veriyi açtırmaya yetmedi.

Tek bir puanın başka bir tuzağı daha var ve FAccT çalışmasının yazarları buna karşı uyarıyor: ölçüyle oynanabilir. Bu, 13\. makaledeki aşırı optimizasyonun aynısı. Açıklık tek sayıya inince sağlayıcı en ucuz boyutu açıp puanını yükseltebilir, en çok merak edilen boyut kapalı kalır.

## Açık ağırlık ne kazandırıyor

Açık ağırlıklı bir modelin somut kazançları var ve her biri belirli bir parçadan geliyor.

Birincisi uyarlama. Kapalı modeli ancak sağlayıcının izin verdiği yöntemle, onun sunucusunda uyarlayabilirsin. Ağırlık sendeyse 19\. makaledeki LoRA'yı kimseye sormadan takar, eğitim örneklerini de kimseye göstermezsin. Uyarladığın modeli dağıtıp dağıtamayacağını ise lisans belirler.

İkincisi yerellik, ve o da ağırlıktan geliyor. Kapalı bir modeli kendi binanda çalıştırmak için sağlayıcıyla anlaşman gerekir. Ağırlık sendeyse internetsiz de çalıştırırsın; istem de cevap da dışarı çıkmaz. Yalnız, indirebilmek çalıştırabilmek demek değil. DeepSeek-V3'ün indirilen dosyası 685 milyar sayı taşıyor (671 milyarı modelin kendisi, 14 milyarı ek bir modül); her biri 1 bayt tutsa 685 gigabayt eder, 24 gigabaytlık bir ekran kartının belleğinin 28 katından fazla. Evde çalışanlar birkaç milyar parametreli ya da küçültülmüş modeller.

Üçüncüsü denetlenebilirlik. Bu, ağırlıktan değil açık veriden geliyor. FAccT çalışmasının incelediği altı görsel üreteçten yalnız Stable Diffusion'ın eğitim verisi dışarıdan incelenebiliyordu ve incelendiğinde ciddi hukuki ve etik sorunlar bulundu. Kapalı sistemlerde aynı sorunların bulunmadığını değil, **bakılamadığını** biliyoruz.

Dördüncüsü bilimsel tekrarlanabilirlik. Aynı çalışma, kapalı bir sağlayıcının modellerini kullanan araştırma ekiplerinin, o modeller kullanımdan kaldırıldığında sonuçlarını tekrarlayamaz hâle geldiğini örnekliyor. Bir modelin ağırlıkları elindeyse ölçümün beş yıl sonra tekrarlanabilir; değilse ölçüm, sağlayıcının ürün takvimine bağlıdır.

Bu dört kazanımın hiçbiri "açık" etiketinin kendisinden gelmiyor. Hangi kazanımı istediğini biliyorsan, hangi eksenin açık olması gerektiğini de bilirsin.

Her parçayı sonuna kadar açmak da her zaman doğru değil: içinde kişisel ya da yasa dışı içerik bulunabilen bir derlem, incelenmeden olduğu gibi yayımlanırsa zarar verir. Böyle bir durumda bile neyin toplandığı ve nasıl süzüldüğü anlatılabilir.

Yayımlanan bir ağırlık kümesi tek bir nesne olarak kalmıyor: üzerine 19\. makaledeki adaptörler takılıyor, 27\. makalenin konusu olan kuantizasyon teknikleriyle küçültülmüş sürümleri çıkıyor, dar alanlara uyarlanmış türevleri dolaşıma giriyor. Taban modeli üretemeyecek olan çok daha geniş bir kesim, alana en doğrudan bu türev katmanında katkı veriyor.

## Geri alınamayan bir karar

Kapalı bir modelin sağlayıcısı, bir sorun bulduğunda modeli geri çekebilir, davranışını değiştirebilir, belirli kullanımları teknik olarak engelleyebilir. Ağırlıklar bir kez yayımlandığında bu araçların hiçbiri kalmaz: indirilmiş kopya kalıcıdır ve üzerindeki her kısıt yalnızca lisans metninde durur.

Bunun neden önemli olduğunu Xiangyu Qi ve arkadaşlarının ICLR 2024'te sunduğu deney gösteriyor. Zararlı istekleri geri çevirmek üzere hizalanmış iki modele, on kadar özel olarak hazırlanmış zararlı örnekle ince ayar yaptılar. Arayüzden sunulan GPT-3.5 Turbo'da zararlı cevap oranı %1,8'den %88,8'e çıktı ve bu 0,20 doların altında tuttu. İndirilebilen Llama 2'nin 7 milyar parametreli sohbet modelinde oran %0,3'ten %50'ye yükseldi.

Kötü niyet de gerekmiyor. Yaygın kullanılan, zararsız bir talimat kümesiyle (Alpaca) yapılan sıradan ince ayar aynı oranı arayüzdeki modelde %5,5'ten %31,8'e, Llama 2'de %0,3'ten %16,1'e çıkardı. Etki kasıtlı bozmanın üçte biri kadar, ama yön aynı: ince ayarın kendisi 11\. ve 13\. makalelerde kurulan hizalamayı aşındırıyor. Yazarlar iki olası neden sayıyor: model yeni örnekleri öğrenirken eskisini unutuyor olabilir, ya da her isteğe yardım etmeyi öğrenmek bazı istekleri geri çevirmeyle çatışıyor.

Bu ucuzluk şaşırtıcı değil. 19\. makalede LoRA'nın davranışı ucuza değiştirebildiğini, bilgiyi ise zor taşıdığını görmüştük; zararlı bir isteği geri çevirmek de bir davranıştır. Açık ağırlıkta kendi işine uyarlama özgürlüğüyle hizalamayı sökme özgürlüğü aynı erişimden doğuyor.

Deney iki tarafta da işe yaradığına göre zayıflık açık ağırlığa özgü değil. Fark sonrasında çıkıyor. Sağlayıcı kendi sunucusuna yüklenen örnekleri denetleyebilir, hizmetini düzeltebilir; indirilmiş kopyaya kimse düzeltme gönderemez. Bundan "ağırlıkları yayımlamayın" sonucu çıkmıyor. Çıkan sonuç şu: yayımlama geri alınamaz bir karardır ve etkisi o modelin ömrü boyunca sürer. Tartışmanın güvenlik tarafı, hizalama sorunu kurulduktan sonra 61–70\. makalelerin konusu.

Tanımın nerede çizildiğinin hukuki bir karşılığı da var. Avrupa Birliği Yapay Zekâ Yasası, serbest ve açık kaynak lisansla yayımlanan, ağırlığı, mimarisi ve kullanım bilgisi kamuya açık modelleri bazı belgelendirme yükümlülüklerinden muaf tutuyor; sistemik risk taşıyan modeller bunun dışında. Avrupa Komisyonu'nun 2025 kılavuzuna göre, aylık kullanıcı sayısı bir eşiği aşınca ek izin isteyen bir lisans bu muafiyete girmiyor. "Açık kaynak" terimi böylece hukuki bir ödüle dönüşüyor ve tanım tartışması akademik bir titizlik meselesi olmaktan çıkıyor. Düzenleme tarafı 69\. makalenin konusu.

### Sırada ne var

Faz 2 burada kapanıyor; bundan sonrası eğitimle değil **kullanımla** ilgili.

Kullanım tarafında her şey tek bir kanaldan geçiyor. Model ister kendi diskinde dursun ister bir arayüzün arkasında, ona söyleyebildiğin her şey tek bir dizinin içine sığmak zorunda. O dizinin içinde tam olarak ne var, sınırı nereden geliyor ve ilan edilen sınırla gerçekten kullanılabilen sınır aynı şey mi?

## Kaynakça

- Google Cloud (2026). *Introduction to tuning*. Gemini modelleri için ayar belgesi; bakıldığı tarih 23 Aralık 2026. [Bağlantı](https://docs.cloud.google.com/gemini/platform/models/capabilities/tuning)
- Open Source Initiative. *History of the OSI*. [Bağlantı](https://opensource.org/history)
- DeepSeek-AI (2024). *DeepSeek-V3 Technical Report*. arXiv ön çalışması (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2412.19437)
- Llama Team, AI @ Meta (2024). *The Llama 3 Herd of Models*. arXiv ön çalışması (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Meta (2024). *Llama 3.1 Model Card*. Kart-saati tablosu. [Bağlantı](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- Epoch AI (2025). *Over 30 AI models have been trained at the scale of GPT-4*. [Bağlantı](https://epoch.ai/data-insights/models-over-1e25-flop)
- Widder, D. G., Whittaker, M. & West, S. M. (2024). *Why 'open' AI systems are actually closed, and why this matters*. Nature 635, s. 827–833. Görüş yazısı. [Bağlantı](https://www.nature.com/articles/s41586-024-08141-1)
- Liesenfeld, A. & Dingemanse, M. (2024). *Rethinking open source generative AI: open-washing and the EU AI Act*. ACM FAccT 2024. [Bağlantı](https://dl.acm.org/doi/10.1145/3630106.3659005)
- Mistral AI (2023). *Announcing Mistral 7B*. Lisans bilgisi. [Bağlantı](https://mistral.ai/news/announcing-mistral-7b)
- European Open Source AI Index (2026). 27 Ağustos 2026 sürümü; DeepSeek-R1 kaydı ve genel sıralama. [Bağlantı](https://osai-index.eu/model/deepseek-r1/)
- DeepSeek-AI, Guo, D., Yang, D. ve ark. (2025). *DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning*. Nature 645, s. 633–638. [Bağlantı](https://www.nature.com/articles/s41586-025-09422-z)
- G7 (2026). *Vision on AI openness: opportunities and shared language*. Bağlayıcı olmayan ortak belge. [Bağlantı](https://www.entreprises.gouv.fr/files/files/Actualites/2026/g7/vision-AI-openness-opportunities-and-shared-language.pdf)
- Meta (2024). *Llama 3.1 Community License Agreement*. Resmî lisans metni. [Bağlantı](https://dev.meta.ai/llama/llama3_1/license)
- Open Source Initiative. *The Open Source Definition*. [Bağlantı](https://opensource.org/osd)
- Open Source Initiative (2024). *The Open Source AI Definition – 1.0*. Hangi modellerin geçtiği tanımın soru-cevap sayfasında. [Bağlantı](https://opensource.org/ai/open-source-ai-definition)
- Software Freedom Conservancy (2024). *Open Source AI Definition Erodes the Meaning of "Open Source"*. [Bağlantı](https://sfconservancy.org/blog/2024/oct/31/open-source-ai-definition-osaid-erodes-foss/)
- Bommasani, R., Klyman, K., Kapoor, S. ve ark. (2025). *The 2024 Foundation Model Transparency Index*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=38cwP8xVxD)
- Wan, A., Klyman, K., Kapoor, S., Maslej, N., Longpre, S., Xiong, B., Liang, P. & Bommasani, R. (2026). *The 2025 Foundation Model Transparency Index*. Transactions on Machine Learning Research; okunan sürüm arXiv:2512.10169. [Bağlantı](https://openreview.net/forum?id=1jT253Xtyf)
- DeepSeek-AI (2024). *DeepSeek-V3*. Depo sayfası, dosya boyu. [Bağlantı](https://github.com/deepseek-ai/DeepSeek-V3)
- Qi, X., Zeng, Y., Xie, T., Chen, P.-Y., Jia, R., Mittal, P. & Henderson, P. (2024). *Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To!*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=hTEGyKf0dZ)
- Avrupa Birliği (2024). *Yapay Zekâ Yasası, madde 53*. [Bağlantı](https://artificialintelligenceact.eu/article/53/)
- Avrupa Komisyonu (2025). *Guidelines on the scope of obligations for providers of general-purpose AI models*, C(2025) 7719. [Bağlantı](https://ec.europa.eu/newsroom/dae/redirection/document/118340)
