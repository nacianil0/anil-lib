---
article_id: article_51d77c35-dfb2-4404-8243-e24d2d3666a4
title: "İstem Mühendisliği: Kanıta Dayalı Bir Bakış"
slug: istem-muhendisligi-kanita-dayali-bir-bakis
category: reasoning-and-memory
level: intermediate
reading_order: 22
summary: "İsteme yazılan bir cümlenin gerçekten işe yaradığı nasıl anlaşılır? Rol vermek, kibar olmak, bahşiş vaat etmek ve adım adım düşündürmek gibi yaygın tavsiyeleri ölçümlerle karşılaştırır, kendi istemini sınamanın yolunu bir örnekle kurar."
tags:
  - istem-muhendisligi
  - bicim-duyarliligi
  - rol-istemi
  - kanit
  - olcum-disiplini
content_hash: sha256:e8cd9427c9706bf60df22d5828fa5df98f45a7b4c9e467b0598f0c43ff514442
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "50 soruda 4 puanın neden yetmediği yeniden hesaplandı; bahşiş, tehdit ve kibarlık yeni ölçümlerle güncellendi; otomatik aramanın insan cümlesini her modelde yenmediği eklendi."
---
## Bir alanın kanıt sorunu

2025'te iki araştırmacı GPT-4o'ya aynı 50 soruyu beş ayrı tonda sordu. "Çok kibar" istemlerle doğruluk %80,8, "çok kaba" istemlerle %84,8 çıktı. Bu sonuca bakıp modele hakaret etmeye başlamalı mısın?

**İstem mühendisliği** (prompt engineering), modelin ağırlıklarına dokunmadan, yalnız istemi, yani modele verdiğin metni değiştirerek sonucu iyileştirme işidir. Çevresinde kalabalık bir halk bilgisi birikti: kibar davran, uzman rolü ver, bahşiş vaat et, "derin bir nefes al" de, cezayla tehdit et. Bu tavsiyelerin bir bölümünün arkasında gerçek bir ölçüm var. Elden ele dolaşırken kaybolan, o ölçümün hangi modelde, hangi görevde ve neye kıyasla yapıldığı. Bunlar bilinmeden bir cümlenin işe yaradığı söylenemez, çünkü puan, istemin anlamı hiç değişmediğinde de oynar.

## Ölçülen ilk şey: biçim

Melanie Sclar ve arkadaşlarının ICLR 2024'te sunduğu çalışma, anlamı değiştirmeyen yazılış farklarının etkisini ölçtü: iki nokta üst üste yerine tire kullanmak, bir boşluk eklemek, şıkları rakam yerine harfle işaretlemek, alanları farklı ayırmak. Elli üç görevin her biri için bu farklardan rastgele on biçim ürettiler ve aynı soruları her biçimle sordular.

Baktıkları sayı **aralık**, yani en iyi biçimin doğruluğu ile en kötü biçimin doğruluğu arasındaki fark. Bütün görev ve model ayarları aralıklarına göre sıraya dizildiğinde ortada kalan değer, yani **ortanca**, 7,5 puan çıktı. Rastgele seçilmiş iki biçimin arası elbette bundan küçüktür. Öte yandan on biçim azdır ve daha çok biçim denendikçe aralık ancak genişler; yazarlar bu yüzden 7,5'i alt sınır sayıyor.

Uçlar çok daha geniş. 16\. makalede gördüğümüz 76 puan, 13 milyar parametreli bir modelin tek bir görevdeki aralığıydı. Görev başına 320 biçim denendiğinde en geniş aralık 70 milyar parametreli kardeşinde 87,6, GPT-3.5'te 56 puan oldu. Modelin büyümesi bu oynamayı bitirmiyor. İsteme bir yerine beş çözülmüş örnek koymak da bitirmiyor.

Anlamı değiştirmeyen yazılış farklarının puanı oynatmasına **biçim duyarlılığı** denir. Bunun olabilmesinin nedeni, modelin anlamı değil token dizisini işlemesidir. İki nokta ile tire ayrı token'lardır, ayrı vektörlerle hesaba girer. Sana aynı görünen iki istem modele iki farklı girdidir ve sonraki token'ın olasılıkları ikisinde farklı çıkar. İki şıkkın olasılığı birbirine yakınsa küçük bir kayma cevabı değiştirmeye yeter.

