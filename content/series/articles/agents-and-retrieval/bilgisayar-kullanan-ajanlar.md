---
article_id: article_25d8925e-4196-465b-a945-6cec9f36f61c
title: "Bilgisayar Kullanan Ajanlar"
slug: bilgisayar-kullanan-ajanlar
category: agents-and-retrieval
level: intermediate
reading_order: 54
summary: "Çağrılacak bir işlevi olmayan programı ajan ekrandan kullanır. Ekranı ona nasıl verirsin, bastığı yer yanlışsa hatanın plandan mı tıklamadan mı geldiğini nasıl anlarsın? Bir düğmenin izinden ve aynı planı farklı ellerle deneyen bir ölçümden giderek gösterir."
tags:
  - bilgisayar-kullanimi
  - ekran-gosterimi
  - erisilebilirlik-agaci
  - oge-konumlandirma
  - web-ajani
content_hash: sha256:103251bb8495da624bd7788cd5ec2c4571f550d0ecf04b1fdfd101ece5c283e5
classification_version: 1
classification_batch: 12
revised_at: "2026-12-24"
revision_note: "“Darboğaz plan değil, tıklama” sonucu düzeltildi: tıklama kusursuzken de 100 adımın 38’i yanlış. Görüntünün webde kazandırıp telefonda kaybettirdiği kuralı kaldırıldı, masaüstü sayıları güncellendi."
---
## İnsan için çizilmiş arayüz

Kurumun yıllar önce yazılmış bir masaüstü programında yüz kayıt açılacak. Programın 47\. makaledeki gibi çağrılacak bir işlevi yok, verisine dışarıdan da ulaşılmıyor. Elinde düğmeler, metin kutuları ve listeler var; bu işi bir ajana vereceksen o da ekranı kullanmak zorunda. Böyle bir ekrana **grafik kullanıcı arayüzü** (graphical user interface, GUI), ajanın onu fare ve klavyeyle kullanmasına bilgisayar kullanımı (computer use) denir. 48\. makaledeki arama, yorumlayıcı ve dosya arayüzleri modele metin döndürmek için kurulmuştu. Ekran ise insan gözüne ve eline göre çizilir.

Zorluk tek bir tıklamada görünür. Bir alışveriş sayfasında "Sepete ekle" düğmesi duruyor. Ajan önce ne yapacağını sözle kurar: "Sepete ekle düğmesine bas." Sonra bu sözü ekranda tek bir öğeye ya da tek bir noktaya çevirir, çünkü fareye cümle verilmez, yer verilir. Bu ikinci işe **öğe konumlandırma** (grounding) diyeceğiz. İngilizce sözcük 45\. makaledeki kaynak sadakatiyle aynı kökten; kavram başka: orada cümlenin kaynağa bağlanması, burada niyetin ekrana bağlanması.

Düğmeyi tanıyan ve adını doğru söyleyen bir model yine de yanlış yere basabilir. Ekranda yanlış bir tıklama gördüğünde hatanın sözde mi, basılan yerde mi olduğunu nasıl anlarsın?

## Ekranı nasıl görmeli: üç gösterim

51'de gördüğümüz gibi model yalnız penceresine konanı görür. Ekranı pencereye koymanın üç yolu var.

Birincisi sayfanın kaynağı: web sayfasının iç içe etiketlerle yazılmış metni (HTML), telefon uygulamasının görünüm hiyerarşisi. Kaynak, ekranda görünmeyen şeyleri de taşır ve görünenlerin nerede olduğunu söylemez. 48\. makaledeki web görevlerinde bir sayfa ortalama 1.135 öğe taşıyor, süzülünce 580'e iniyordu.

İkincisi **erişilebilirlik ağacı** (accessibility tree): tarayıcının ya da işletim sisteminin, ekran okuyucu kullanan görme engelliler için ürettiği yapı. Her öğenin rolünü (bağlantı, düğme, metin kutusu), adını ve durumunu yazar. Shuyan Zhou ve arkadaşlarının 40'ta gördüğümüz web ortamı bunu ana gösterim olarak seçiyor: kaynağın görünen ve anlamlı alt kümesi, her öğeye bir kimlik numarası eklenmiş hâlde. Düğmemiz burada tek satırdır: `[1582] düğme "Sepete ekle"`.

