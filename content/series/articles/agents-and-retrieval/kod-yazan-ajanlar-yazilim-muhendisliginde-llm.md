---
article_id: article_7c2f0a4e-9b1d-4e63-8f5a-2d1c6e8b3a55
title: "Kod Yazan Ajanlar: Yazılım Mühendisliğinde LLM"
slug: kod-yazan-ajanlar-yazilim-muhendisliginde-llm
category: agents-and-retrieval
level: intermediate
reading_order: 55
summary: "Bir kod ajanı “düzelttim” diyor ve testler geçiyor: hatanın gittiğinden ne kadar emin olabiliriz? Ajanların gerçek depolarda nasıl sınandığını, iki farklı çalışma düzenini ve testin neleri göremediğini gerçek bir hata üzerinden gösterir."
tags:
  - kod-ajani
  - swe-bench
  - yama-ve-test
  - ajansiz-hat
  - yazilim-muhendisligi
content_hash: sha256:0690bedcf7dd715030af69305f0b24aefd4df0cd768b3db7dd419fe8c694d5a6
classification_version: 1
classification_batch: 13
revised_at: "2026-12-24"
revision_note: "Düzeldi: güçlü modelde döngünün öne geçtiği iddiası; yüzde 3,97'nin anlamı; Lite ve Verified'ın kuruluş nedeni. Yüzde 0,55 karşılaştırması çıktı, deneyimlilerdeki yavaşlama güncellendi."
---
## Depo bir dünyadır

Bir ajan kodundaki bir hatayı düzeltiyor, testleri çalıştırıyor ve "düzelttim" diyor. Testler gerçekten geçiyor. Hatanın gittiğinden ne kadar emin olabilirsin? Büyük dil modelleri (LLM) kod yazdığında elimizdeki en iyi hakem testtir; bu yazı o hakemin neyi gördüğünü ve neyi göremediğini izliyor.

Kod yazan ajanın dünyası bir ekran değil, bir **depo** (repository): bir projenin bütün dosyaları ve o dosyalarda yapılmış her değişikliğin kaydı. Gözlemi bir ekran görüntüsü değil, bir test çıktısı; eylemi bir tıklama değil, bir düzenleme. Testin kendisi de koddur. Bir **birim test** (unit test), bir işlevi bilinen bir girdiyle çağırıp beklenen sonucun çıkıp çıkmadığına bakan kısa programdır. Alandaki ad **yazılım mühendisliği ajanı** (software engineering agent); burada kısaca kod ajanı diyeceğiz.

İş üç sözcükle tanımlanıyor. Bir **sorun kaydı** (issue), bir deponun kullanıcısının yazdığı hata bildirimi ya da istektir: "şu işlev şu girdide çöküyor." Bir **çekme isteği** (pull request), o kaydı kapatmak için depoya önerilen değişikliktir. Değişikliğin kendisi bir **yama** (patch): hangi dosyanın hangi satırlarının silinip yerine ne yazılacağını söyleyen metin. Kod ajanının görevi bu üçlüyle tanımlanır: sorun kaydı ve depo girer, yama çıkar; yamanın işe yarayıp yaramadığına testler karar verir.

## Ölçüt: gerçek depolar, gerçek sorun kayıtları

Kod ajanını ölçmek için, düzeltmesi zaten bilinen gerçek hatalar gerekir. Alanın yaygın ölçütü SWE-bench bunları geçmişten topluyor (Jimenez, Yang ve ark., 2024). Çıkış noktası, on iki popüler Python deposundan yaklaşık 90.000 çekme isteği. İki süzgeç var: istek bir sorun kaydını kapatmış olmalı ve deponun test dosyalarını değiştirmiş olmalı, yani insan düzeltmeyle birlikte onu sınayan bir test de yazmış olmalı. Sonra testler yamadan önce ve sonra çalıştırılıyor; en az bir test **başarısızdan geçere dönmüyorsa** (fail-to-pass) görev atılıyor. 90.000 istekten 2.294 görev kaldı.

Ajan sorun kaydının metnini ve deponun tamamını alıyor; ortalama kayıt 195 kelime, ortalama depo 3.010 dosya ve 438 bin satır. Ürettiği yama depoya uygulanıyor ve asıl düzeltmeyle birlikte değişmiş test dosyaları çalıştırılıyor: hem yeni testler hem o dosyalardaki eski testler. Hepsi geçerse görev **çözülmüş** sayılıyor. Deponun geri kalan testlerine bakılmıyor; sonradan bakan bir çalışma, "çözüldü" sayılan yamaların yaklaşık yüzde 8'inin orada kaldığını buldu (Wang ve ark., 2026). Yeni testler ajandan gizleniyor. Eski testleri ise ajan görebiliyor ve çalıştırabiliyor.

İnsanın yazdığı çözüme **altın yama** (gold patch) deniyor. Altın yama ortalama 32,8 satır, 1,7 dosya ve 3 işlev değiştiriyor; görev başına ortalama 9,1 test başarısızdan geçere dönüyor. Bu ortalama yanıltıcı, çünkü birkaç görevde yüzlerce yeni test var. Ortancadaki görevde hatanın düzelip düzelmediğini soran yeni test bir tane; yanında bozulan bir şey var mı diye bakan 51 eski test çalışıyor.