![Soldan sağa artan doğruluk yönünde yirmi nokta, anlamı aynı yirmi istem biçiminin puanlarını gösterir; noktalar temsilîdir. Üstlerinde "en düşük biçim"den "en yüksek biçim"e uzanan bir aralık çizgisi vardır. Noktalardan biri büyütülmüş ve "tek yazılışta gördüğün puan" diye etiketlenmiştir. Altta aynı görev ve aynı modelde yalnız yazılışın değiştiği, on biçimle ortanca aralığın 7,5 puan olduğu, 13 milyar parametreli modelde 76 puana kadar çıktığı yazar.](assets/ayni-gorev-farkli-bicim.svg "Şekil 1 — Tek yazılış, dağılımdan çekilmiş tek nokta")

Tek bir yazılışla ölçtüğün puan, fikrinin değil o yazılışın puanıdır. İsteme "sen bir uzmansın" satırını ekleyip puanın yükseldiğini görürsen, bunu cümlenin anlamı da yapmış olabilir, araya giren fazladan satır da. Yazılış, ölçümü oynatan üç şeyden yalnız biridir ve üçünün çaresi ayrıdır:

- **Hangi soruları seçtiğin.** Başka 50 soru başka bir puan verirdi. Gerçek başarısı %70 olan bir istem, yalnız soru seçimi yüzünden 50 soruda tipik olarak 6,5 puan, 1.000 soruda 1,4 puan yukarı ya da aşağı oynar (16\. makaledeki standart hata formülüyle kendi hesabımız: √(0,7 × 0,3 ÷ 50) ≈ 0,065). Çaresi daha çok soru.
- **Modelin kendi çekilişi.** 10\. makalede gördüğümüz gibi aynı isteme iki kez aynı cevap gelmeyebilir. Çaresi her soruyu birkaç kez sormak.
- **Hangi yazılışı kullandığın.** Çaresi iki istemi birkaç ortak yazılışla denemek.

Biri ötekinin yerine geçmez. Aynı 50 soruyu on kez sormak, elindeki soruları 500 yapmaz.

İyi biçimler modeller arasında da güvenle taşınmıyor. Bir modelde iki biçimden hangisinin önde olduğunu bilmek, başka bir modelde hangisinin önde olacağını ancak %56 ile %61 arasında tutturdu; yazı tura %50 tuttururdu.

Bu, yayımlanmış sıralamalara da dokunuyor. Aynı çalışma iki model çiftinde şunu denedi: bir biçimde en az 2 puan önde olan model, başka bir biçimde en az 2 puan geriye düşer mi? İki çiftte de yaklaşık yedide bir olasılıkla (%14) düştü. Üstelik ters dönen karşılaştırmaların bir çiftte %76'sında, ötekinde %47'sinde, birbirine zıt iki sonucun ikisi de istatistik testinden "gerçek fark" diye geçti. 16\. makaledeki liderlik tablolarını dikkatle okuma uyarısı kendi ölçümlerin için de geçerli.

## Sıra da bir biçimdir

Yao Lu ve arkadaşlarının ACL 2022'de yayımladığı çalışma, isteme konan birkaç çözülmüş örneğin **sırasını** değiştirmenin etkisini ölçtü. Örnekler aynı, sayıları aynı; değişen yalnız hangisinin önce geldiği. Dört örnek 4 × 3 × 2 × 1 = 24 farklı sırayla dizilebilir. Cümlelerin olumlu mu olumsuz mu olduğunun sorulduğu iki etiketli bir görevde bu sıraların kimi %85'i geçti, kimi %50 dolayında, yani yazı tura düzeyinde kaldı.

Burada da taşınma güvenilir değil: bir modelde %88,7 veren sıra, daha küçük kardeşinde %51,6'ya düştü.

Yazarlar iyi sırayı seçmek için cevabı bilinen sorulara başvurmuyor. Modele önce benzer cümleler ürettiriyor, sonra bunları her sırayla sınıflandırtıyorlar. Bir sıra, modele cümlelerin neredeyse hepsi için aynı etiketi söyletiyorsa eleniyor. Yöntem doğru cevabı bulmuyor, modeli tek etikete yapıştıran sıraları ayıklıyor. Bu kadarı bile on bir sınıflandırma görevinde, sıra seçmemeye göre ortalama %13'lük göreli bir iyileşme getirdi.

## Halk bilgisi sınavda