Ağacın zayıf yanı, adları geliştiriciden almasıdır. Üstünde yalnız bir sepet simgesi olan düğmeye kimse ad yazmadıysa ağaçta adsız bir "düğme" satırı kalır; bu webde de telefonda da böyledir. Sık rastlanan bir eksik bu: en çok ziyaret edilen bir milyon sitenin 2026 taramasında ana sayfaların yüzde 30,6'sında adsız en az bir düğme, yüzde 51'inde etiketsiz en az bir form alanı vardı. Masaüstünde ağacın ne kadar dolu olduğu uygulamaya göre değişir, onu her adımda yeniden çıkarmak da zaman alabilir.

Üçüncüsü **ekran görüntüsü** (screenshot): piksellerin kendisi. Görüntü o anda görünen her şeyi taşır; düğmenin yerini, rengini, adsız simgeyi. Görünmeyeni taşımaz: kaydırmadan sayfanın altını, açmadan menünün içini bilmez. Okumak için de görüntü alabilen bir model gerekir. Görüntüyü token'a çeviren modellerin mekanizması serinin çoklu modalite fazının konusu; bu makalede o modelleri bir kara kutu olarak kullanıyoruz. Buradaki hesap için bir şey yeter: görüntü küçük karelere bölünür ve pencerede tuttuğu yer görsel token'la sayılır.

Şekil 1 aynı düğmeyi üç gösterimde yan yana koyuyor; bedelleri çok farklı. Boyuan Zheng ve arkadaşlarının ICML 2024'te sunduğu çalışmada bir web sayfasının süzülmemiş HTML'i, veri kümesinin eğitim bölümünde ortalama 128.827 token, aynı sayfanın ekran görüntüsü 4.240 görsel token tutuyor. İki sayı ayrı araçlarla sayılmış, yine de aralarında otuz kat var. Süzülmüş bir erişilebilirlik ağacı ise görüntüye yakın durur: Tianbao Xie ve arkadaşlarının NeurIPS 2024 veri kümeleri ve ölçütler programında sunduğu masaüstü ortamında ağaçların yüzde 90'ı 6.344 token'ın altında kalıyor. Demek ki ham kaynağı eledikten sonra geriye bütçeden çok eksiklik sorusu kalır: ağaç adsız düğmenin ne olduğunu, görüntü de ekranın dışında kalanı söyleyemez.