İlk sayılar 2023'ten ve çok düşük. Depo 21\. makaledeki pencereye sığmadığı için önce 42\. makaledeki sözcük eşleşmesiyle, BM25 ile, dosyalar getiriliyor, sonra modelden yama isteniyor. O günün en iyi modeli Claude 2 görevlerin yüzde 1,96'sını çözüyor. Suç getirmede mi? Bunu ayırmak için altın yamanın değiştirdiği dosyalar modele elden veriliyor ve oran yüzde 4,8'e çıkıyor: yaklaşık iki buçuk kat, ama 100 görevin 95'i hâlâ çözülmemiş. Doğru dosyayı bulmak gerekiyor ama yetmiyor. Kalan işte dosyanın içinde doğru yeri seçmek ve işleyen bir değişiklik yazmak var; üstelik bu düzende yamaların üçte birinden çoğu biçimi bozuk olduğu için depoya hiç uygulanamamış.

Getirilen metni çoğaltmak da çare olmuyor. Bütçe 13 bin token'dan 50 bine çıkınca BM25 doğru dosyaların hepsini görevlerin yüzde 26'sı yerine 46'sında getiriyor, ama çözülen görev yüzde 1,96'dan 1,22'ye düşüyor. Fazladan gelen dosyalar modelin işini zorlaştırıyor.

İki alt kümenin adı aşağıda sık geçecek. Lite, denemeyi ucuzlatmak için seçilmiş 300 görev. Verified ise yazılımcıların tek tek denetleyip ayırdığı 500 görev.

## Döngü mü, hat mı

Yamayı üretmenin iki düzeni var ve aralarındaki fark, sıradaki adımı kimin seçtiği. Şekil 1 ikisini yan yana koyuyor.

![İki panelli şema. Sol panelin başlığı ajan, sıradaki adımı model seçer. Ortadaki kutuda model, şimdi ne yapayım yazar. Çevresinde altı eylem kutusu vardır: ara, dosya aç, düzenle, betik yaz, çalıştır, gönder. İlk beşi modele iki yönlü okla bağlıdır, gönder kutusuna tek yönlü ok gider. Altında her eylemin çıktısı modele döner, gönderince ya da bütçe bitince durur yazar. Sağ panelin başlığı hat, sıra baştan yazılıdır. Yukarıdan aşağıya tek yönlü oklarla: yer bul (dosya, sınıf ve işlev, satır), onar (kırk aday yama), ele (önce eski testler, sonra yazılan test), seç (kalanlar arasında çoğunluk oyu), gönder. Altında geri dönüş yok yazar.](assets/dongu-ve-hat.svg "Şekil 1 — Aynı görev, iki düzen: döngü ve hat")

Solda 48\. makaledeki ajan var, adı SWE-agent. Her turda pencereye bakıp bir komut seçiyor: dosya ara, satıra git, düzenle, çalıştır, gönder. Komutun çıktısı pencereye ekleniyor ve model yeniden seçiyor. Test kaldıysa aramaya dönebilir, başka bir dosya açabilir ya da düzenlemesini geri alabilir.

Bu adımlardan biri özellikle işe yarıyor: **hata yeniden üretimi** (bug reproduction), yani sorun kaydındaki çökmeyi kendi yazdığı küçük bir programla, bir betikle, tetiklemek; sonra düzeltip betiği yeniden çalıştırmak. Bu, 9\. makaledeki yeniden üretmeyle aynı sözcük; orada bir çalışmanın bağımsız tekrarıydı, burada bir hatanın istenerek tetiklenmesi. Betiğin çıktısı modelin dışından gelen gerçek bir gözlem. Ama soruyu soran yine ajan: kaydı yanlış anladıysa betiği de yanlış soruyu sorar ve "düzeldi" cevabını alır.

Modelin çevresindeki programa **iskele** (scaffold) deniyor: hangi araçlar var, istem ne diyor, kaç tur dönülüyor. Bir kod ajanının puanı her zaman model ile iskelenin ortak puanıdır. OpenHands adlı açık platformun iskelesi iki kararla ayrılıyor: eylem hazır bir komut listesinden seçilmiyor, model doğrudan kabuk komutu ya da Python kodu yazıyor; her görev de ayrı bir **kapta** (container), içinde yapılanın dışarıya dokunmadığı kurulu bir çalışma ortamında yürüyor. Ajan yanlışlıkla dosya silerse silinen, kabın içindeki kopya oluyor. AutoCodeRover'ın aramaları ise metne değil programın yapısına bakıyor: şu sınıfı bul, şu dosyadaki şu yöntemi getir.