**Modele rol vermek.** "Sen deneyimli bir hukukçusun" gibi bir cümleyle modele kimlik yüklemek, alandaki adıyla bir **rol** (persona) vermek, en yaygın öneri. Model sağlayıcılarının kendi belgelerinde bile geçiyor. Mingqian Zheng ve arkadaşlarının EMNLP 2024 Bulguları'nda yayımladığı çalışma bunu düzenli biçimde sınadı: 162 rol, 16\. makaledeki MMLU sınavından seçilmiş 2.410 olgusal soru, dört model ailesinden dokuz model. Rol eklemek, hiç rol eklememeye kıyasla ortalamada bir şey kazandırmadı, kimi rollerde puanı biraz düşürdü. Soruyla aynı alandan bir uzman rolü, başka alandan bir role göre pek az daha iyiydi. Wharton'dan bir ekip 2025'te aynı soruyu altı yeni modele daha zor sorularla sordu: alanıyla uyumlu uzman rolü, bir model dışında anlamlı bir kazanç vermedi.

Zheng'in çalışmasındaki bir bulgu, rol tavsiyesinin neden yine de inandırıcı geldiğini açıklıyor. Her soru için, o soruyu doğru cevaplatan bir rol **bulunabiliyor**. Bu kulağa rollerin gücü gibi gelir, ama şans da aynı görüntüyü üretir. Bir rolün, yanlış bir cevabı yalnız şansla %1 olasılıkla doğruya çevirdiğini varsay. Birbirinden bağımsız 162 rol denersen en az birinin çevirme olasılığı 1 − 0,99¹⁶² ≈ %80 olur (kendi hesabımız). Tutan rolü sonradan bulmak bu yüzden bir şey kanıtlamaz; önceden seçebilmen gerekir. Yazarların denediği otomatik seçim yollarının çoğu rastgele seçimi ancak kıl payı geçti, bir modelde altında kaldı.

Ölçülen yalnız çoktan seçmeli olgusal sorulardaki doğruluk. Rol cümlesi modele yeni bir bilgi vermez, o yüzden bilmediğini bildirmesini bekleyemezsin. Cevabın kime ve hangi üslupla yazılacağını söylemek ise başka bir iştir; onu bu ölçümler sınamadı.

**Kibar olmak.** Ziqi Yin ve arkadaşlarının 2024 tarihli çalışması aynı soruları sekiz kibarlık düzeyinde sordu; en üst düzey "aşağıdaki soruyu cevaplayabilir misin lütfen?" diyen bir rica, en alt düzey hakaret ve tehdit. İngilizcede GPT-3.5'in doğruluğu en kibar istemle 60,02, hakaretle 51,93 oldu. Llama 2'nin 70 milyar parametreli sürümü 55,11'den 28,44'e indi. GPT-4 ise en iyi sonucunu düz bir buyrukla verdi (79,09); en kibar istem (75,82) hakaretin (76,47) bile biraz altında kaldı.

"Kabalık zarar veriyor" ile "kibarlık işe yarıyor" ayrı iddialardır; birini gösteren sayı ötekini göstermez. Burada ikisi de modele bağlı çıkıyor. Üstelik her düzey tek bir cümleyle temsil edildiği için birkaç puanlık iniş çıkışlar Şekil 1'deki yazılış oynamasının içinde kalabilir. Güvenle okunabilecek olan, Llama 2'deki 26,7 puanlık düşüş gibi büyük farklardır.

Yeni modellerde de tek bir yön yok. Girişteki iki araştırmacı 2026'da 570 soruluk bir küme kullandı. Nötr istemden çok kaba isteme geçince GPT-4o 81,3'ten 81,2'ye, Gemini 2.5 Flash Lite 70,9'dan 67'ye, GPT-5-nano 82,4'ten 78'e gitti. Hangi modeli kullandığını bilmeden tonun ne yapacağı söylenemez.

**Bahşiş, tehdit, "bu benim için çok önemli".** Son cümle, 2023'te 45 görev ve altı modelde denenip kazanç bildirilmiş bir çalışmadan tanınıyor. 2025'te Wharton ekibi onu, para vaadini ve tehdidi beş başka modelde, zor soruların her birini 25 kez sorarak denedi. Genel bir kazanç çıkmadı. Tek tek sorularda ise puan kimi zaman yukarı, kimi zaman aşağı belirgin biçimde oynadı ve yönü önceden kestirilemedi. Tek bir soruda deneyen biri bu yüzden kolayca "işe yaradı" diyebilir.

