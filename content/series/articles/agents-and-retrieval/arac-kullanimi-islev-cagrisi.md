---
article_id: article_57dd0a42-134a-46dd-a9dc-edc8095eee4a
title: "Araç Kullanımı: İşlev Çağrısı"
slug: arac-kullanimi-islev-cagrisi
category: agents-and-retrieval
level: intermediate
reading_order: 47
summary: "Yalnızca token üreten bir model, bir mağazanın kaydını nasıl değiştirebilir? Çağrıyı kimin yazdığını, kimin çalıştırdığını, sonucun modele nasıl döndüğünü ve biçimi kusursuz bir çağrının neden yine de yanlış olabileceğini adım adım gösterir."
tags:
  - arac-kullanimi
  - islev-cagrisi
  - arac-tanimi
  - uydurulmus-cagri
  - paralel-cagri
content_hash: sha256:5330a518b936d580f6484cd08242969dec386d97eee7bfe0067671ee1fe203ab
classification_version: 1
classification_batch: 11
revised_at: "2026-12-24"
revision_note: "Katı kipe yanlış bir ölçüm yüklenmişti, çıktı. Şema kapalı listede değeri de zorlar. Paralel çağrı süreyi, beklememekten çok modeli daha az çalıştırarak kısaltabilir."
---
## Eylem satırı aramaya özel değildi

Bir dil modeli yalnızca token üretir. Yine de bir mağazanın yardım penceresine "siparişimi iade et" yazdığında veritabanındaki bir kayıt değişebiliyor. Kaydı değiştiren model değil. 46\. makaledeki döngüde de model ne düşündüğünü ve ne aramak istediğini yazıyordu; aramayı yapıp sonucu getiren başka bir programdı. Aynı iş bölümü aramanın dışındaki işler için de kurulabilir. Geriye iki soru kalıyor: model isteğini bir programın yanılmadan okuyabileceği biçimde nasıl yazar, ve yazdığı isteğin doğru olduğu nereden anlaşılır?

Önce iki terim. **Araç kullanımı** (tool use), modelin kendi dışındaki bir şeye (hesap makinesi, veritabanı, takvim, arama motoru) iş yaptırıp sonucunu okumasının genel adı. **İşlev çağrısı** (function calling) bunun bugünkü yaygın biçimi: model, geliştiricinin tanımladığı bir işlevin adını ve ona verilecek değerleri, bir programın ayrıştırabileceği yapıda yazar. Buradaki işlev, bir programın adıyla çağrılabilen parçasıdır: girdi verirsin, bir iş yapar, sonuç döndürür. Verdiğin girdilere argüman denir. Hava durumu işlevine şehrin adını verirsin, sana sıcaklığı döndürür.

## Bir çağrının anatomisi

Bir işlev çağrısı dört durakta yaşar; üçü 24\. makalede kurduğumuz tek dizinin içinde, biri dışında.

Birinci durak **araç tanımı** (tool definition). Geliştirici her araç için üç şey yazar: bir ad, aracın ne yaptığını ve ne zaman kullanılacağını söyleyen düz metin bir açıklama, ve argümanların adını, türünü, hangilerinin zorunlu olduğunu söyleyen bir şema (30\. makaledeki şemanın kendisi). Bu tanımlar isteme sıradan metin olarak yazılır: çoğu sağlayıcıda sistem istemine, Meta'nın Llama 3.1 belgelendirmesindeki JSON örneğinde kullanıcı mesajına. Bir sağlayıcının belgelendirmesindeki çerçeve cümle işin özünü söylüyor: "Bu ortamda kullanıcının sorusunu cevaplamak için kullanabileceğin bir araç kümesi var", ardından şemalar gelir. Bunun bedeli token'la ödenir. Aynı sağlayıcının Aralık 2026'daki tablosunda, yalnızca araç kullanımını açan bu çerçeve metin, tanımlar hariç, modele ve ayara göre kabaca 300 ile 800 token tutuyor. Her tanım kendi token'larını ekler ve hepsi model her çalıştığında yeniden okunur.

Kendi hesabımızı yapalım; sayılar açıklama amaçlı. Yirmi araç, tanım başına 150 token: 3.000 token; çerçeve metniyle birlikte 3.300. Yüz turluk bir sohbette model her turda bir kez çalışırsa bu blok için 330 bin token okunur. Her turda bir araç da çağrılıyorsa model iki kez çalışır, önce çağrıyı yazmak, sonra sonucu okuyup cevap vermek için; sayı 660 bine çıkar. 26\. makaledeki anahtar-değer önbelleği ve 28'deki önek paylaşımı bu bloğu her seferinde yeniden hesaplamaktan kurtarır, ama 21\. makaledeki pencereden düşmez: araç tanımları, sohbet daha başlamadan pencerenin bir kısmını almıştır.

İkinci durak çağrının kendisi. Kullanıcı "Ankara'da hava nasıl?" diye sorunca model cevap yerine şu satırı yazar:

`{"name": "get_weather", "parameters": {"location": "Ankara"}}`

Llama 3.1'in JSON düzeni böyle: ilk alan çağrılacak işlevin adı, ikincisi ona verilecek değerler. Model Ankara'nın havasına bakmadı; bakılmasını isteyen bir satır yazdı. Bu satırı yazmak öğrenilmiş bir alışkanlıktır, 12\. makaledeki denetimli ince ayarın bir uzantısı.