Sağdaki düzeni kuranlar, bu seçme özgürlüğü gerçekten gerekli mi diye sordu (Xia ve ark., 2025). Agentless adını verdikleri **ajansız hatta** (agentless pipeline) model hiçbir turda "şimdi ne yapayım" demiyor; sırayı insan baştan koda yazmış. İlk aşama **hata yerini bulma** (fault localization). Lite kümesindeki kayıtların yarısı hangi dosyaya bakılacağına dair hiçbir ipucu vermiyor, düzeltilecek satır ise onda birinden azında yazılı. Bu yüzden hat daralarak ilerliyor: önce deponun dosya ağacı modele gösterilip şüpheli dosyalar isteniyor, sonra o dosyaların sınıf ve işlev başlıkları gösterilip şüpheli parçalar, en son satırlar seçiliyor. İkinci aşamada seçilen yerler için kırk aday yama örnekleniyor.

Üçüncü aşama eleme. Model sorun kaydından kırk aday test de yazıyor; bunlardan hatayı bugünkü kodda gerçekten gösterenler ayrılıyor ve en sık yazılan tek test seçiliyor. Yamalar önce deponun eski testleriyle, yani **gerileme testleriyle** (regression tests), sonra bu yeni testle eleniyor. Geçen yama kalmazsa bir önceki elemenin sonucuna dönülüyor. Kalanlar arasında da 36\. makaledeki çoğunluk oyu karar veriyor.

Karar vermeyen bir düzen nasıl olup da iyi sonuç alıyor? Cevap, aynı modelin (GPT-4o) aynı kırk adayı üzerinde adım adım ölçülmüş. 300 görevin 126'sında adayların en az biri doğru sayılıyor. Yalnız çoğunluk oyuyla bunların 77'si seçilebiliyor. Eski testlerle eleyince 81, yazılan test de eklenince 96. Hattın kozu çok aday üretip testle elemek. Kalan 30 görevde ise testi geçecek yama üretilmiş ama seçilememiş: orada eksik olan üretim değil, hakem.

96 görev, 300'ün yüzde 32'si; o günün açık kaynaklı düzenleri içinde en yükseği, görev başına 0,70 dolara. Şekil 2 bu puanı o günkü başka düzenlerin yanına, maliyetiyle birlikte koyuyor.