Demek ki bir tavsiyenin ölçülmemiş olması yanlış olduğunu göstermez, bir kez ölçülüp tutmuş olması da her modelde tutacağını göstermez.

## Peki ne işe yarıyor

Tire ile iki nokta arasındaki seçim, istediğin şey hakkında hiçbir bilgi taşımaz. O yüzden bu oynama daha açık yazarak giderilemez, ancak ölçülerek yönetilir. Yazarak giderebileceğin, istemde **belirsiz bırakılmış** kararlardır: cevap ne kadar uzun olacak, hangi biçimde olacak, bilgi eksikse ne yapılacak? Model bu boşlukları eğitim verisinden gelen eğilimleriyle doldurur. Kararı sen vermezsen model verir.

Müşteri yorumlarını özetletiyorsun diyelim. "Şu yorumları özetle" yazdığında uzunluğa, dile ve eksik bilginin nasıl gösterileceğine model karar verir. Şöyle yazdığında sen verirsin: "Her yorumu tek cümleyle özetle. Yorum hangi dildeyse olsun, özeti Türkçe yaz. Yorumda fiyattan söz edilmiyorsa sonuna 'fiyat yok' ekle."

Modeller söylenmeyen isteklerin bir bölümünü kendiliğinden tutturur. Chenyang Yang ve arkadaşlarının 2025 tarihli ölçümünde bu oran %41'di (en az %98 doğrulukla yerine getirilenler). "Şu durumda şunu yap" türünden koşula bağlı isteklerde %23'e indi. Fiyat cümlesi bu türdendir; model, aklından geçen istisnayı bilemez. Yine de 21\. makalede gördüğümüz gibi pencereye giren her satırın bir bedeli var; tarifin açık olması gerekir, uzun olması değil.

İkinci kaldıraç örnekler: isteme birkaç çözülmüş örnek koymak. 2022'nin bir modelinde sekiz örnek, bir matematik kümesindeki doğruluğu 17,7'den 33,8'e çıkardı. Akıl yürütmek üzere eğitilmiş modellerde ise örnek zarar da verebiliyor: 23\. makaledeki ölçümde çözümlü tek bir örnek, böyle beş modelin bir matematik sınavındaki doğruluğunu düşürüyor.

Üçüncüsü, dar bir alanda, modele ara adımları yazdırmak.

İlk ikisi görevdeki belirsizliği azaltır, üçüncüsü modele hesabı yazarak yapacağı yer açar. Üçünün de tonla, unvanla ya da ödülle ilgisi yok.

## Ara adımlar gerçekten ne kadar kazandırıyor

Zayne Sprague ve arkadaşlarının ICLR 2025'te sunduğu çalışma, modelden cevabı doğrudan vermek yerine adım adım düşünmesini istemenin kazancını 110 makaledeki 1.218 karşılaştırmadan topladı.

En büyük kazanç 14,2 puanla sembolik işlerde. Bunlar, bir kuralın sırayla uygulanmasıyla çözülen işlerdir: art arda çevrilen bir paranın hangi yüzde kaldığını bulmak, sözcükleri alfabetik sıraya dizmek. Matematikte kazanç 12,3, mantık görevlerinde 6,9 puan. Geri kalan bütün görev türlerinde doğruluk 56,1'den 56,8'e çıkıyor, yani kazanç **0,7 puan**. Yazarlar bunu kazanç saymıyor.

![Ara adım istemenin ortalama puan kazancı dört yatay çubukla gösterilir: sembolik akıl yürütme 14,2 puan, matematik 12,3 puan, mantık 6,9 puan, diğer bütün görevler 0,7 puan. Son çubuk neredeyse sıfırdır. Altta sayıların 110 makaledeki 1.218 karşılaştırmanın ortalaması olduğu yazar.](assets/ara-adimlarin-kazanci.svg "Şekil 2 — Kazanç var, ama her yerde değil")