Üçüncü durak modelin dışında. Bir **çalıştırıcı** (executor), yani modeli çağıran uygulamanın kendi kodu, üretilen JSON'u ayrıştırır, gerçek işlevi çalıştırır ve sonucu alır. Model bu sırada hiçbir şey yapmaz; durmuştur. Uygulamanın, bu duruşu cevabın bitişinden ayırması gerekir; yoksa çağrı satırını cevap sanıp kullanıcıya gösterir. Llama 3.1 bunun için 24\. makaledeki tur sonu token'ının yanına ikinci bir durma token'ı koyuyor: **mesaj sonu** token'ı (belgelendirmenin adıyla eom_id). Tur sonu "cevabım bitti" demektir; mesaj sonu ise "durdum ama tur bitmedi, bir araç sonucu bekliyorum". Model bu ikinci token'ı, sistem isteminde `Environment: ipython` satırı varsa ya da hazır bir aracı çağırıyorsa kullanır. Web araması gibi hazır araçları çoğu zaman senin uygulaman değil, sağlayıcının sunucusu çalıştırır. Orada da çalıştıran model değildir.

Dördüncü durak sonucun geri dönüşü. Çalıştırıcı, dönen metni modelin kendi sözü sanılmayacak biçimde işaretleyip diziye ekler. Llama 3.1'de bunun için ayrı bir konuşmacı rolü var, adı ipython; bir başka sağlayıcıda sonuç, kullanıcı mesajının içinde ayrı işaretlenmiş bir parça olarak durur. Sonra dizinin sonu asistan başlığıyla yine açık bırakılır. Model, kendi çağrısını ve dönen sonucu bütün geçmişle birlikte görerek cevabı yazar ya da bir çağrı daha yapar.

Bu işaretin iki sebebi var ve ikisi de 24\. makaleden. Birincisi talimat hiyerarşisi: araç çıktısı, pencereye giren üçüncü taraf bir metindir (bir web sayfası, bir veritabanı satırı) ve içindeki bir talimatın sistem istemini ezmemesi gerekir; Wallace ve arkadaşlarının çerçevesinde araç çıktısı en düşük güven düzeyindedir. İkincisi öğrenilmiş alışkanlık: model bu işaretin ardında dünyadan gelen gözlemi görmeye eğitilmiştir. Sonuç asistan rolüne konsaydı model onu kendi yazdığı bir cümle sanır ve bir sonraki turda kendi iddiası gibi taşırdı.