![Dağılım şeması; yatay eksen görev başına ortalama maliyet, dolar; dikey eksen çözülen görev yüzdesi. On nokta harfle işaretlidir, adları ve sayıları sağdaki sütundadır: A Agentless GPT-4o 32,0 ve 0,70 dolar, vurgulu; B Moatless Claude 3.5 Sonnet 26,7 ve 0,17; C OpenHands Claude 3.5 Sonnet 26,7 ve 1,14; D SWE-agent Claude 3.5 Sonnet 23,0 ve 1,62; E AutoCodeRover GPT-4 19,0 ve 0,45; F SWE-agent GPT-4 18,0 ve 2,51; G CodeR GPT-4 28,3 ve 3,34; H tek getirme GPT-4 2,7 ve 0,13; I SIMA GPT-4o 27,7 ve 0,82; J SpecRover GPT-4o ve Claude 3.5 Sonnet 31,0 ve 0,65. Altında değerlerin Agentless makalesinden alındığı, tablodaki 13 maliyetli düzenin 10'unun çizildiği ve sol üst köşenin iyi olduğu yazılıdır.](assets/cozulen-gorev-ve-maliyet.svg "Şekil 2 — Çözülen görev yüzdesi, maliyetin yanına yazılınca")

Hat 0,70 dolara 32 puan alıyor; hemen yanındaki J noktası, bir çoklu ajan düzeni, 0,65 dolara 31. Yani ucuz ve iyi olmak hatta özgü değil. Öte yandan G noktası 28,3 puan için 3,34 dolar harcıyor. 51\. makaledeki kural burada da geçerli: puan, maliyetin yanına yazılmadan okunmaz. Maliyetin nasıl hesaplandığı da önemli. SWE-agent'ın kendi makalesi 1,67 dolar yazıyor, ama bu yalnız çözdüğü görevlerin ortalaması; çözemedikleri de sayılınca F noktasındaki 2,51 dolar çıkıyor. Başarısız koşular uzun sürüyor ve onların parasını da sen ödüyorsun.

Hangisi daha iyi peki, döngü mü hat mı? GPT-4o ile Lite'ta hat 32,0, OpenHands'in döngüsü 22,0 (Yang ve ark., 2025, SWE-smith). Daha güçlü Claude 3.5 Sonnet ile fark kapanıyor: 40,7'ye 41,7. Aynı iki düzen Verified'da 500 görevin 254'ünü ve 265'ini çözüyor. Döngü burada önde görünse de bu 11 görevlik fark şansla açıklanabilecek kadar küçük: görev görev karşılaştırınca 61 görevi yalnız döngü, 50 görevi yalnız hat çözmüş; iki düzen eşit olsaydı da her üç denemenin birinde bu kadar ya da daha büyük bir fark çıkardı (kendi hesabımız). Üstelik iki ölçüm arasında yalnız model değişmedi, OpenHands'in iskelesi de yenilendi. Eldeki veriden "güçlü modelde döngü kazanır" kuralı çıkmıyor.

Çıkan şey şu: aday sayısı, düzenin adından daha çok şey açıklayabiliyor. Hat için eğitilmiş bir açık modelde tek yama ve tek testle Verified puanı 48,0; kırk yama ve kırk testle 60,4 (Yang ve ark., 2025, Kimi-Dev). Tek denemelik döngü ile kırk adaylı hattı yan yana yazan bir tablo, iki düzeni değil iki bütçeyi karşılaştırıyor olabilir.

Seçimi işin kendisi belirler. Hattaki planı bir mühendis yazmıştır; işin adımları her görevde aynıysa bu plan hem ucuz hem öngörülebilirdir. Görev, planda olmayan bir adım istediğinde (önce bir ayar dosyasını düzeltmek, bir hata iletisinin peşinden başka bir modüle geçmek gibi) hattın dönecek yeri yoktur, döngünün vardır.

İkisinin arasında bir de 52\. makaledeki ağaç araması var: aynı durumdan birkaç eylem denenir, ayrı bir model her dalı puanlar, umut vermeyen dal terk edilir. Kodda geri dönmek kolay, çünkü değişiklikleri kaydedip geri alan bir araç, git, zaten elde. Bu düzen GPT-4o ile Lite'ta 25,7'yi 31,0'a çıkarıyor (Antoniades ve ark., 2025). Aynı 300 görevin faturası ise 41 dolardan 576 dolara, 14 katına çıkıyor.

## Test ne zaman doğrulayıcıdır

Şimdi baştaki soru. Yama testleri geçti; hata gitti mi?

Bu soru dil modellerinden eski. GenProg adlı 2012 tarihli bir yöntem programda rastgele değişiklikler deniyor, bütün testleri geçen değişikliği onarım sayıyordu. Üç yıl sonra bir ekip bu tür sistemlerin bildirdiği yamaları tek tek inceledi ve iki kavramı ayırdı (Qi ve ark., 2015). **Makul yama** (plausible patch), eldeki testlerin hepsinde doğru çıktı veren yamadır; **doğru yama** ise hatayı gerçekten gideren. GenProg'un bildirdiği 414 yamanın yalnızca 110'u makul çıktı, çünkü asıl sınama betiklerinin bir bölümü programın çıktısına bakmıyor, yalnız hatasız kapanıp kapanmadığını soruyordu. Makul 110 yamanın 104'ü de programın yaptığı bir işi silen tek bir değişikliğe denkti: çöken satırı kaldırırsan çökmez, test de geçer. Yazarlar 105 hatanın yalnız 2'sinde doğru yama bulabildi.

Testin tanımladığı şey davranışın bir örneklemi; örneklemi karşılayan yama, davranışı karşılamak zorunda değil. Bugünkü kod ajanında bunun nasıl göründüğünü gerçek bir kayıtta izleyelim.

Çizim kütüphanesi matplotlib'de bir kullanıcı şunu bildiriyor: `pcolormesh` işlevine bir tablo ve yanında "şu hücreleri boş say" diyen kendi listesini veriyorum, işlev benim listemin üstüne yazıyor; liste salt okunursa program çöküyor. İnsanın düzeltmesi iki yere `copy=True` eklemek, yani listeyi her zaman kopyalayıp kopya üzerinde çalışmak. SWE-agent'ın GPT-4 ile yazdığı yama ise şu koşulu ekliyor: liste salt okunursa kopyala. Düzeltmeyle gelen gizli test, işlevi iki kez salt okunur listeyle çağırıyor ve hiçbir sonucu denetlemiyor; çökmezse geçiyor.

> **Kendini yokla:** Ajanın yaması bu testi geçiyor. Kullanıcının şikâyeti bitti mi?

Bitmedi. Şikâyet "listeme yazıyorsun"du, test yalnız "çöküyor mu" diye sordu. Aynı mantığın birkaç satırlık eşini yazıp çalıştırdık. Tablo iki hücreli, ikincisi geçersiz; kullanıcının listesi de "ikisi de dolu" diyor:

| Sürüm | Salt okunur liste (gizli testin sorduğu) | Sıradan liste (kimsenin sormadığı) |
|---|---|---|
| Hatalı kod | çöküyor | kullanıcının listesi değişiyor |
| Ajanın yaması | geçiyor | kullanıcının listesi yine değişiyor |
| İnsanın yaması | geçiyor | liste olduğu gibi kalıyor |

Ajanın yaması makul ama yarım. Çökme, hatanın görünen tek belirtisiydi. O gitti, altındaki hata sessizce sürüyor.

Bu ne kadar sık oluyor? Verified'da üç ajanın testi geçen yamaları fazladan üretilmiş testlerle altın yamaya karşı sınanınca kabaca dokuzda birinin yanlış olduğu kestirildi (Wang ve ark., 2026). Daha eski bir inceleme SWE-agent'ın GPT-4 ile testleri geçen 251 yamasını elle sınıflandırmıştı (Aleithan ve ark., 2024); Şekil 3 onun dökümü.

![İki panelli şema. Üstte SWE-agent ve GPT-4'ün testleri geçen 251 yaması üç parçalı yatay bir çubuktur: doğru 91, altında 76 farklı ve 15 daha kapsamlı yazar, vurgulu; çözüm sızıntısı 82, altında çözüm sorun kaydında yazılı yazar; zayıf test 78, altında 32 yanlış, 37 eksik ve 9 başka dosya yazar. Altta aynı ajanın puanı, 2.294 görevin yüzdesi olarak iki çubukla verilir: testleri geçen 286 yama sayılınca 12,47; yalnız doğru bulunan 91 yama sayılınca 3,97. En altta sınıflandırmanın kaynağın elle incelemesi olduğu ve 286 yamanın 35'inin incelenmediği yazılıdır.](assets/testi-gecen-yama-nereye-gidiyor.svg "Şekil 3 — Testleri geçen yama nereye gidiyor")

Yalnız doğru bulunan 91 yama sayılsa ajanın puanı yüzde 12,47'den 3,97'ye inerdi. Yazarlar 78 yamayı yanlış, eksik ya da başka dosyaya dokunduğu için kusurlu saymış. Bu payı kesin bilgi diye okuma: sınıflandırma, yamayı altın yamayla gözle karşılaştırmaya dayanıyor ve "yanlış düzeltme" diye gösterilen Django örneğini çalıştırdığımızda altın yamayla aynı sonucu verdi. Farklı görünen yama yanlış olmak zorunda değil.

82 yama ise başka bir soruna işaret ediyor. Çözüm, sorun kaydında ya da altındaki yorumlarda zaten yazılıydı. Buna **çözüm sızıntısı** (solution leakage) deniyor: cevabı sorunun içinde duran bir sınav. Ajanın onu gerçekten kullanıp kullanmadığını bilmiyoruz, ama puanı şişirdiğini gösteren bir iz var. Lite'ta bütün kayıtların yaklaşık yedide birinde çözüm yazılı; aynı ajanın Lite'ta çözdüğü görevlerin ise üçte birinde. Cevabı yazılı görevler daha kolay çözülüyor.

Test ters yönde de yanılıyor: istenmemiş bir ayrıntıyı dayatıp doğru yamayı geri çevirebiliyor. Verified'daki bir pylint görevinde testler, sorun kaydında adı hiç geçmeyen `get_annotation` işlevini ismiyle çağırıyor. Aynı davranışı başka adlı bir işlevle kuran yama kalıyor. Verified zaten bu tür görevleri ayıklamak için kurulmuştu: 93 geliştirici, denetledikleri 1.699 kaydın yüzde 38'ini eksik yazılmış, yüzde 61'inin testlerini geçerli bir çözümü haksız yere bırakabilir buldu. Yine de hepsi ayıklanamadı. İki hata puanı ters yönlere iter: yanlış yamayı geçiren test puanı şişirir, doğruyu geri çeviren düşürür.

Cevap kayıtta yazmasa da modelin eğitim verisinde duruyor olabilir; buna **kirlilik** (contamination) deniyor. Bu depolar ve düzeltmeleri herkese açık. OpenAI 2026 başında sınadığı ileri modellerin hepsinin, kimi görevlerin altın yamasını ya da kayıt metnini ezberden yazabildiğini bildirdi ve Verified puanı yayımlamayı bıraktı. Verified artık ileri modelleri birbirinden de pek ayırmıyor: Eylül 2025'te bir laboratuvarın kendi modeli için bildirdiği puan yüzde 77,2 idi, bağımsız bir izleme tablosunda Eylül 2026'nın en yükseği yüzde 97. Kirliliğe karşı bir yol, soruları yayın tarihiyle etiketleyip modeli yalnız kendi bilgi kesim tarihinden sonra çıkanlarla ölçmek. LiveCodeBench bunu kısa yarışma sorularında yapıyor; üç modelin puanı bir sitenin yeni sorularında düşüyor, öteki sitede düşmüyor (Jain ve ark., 2025).

Daha çok test yazmak yardım eder mi? Kod üretiminin yaygın 164 soruluk bir ölçütünde soru başına ortalama 9,6 test vardı. Testler seksen katına çıkarılınca modellerin geçme oranı, başlangıç değerinin en çok yüzde 19,3'ü kadar düştü ve iki açık model ChatGPT'nin önüne geçti (Liu ve ark., 2023). Demek ki zayıf test yalnız puanı değil, sırayı da bozuyor. Öte yandan testi modele yazdırmak hakemi sağlamlaştırmıyor: hattın modeli hatayı gösteren 213 test yazabildi, bunların yalnız 94'ü altın yamayı kabul etti. Yarısından çoğu doğru düzeltmeyi reddeden bu testler yine de 81 görevi 96'ya çıkardı. Sağlam test yanlış adayları eliyor; bozuk test bütün adayları geri çevirirse hat onu yok sayıp eski testlerin sonucuna dönüyor, böylece zararı azalıyor.

Aynı işi 35\. makaledeki gibi eğitilmiş bir doğrulayıcı da yapabilir: ajanın izini okuyup başarı olasılığı veren bir model. R2E-Gym'de ajan tek denemede Verified'ın yüzde 34,4'ünü çözüyor. 26 aday üretip en iyisini iz okuyan modele seçtirince yaklaşık 43; modelin yazdığı testlerle ve eski testlerle birlikte seçtirince 51,0. İki hakem farklı yerde yanıldığı için birbirini tamamlıyor: yazılan testlerin çoğu doğru yamayı yanlıştan ayırmıyor (kimini ikisi de geçiyor, kiminde ikisi de kalıyor), iz okuyan model ise ajanın izde yazdığı gerekçelere kanabiliyor.

## Döngüyü ağırlıklara yazmak: kod için

52\. makalenin sonunda döngünün ağırlıklara yazılabildiğini görmüştük: ajanın başarılı izleri toplanır, model onlarla ince ayarlanır. Kod buna elverişli bir alan, çünkü hangi izin başarılı olduğunu insan değil test söylüyor.

SWE-Gym bunu 11 depodan 2.438 gerçek görevle yapıyor; her görevin kurulu bir kabı ve testleri var. Güçlü bir modelin yalnızca 491 başarılı iziyle ince ayarlanan 32 milyarlık açık model Lite'ta 3,0'dan 15,3'e, Verified'da 7,0'dan 20,6'ya çıkıyor.

Gerçek görev toplamak ise pahalı: her görev kendi kurulu ortamını ister ve elli bin görev 50 ile 150 terabayt yer tutar. SWE-smith sırayı tersine çeviriyor. Depo başına tek ortam kuruyor, çalışan koda hata yerleştiriyor ve en az bir testi kıran her değişikliği görev sayıyor. Hatayı üretmenin birkaç yolu var: bir işlevi modele bozdurmak, işlevi açıklamasından yeniden yazdırmak, bir koşulu ya da işleci kuralla değiştirmek, geçmiş bir çekme isteğini geri almak. Eşit sayıda izle eğitilen küçük bir modelde son üçü birbirine yakın sonuç veriyor (8,6 ile 9,2 arası), modele bozdurulan işlevler daha az öğretiyor (5,7). Böylece 128 depodan 50 bin görev çıkıyor ve 5.016 başarılı izle ince ayarlanan 32 milyarlık model Verified'da 6,8'den 40,2'ye ulaşıyor. İki çalışma da aynı görevden alınan iz sayısını sınırlıyor; aynı görevin çok sayıda çözümü, 14\. makaledeki tekrar gibi, kazancı bozabiliyor.

Etiketi ucuzlatan şey, etiketin kusurunu da taşır. Matplotlib yaması gibi testin kaçırdığı yarım bir çözüm, eğitim verisine "başarılı" diye girer ve model onu taklit etmeyi öğrenir.

## Ajanın kodu ve insanın zamanı

Yama doğru olsa bile iyi olmayabilir. SWE-agent'ın yazarları bir izde şunu görüyor: ajan hatayı doğru düzeltiyor, testler geçiyor, ama depoda zaten var olan yardımcı işlevi kullanmak yerine aynı işi yeniden yazıyor. Doğru yama, iyi yama değil; makul yamadan sonra üçüncü bir katman. METR araştırma grubu bunun ne kadar yaygın olduğunu üç deponun dört bakımcısına 296 ajan yaması inceleterek ölçtü: Verified'da testi geçen yamaların yaklaşık yarısı ana koda alınmazdı. Nedenler kod kalitesi, başka bir kodu bozmak ve işin eksik kalması. Ajanlara geri bildirimle düzeltme şansı verilmemişti; gerçek bir incelemede bir bölümü kurtarılabilirdi.

Boyut farkı da ölçülmüş ve yönü düzene göre değişiyor. Tek geçişte yazan model insandan az satır ekliyor: aynı görevlerde ortalama 4'e karşı 12. Döngüyle çalışan ajan ise insandan çok ekliyor: 17'ye karşı 12. Fazlanın büyük bölümü, ajanın yazıp geride bıraktığı yeniden üretim betikleri.

Peki insan bu ajanla hızlanıyor mu? Üç deney üç ayrı cevap veriyor. 2022'de 95 geliştiriciden sıfırdan küçük bir web sunucusu yazması istendi; işi bitirenlerde kod tamamlama aracı süreyi 161 dakikadan 71 dakikaya, yüzde 55,8 kısalttı (Peng ve ark., 2023). Üç şirkette 4.867 geliştiriciyle yapılan hakemli deneylerde benzer bir araç, bitirilen iş sayısını yaklaşık yüzde 26 artırdı (standart hata 10,3 puan) ve kazanç az deneyimlilerde daha büyüktü (Cui ve ark., 2026).

Üçüncüsünün işareti ters (Becker ve ark., 2025, hakemli olmayan ön çalışma). 16 deneyimli geliştirici, yıllardır katkı verdikleri büyük açık kaynak depolarında 246 gerçek kaydı kapattı; her kayıt için yapay zekâ destekli düzenleyicinin serbest mi yasak mı olacağı kurayla belirlendi. Geliştiriciler işe başlamadan aracın süreyi yüzde 24 kısaltacağını öngördü, iş bitince yüzde 20 kısalttığını tahmin etti; ölçülen sonuç yüzde 19 **uzama** (güven aralığı yüzde 2 ile 39). Kullanım kayıtları bir bölümünü açıklıyor: araç önerilerinin yüzde 44'ünden azı kabul edilmiş, zamanın yüzde 9'u öneriyi gözden geçirip temizlemeye gitmiş. İyi bildiğin bir yerde öneriyi okumak yazmaktan pahalıya gelebilir.

Bu sayı 2025 başının araçlarına ait. Aynı ekibin Şubat 2026'da yayımladığı yeni ölçümde ilk deneydeki geliştiricilerde süre yüzde 18 kısalıyor, ama güven aralığı sıfırı da içeriyor ve ekip bu sinyali güvenilmez sayıyor: birçok geliştirici araçsız çalışmak istemediği için deneye katılmamış ya da bazı işlerini dışarıda bırakmış. Hızlanma göreve, kişiye ve aracın yılına bağlı; tek bir sayıyla taşınamıyor. İlk deneyin öbür bulgusu araçlarla birlikte eskimiyor: insanlar yavaşladıkları bir işte hızlandıklarını sandı.

## Kod ajanının disiplini

Bir kod ajanının puanını ya da önüne gelen yamasını okurken şu sorular işe yarar:

- **Test neyi sordu?** Sorun kaydındaki şikâyeti kendi cümlenle yaz, testin denetlediği şeyi yanına koy. İkisi aynı değilse aradaki farkı sen sına. Test, küçük bir işlevin alabileceği bütün girdileri tek tek deniyor ve her birinde sonucun doğruluğuna bakıyorsa makul ile doğru birleşir; hiç testi olmayan bir depoda ya da "daha okunur yap" gibi bir istekte bu hakem hiç yoktur.
- **Bu puan neyin puanı?** Hangi model, hangi iskele, kaç aday, görev başına kaç dolar? Bunlar yazılı değilse iki düzen arasındaki birkaç puan bir şey söylemez.
- **Cevap ortada mıydı?** Çözüm sorun kaydında ya da modelin eğitim verisinde duruyorsa puan, senin kapalı deponda ne olacağını göstermez.

### Sırada ne var

Bu makaledeki ajan her görevi sıfırdan başlattı: aynı depoda yüzüncü sorun kaydında da depoyu yeniden gezdi, aynı yardımcı işlevi yeniden buldu, önceki görevde çıkardığı dersi bir sonrakine taşımadı. Ajan ne hatırlamalı, nerede saklamalı, pencere dolunca neyi atmalı, ve kötü kurulmuş bir bellek neden hiç bellek olmamasından kötü?

## Kaynakça

- Jimenez, C. E., Yang, J., Wettig, A., Yao, S., Pei, K., Press, O. & Narasimhan, K. (2024). *SWE-bench: Can Language Models Resolve Real-World GitHub Issues?*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=VTF8yNQM66)
- Wang, Y., Pradel, M. & Liu, Z. (2026). *Are "Solved Issues" in SWE-bench Really Solved Correctly? An Empirical Study*. ICSE 2026, s. 169–181; okunan sürüm arXiv:2503.15223v2. [Bağlantı](https://doi.org/10.1145/3744916.3764576)
- Yang, J., Jimenez, C. E., Wettig, A., Lieret, K., Yao, S., Narasimhan, K. & Press, O. (2024). *SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/5a7c947568c1b1328ccc5230172e1e7c-Abstract-Conference.html)
- Wang, X., Li, B., Song, Y., Xu, F. F., Tang, X., Zhuge, M., Pan, J., Song, Y., Li, B., Singh, J., Tran, H. H., Li, F., Ma, R., Zheng, M., Qian, B., Shao, Y., Muennighoff, N., Zhang, Y., Hui, B., Lin, J., Brennan, R., Peng, H., Ji, H. & Neubig, G. (2025). *OpenHands: An Open Platform for AI Software Developers as Generalist Agents*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=OJd3ayDDoF)
- Zhang, Y., Ruan, H., Fan, Z. & Roychoudhury, A. (2024). *AutoCodeRover: Autonomous Program Improvement*. ISSTA 2024, s. 1592–1604. [Bağlantı](https://doi.org/10.1145/3650212.3680384)
- Xia, C. S., Deng, Y., Dunn, S. & Zhang, L. (2025). *Demystifying LLM-Based Software Engineering Agents*. Proceedings of the ACM on Software Engineering 2(FSE), s. 801–824. Agentless; tablo ve sayılar için okunan sürüm arXiv:2407.01489v2. [Bağlantı](https://doi.org/10.1145/3715754)
- Yang, J., Lieret, K., Jimenez, C. E., Wettig, A., Khandpur, K., Zhang, Y., Hui, B., Press, O., Schmidt, L. & Yang, D. (2025). *SWE-smith: Scaling Data for Software Engineering Agents*. NeurIPS 2025 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/8b86cf5ace600c48fd188efbb8dedec8-Abstract-Datasets_and_Benchmarks_Track.html)
- Yang, Z., Wang, S., Fu, K. ve ark. (2025). *Kimi-Dev: Agentless Training as Skill Prior for SWE-Agents*. Ön çalışma (arXiv:2509.23045). [Bağlantı](https://arxiv.org/abs/2509.23045)
- Antoniades, A., Örwall, A., Zhang, K., Xie, Y., Goyal, A. & Wang, W. Y. (2025). *SWE-Search: Enhancing Software Agents with Monte Carlo Tree Search and Iterative Refinement*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=G7sIFXugTX)
- Le Goues, C., Nguyen, T., Forrest, S. & Weimer, W. (2012). *GenProg: A Generic Method for Automatic Software Repair*. IEEE Transactions on Software Engineering 38(1), s. 54–72. [Bağlantı](https://doi.org/10.1109/TSE.2011.104)
- Qi, Z., Long, F., Achour, S. & Rinard, M. (2015). *An Analysis of Patch Plausibility and Correctness for Generate-and-Validate Patch Generation Systems*. ISSTA 2015, s. 24–36. [Bağlantı](https://doi.org/10.1145/2771783.2771791)
- matplotlib (2023). *[Bug]: pcolormesh writing to input mask*, sorun kaydı 26093; düzeltmesi 26223 numaralı çekme isteği; ajanın yaması SWE-bench'in açık koşu kayıtlarından (20240402_sweagent_gpt4). [Bağlantı](https://github.com/matplotlib/matplotlib/issues/26093)
- Aleithan, R., Xue, H., Mohajer, M. M., Nnorom, E., Uddin, G. & Wang, S. (2024). *SWE-Bench+: Enhanced Coding Benchmark for LLMs*. Ön çalışma (arXiv:2410.06992v2); 2026'da AIware'de yayımlanan sürüm başka bir yama kümesini inceliyor. [Bağlantı](https://arxiv.org/abs/2410.06992)
- OpenAI (2024). *Introducing SWE-bench Verified*. 13 Ağustos 2024. [Bağlantı](https://openai.com/index/introducing-swe-bench-verified/)
- OpenAI (2026). *Why we no longer evaluate SWE-bench Verified*. 23 Şubat 2026. [Bağlantı](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)
- Anthropic (2025). *Introducing Claude Sonnet 4.5*. Resmî model duyurusu, hakemli değil (29 Eylül 2025). [Bağlantı](https://www.anthropic.com/news/claude-sonnet-4-5)
- Vals AI (2026). *SWE-bench Verified*. Arşivlenmiş puan tablosu, 1 Eylül 2026. [Bağlantı](https://www.vals.ai/benchmarks/swebench)
- Jain, N., Han, K., Gu, A., Li, W.-D., Yan, F., Zhang, T., Wang, S., Solar-Lezama, A., Sen, K. & Stoica, I. (2025). *LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=chfJJYC3iL)
- Liu, J., Xia, C. S., Wang, Y. & Zhang, L. (2023). *Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/43e9d647ccd3e4b7b5baab53f0368686-Abstract-Conference.html)
- Jain, N., Singh, J., Shetty, M., Zhang, T., Zheng, L., Sen, K. & Stoica, I. (2025). *R2E-Gym: Procedural Environments and Hybrid Verifiers for Scaling Open-Weights SWE Agents*. COLM 2025 (kabul listesindeki başlık *R2E-Gym: Procedural Environment Generation and Hybrid Verifiers for Scaling Open-Weights SWE Agents*). [Bağlantı](https://arxiv.org/abs/2504.07164)
- Pan, J., Wang, X., Neubig, G., Jaitly, N., Ji, H., Suhr, A. & Zhang, Y. (2025). *Training Software Engineering Agents and Verifiers with SWE-Gym*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/pan25g.html)
- Whitfill, P., Wu, C., Becker, J. & Rush, N. (2026). *Many SWE-bench-Passing PRs Would Not Be Merged into Main*. METR notu, 10 Mart 2026, hakemli değil. [Bağlantı](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/)
- Peng, S., Kalliamvakou, E., Cihon, P. & Demirer, M. (2023). *The Impact of AI on Developer Productivity: Evidence from GitHub Copilot*. Hakemli olmayan ön çalışma (arXiv:2302.06590). [Bağlantı](https://arxiv.org/abs/2302.06590)
- Cui, K. Z., Demirer, M., Jaffe, S., Musolff, L., Peng, S. & Salz, T. (2026). *The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers*. Management Science 72(11), s. 9408–9420; özeti okundu. [Bağlantı](https://doi.org/10.1287/mnsc.2025.00535)
- Becker, J., Rush, N., Barnes, E. & Rein, D. (2025). *Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity*. METR, hakemli olmayan ön çalışma (arXiv:2507.09089). [Bağlantı](https://arxiv.org/abs/2507.09089)
- Becker, J., Rush, N., Cunningham, T., Rein, D. & Mahamud, K. (2026). *We are Changing our Developer Productivity Experiment Design*. METR, 24 Şubat 2026, hakemli değil. [Bağlantı](https://metr.org/blog/2026-02-24-uplift-update/)