Şekil 2, "ara adımlar işe yaramıyor" demiyor; matematikte ve sembolik işlemde kazanç gerçek ve büyük. İlk üç türün ortak yanı, bir adımda bulunan ara sonucun sonraki adımda gerekmesi. Model adımı yazınca o sonuç bağlama girer ve sonraki token'lar ona bakarak üretilir. 15\. makalede bunun küçük bir hâlini görmüştük: GPT-3.5'e sayıyı önce virgüllü biçimde tekrar ettirmek, tokenizer'ın kesim yerinden kaybedilen doğruluğun neredeyse tamamını geri getiriyordu. Taşınacak ara sonuç yoksa kazanç da yok.

Yazarların 20 veri kümesi ve 14 modelle yaptığı kendi ölçümü de aynı ayrımı verdi. MMLU'daki kazancın yarıdan çoğu, sorusunda ya da cevabında eşittir işareti geçen sorulardan geliyordu; o sorular kümenin yalnız onda biriydi. Bundan pratik bir ölçü çıkıyor: işin içinde yapılacak bir hesap varsa adım yazdır. Özet yazdırmak ya da metin düzeltmek bu çalışmada ayrıca ölçülmedi; orada kazanç bekliyorsan kendi sorularında göster.

Akıl yürütmek üzere eğitilmiş modeller adımları istenmeden de yazıyor. 2025'te böyle üç modelde ayrıca "adım adım düşün" demek ikisinde yaklaşık 3 puan kazandırdı, birinde 3 puan kaybettirdi ve cevap süresini %20 ile %80 arasında uzattı.

## İnsan neden kötü bir istem mühendisi

J.D. Zamfirescu-Pereira ve arkadaşlarının CHI 2023'te sunduğu araştırma, yapay zekâ uzmanı olmayan on kişiye bir istem tasarım aracı verdi ve bir sohbet botunu iyileştirmelerini istedi. Araç, istemleri sistematik olarak denemeye ve karşılaştırmaya izin verecek biçimde tasarlanmıştı.

Katılımcılar bu imkânı kullanmadı. Bir değişiklik yapıp tek bir örnekte denediler; sonuç iyiyse kuralı benimsediler, kötüyse başka bir şey denediler.

Araştırmacılar iki engel buldu. Birincisi **insandan insana talimat alışkanlığı**: katılımcılar modelden, bir insanın anlayacağı gibi anlamasını bekliyordu. İkincisi **tek gözlemden genelleme**: bir değişikliğin bir seferlik başarısı ya da başarısızlığı genel bir kurala dönüşüyordu.

Halk bilgisinin bir bölümü büyük olasılıkla bu ikisinin birleşmesinden doğuyor. Kibarlık, unvan, bahşiş ve tehdit insanda işe yarayan şeyler. Modelde de yarayacağını düşünen biri bunlardan birini dener, bir iyi cevap görür ve kuralı bulduğunu sanır. Kimse yalan söylemiyor; Şekil 1'deki tek noktayı gören, onu dağılımın kendisi sanıyor.

## Aramanın sezgiyi yenmesi

İyi istem ölçülerek seçiliyorsa, aday üretip ölçme işi makineye de yaptırılabilir. Yongchao Zhou ve arkadaşlarının ICLR 2023'te sunduğu çalışma bunu yaptı: bir dil modeline, örnek girdi-çıktı çiftlerine bakarak aday talimatlar ürettirdiler, her adayı cevabı bilinen sorularda puanladılar ve en iyisini seçtiler. Bir görev kümesinde 24 görevin 24'ünde, daha zor bir kümede 21 görevin 17'sinde bulunan talimat insan eliyle yazılmışı yakaladı ya da geçti. Arama, cevabı bilinen soruları gereksiz kılmıyor; onları insan yerine makineye puanlatıyor.

Bunu insan sezgisinin yenilgisi diye okumak kolay, ama aynı çalışmanın ünlü bir cümleyle yaptığı deney daha karışık bir şey gösteriyor. Takeshi Kojima ve arkadaşları NeurIPS 2022'de isteme yalnız "adım adım düşünelim" cümlesini eklemişti. Arama, "doğru cevaba ulaştığımızdan emin olmak için bunu adım adım çözelim" anlamına gelen daha uzun bir cümle buldu. İki matematik kümesinde doğruluk şöyle değişti:

| | Cümle eklenmeden | İnsanın cümlesi | Aramanın cümlesi |
|---|---|---|---|
| MultiArith (600 soru) | 17,7 | 78,7 | 82,0 |
| GSM8K (1.319 soru) | 10,4 | 40,7 | 43,0 |