![Aynı "Sepete ekle" düğmesinin üç gösterimi yan yana. Sol bölmede sayfa kaynağı: iç içe etiketler arasında düğme satırları ve "sayfada 602 öğe" yazısı; altında yaklaşık 129 bin token, görünmeyeni de taşır; eylem, seçici ya da yol. Orta bölmede erişilebilirlik ağacı: numaralı dört satır, 1582 numaralı satır düğme "Sepete ekle"; altında masaüstünde çoğu 6.344 token'ın altında, adı geliştirici yazar; eylem 1582 numarasına tıklamak. Sağ bölmede ekran görüntüsü: arama kutusu, bir ürün karesi ve vurgulu düğme, yanında (651, 133); altında yaklaşık 4 bin görsel token, görüneni eksiksiz taşır; eylem bu noktaya tıklamak. En altta her gösterimin neyi söylemediği yazar: kaynak yeri, ağaç adsız düğmeyi, görüntü ekranın dışını.](assets/ekranin-uc-gosterimi.svg "Şekil 1 — Aynı ekran, üç gösterim, üç eylem biçimi")

## Eylem: kimliğe mi, koordinata mı

Ajan bastığı yeri iki biçimde söyleyebilir. Bir öğeyi gösterir: ağaçtaki numarayı yazar, `click [1582]`. Ya da bir noktayı gösterir: görüntüdeki yeri yazar, `click(651, 133)`. Kaynakla çalışan ajanın kullandığı seçici, yani öğenin sayfadaki adresi, birinci türdendir.

Zhou ve arkadaşlarının deyişiyle numara, öğe seçimini bir sınıflandırma sorununa çevirir: n öğe arasından biri. 47'de araç seçimini bir getirme sorunu olarak kurmuştuk; aynı zayıflık burada da var, öğe listede yoksa seçilemez. Kolay yanı, 1582'nin listede yazılı olması; model onu kopyalar. Koordinat ise hiçbir yerde yazmaz. Koordinatı metin olarak veren bir model 651'i ölçmez, cümle kurar gibi rakam rakam tahmin eder. İlk rakamı şaşırıp (851, 133) yazarsa satır hâlâ düzgün görünür, tıklama 200 piksel sağa gider.

İki yol iki ayrı hata yapar. Listede olmayan bir numara yazılırsa çevre hata döndürür ve ajan yanlışını hemen öğrenir. Yanlış koordinat ise ekranın içinde kaldığı sürece geçerli bir tıklamadır. Uyarı gelmez; başka bir şey açılır ya da hiçbir şey olmaz, ajan bunu ancak yeni ekrana bakarsa anlar. Sayfa arada biraz kaydıysa doğru hesaplanmış nokta bile artık başka bir düğmenin üstündedir. Numaranın da sessiz yanlışı var: 1582 yerine alttaki 1590 yazılırsa sepet sayfası açılır. Aynı sayfada üç tane "Randevu al" düğmesi varsa listede üçü aynı görünür, hangisinin doğru olduğunu yalnız ekrandaki yerleri söyler.

Bunların hepsi konumlandırma hatasıdır: söz doğru, bağlandığı yer yanlış. Plan hatasında ise söz baştan yanlıştır. İkisini ayırmak için planı sabit tutup yalnız bağlama yöntemini değiştirmek gerekir. Zheng ve arkadaşları bunu 48'deki web görevlerinde yaptı. Görüntü alabilen bir model her adımda ne yapacağını sözle yazdı, sonra bu söz ekrana dört ayrı yöntemle bağlandı:

- **Öğeyi tarif etme.** Model öğenin yazısını ve türünü yazar, uyan öğe seçilir.
- **Numaralı kutular** (set-of-mark). Görüntüdeki öğelerin çevresine numaralı kutular çizilir, model numarayı söyler.
- **Metin listesi.** Aday öğeler metin olarak sıralanır, model birini seçer.
- **Kâhin.** Model ne demek istediyse bir insan o öğeyi bulup işaretler.

Kâhindeki insan doğru öğeyi aramaz, modelin sözüne uyar. Model yanlış şeyi istediyse işaret de yanlış yere konur. Bu yüzden kâhinle alınan puan, planın tek başına puanıdır.

Bir adım, hem öğe hem de yapılan işlem (tıklama, yazılan metin) doğruysa başarılı sayıldı. Tarif etme 16,1, numaralı kutular 20,3, metin listesi 39,1, kâhin 61,9 aldı. Kutularda model çoğu kez doğru öğeyi tarif edip onu yanlış numarayla eşledi ya da ekranda olmayan bir numara uydurdu.

Sonucu Şekil 2'deki gibi 100 adım üzerinden oku. En iyi otomatik yöntem 39 adımı doğru yapıyor, aynı planla kâhin 62'sini. Aradaki 23 adım bağlamada kaybedilmiş. Otomatik yöntemlerin hiçbiri koordinat yazmadığı için bu kayıp nokta tahmininden gelmiyor: 1582'yi kopyalamak kolay, birbirine benzeyen adaylar arasında sözün hangisini kastettiğini bulmak zor. Kalan 38'i kusursuz bir tıklama da kurtarmıyor: yaklaşık 34'ünde model beklenenden başka bir öğe istemiş, 4'ünde doğru öğede yanlış işlem yapmış. Bu 38'in hepsi plan hatası olmayabilir, çünkü ölçüt her adımda tek bir yolu doğru sayıyor; aynı işe başka bir düğmeden gidilebiliyorsa o da yanlış yazılıyor.

Hiç görülmemiş sitelerde ve alanlarda da dört yöntemin sırası aynı. Canlı sitelerde, işin baştan sona bitmesine bakılınca da kâhin önde, ama örneklem küçük: 90 görevin metin listesiyle 34'ü, kâhinle 46'sı bitti.

![İki bölümlü yatay çubuk şeması; bütün çubuklar 100'e uzanan soluk bir zemin üstünde. Üst bölüm "adım başarısı, 100 adımda": öğeyi tarif etme 16,1, numaralı kutular 20,3, metin listesi 39,1, kâhin 61,9. Çubukların altında 100 adım üçe ayrılmış: 39 doğru, 23 bağlamada kayıp, 38 plan ya da ölçüt. Alt bölüm "canlı sitede biten görev": metin listesi 37,8 (34/90), kâhin 51,1 (46/90). En altta planı her satırda aynı modelin yazdığı, kâhinde modelin kastettiği öğeyi bir insanın işaretlediği ve üst bölümün 30 görevden geldiği yazılı.](assets/plan-ayni-konumlandirma-farkli.svg "Şekil 2 — Plan aynı, konumlandırma farklı")

Bu ayrım nereye emek vereceğini gösterir. Kayıp ortadaki dilimdeyse ajana daha iyi bir el gerekir: daha düzgün bir liste ya da öğe bulmayı ayrıca öğrenmiş bir model. Kayıp son dilimdeyse daha iyi bir el hiçbir şey kazandırmaz; daha iyi plan kuran bir model ya da daha açık yazılmış bir görev gerekir.

## Piksellerden koordinata

Ekrana bakıp yer söylemek kendiliğinden gelen bir beceri sayılmaz. Tianlin Shi ve arkadaşlarının ICML 2017'de sunduğu çalışmada yalnız piksel gören bir ağ, küçük web görevlerini insanların kayıtlarından öğrenmeye çalıştı. İnsanın başarısı 100 sayılınca 24,8 aldı; rastgele tıklamak bile 20,8 alıyordu. Peter Shaw ve arkadaşlarının NeurIPS 2023'te sunduğu çalışma aynı kümenin genişletilmiş hâlinde eksik olanı gösterdi. İnsan kayıtlarını taklit eden model sıfırdan başlayınca 17,1, önce ekran görüntüsü okumaya eğitilince 66,5 aldı.

Yer bulmanın kendisi de ölçülebilir. Kanzhi Cheng ve arkadaşlarının ACL 2024'te sunduğu çalışma 600'ü aşkın telefon, masaüstü ve web görüntüsü üzerinde 1.200'ü aşkın "şuna tıkla" talimatı topladı ve söylenen noktanın doğru öğenin içine düşme oranına baktı. 2024'te genel amaçlı bir görüntü modeli 16,2, öğe bulmaya ayrıca eğitilmiş 9,6 milyar parametreli bir model 53,4 alıyordu.

Bunun için gereken milyonlarca örneği elle işaretlemek pahalıdır. Boyu Gou ve arkadaşlarının ICLR 2025'te sunduğu çalışma sayfanın kendisinden yararlandı: sayfa çizilirken her öğenin hangi dikdörtgende durduğu zaten bilinir. Eksik olan, o öğeye bir insanın ne diyeceğidir. Onu da görüntüye bakan bir model yazdı, "sağ üstteki kırmızı simge" gibi. Örneği modelin yazması 12\. makaledeki sentetik veriye benzer; burada ek olarak doğru yer tahmin edilmez, sayfadan okunur. On milyon öğelik kümenin dokuz milyonu böyle üretildi. Bu veriyle eğitilen 7 milyar parametreli model aynı ölçütte 86,3'e çıktı.

Aynı yöntemin daha zayıf bir ilk sürümü bir ajanın eli yapıldı: yalnız ekran görüntüsü gören bir model planı yazdı, konumlandırma modeli sözü koordinata çevirdi. 48'deki web görevlerinde, planı aynı kuşak bir model yazarken bu ajan adımların yüzde 44,8'inde doğru öğeyi buldu; metin listesinden seçen yöntem 42,3'ünde bulmuştu. (Burada yalnız öğeye bakılıyor ve üç sınama bölümünün ortalaması alınıyor; sayılar önceki bölümdeki adım başarısıyla karşılaştırılmaz.) Yalnız ekrana bakan ajan, kaynağı okuyana yetişmiş oldu. Kalan hatanın yeri de değişti: yazarlar başarısız denemeleri tek tek incelediğinde çoğunda model, yanlış öğeyi düzgünce tarif etmişti. Yani el iyileşince geriye Şekil 2'nin son dilimi kaldı. Mayıs 2026'da bir laboratuvar, daha zor bir öğe bulma ölçütünde genel amaçlı modelinin hiçbir araç kullanmadan 82,3 aldığını bildirdi.

Numaralı kutular koordinat yazma derdini kaldırıyor gibi durur, ama numarası olmayan yere basamazlar. Bir hücrenin köşesinden tutup sürüklemek için nokta gerekir. Kazandırıp kazandırmadıkları da modele göre değişiyor. Xie ve arkadaşlarının masaüstü ortamında görüntü ve ağaca kutu eklemek bir modelin puanını 11,2'den 4,6'ya indirdi, başka birininkini 5,1'den 7,8'e çıkardı. Yazarlar üçüncü bir modelde gördükleri küçük düşüşü, yoğun ekranda kutuların gürültü olmasına bağlıyor, ama bunu tahmin diye sunuyor. Jing Yu Koh ve arkadaşlarının ACL 2024'te sunduğu görsel web ortamında ise kutular kazandırdı ve yazarlar bunu sayfaların görselce yoğun olmasıyla açıkladı.

Koordinatın bir tuzağı da ölçektir. Ekran görüntüsünü yarıya indirip modele verdiğini düşün. Model düğmeyi küçük görüntüdeki yeriyle söyler: (651, 133). Gerçek ekranda düğme (1.302, 266)'dadır. Sayıyı ikiyle çarpmadan tıklarsan düğmenin çok soluna ve yukarısına basarsın. Xie ve arkadaşları yalnız görüntüyle çalışan düzende çözünürlük düştükçe puanın düştüğünü gördü ve olası nedeni bu uyumsuzlukta buldu; beklenen koordinat özgün ekranınkiydi. Numara söyleyen düzende ise 1.920'ye 1.080'lik ekranı 768'e 432'ye indirmek puanı yükseltti, onu da yarıya indirmek belirgin biçimde düşürdü. Yükselişin nedeni ölçülmemiş, ama bu düzende ölçek tuzağı zaten yok: 1582 her ölçekte 1582'dir. Deney görevlerin yalnız onda birinde yapıldı, kendi ekranın için en iyi oranı buradan okuyamazsın. Bir sağlayıcının kendi belgesi de aynı hesabı istiyor (Aralık 2026): sınırı aşan görüntü geri çevriliyor, küçültme oranını saklayıp dönen koordinatı onunla geri ölçeklemek sana düşüyor. Küçük yazı için ekranın bir bölgesi tam çözünürlükte yakınlaştırılıyor.

## Neden hâlâ insanın gerisinde

Cevap hangi işten söz ettiğine bağlı. Şekil 3'teki beş ortam 2023 ve 2024'ün modelleriyle ölçüldü; insanın da ölçüldüğü dördünde fark büyüktü. Zhou ve arkadaşlarının web ortamında insan yüzde 78,2, en iyi ajan 14,4 alıyordu. Xie ve arkadaşlarının masaüstü ortamında insan 72,4, en iyi ajan 12,2 aldı; o ajan ekranı hiç görmüyor, yalnız erişilebilirlik ağacını okuyordu. Görsel web ortamı Koh ve arkadaşlarının, telefon ortamı Christopher Rawles ve arkadaşlarının (ICLR 2025), canlı site kümesi Hongliang He ve arkadaşlarının (ACL 2024).

![Beş satırlı çift çubuk şeması; üstteki soluk çubuk insan, alttaki vurgulu çubuk 2023–2024'ün en iyi ajanı. Web, 812 görev: 78,2 ve 14,4. Görsel web, 910 görev: 88,7 ve 16,4. Masaüstü, 369 görev: 72,4 ve 12,2; ajan çubuğundan sağa uzanan kesik çizgide iki işaret var, altında "düzeltilmiş 361 görev: 61,4 (Eylül 2025), 90,2 (Temmuz 2026)" yazıyor. Telefon, 116 görev: 80,0 ve 30,6. Canlı siteler, 643 görev: ajan 59,1, insan ölçülmedi. Altta üç not: insan webde 170, görsel webde 230 görevde ölçüldü; canlı sitelerde işin bittiğine insanlar karar verdi; 90,2'yi alan ajan kod da yazıyor, insan yeniden ölçülmedi.](assets/insan-ve-ajan-bes-ortam.svg "Şekil 3 — Beş ortam, 2023–2024'ün ajanları")

İnsan sayıları az kişiyle, bazı ortamlarda görevlerin bir bölümünde ölçüldü. Web ortamının 812 görevi 241 şablondan üretilmişti; insanlar 170 şablondan birer görev denedi. Canlı site kümesinde insanın başarısına hiç bakılmadı. Oradaki 59,1'de ajanın işi bitirip bitirmediğine insanlar karar verdi; aynı ajanı 45\. makaledeki gibi bir hakem model puanlayınca 57,1 çıktı, hakemin tek tek kararlarda insanla uyumu yüzde 85,3'tü.

Kısa masaüstü görevlerinde ajanın puanı insanınkini geçti. Bir laboratuvar kendi modelleri için Eylül 2025'te 61,4, Mayıs 2026'da 83,4 bildirdi; ölçütü kuran ekip Temmuz 2026'da kendi koştuğu bir ajanda 90,2 ölçtü. Bu sayılar 2024'ün 12,2'siyle aynı sınavdan gelmiyor. Arada hatalı görevler düzeltildi, adım sınırı 15'ten 100'e çıktı, 90,2'yi alan ajan tıklamanın yanında kod da yazıyor. İnsanın 72,4'ü ise 2024'ten kaldı.

İşler uzayınca ajan yine geride. İlk masaüstü görevlerini insan ortanca 112 saniyede bitiriyordu. Aynı ekibin 2026'da kurduğu yeni kümede 108 iş var ve usta bir insana ortanca 1,6 saat sürüyor. İlk kümede yüzde 79–83 alan ajanların en iyisi burada işlerin ancak yüzde 20,6'sını tam bitirdi (Temmuz 2026).

2024'ün çalışmalarında üç hata öne çıkıyordu.

Birincisi konumlandırma. Xie ve arkadaşlarının incelediği 550 başarısız denemenin dörtte üçünden fazlasında yanlış tıklama vardı. Ajan doğru planı yazıyor ve yanlış koordinata basıyor. Sonra ya aynı tıklamayı yineliyor ya da beklenmedik bir pencere, bir açılır uyarı açıp geri kalan adımları o kirli ekranda sürdürüyor. Yazarlar buna çevre gürültüsü diyor. Rawles ve arkadaşları telefonda ince işlemlerin, örneğin bir kaydırıcıyı doğru değere çekmenin zorladığını gördü.

İkincisi durma kararı. Zhou ve arkadaşları isteme "görev yapılamazsa dur" ibaresini koyunca en iyi model yapılabilir görevlerin yüzde 54,9'unu yapılamaz ilan etti. İbare kalkınca genel başarı 11,7'den 14,4'e çıktı, ama yapılamaz görevleri tanıma oranı yüzde 77,8'den 44,4'e düştü. Oranları görev sayısına çevirince (kendi hesabım) takas açılıyor: ibareyle 36 yapılamaz görevin 28'i tanınıyor, 776 yapılabilir görevin 67'si bitiyor; ibaresiz 16'sı tanınıyor, 101'i bitiyor. Toplam yükseldi, çünkü kümede yapılamaz görev azdı. Aynı oranlarla, yapılamaz isteklerin payı yüzde 12'yi geçtiğinde ibareyi koymak kazandırır. Durma izni vermek de vermemek de bir hata sınıfı açar, ikisi ayrı ayrı ölçülmeli.

Üçüncüsü gösterimin seçimi. Ağaç okuyan ajana görüntü de vermek hep kazandırır gibi gelir; canlı sitelerde ortalama gerçekten 40,1'den 59,1'e çıktı. Ama kazanç siteden siteye değişiyor. Tarif sitesinde başarı 55,6'dan 53,3'e indi, uçuş aramada 7,1'den 59,5'e fırladı. Yazarlar görüntünün kazandırmadığı siteleri metin ağırlıklı olmalarıyla açıklıyor: sık yazı görüntüden zor okunur. Telefonda numaralı kutulu görüntü eklemek bir modeli 30,6'dan 25,4'e düşürdü, başka bir modeli 19,4'ten 22,8'e çıkardı. Hangi gösterimin yeteceğini platformun adından çıkaramazsın; modelle o ekranın içeriği birlikte belirler, kendi ekranlarında denemen gerekir.

Uzun işlerde liste değişiyor. Yeni masaüstü kümesinin yazarları, ekranı en çok kullanan modelin 108 denemesini etiketledi; bir denemede birden çok hata olabiliyordu. 50'sinde öğe bulma sorunu, 91'inde eksik ya da yanlış bırakılmış bir sonuç vardı. Ajan baştan verilen bir koşulu unutuyor, yolda gelen bilgiyi kaçırıyor, sormak yerine tahmin ediyor ve sonucu denetlemeden bitirdiğini söylüyor. Tıklama hâlâ aksıyor, ama tek başına işi neden bitiremediğini açıklamıyor.

## Ekran ajanının disiplini

**Önce başka kapı ara.** Program bir işlev çağrısı, dosya ya da komut satırı veriyorsa onu kullan. Hesap tablosunun dosyası elindeyse toplamı birkaç satır kod alır; düğme aramak işi yavaşlatır ve yanlış tıklama riski ekler. Bir incelemeye göre (Ekim 2025) masaüstü ölçütündeki görevlerin bile yaklaşık yüzde 15'i yalnız komut satırıyla yapılabiliyor.

**Planı ve eli ayrı sına.** Başarısız birkaç adımda ajanın yazdığı sözü oku ve kastettiği öğeye kendin bas. İş yürüyorsa sorun eldedir: listeyi, ölçeği ya da konumlandırma modelini düzelt. Yürümüyorsa sorun plandadır: görevi daha açık yaz ya da planı başka bir modele kurdur.

**Her tıklamadan sonra ekrana bak.** Yanlış koordinat hata döndürmediği için ajan, olmamış bir adımı olmuş sayıp devam edebilir. Beklenen değişiklik yeni ekranda yoksa adım yapılmamıştır. Yanlış tıklama "Sil" ya da "Satın al" düğmesine de denk gelebilir; geri alınamayacak adımdan önce ajan insana sormalı.

### Sırada ne var

48'de kod onaran bir ajanın dört düğmesini ölçmüş, döngüsünü açmamıştık. O ajanın dünyası bir depodur: dosyaları gezer, birini düzenler, testi çalıştırır. Bir sonraki makalenin sorusu şu: ajan "düzelttim" dediğinde ve testler geçtiğinde, hatanın gerçekten düzeldiğini ne kadar biliyoruz?

## Kaynakça

- Zhou, S., Xu, F. F., Zhu, H., Zhou, X., Lo, R., Sridhar, A., Cheng, X., Ou, T., Bisk, Y., Fried, D., Alon, U. & Neubig, G. (2024). *WebArena: A Realistic Web Environment for Building Autonomous Agents*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=oKn9c6ytLx)
- WebAIM (2026). *The WebAIM Million: The 2026 report on the accessibility of the top 1,000,000 home pages*. [Bağlantı](https://webaim.org/projects/million/)
- Zheng, B., Gou, B., Kil, J., Sun, H. & Su, Y. (2024). *GPT-4V(ision) is a Generalist Web Agent, if Grounded*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/zheng24e.html)
- Xie, T., Zhang, D., Chen, J., Li, X., Zhao, S., Cao, R., Hua, T. J., Cheng, Z., Shin, D., Lei, F., Liu, Y., Xu, Y., Zhou, S., Savarese, S., Xiong, C., Zhong, V. & Yu, T. (2024). *OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments*. NeurIPS 2024 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/5d413e48f84dc61244b6be550f1cd8f5-Abstract-Datasets_and_Benchmarks_Track.html)
- Shi, T., Karpathy, A., Fan, L., Hernandez, J. & Liang, P. (2017). *World of Bits: An Open-Domain Platform for Web-Based Agents*. ICML 2017, PMLR 70, s. 3135–3144. [Bağlantı](https://proceedings.mlr.press/v70/shi17a.html)
- Shaw, P., Joshi, M., Cohan, J., Berant, J., Pasupat, P., Hu, H., Khandelwal, U., Lee, K. & Toutanova, K. (2023). *From Pixels to UI Actions: Learning to Follow Instructions via Graphical User Interfaces*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/6c52a8a4fadc9129c6e1d1745f2dfd0f-Abstract-Conference.html)
- Cheng, K., Sun, Q., Chu, Y., Xu, F., Li, Y., Zhang, J. & Wu, Z. (2024). *SeeClick: Harnessing GUI Grounding for Advanced Visual GUI Agents*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.505/)
- Gou, B., Wang, R., Zheng, B., Xie, Y., Chang, C., Shu, Y., Sun, H. & Su, Y. (2025). *Navigating the Digital World as Humans Do: Universal Visual Grounding for GUI Agents*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=kxnoqaisCT)
- Anthropic (2026). *System Card: Claude Opus 4.8*. Resmî sistem kartı, hakemli değil (28 Mayıs 2026). [Bağlantı](https://www.anthropic.com/claude-opus-4-8-system-card)
- Koh, J. Y., Lo, R., Jang, L., Duvvur, V., Lim, M. C., Huang, P.-Y., Neubig, G., Zhou, S., Salakhutdinov, R. & Fried, D. (2024). *VisualWebArena: Evaluating Multimodal Agents on Realistic Visual Web Tasks*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.50/)
- Anthropic (2026). *Computer use tool*. Resmî belgelendirme. [Bağlantı](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)
- Rawles, C., Clinckemaillie, S., Chang, Y., Waltz, J., Lau, G., Fair, M., Li, A., Bishop, W., Li, W., Campbell-Ajala, F., Toyama, D., Berry, R., Tyamagundlu, D., Lillicrap, T. & Riva, O. (2025). *AndroidWorld: A Dynamic Benchmarking Environment for Autonomous Agents*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=il5yUQsrjC)
- He, H., Yao, W., Ma, K., Yu, W., Dai, Y., Zhang, H., Lan, Z. & Yu, D. (2024). *WebVoyager: Building an End-to-End Web Agent with Large Multimodal Models*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.371/)
- Anthropic (2025). *Introducing Claude Sonnet 4.5*. Resmî model duyurusu, hakemli değil (29 Eylül 2025). [Bağlantı](https://www.anthropic.com/news/claude-sonnet-4-5)
- XLANG Lab (2026). *OSWorld-Verified*. Ölçütü kuran ekibin sonuç tablosu (Temmuz 2026 kaydı). [Bağlantı](https://osworld-v1.xlang.ai/)
- XLANG Lab ve ortakları (2026). *OSWorld 2.0: Benchmarking Computer Use Agents on Long-Horizon Real-World Tasks*. arXiv:2606.29537, ön baskı. [Bağlantı](https://arxiv.org/abs/2606.29537)
- Epoch AI (2025). *What does OSWorld tell us about AI’s ability to use computers?* (30 Ekim 2025). [Bağlantı](https://epoch.ai/publications/what-does-osworld-tell-us-about-ais-ability-to-use-computers)