![Solda yukarıdan aşağıya bir token dizisi, sağda dizinin dışında duran çalıştırıcı kutusu. Dizi başlangıç işaretiyle açılır. Sistem kutusunda Environment: ipython satırı ve get_weather aracının tanımı var; etiketi "durak 1, tanım". Kullanıcı kutusunda "Ankara'da hava nasıl?" yazıyor. Asistan kutusunda, "durak 2, çağrı" etiketiyle, get_weather işlevini Ankara değeriyle isteyen JSON satırı duruyor ve eom_id ile bitiyor. Buradan çalıştırıcıya bir ok gider: "durak 3, çalıştırma", JSON'u ayrıştırır, işlevi çalıştırır, sonucu diziye ekler. Dönen ok ipython kutusuna varır: "durak 4, sonuç", 24 derece ve açık, sonunda eot_id. En altta asistan kutusu açıktır; cevap oradan sürer. Alt yazı, üç durağın dizide, çalıştırmanın uygulamanın kodunda olduğunu, eom_id'nin "sonuç bekliyorum", eot_id'nin "sözüm bitti" demek olduğunu söylüyor.](assets/islev-cagrisinin-yasam-dongusu.svg "Şekil 1 — Çağrıyı model yazar, uygulama çalıştırır")

Şekil 1'de 24\. makalenin dizisine üç parça eklendi: tanım, çağrı ve sonuç. Mimaride araç kanalı diye bir şey yok; araç sonucu da dizinin içinde, bir başlıkla işaretlenmiş sıradan metindir.

## Biçim garantisi ve garantinin bittiği yer

Çalıştırıcı bir programdır; unutulmuş bir tırnağı ya da yanlış yazılmış bir alan adını hoş görmez. Çağrı bir JSON'sa ve şeması belliyse, 30\. makalede kurduğumuz araç doğrudan uygulanabilir: çağrı üretilirken şema bir dilbilgisine çevrilir ve kod çözme anındaki maske geçersiz token'ları eler. Sağlayıcıların belgelendirmesinde **katı** (strict) diye geçen kip budur. Bu kipte araç adı verilen listeden gelir, zorunlu alan eksik kalmaz, türler tutar. Güvence, model çağrısını bitirip durduğunda geçerlidir. Üretim sınırında yarıda kesilen, modelin isteği reddettiği ya da sağlayıcının şemaya uymadığını bildirdiği bir yanıttaki çağrı çalıştırılmaz.

Ama 30\. makalenin son uyarısı burada asıl ağırlığını kazanıyor: geçerlilik doğruluk değildir. Şema alanın **türünü** zorlar. Olası değerler bir listeye sığıyorsa **değerini** de zorlar; birim alanı yalnız "C" ya da "F" kabul edebilir. Sığmıyorsa değere karışamaz. Şema konum alanına metin yazılmasını zorlar, o metnin var olan bir şehrin adı olmasını zorlayamaz: "Ankara" da geçer, "Ankhara" da. Biçimi kilitlemek ayrıştırmayı kurtarır, doğruluğu kurtarmaz.

Girişteki iade isteğine dön. İade işlevi sekiz haneli bir sipariş numarası istiyor olsun ve model oraya bir şey yazsın:

- Alan boşsa ya da içinde harf varsa çağrı şemada takılır; hiçbir şey çalışmaz.
- Numara sekiz haneli ama kayıtlarda yoksa işlev çalışınca "Bu numarada sipariş yok" der.
- Numara başka bir müşterininse uygulamanın yetki denetimi durdurur, geliştirici böyle bir denetim yazdıysa.
- Numara aynı müşterinin öbür siparişininse hiçbiri takılmaz. Biçim doğru, kayıt var, yetki var; yanlış ürün iade edilir.

Sonuncuyu yakalamak için çağrıyı müşterinin isteğiyle karşılaştırmak gerekir: iadeden önce "Mavi montu iade ediyorum, doğru mu?" diye sormak ya da sonucu kontrol etmek. Pahalı olan hata da budur, çünkü öbürleri bir uyarı bırakır, bu bırakmaz.

Zuxin Liu ve arkadaşlarının NeurIPS 2024'te sunduğu çalışma hataların bu duraklara nasıl dağıldığını sayıyor. Amaçları işlev çağrısı için eğitim verisi üretmekti; modellere soru ve çağrı çiftleri yazdırıp her çifti üç denetçiden geçirdiler. **Biçim denetçisi** JSON'un ayrıştırılıp ayrıştırılmadığına, işlev adının ve argümanların tanımlı kümede olup olmadığına bakar. **Çalıştırma denetçisi** çağrıyı gerçekten çalıştırır; tür hatası, geçersiz parametre, zaman aşımı, eksik argüman burada düşer. **Anlam denetçisi**, yani bir başka dil modeli, çalışan çağrının sonucunun soruyla örtüşüp örtüşmediğini sorar. Her üretici modelden 40 bin çift istenmiş; dört modelden ikisinin sonucu Şekil 2'de.

![İki panelli yatay çubuk şeması; solda 236 milyar parametreli sohbet modeli, sağda 33 milyar parametreli kod modeli. Her panelde dört satır var, değerler sırayla sol ve sağ panelden: biçimde düşen 817 ve 4.311; çalıştırmada düşen 3.359 ve 15.496; anlamda düşen 2.165 ve 6.424; geçen 33.659 ve 13.769. Geçen satırının çubuğu vurgulu renkte. Panellerin altında geçme oranı yazıyor: yüzde 84,15 ve yüzde 34,42. Alt yazı, her modelden 40.000 soru ve çağrı çifti istendiğini, çubukların aynı ölçekte olduğunu, bunların dört üretici modelden ikisi olduğunu ve biçimi doğru bir çiftin çalışmayabileceğini, çalışanın da soruyu karşılamayabileceğini söylüyor.](assets/uc-denetci-iki-model.svg "Şekil 2 — Okunan çağrı çalışmayabilir, çalışan çağrı soruyu karşılamayabilir")

Büyük modelde yalnızca 817 çift biçim denetiminde kalıyor; küçük modelde 15.496 çift biçimce doğru ama çalışmıyor. Katı bir şema biçim satırını sıfıra yaklaştırır, çalıştırma satırındaki tür hatasıyla eksik alanı da önler. Ne kadarını önlediği bu sayılardan çıkmaz, çünkü kaynak çalıştırma hatalarını nedenine göre ayırmıyor. Önleyemediği, türü doğru ama karşılığı olmayan değer ile soruyu karşılamayan çağrıdır.

Biçim denetiminin yakaladığı hatalardan biri, var olmayan bir aracı çağırmaktır. Shishir Patil ve arkadaşlarının NeurIPS 2024'te sunduğu çalışma bunu sayabilmek için çağrıyı bir **soyut sözdizimi ağacına** (abstract syntax tree) çeviriyor: işlev adı kök, argümanlar dallar. Ağaç beklenen aracın ağacına oturuyorsa çağrı doğrudur. Kümede var olan bir araç yanlış seçilmiş ya da yanlış kullanılmışsa hatadır. Kümedeki hiçbir araca oturmuyorsa **uydurulmuş çağrı** sayılır; 17\. makaledeki uydurmanın araç biçimi. Üç makine öğrenmesi kütüphanesinden 1.645 araç çağrısıyla kurdukları kümede GPT-4'e araç listesi verilmeyip çağrıyı ezberden yazması istenince, ilk kütüphanede üç sınıfın payı sırayla yüzde 38,70, 24,7 ve 36,55 çıkıyor. Üçüncü kütüphanede uydurma yüzde 78,65'e varıyor. Tanım istemde durunca bu hata seyrekleşir: isteme bir getiricinin bulduğu tek belge eklenince uydurma ilk kütüphanede yüzde 1,07'ye, üçüncüsünde 31,53'e iniyor. Katı kip adı listeden seçtirdiği için onu neredeyse kapatır; kalanını da çalıştırıcı, listede olmayan adı çalıştırmayarak yakalar.

Çağrının hangi biçimde istendiği de sonucu değiştirir. Xingyao Wang ve arkadaşlarının ICML 2024'te sunduğu çalışma aynı araç kümesini üç biçimde çağırttı: JSON, sabit kalıplı serbest metin ve Python kodu. 2023'ten kalma sekiz açık ağırlıklı modelin sekizinde de JSON en zayıf biçimdi; 70 milyarlık bir sohbet modeli kod olarak yüzde 35,6, metin olarak yüzde 37,6, JSON olarak yüzde 14,3 doğru çağrı yazdı. Dokuz ticari modelin beşinde ise JSON en iyi biçimdi. Yazarların yorumu 24\. makalenin şablon dersini tekrarlıyor: çağrının doğal biçimi, modelin eğitimde gördüğü biçimdir. Ticari modeller JSON çağrısıyla ayrıca eğitilmiş olabilir. Llama 3.1 gibi JSON çağrısıyla eğitilmiş açık modellerde aynı zayıflığı beklemek için bir sebep yok.

## Ne zaman çağırmalı: modelin kendi ölçüsü

Bir araç tanımlanınca model onu ne zaman kullanacağını iki yerden bilir. Biri açıklamadır: "Güncel hava için kullan; iklim ortalaması sorulursa kullanma" diyen bir tanım, çağrının anını da söyler. Anthropic'in belgelendirmesine göre model, varsayılan ayarda, istek aracın açıklamasındaki işe uyuyorsa ve cevap bağlamda yoksa çağırır; aynı belgelendirme ayrıntılı açıklamayı araç başarısının açık ara en önemli etkeni sayıyor. Öbürü ince ayardır: model, hangi soruda araca gidildiğini, hangisinde gidilmediğini gösteren örneklerle eğitilmiştir. İlk kez gördüğü bir aracı doğru anda çağırabilmesi, bu alışkanlığı yeni bir açıklamaya uygulamasındandır.

Bu örnekleri insan işaretlemek zorunda değil. Timo Schick ve arkadaşlarının NeurIPS 2023'te sunduğu Toolformer, işe yarayan çağrıyı verinin kendisine seçtiriyor; 8\. makaledeki anlamıyla öz-denetimli bir ölçüt. Sıradan bir metin parçası alınır, modele birkaç gösterimle (23\. makaledeki örnekle öğrenme) metnin içine çağrı yazdırılır ve bu adaylar gerçekten çalıştırılır. Sonra her adaya şu sorulur: çağrı ve sonucu modelin önüne konduğunda, metnin **geri kalanının** kaybı, yani 5\. makaledeki sonraki token kaybı, düşüyor mu?

Metin şöyle olsun: "Sınava 1.400 kişi girdi, 400'ü, yani yüzde 29'u geçti." Model 29'a gelene kadar ne yazılacağını bilmez; ona diyelim yüzde 5 olasılık verir. Önüne "400 / 1.400 → 0,29" konunca olasılık yüzde 60'a çıkar. Kayıp, yani olasılığın eksi logaritması, 3,00'ten 0,51'e iner; düşüş yaklaşık 2,5. (Olasılıklar açıklama amaçlı; kaynak yalnız bir token'a değil, sonraki birkaçına birden bakıyor.) Çağrı işe yaramıştır, saklanır. Sonucu metnin devamını kolaylaştırmayan çağrı atılır. Düşüşün ne kadar olması gerektiği ayarlanabilir: eşik 0,5'ken 3.680 hesap makinesi çağrısı kalıyor, eşik 2,0'a çekilince 138. Kalan çağrılar metne yerleştirilir ve model bu metinle ince ayardan geçer.

Çıkarım anında model çağrıyı açar, aracın adını ve girdisini yazar, sonra sonucu beklediğini gösteren ok işaretini üretir. Üretim orada durur, araç çalışır, sonuç metne eklenir ve üretim sürer; Llama 3.1'de mesaj sonu token'ının yaptığı iş. Karar yalnız modele bırakıldığında Toolformer, eksik bir olguyu tamamlaması istenen soruların yüzde 40,3'ünde araca gidiyor. Gitmediği sorularda başarısı yüzde 44,3; oysa hiç araç kullanmasa bütün sorulardaki ortalaması 34,9 olurdu. Demek ki aracı daha çok bilmediği yerde istiyor. Yazarlar çağrı işaretini, ilk on aday arasına girdiği her yerde seçtirince oran yüzde 98,1'e, genel başarı 47,8'den 53,5'e çıkıyor. Bu ayarda araç daha çok işe yarıyor, ama ne zaman çağrılacağını artık modelin ölçüsü değil, üretim ayarı belirliyor.

Ters yöndeki hata da ölçülüyor: gerekmediği hâlde çağırmak. Patil ve arkadaşlarının ICML 2025'te sunduğu liderlik tablosu bunun için ayrı bir kategori tutuyor: araçlar tanımlı ama sorunun hiçbiriyle ilgisi yok, doğru davranış çağırmamak. Bu durumda susmak, doğru aracı çağırmaktan zor çıkmıyor; GPT-4o'nun iki puanı da 80 dolayında. Zor olan, çok turlu bir sohbette gereken aracın listede **olmadığını** fark edip kullanıcıya söylemek. Aynı model, araçları tam olan çok turlu görevlerde yüzde 62,5 alırken burada 6'ya düşüyor; tanımlar istemin içine düz metin olarak yazılınca 59'dan 41'e. Nisan 2026 tablosunun birincisinde de açıklık sürüyor: 81'den 64'e.

## Doğru aracı seçmek: kaç araç, hangi araç

Yirmi aracın tanımı 3.000 token tutuyordu. Yujia Qin ve arkadaşlarının ICLR 2024'te sunduğu çalışma, geliştiricilerin hazır web hizmetlerini listelediği bir pazardan 49 kategoride 16.464 gerçek araç topladı. Aynı boyda tanımlarla bu yaklaşık 2,5 milyon token eder; bir milyon token'lık pencereye bile sığmaz. Sığdığı yerde de birbirine benzeyen adaylar çoğaldıkça doğrusunu ayırmak zorlaşır; OpenAI'nin rehberi, kesin bir sınır olmadığını ekleyerek, bir turun başında yirmiden az işlev bulundurmayı öneriyor. Araçlar çoğalınca bu yüzden iş ikiye bölünür: önce birkaç aday aranıp bulunur, seçim onların arasından yapılır. Her uygulama buna muhtaç değil. Patil ve arkadaşlarının altmış dört bini aşkın gerçek kullanıcı sorgusundan kurduğu alt kümede sorgu başına ortalama üç araç var, en çok otuz yedi.

Araya arama girince işin ne kadar zorlaştığını Minghao Li ve arkadaşlarının EMNLP 2023'te sunduğu çalışma gösteriyor. Üç yeteneği ayrı sınıyorlar. **Çağırma**: araçlar istemde verilmiş, doğru çağrıyı üret. **Getirip çağırma**: araçlar istemde yok; önce bir arama aracıyla doğru aracı bul, sonra çağır. **Planlayıp getirip çağırma**: kaç adım gerektiğini de model belirliyor. Hava durumu ve takvim gibi 73 aracı kendileri yazmış, 753 çağrıyı elle işaretlemişler. Modelin çağrısı, işaretlenmiş çağrıyla aynı işi yapıp aynı sonucu döndürüyorsa doğru sayılıyor (yüzde):

| model | çağırma | getirip çağırma | planlayıp getirip çağırma |
|---|---|---|---|
| Alpaca-7B | 24,06 | 5,19 | 0,00 |
| Lynx-7B (Alpaca'nın araç örnekleriyle eğitilmişi) | 49,87 | 30,37 | 20,00 |
| GPT-3.5-turbo | 59,40 | 38,52 | 22,00 |
| GPT-4 | 63,66 | 37,04 | 70,00 |

İkinci sütun ilkinden 19 ile 27 puan düşük. Üçüncü sütun yalnız elli sohbetten geliyor, tek bir modelin oradaki sıçramasından büyük sonuç çıkarma. İlk iki satır daha çok şey söylüyor: aynı büyüklükteki model araç örnekleriyle ince ayar görünce üçüncü sütunda sıfırdan yüzde 20'ye çıkıyor.

Doğru araç iki yerde kaçabilir. Model arama aracını iyi kullanamaz, örneğin aranacak sözcükleri kötü seçer; GPT-4'ün bu sınavdaki hatalarının yüzde 67,86'sı bu türden, doğru aracı **getirememek**. Ya da sözcükler iyidir, getirici yanlış aracı bulur.

İkincisi 29 ve 43\. makalelerin işidir: araç açıklamaları belgedir, soru sorgudur, aradaki şey bir ikili kodlayıcı ve bir vektör dizinidir. 42\. makalede eğitim alanından çıkan modellerin çoğu sözcük eşleşmesinin gerisine düşmüştü. Qin ve arkadaşlarının araç açıklamalarında genel amaçlı bir embedding modeli onu geçiyor (ilk beş sonuçta, 100 üzerinden yazılan nDCG ile 45,4'e karşı 17,0), ama asıl farkı bu açıklamalarla eğitmek yaratıyor: 84,9. Böyle bir getiricinin seçtiği beş araçla alınan sonuç, doğru diye işaretlenmiş araçlarla alınana yakın: geçme oranı 67,3'e karşı 66,7. İşaretlemeyi de geçti kararını da bir dil modeli vermiş.

Getirmenin 41\. makaledeki uyarısı burada da geçerli: kötü getirici zarar verir. Patil ve arkadaşlarının 7 milyarlık modeli, hazır modellerin indirildiği TensorFlow Hub kataloğunun çağrılarını eğitimde öğrenince belge görmeden yüzde 83,79 doğru yazıyor; önüne sözcük eşleşmesinin bulduğu belge konunca 34,30'a düşüyor. Araç açıklaması yanlışsa, modelin zaten bildiğini bozuyor ve hiç getirmemekten kötü oluyor. Aynı kataloğu ayrıca öğrenmemiş GPT-4'te ise aynı getiricinin belgeleri işe yarıyor: 18,20'den 34,01'e.

## Aynı anda, sırayla ve yanlış giden çağrılar

İki kentin nüfusunu karşılaştıran bir soruda 46\. makaledeki döngü ilk aramayı yapar, sonucu okur, sonra ikincisini yapar. İkinci arama birinciyi beklemek zorunda değildir ama bekler. En yalın çare **paralel çağrıdır** (parallel): model aynı yanıtta iki çağrı yazar, çalıştırıcı ikisini birlikte çalıştırır ve her sonucu hangi çağrıya ait olduğunu söyleyen bir kimlikle döndürür. Yalnız okuyan işlerde bu güvenlidir. Biri öbürünün sonucuna muhtaçsa ya da ikisi aynı kaydı değiştiriyorsa sıra gerekir.

Çok adımlı bir işte bazı çağrılar bağımsız, bazıları bağımlıdır. Sehoon Kim ve arkadaşlarının ICML 2024'te sunduğu düzende bir **planlayıcı** model soruyu bağımlılık çizgesine çevirir, yani hangi çağrının hangisinin sonucuna muhtaç olduğunu yazar. Bir görev dağıtıcı bağımlılığı olmayanları aynı anda çalıştırıcıya gönderir; sonuçlar yer tutucuların yerine yazıldıkça bekleyen çağrılar açılır.

![İki bölmeli zaman çizgisi. Üstte sırayla düşün–eyle–gözle düzeni: model, ara A, model, ara B, model ve cevap kutuları tek hatta art arda. Altta planlayıcı ve çalıştırıcı düzeni: planlayıcıdan çıkan iki ok üst üste duran ara A ve ara B kutularına aynı anda gider, ikisi tek bir model kutusunda birleşir, sonra cevap gelir; bu hat belirgin biçimde kısadır. Sağda ölçülen sayılar: iki bağımsız aramada gecikme 7,12 saniyeden 3,95'e, girdi 2.900 token'dan 1.300'e; sekiz bağımsız aramada gecikme 20,47 saniyeden 5,47'ye, girdi 20.000 token'dan 2.800'e iniyor. Doğruluk ilk kümede 62,47'den 62,00'ye, ikincisinde 72,47'den 77,13'e değişiyor. Alt yazı, kutu uzunluklarının şematik, sağdaki sayıların ölçülmüş olduğunu söylüyor.](assets/sirayla-ve-ayni-anda.svg "Şekil 3 — Bağımsız çağrılar sırada beklemez")

Şekil 3'teki iki hat aynı soruyu çözüyor. İki bağımsız arama gerektiren sorularda uçtan uca gecikme 7,12 saniyeden 3,95'e iniyor (1,80 kat), sekiz bağımsız arama gerektirenlerde 20,47'den 5,47'ye (3,74 kat). Modelin aynı yanıtta birden çok çağrı yazdığı yalın yol aynı sorularda 4,42 ve 7,42 saniye; kazancın çoğu oradan geliyor. (Sıralı düzenin süreleri, aynı aramayı yineleme ve erken durma kusuru istemle azaltıldıktan sonra ölçülmüş.)

Çağrıları birlikte yazmak iki şeyi kısaltır: aramalar birbirini beklemez, model de daha az çalışır. Burada beklememenin payı küçük. Sekiz aramalı kümede bir arama ortalama 0,61, en yavaşı 1,13 saniye sürüyor. Kendi hesabımızla aramalar sırayla 8 × 0,61 = 4,9 saniye, birlikte 1,13 saniye tutar; aradaki fark 4 saniyeyi bulmaz, oysa süre 15 saniye kısalıyor. Gerisi modelin daha az çalışmasından gelir. Aramalar çok daha yavaş olsaydı beklememenin payı büyürdü.

Girdi token'ının 20.000'den 2.800'e inmesinin sebebi de modelin daha az çalışması: her çalıştığında bütün geçmişi baştan okur. Açıklama amaçlı sayılarla, istem 1.000, her sonuç 200 token olsun. Sekiz aramayı sırayla yapan düzen modeli dokuz kez çalıştırır; istemi dokuz kez, biriken sonuçları da her seferinde yeniden okur: 9 × 1.000 + 200 × (1 + 2 + … + 8) = 16.200 token. Aramaları birlikte yapan düzen modeli iki kez çalıştırır: 1.000 + (1.000 + 8 × 200) = 3.600 token.

Çağrı çalışmazsa çalıştırıcı susmaz, hata metnini sonucun yerine koyar: "Bu numarada sipariş yok." Model bunu da bir gözlem gibi okur, çağrıyı düzeltir ya da numarayı kullanıcıya yeniden sorar. Kaç kez deneneceğine uygulamanın kodu karar verir, yoksa aynı yanlış çağrı dönüp durabilir.

Bağımlı çağrılarda sıra kaçınılmazdır ve hata birikir; 46\. makaledeki halka başına hata burada çağrı başına hatadır. Qin ve arkadaşlarının çözümü 36\. makaledeki ağaç aramasının araç hâli: model çıkmaza girince "vazgeç" adlı bir işlevi çağırıp o düğümü terk ediyor ve başka bir dal açıyor. Aynı modelle, aynı sorularda geçme oranı düz döngüde 35,3; döngüyü aynı bütçeyle defalarca tekrarlayınca 44,5; daldan vazgeçebilen ağaçla 63,8. Ama vazgeçilen dalın çağrıları yapılmış olarak kalır. Yanlış bir aramayı bırakıp yenisini yapmak kimseye zarar vermez; yanlış bir iadeyi ya da ödemeyi bırakmak onu geri almaz. Dünyayı değiştiren araçlarda ikinci dala güvenilmez, çağrı gönderilmeden önce denetlenir.

Shunyu Yao ve arkadaşlarının ICLR 2025'te sunduğu τ-bench böyle bir iş kuruyor: örnek kayıtlarla dolu bir mağaza veritabanı, onu okuyan ve değiştiren 15 araç, sistem istemine konmuş bir alan politikası (iade yalnızca şu koşulda, değişiklik aracı yalnızca bir kez çağrılır) ve müşteriyi canlandıran, her konuşmada başka sözler seçebilen ikinci bir model. Görev başına en çok 30 eylem hakkı var. Görev, iki koşul birden tutarsa başarılı: veritabanı beklenen son duruma gelmiş olmalı, kullanıcıya verilmesi gereken bilgi de cevaplarda geçmeli. Yolda bir kuralın çiğnenip çiğnenmediğine bakılmıyor; onay almadan yapılan bir iade de doğru son duruma götürebilir. 2024'te en iyi model GPT-4o'ydu: tek denemede perakende görevlerinin yüzde 61,2'si, bir havayolunu canlandıran öbür alanda yüzde 35,2'si. Perakendede aynı görevi sekiz denemenin sekizinde tutturma oranı yüzde 25'in altındaydı.

Bu son sayı ayrı bir ölçü. 33\. makaledeki kapsama, k denemenin **en az birinin** başarılı olma olasılığıydı. Yazarlar tersini öneriyor: k denemenin **hepsinin** başarılı olma olasılığı, pass^k. On denemenin üçü başarılı olsun ve içlerinden ikisini rastgele seç. Seçebileceğin 45 ikilinin 21'inde ikisi de başarısız, 3'ünde ikisi de başarılıdır; en az birinin başarılı olma olasılığı 24/45 = 0,53, ikisinin birden 3/45 = 0,07. Üçlü seçersen aynı sayılar 0,71 ve 0,008 olur. Deneme sayısı büyüdükçe biri yükselir, öbürü düşer: kapsama keşfi, bu ölçü güvenilirliği ölçer. Müşteri hizmetinde yanlış iadeyi telafi edecek ikinci deneme yoktur; bu yüzden orada kapsamaya değil pass^k'ye bakılır.

Ölçü, başarısızlığın nerede toplandığını da gösterir. Bütün görevler eşit zorlukta olsaydı yüzde 61,2'lik model sekizde sekizi ancak yüzde 2 tuttururdu (0,612⁸ = 0,02). Ölçülen değer yüzde 25'e yakın; demek ki başarı bazı görevlerde toplanıyor, başarısızlık başkalarında. Bir görevde bir kez takılan modelin aynı görevde yine takılması, ortalamanın söylediğinden daha olasıdır. Oranlar o günden bugüne yükseldi, açıklık kapanmadı: sınavın onlarca görevi düzeltilmiş 2026 sürümünde öndeki modeller perakendede tek denemede yüzde 80 dolayında, dört denemenin dördünde yüzde 50 ile 60 arasında.

Yazarlar GPT-4o'nun kendi hatasıyla başarısız olan 36 konuşmasını elle incelemiş. 20'sinde argüman ya da kullanıcıya verilen bilgi yanlış, 9'unda politikaya aykırı bir karar var, 7'sinde isteğin bir bölümü yarım kalmış. Hepsi biçim denetiminden geçebilecek hatalar. Politika sistem isteminden çıkarılınca başarı perakendede 61,2'den 56,8'e, havayolunda (bu deneyin kendi koşusunda taban 33,2) 10,8'e düşüyor: araçlar doğru çalışsa da kuralı bilmeyen model yanlış işi yapıyor. Kuralın bir de faturası var. Maliyetin yüzde 95,9'u girdi token'ından geliyor, çünkü model her adımda politika metnini, araç tanımlarını ve o ana kadarki konuşmayı baştan okuyor.

## İşlev çağrısının disiplini

**Modelin neden durduğunu oku.** Duruş "cevabım bitti" de demek olabilir, "araç sonucu bekliyorum" da. Llama 3.1 bunu iki ayrı token'la, başka sağlayıcılar yanıttaki bir alanla söyler. Uygulama önce buna bakar, sonra ya cevabı gösterir ya çağrıyı çalıştırır. Üretim sınırında kesilmiş bir çağrı ikisi de değildir; çalıştırılmaz.

**Bildiğin değeri modele yazdırma.** Oturum açmış müşterinin numarasını uygulama zaten bilir; şemaya bir alan olarak koymaz, işlevi çalıştırırken kendisi ekler. Modelin yazmadığı değeri model yanlış yazamaz. Olası değerleri sayılabilen alanı da kapalı listeye çevir.

**Geri alınamayan çağrıyı göndermeden göster.** İade, ödeme ya da silme öncesinde kullanıcıya sipariş numarasını değil, ürünün adını ve tutarı göster. Yanlış siparişin numarası da doğru görünür; yanlış ürünün adı görünmez.

### Sırada ne var

Buradaki araçlar birkaç sözcük döndürüyordu. Bir arama bütün bir sayfayı, bir program uzun bir çıktıyı, bir depo yüz binlerce satırı döndürebilir. Bir sonraki makale, dönen metnin ne kadarının ve hangi biçimde modelin önüne geleceğini soruyor.

## Kaynakça

- Meta (2024). *Model Cards and Prompt Formats — Llama 3.1*. Resmî belgelendirme. [Bağlantı](https://dev.meta.ai/llama/docs/model-cards-and-prompt-formats/llama3_1)
- Anthropic (2026). *Define tools*. Resmî belgelendirme, Aralık 2026'da okundu. [Bağlantı](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- Anthropic (2026). *Tool use with Claude*. Resmî belgelendirme, Aralık 2026'da okundu. [Bağlantı](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- Anthropic (2026). *Handle tool calls*. Resmî belgelendirme, Aralık 2026'da okundu. [Bağlantı](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- Wallace, E., Xiao, K., Leike, R., Weng, L., Heidecke, J. & Beutel, A. (2024). *The Instruction Hierarchy: Training LLMs to Prioritize Privileged Instructions*. OpenAI, hakemli olmayan ön çalışma (arXiv:2404.13208). [Bağlantı](https://arxiv.org/abs/2404.13208)
- Anthropic (2026). *Strict tool use*. Resmî belgelendirme, Aralık 2026'da okundu. [Bağlantı](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use)
- Liu, Z., Hoang, T., Zhang, J., Zhu, M., Lan, T., Kokane, S., Tan, J., Yao, W., Liu, Z., Feng, Y., Murthy, R., Yang, L., Savarese, S., Niebles, J. C., Wang, H., Heinecke, S. & Xiong, C. (2024). *APIGen: Automated Pipeline for Generating Verifiable and Diverse Function-Calling Datasets*. NeurIPS 2024 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/61cce86d180b1184949e58939c4f983d-Abstract-Datasets_and_Benchmarks_Track.html)
- Patil, S. G., Zhang, T., Wang, X. & Gonzalez, J. E. (2024). *Gorilla: Large Language Model Connected with Massive APIs*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/e4c61f578ff07830f5c37378dd3ecb0d-Abstract-Conference.html)
- Wang, X., Chen, Y., Yuan, L., Zhang, Y., Li, Y., Peng, H. & Ji, H. (2024). *Executable Code Actions Elicit Better LLM Agents*. ICML 2024, PMLR 235, s. 50208–50232. [Bağlantı](https://proceedings.mlr.press/v235/wang24h.html)
- Schick, T., Dwivedi-Yu, J., Dessì, R., Raileanu, R., Lomeli, M., Hambro, E., Zettlemoyer, L., Cancedda, N. & Scialom, T. (2023). *Toolformer: Language Models Can Teach Themselves to Use Tools*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/d842425e4bf79ba039352da0f658a906-Abstract-Conference.html)
- Patil, S. G., Mao, H., Yan, F., Ji, C. C.-J., Suresh, V., Stoica, I. & Gonzalez, J. E. (2025). *The Berkeley Function Calling Leaderboard (BFCL): From Tool Use to Agentic Evaluation of Large Language Models*. ICML 2025, PMLR 267, s. 48371–48392. [Bağlantı](https://proceedings.mlr.press/v267/patil25a.html)
- Qin, Y., Liang, S., Ye, Y., Zhu, K., Yan, L., Lu, Y., Lin, Y., Cong, X., Tang, X., Qian, B., Zhao, S., Hong, L., Tian, R., Xie, R., Zhou, J., Gerstein, M., Li, D., Liu, Z. & Sun, M. (2024). *ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/28e50ee5b72e90b50e7196fde8ea260e-Abstract-Conference.html)
- OpenAI (2026). *Function calling*. Resmî belgelendirme, Aralık 2026'da okundu. [Bağlantı](https://developers.openai.com/api/docs/guides/function-calling)
- Li, M., Zhao, Y., Yu, B., Song, F., Li, H., Yu, H., Li, Z., Huang, F. & Li, Y. (2023). *API-Bank: A Comprehensive Benchmark for Tool-Augmented LLMs*. EMNLP 2023, s. 3102–3116. [Bağlantı](https://aclanthology.org/2023.emnlp-main.187/)
- Anthropic (2026). *Parallel tool use*. Resmî belgelendirme, Aralık 2026'da okundu. [Bağlantı](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use)
- Kim, S., Moon, S., Tabrizi, R., Lee, N., Mahoney, M. W., Keutzer, K. & Gholami, A. (2024). *An LLM Compiler for Parallel Function Calling*. ICML 2024, PMLR 235, s. 24370–24391. [Bağlantı](https://proceedings.mlr.press/v235/kim24y.html)
- Yao, S., Shinn, N., Razavi, P. & Narasimhan, K. (2025). *τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1b126cc38b8638e07bef37e7b2bb72bf-Abstract-Conference.html)
- Sierra (2026). *τ-bench* sonuç tablosu. Aralık 2026'da okundu. [Bağlantı](https://taubench.com)