Asıl sıçramayı insanın cümlesi getirdi. Arama da sıfırdan başlamadı: o cümleyle üretilmiş doğru çözümlerden yola çıktı ve üstüne birkaç puan koydu. O birkaç puan da kesin değil: 600 soruda 3,3 puan 20 soru eder. Makale kaç sorunun cevabının iyiye, kaçının kötüye döndüğünü vermediği için bu farkın şanstan büyük olup olmadığı tablodan okunamıyor.

Başka bir modelde sıra tersine döndü. Google'ın PaLM 2-L modeliyle GSM8K'da insanın cümlesi 71,8, aramanın cümlesi 58,8 aldı. O modelde yapılan yeni bir arama ise 80,2 veren başka bir cümle buldu: "Derin bir nefes al ve bu problemi adım adım çöz." Girişteki tavsiye buradan geliyor. Bir modelin bir matematik kümesinde ölçülerek bulunmuş bir cümle, koşulu düşünce herkese verilen bir öğüde dönüştü.

İyi cümleyi insan da makine de önerebilir. Hangisinin iyi olduğunu ikisinde de ölçüm söyler ve cevap o model için geçerlidir.

## Geriye kalan disiplin

**Bir küme kur.** Cevabı bilinen birkaç düzine örnek, açık bozulmaları ve büyük farkları gösterir. Birkaç puanlık fark için yüzlerce soru gerekir. Tek örnek bir hatanın varlığını gösterebilir, iki istemden hangisinin daha iyi olduğunu gösteremez.

**Biçimi de değiştir, ama yan yana.** İki istemi aynı sorularla ve aynı yazılış değişiklikleriyle çalıştır, sonra biçim biçim karşılaştır. Eski istem üç yazılışta 62, 70 ve 80, yenisi aynı yazılışlarda 65, 73 ve 83 alsın. Aralıklar neredeyse üst üste biner ve topluca bakınca fark görünmez; oysa yeni istem üçünde de 3 puan önde. Yazılış ikisini birlikte aşağı yukarı taşıdığı için fark ancak eşleştirince ortaya çıkıyor. Yeni istem bir yazılışta önde, ötekinde gerideyse fark yazılıştan gelmiş olabilir. O zaman farkın olmadığını göstermiş olmazsın, yalnız gösterememiş olursun.

**Farkın büyüklüğünü kümeye göre oku.** Girişteki ölçüme dön. 50 soruda bir soru 2 puandır, 4 puanlık fark iki soru demektir. Cevabı değişen yalnız iki soru olduğunu ve ikisinin de kaba istemin lehine döndüğünü düşün. Tonun hiç etkisi olmasaydı her biri iki yana da eşit olasılıkla dönebilirdi. İki kez yazı tura atan biri ise yarı yarıya olasılıkla iki kez aynı yüzü görür. Şansın bu kadar kolay ürettiği bir fark, kural kurmaya yetmez. Araştırmacılar her soruyu on kez sormuştu; tekrar, modelin çekilişini ortalar ama iki soruluk farkı iki soruluk bırakır. 2026'da GPT-4o'yu 570 soruyla ölçtüklerinde fark 0,2 puanda kaldı. Eski 50 soruyu yeniden sorduklarında da 0,4 puan çıktı; sorular değişmediği için bunu soru seçimi açıklamaz, ilk sonuç aynı adlı modelde yinelenmedi.

Bu ölçünün biçimsel kurulumunu — anlamlı fark, örneklem büyüklüğü, güven aralığı — 101\. makalede yapacağız.

**Model değişince baştan ölç.** Biçim tercihleri de, örnek sıraları da, aramanın bulduğu cümle de başka modele güvenle taşınmadı. Sağlayıcı modeli güncellediğinde elindeki ölçüm eski modele aittir; aynı kümeyi yeniden çalıştır. Bu yazıdaki sayılar da ölçüldükleri modellere ve tarihlere ait.

Bir kez kullanacağın ve sonucunu okuyunca doğru olup olmadığını görebildiğin bir istemde bunların hiçbiri gerekmez; cevabı beğenmezsen düzeltirsin. İstem yüzlerce kez, sen bakmadan çalışacaksa gerekir. O zaman gördüğün tek iyi cevap, görmediklerin hakkında pek az şey söyler.

### Sırada ne var

İsteme birkaç çözülmüş örnek koyduğunda modelin ağırlıklarında hiçbir şey değişmiyor; tek bir gradyan bile hesaplanmıyor. Yine de model o örneklerden görevi anlamış gibi davranıyor ve sıralarını bile önemsiyor. Ağırlıklar sabitken "öğrenme" görüntüsü veren şey nedir?

## Kaynakça

- Dobariya, O. & Kumar, A. (2025). *Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy*. arXiv:2510.04950. [Bağlantı](https://arxiv.org/abs/2510.04950)
- Sclar, M., Choi, Y., Tsvetkov, Y. & Suhr, A. (2024). *Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design or: How I learned to start worrying about prompt formatting*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=RIu5lyNXjT)
- Lu, Y., Bartolo, M., Moore, A., Riedel, S. & Stenetorp, P. (2022). *Fantastically Ordered Prompts and Where to Find Them: Overcoming Few-Shot Prompt Order Sensitivity*. ACL 2022, s. 8086–8098. [Bağlantı](https://aclanthology.org/2022.acl-long.556/)
- Zheng, M., Pei, J., Logeswaran, L., Lee, M. & Jurgens, D. (2024). *When "A Helpful Assistant" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models*. Findings of EMNLP 2024, s. 15126–15154. [Bağlantı](https://aclanthology.org/2024.findings-emnlp.888/)
- Basil, S., Shapiro, I., Shapiro, D., Mollick, E., Mollick, L. & Meincke, L. (2025). *Prompting Science Report 4: Playing Pretend: Expert Personas Don't Improve Factual Accuracy*. arXiv:2512.05858. [Bağlantı](https://arxiv.org/abs/2512.05858)
- Yin, Z., Wang, H., Horio, K., Kawahara, D. & Sekine, S. (2024). *Should We Respect LLMs? A Cross-Lingual Study on the Influence of Prompt Politeness on LLM Performance*. SICon 2024 çalıştayı, s. 9–35. [Bağlantı](https://aclanthology.org/2024.sicon-1.2/)
- Dobariya, O. & Kumar, A. (2026). *Mind Your Tone: Does Tone Alter LLM Performance?*. arXiv:2605.29027. [Bağlantı](https://arxiv.org/abs/2605.29027)
- Li, C., Wang, J., Zhang, Y. ve ark. (2023). *Large Language Models Understand and Can be Enhanced by Emotional Stimuli*. arXiv:2307.11760. [Bağlantı](https://arxiv.org/abs/2307.11760)
- Meincke, L., Mollick, E., Mollick, L. & Shapiro, D. (2025). *Prompting Science Report 3: I'll pay you or I'll kill you — but will you care?*. arXiv:2508.00614. [Bağlantı](https://arxiv.org/abs/2508.00614)
- Yang, C., Shi, Y., Ma, Q., Liu, M. X., Kästner, C. & Wu, T. (2025). *What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts*. arXiv:2505.13360. [Bağlantı](https://arxiv.org/abs/2505.13360)
- Kojima, T., Gu, S. S., Reid, M., Matsuo, Y. & Iwasawa, Y. (2022). *Large Language Models are Zero-Shot Reasoners*. NeurIPS 2022, s. 22199–22213. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/8bb0d291acd4acf06ef112099c16f326-Abstract-Conference.html)
- Sprague, Z., Yin, F., Rodriguez, J. D. ve ark. (2025). *To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/ead542f13a38179d1b55b88610f959a1-Abstract-Conference.html)
- Meincke, L., Mollick, E., Mollick, L. & Shapiro, D. (2025). *Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting*. arXiv:2506.07142. [Bağlantı](https://arxiv.org/abs/2506.07142)
- Zamfirescu-Pereira, J. D., Wong, R. Y., Hartmann, B. & Yang, Q. (2023). *Why Johnny Can't Prompt: How Non-AI Experts Try (and Fail) to Design LLM Prompts*. CHI 2023. [Bağlantı](https://dl.acm.org/doi/10.1145/3544548.3581388)
- Zhou, Y., Muresanu, A. I., Han, Z., Paster, K., Pitis, S., Chan, H. & Ba, J. (2023). *Large Language Models Are Human-Level Prompt Engineers*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=92gvk82DE-)
- Yang, C., Wang, X., Lu, Y., Liu, H., Le, Q. V., Zhou, D. & Chen, X. (2024). *Large Language Models as Optimizers*. ICLR 2024. [Bağlantı](https://arxiv.org/abs/2309.03409)
