---
article_id: article_43559e94-6bf5-42d4-b725-ef03b1996111
title: "Tekrarlanabilirlik: Negatif Sonuç ve Açık Bilim"
slug: tekrarlanabilirlik-negatif-sonuc-ve-acik-bilim
category: foundations
level: advanced
reading_order: 102
summary: "Yayımlanan kod çalışıyor ve sayılar aynen çıkıyorsa sonuç doğru mudur? Yazı, bir sonucu yeniden elde etmenin üç yolunun neyi kanıtladığını, veri hazırlığındaki bir hatanın neden gözden kaçtığını ve yayımlanmayan denemelerin geri kalanı nasıl çarpıttığını gösteriyor."
tags:
  - tekrarlanabilirlik
  - acik-bilim
  - veri-sizintisi
  - negatif-sonuc
  - belgeleme
content_hash: sha256:8ab6e1ce97150bec3fd7d04f7ac7e4eb30d3f8690c7d6ebe535e59c85d9b8794
classification_version: 1
classification_batch: 24
revised_at: "2026-12-24"
revision_note: "Düzeldi: en çok belge isteyen iş yeni veriyle tekrar değil, aynı kodu çalıştırmak. Sızıntı görülen bildiri 294 (329 değil). Sözde kodun varlığı tek başına yetmiyor. NeurIPS kodu zorunlu tutmamıştı."
---
## Aynı sonuç, başka el

Bir çalışmanın kodunu indirip çalıştırıyorsun ve makaledeki sayılar virgülüne kadar çıkıyor. Bu, sonucun doğru olduğunu gösterir mi?

Göstermez. Kod, makaledeki hesabın ne olduğunu kanıtlar, hesabın doğru soruyu sorduğunu değil. Kusurlu bir hesap da her çalıştırmada aynı sayıyı verir. Bulgunun kendisini sınamak için bir şeyin değişmesi gerekir: kodun, verinin ya da ikisinin. **Neyi değiştirdiğin, sonucun yeniden çıkmasının neyi kanıtlayacağını belirler.**

## Üç derece, üç ayrı iş

Odd Erik Gundersen ve Sigbjørn Kjensmo'nun AAAI 2018'de sunduğu çalışma bu değişiklikleri üç dereceye ayırıyor. Biz üçüne ayrı adlar vereceğiz.

**Yeniden çalıştırma**, aynı kodu aynı veriyle çalıştırmaktır ve hesabın tekrar ettiğini gösterir. Eğitim rastgele sayılarla başlar; **tohum** (seed) o sayıları üreten programın başlangıç değeridir. Tohum, yazılım sürümü, veri ve donanım aynı olsa bile sonuç değişebilir, çünkü bazı işlemlerin hızlı sürümü her koşuda biraz farklı sayı verebilir. Kütüphane bunların yavaş ama kararlı sürümüne ayarlanırsa kod her seferinde aynı sonucu üretir. Bu, hata ayıklamayı mümkün kılar, ama bulgunun genelliği hakkında hiçbir şey söylemez.

**Yeniden kurma**, yöntemi yazarın koduna bakmadan yazıp aynı veriyle denemektir ve yazılı tarifin yettiğini gösterir. 9\. makaledeki Chinchilla örneği buna yakındı: başka bir ekip grafiklerden geri çıkardığı veriye formülü kendisi uydurdu ve yayımlanan katsayıların tutmadığını gördü.

**Tekrar**, yeni kodu yeni veriyle denemektir ve bulgunun o koda ya da o veriye bağlı olmadığını gösterir. Bulgunun kendisini sınayan iş budur. Aynı kodu yeni veride çalıştırmak da bir sınavdır, ama koddaki hata yeni veriye de taşınır.

Başka metinlerde bu işlerin adlarına güvenme. İngilizcede *reproducibility* ile *replicability* sözcüklerini bazı alanlar tam ters anlamlarda kullanıyor: birinin yeniden çalıştırma dediğine öbürü bağımsız tekrar diyor. Kodun ve verinin aynı olup olmadığını sormak, sözcüğe bakmaktan güvenlidir.

![Üç satırlık tablo ve altında bir kutu. Başlık: bir sonucu yeniden elde etmenin üç işi. Sütunlar: kod, veri, istediği belge, yazılan pay. Yeniden çalıştırma: kod aynı, veri aynı; yöntem, veri ve deney belgesi ister; pay 0,24; hesabın tekrar ettiğini gösterir. Yeniden kurma: kod yeni, veri aynı; yöntem ve veri belgesi ister; pay 0,25; yazılı tarifin yettiğini gösterir. Vurgulu satır, tekrar: kod yeni, veri yeni; yalnız yöntem belgesi ister; pay 0,26; bulgunun o koda ve o veriye bağlı olmadığını gösterir. Kutuda, taranan 400 bildirinin hiçbirinin gereken bilginin tamamını yazmadığı ve paylar arasındaki farkın hata payında kaldığı yazılıdır. En altta kayıt: Gundersen ve Kjensmo 2018; paylar 325 deneysel bildiriden.](assets/tekrarlanabilirligin-uc-derecesi.svg "Şekil 1 — Kod aynı mı, veri aynı mı, hangi belge gerekiyor")

Şekil 1'in sağ yarısı, bir bildiride neyin yazılı olması gerektiğini gösteriyor. Bilgi üç türden: yöntem (ne yapıldığı), veri (neyle yapıldığı) ve deney (hangi ayarlarla ve hangi yazılımla çalıştırıldığı). Yeniden çalıştırma üçünü birden ister, çünkü aynı sayıyı almak için her ayrıntı aynı olmalıdır. Tekrara yöntemin kendisi yeter, çünkü gerisi zaten değişecektir.

Gundersen ile Kjensmo 400 bildiriyi taradı ve hiçbirinde gereken bilginin tamamını bulamadı; üç işin her biri için yazılan pay yaklaşık dörtte birdi. Bu bir başarısızlık oranı değil: yazarlar bildirileri yeniden kurmayı denemedi, gereken bilginin yazılıp yazılmadığını saydı. Yazılmamış her ayrıntı, denemeye kalkışan kişinin tahmin etmek zorunda kalacağı bir seçimdir.

Yeniden çalıştırmanın neyi göremediğini Xavier Bouthillier, César Laurent ve Pascal Vincent'ın ICML 2019 çalışması ölçüyor. Sekiz model, yalnız tohum değiştirilerek defalarca eğitiliyor. Kolay bir görevde, el yazısı rakamları tanımada, modellerin sıralaması koşudan koşuya değişiyor; daha zor bir görüntü kümesinde sıra daha kararlı. Tohumu sabitleyip tek koşuya bakan biri kendi sıralamasını her seferinde aynen elde eder ve bu iki durumdan hangisinde olduğunu bilemez.

## Kodsuz yeniden kurmak

Bir tarifin yetip yetmediğini anlamanın yolu, onu gerçekten uygulamak. Edward Raff'ın NeurIPS 2019'da sunduğu çalışmada 1984 ile 2017 arasında yayımlanmış 255 bildiri, yazarın koduna bakılmadan yeniden yazılıyor; koda bakılsaydı bağımsızlık kalmazdı. Metin yetmediğinde ders notları gibi kaynaklara başvuruluyor, 50 bildiride de yazara soruluyor. İddialarının en az dörtte üçü yeni kodla doğrulanan bildiri, kurulmuş sayılıyor.

255 bildirinin 162'si, yani yüzde 63,5'i kurulabildi. Bu, alanın oranı değil. Denemeleri tek bir uzman, kendi ilgisine göre seçtiği bildirilerle yaptı; sayı büyük olasılıkla iyimser.

![Yatay çubuklar, her satırda kurulan bildirilerin oranı; kesikli çizgi ortalamayı, yüzde 63,5'i gösterir. Metnin kaç kez okunduğu: bir okuma 45'te 45, iki üç okuma 78'de 70, dört beş okuma 57'de 33, altı ve üstü 75'te 14. Hiperparametreler: yazılmış 192'de 138, yazılmamış 55'te 21. Sözde kod: hiç yok 79'da 58, yalnız kaba adımlar 57'de 23, ayrıntılı adımlar 102'de 67, koda yakın 17'de 14. Yazara sorulunca: cevap geldi 26'da 22, cevap gelmedi 24'te 1. Alttaki kutuda ilişkili çıkmayanlar: yayın yılı, yayının türü, yayımlandığı yer, ek bölümün bulunması. En altta kayıt: sayılar Raff 2019'un ek tablolarından; birlikte görülme gösterir, neden göstermez.](assets/neyi-yeniden-uretebiliyoruz.svg "Şekil 2 — Yeniden kurma başarısı neyle birlikte değişti")

Şekil 2'de yazarın elinde olan en açık etken hiperparametreler, yani öğrenme oranı gibi eğitimden önce seçilen ayarlar. Yazıldıklarında bildirilerin yüzde 72'si kurulabilmiş, yazılmadıklarında yüzde 38'i. Sözde kod, yani algoritmanın programlama dilinden bağımsız adım listesi, tek başına yetmiyor: yalnız kaba adımları veren bildiriler, hiç sözde kod vermeyenlerden daha seyrek kurulmuş. İş, listenin varlığında değil ayrıntısında.

Şekildeki oranlar birlikte görülmeyi gösterir, nedeni göstermez. Soru sorulan yazar cevap verdiyse 26 bildirinin 22'si, vermediyse 24'ün yalnız 1'i kurulabilmiş. Eksik ayrıntı sorarak tamamlanmış olabilir; cevap alan kişi daha uzun uğraşmış da olabilir. Bu veri ikisini ayırmıyor. Okuma sayısı için de aynısı geçerli: zor iş hem çok okunur hem az kurulur.

Yayın yılı, yayının türü ve yayımlandığı yer bu örnekte başarıyla ilişkili çıkmadı. Bildirileri Raff seçtiği için bu, konferanslar arasında fark olmadığını kanıtlamaz. Yine de 98\. makaledeki uyarıyla uyumlu: hakem bildiriyi okur, okumak yeniden kurmak değildir.

Bir grup ise hiç kurulamadı: birlikte çalışan çok sayıda makine isteyen on bildiri. Raff'ın böyle makinelere erişimi vardı, yani sorun yalnız donanım değil. İki tahmini var ve ikisini de sınayamadığını yazıyor: araçlar henüz olgunlaşmamıştı ya da makinelerin işi nasıl bölüştüğü bildirilerde yazmıyordu.

Kod açık olsaydı ne değişirdi? Raff'ın sayıları bunu söyleyemez, çünkü kodu bilerek okumadı. Gundersen ve üç arkadaşı 2025'te, çok atıf alan 22 yapay zekâ çalışmasını yazarın paylaştığı her şeyi kullanarak denedi. Kodu da verisi de paylaşılmış 7 çalışmanın 6'sından tam ya da kısmi sonuç aldılar, yalnız verisi paylaşılmış 15 çalışmanın 5'inden. Örnek küçük, ama yön beklenen yön: kod, metinde yazılmayan seçimleri taşır. **Açık bilim** (open science), veriyi, kodu, planı ve işe yaramayan denemeleri başkasının denetleyebileceği biçimde paylaşmaktır.

## Kurumun cevabı

Joelle Pineau ve arkadaşlarının JMLR'de 2021'de yayımladığı rapor, NeurIPS konferansının 2019'da bu soruna verdiği üç cevabı anlatıyor: kod paylaşma politikası, gönderirken doldurulan bir kontrol listesi ve kabul edilen bildirileri yeniden denemeye açık bir çağrı.

Politika kodu zorunlu tutmadı, beklediğini yazdı. Son sürümüyle birlikte kod veren bildirilerin oranı bir yılda yüzde 50'nin altından yüzde 74'e çıktı. Bunun ne kadarının politikadan geldiği ayrılamıyor. Yazarlar da programın çalışmaların niteliğini artırdığına dair kesin kanıtları olmadığını ekliyor.

Çağrıda kabul edilen yaklaşık 1.420 bildirinin 173'ü, kabaca sekizde biri, denenmek üzere seçildi; sonunda 84 rapor incelendi. Süreç, son sürümler için tanınan süre dolduktan sonra başladı, böylece paylaşılan kod da kullanılabildi; yazarlarla yazışma herkese açık yürüdü. Kural Raff'ınkinden farklı, yazarın kodu serbest. Onu çalıştıran ekip hesabı, kendi kodunu yazan ekip tarifi sınıyor; bir raporu okurken önce hangisinin yapıldığına bak. O yılın iddialarının büyük çoğunluğu ise bu çağrıda hiç denenmedi.

Kod paylaşılmamışsa işlerin ilki baştan imkânsızdır. Benjamin Haibe-Kains ve arkadaşları 2020'de Nature'da, aynı dergide çıkmış bir meme kanseri taraması çalışmasına bu yüzden itiraz etti. Bulgunun yanlış olduğunu söylemediler; yöntem ayrıntıları ve kod verilmediği için **denetlenemez** olduğunu söylediler. Özgün ekip aynı gün bir ekle yöntem ayrıntılarını genişletti ve en büyük veri kaynağına başvuruyla ulaşılabildiğini yazdı.

## Yeniden üretilebilir ama yanlış

Bilgi tam olduğunda da sonuç yanlış olabilir. Bunun sık rastlanan biçimi **veri sızıntısı** (data leakage): modelin, gerçek kullanımda elinde olmayacak bir bilgiyle eğitilmesi ya da sınanması. Üç yoldan olur:

- **Eğitim ile test ayrı tutulmaz:** test kümesinin bilgisinin veri hazırlığı yoluyla eğitime karışması ya da test satırlarının kendi cevaplarına bakılarak hazırlanması.
- **Cevabın vekili girdiye konur:** yüksek tansiyonu, hastanın tansiyon ilacı kullanmasından "öngörmek". Eğitim ile test kusursuz ayrılmış olsa bile sürer.
- **Test, gerçek kullanıma benzemez:** geleceğin verisiyle eğitip geçmişi tahmin etmek.

Sayash Kapoor ve Arvind Narayanan'ın Patterns'te 2023'te yayımladığı çalışma, 17 alandaki 22 derlemede sızıntı bildirilen 294 bildiri saydı. Bu bir alt sınır: her alanda böyle bir derleme yapılmadı. Yazarlar bir alanı da kendileri inceledi: bir ülkede iç savaş çıkıp çıkmayacağının tahmini. Kodunu ve verisini açan on iki bildirinin dördü, karmaşık modellerin **lojistik bağlanımı** (logistic regression) geçtiğini söylüyordu. Lojistik bağlanım her etkene bir ağırlık verir ve toplamı 0 ile 1 arasında bir olasılığa çevirir; 3\. makaledeki sigmoid nöronun hesabı budur. Dördünde de sızıntı çıktı.

İkinci çalışmayı izleyelim. Puan şunu ölçüyor: rastgele seçilen bir savaş başlangıcına, rastgele seçilen sakin bir yıldan daha yüksek risk verme olasılığı. 0,5 yazı tura, 1 kusursuz. Karmaşık model 0,91, lojistik bağlanım 0,77 almıştı. Kapoor ile Narayanan hesabı aynı veriyle yineledi, puanlar aynen çıktı. Yeniden çalıştırma sınavı geçildi.

Ama verideki boş hücreler, eğitim ve test satırları ayrılmadan, satırın cevabına da bakan bir yöntemle doldurulmuştu. Bunun ne yaptığını uydurma sayılarla görelim. Bir göstergenin dolu satırlardaki ortalaması savaş çıkanlarda 5,2, çıkmayanlarda 4,8 olsun; bu kadar fark rastlantıyla da çıkar. Boş hücrelere, eğitimde de testte de, savaş varsa 5,2, yoksa 4,8 yazılıyor. Model eğitimde "5'ten büyükse savaş" kuralını öğreniyor ve testin doldurulmuş satırlarında hiç yanılmıyor. Gösterge savaşla ilgisiz olsa bile sonuç değişmez, çünkü cevap iki parçada da aynı iki sayıyla hücreye yazıldı.

Eğitim ve test ayrı ayrı doldurulursa testin boşluklarına kendi ortalamaları yazılır. Rastlantıyla oluşan fark orada ters yöne de düşebilir: savaş satırları 4,7, ötekiler 5,1 alır ve eğitimde öğrenilen "5'ten büyükse" kuralı boşa çıkar. Kapoor ile Narayanan gerçek veriyi böyle ayrı doldurunca karmaşık model 0,75'e indi, lojistik bağlanım 0,79 aldı. Sıra tersine döndü.

![Dört satırlık tablo. Başlık: iç savaş tahmininde dört çalışma, sızıntı giderilmeden önce ve sonra. Sütunlar: karmaşık model ve lojistik bağlanım, her biri için bildirilen ve düzeltilmiş puan. Birinci, boşluklar birlikte doldurulmuş: karmaşık 0,94'ten 0,64'e, lojistik 0,83'ten 0,68'e. Vurgulu ikinci, aynı hata: 0,91'den 0,75'e, 0,77'den 0,79'a. Üçüncü, aynı dolgulu veri ve geleceğin verisi: 0,94'ten 0,82'ye, 0,80'den 0,81'e. Dördüncü, cevabın vekilleri ve geleceğin verisi: 0,990'dan 0,974'e, 0,987'den 0,972'ye. Notlar: ilk üç satır eğri altı alan, dördüncü doğruluk; birincide başka bir lojistik bağlanım 0,90'dan 0,57'ye iniyor; üçüncüde zaman sızıntısı da giderilince 0,77'ye 0,80; dördüncüde geçen yılı aynen tahmin etmek 0,975.](assets/sizinti-ve-tersine-donen-sonuc.svg "Şekil 3 — Aynı veri, düzeltilmiş hesap")

Şekil 3'te düzeltmeden sonra ilk iki çalışmada sıra tersine dönüyor, üçüncüde fark 0,01'e iniyor. Dördüncüde karmaşık model, geçen yılın durumunu aynen tahmin etmekten iyi çıkmıyor. Dolgu hatasının neden karmaşık modeli daha çok parlattığını birinci çalışmanın verisi gösteriyor: doldurulan değerler dar bir aralığa yığılmış. Uydurma örneğimizde dolu hücreler 0 ile 50 arasına yayılsaydı savaşı ele veren şey büyük olmak değil, 5,2'nin hemen yakınında olmak olurdu. Çok sayıda karar ağacından kurulan model "değer şu aralıkta mı" diye sorabilir. Her etkene tek ağırlık veren lojistik bağlanım ise yalnız "arttıkça" ya da "azaldıkça" diyebilir. Üstünlük dolgudan geliyordu.

Yazarlar bu sonuçlara "yeniden üretilemez" diyor, çünkü onlara göre hatalı çözümlenmiş bir sonuç, sayısı tutsa da yeniden üretilmiş sayılmaz. 2022 tarihli ön baskıda, bu dört hatanın hiçbirinin bildiriyi okuyarak yakalanamayacağını da yazıyorlar: iddia ile tablo birbirine uyuyordu, kusur tablonun altındaki veri hazırlığındaydı. Aynı ölçütlere uyan üç bildiri daha vardı; kod ve verileri eksik olduğu için onlara bakılamadı bile. Paylaşmak sonucu doğru yapmaz, hatayı bulunabilir yapar.

İstatistik de bu hatayı görmez. Anlamlılık testi, iki puan arasındaki farkın gürültüden büyük olup olmadığına bakar, puanın doğru ölçülüp ölçülmediğine bakmaz. Güven aralığı, yanlış hesaplanmış bir sayının etrafında da dar olabilir. Bunu 72\. makaledeki kirlilikle bir tutma. Orada da sızıntı sözü geçiyordu, ama sınav soruları modelin eğitim derlemine karışıyordu; burada hata veri hazırlanırken yapılıyor. Birini derlemde, ötekini hazırlık adımlarında ararsın.

Kapoor ile Narayanan'ın önerdiği çare bir bilgi çizelgesi: veri nasıl bölündü, her değişken tahmin anında gerçekten elde var mı, test hedeflenen kullanıma benziyor mu, madde madde yazılıyor. Çizelgeyi bu dört bildiriye uyguladılar ve her sızıntı bir soruda göründü. Ama nereye bakacaklarını biliyorlardı; hatayı bilmeyen birinin elinde ne kadarını yakalayacağı ölçülmedi.

## Yayımlanmayanın ağırlığı

Bir eksiklik daha var ve yapılan işle değil, yapılıp **anlatılmayan** işle ilgili. **Negatif sonuç**, denenen şeyin beklenen farkı yaratmadığı sonuçtur. O da bir bulgudur, ama çoğu kez çekmecede kalır.

On bir ekip, işe yaramayan aynı fikri birbirinden habersiz denesin. Her ekibin, ortada fark yokken rastlantıyla "anlamlı" fark bulma olasılığı yüzde 5 olsun. Hiçbirinin bulmama olasılığı 0,95¹¹, yaklaşık yüzde 57; en az birinin bulma olasılığı geriye kalan yüzde 43 (hesap bizim). Yayımlanan o olur, öbür on ekip görünmez. O ekibin verisi üzerinde aynı fark yeniden çalıştırınca da yeniden kurunca da çıkar; rastlantıyı ancak yeni veri ele verir. Yalnız olumlu sonuçlar yayımlandığında literatür denenenleri temsil etmez; buna **yayım yanlılığı** (publication bias) denir. Gerçek ama küçük bir etkide de süzgeç aynı yöne çalışır: az örnekle eşiği, etkiyi rastlantıyla olduğundan büyük ölçenler geçer. Yayımlanan etkiler bu yüzden büyük görünür.

Böyle bir süzgecin bırakacağı iz psikolojide ölçüldü. Açık Bilim İşbirliği'nin Science'ta 2015'te yayımladığı çalışmada ekipler, üç dergiden seçilmiş 100 çalışmayı yeni katılımcılarla tekrarladı. Özgün çalışmaların yüzde 97'si anlamlı sonuç bildirmişti, tekrarların yüzde 36'sı anlamlı çıktı. Etki büyüklüğü, yani ilişkinin 0 (hiç yok) ile 1 (kusursuz) arasındaki gücü, ortalamada 0,40'tan 0,20'ye indi.

Bu, geri kalanı yanlıştı demek değil. Bir tekrar üç nedenle tutmayabilir: özgün sonuç rastlantıydı, iki deney etkiyi değiştiren bir ayrıntıda farklıydı ya da tekrarın kendisi gerçek bir etkiyi kaçırdı. Tek bir tekrar hüküm vermez, kanıtın ağırlığını değiştirir.

"Tuttu" sözünün anlamı da ölçüte bağlı. Aynı çalışmada oran anlamlılık eşiğiyle yüzde 36, tekrarı yapan ekiplerin kendi yargısıyla yüzde 39, özgün etkinin tekrarın güven aralığına düşmesiyle yüzde 47. Özgün sonuçlar yanlı değilse, iki sonuç birleştirildiğinde yüzde 68; en iyimser sayı, kuşkulandığımız varsayıma dayanıyor. Dört ölçüt, dört ayrı sayı, tek bir olgu. Sosyal bilimlerden 164 bildiriyi kapsayan 2026 tarihli daha geniş bir çalışma da on üç ölçüt denedi ve yüzde 29 ile 75 arasında cevaplar aldı. Ölçütü söylenmeden verilen bir tekrar yüzdesi bilgi değildir.

Bu oranlar makine öğrenmesine taşınamaz: deneyler de ölçüler de farklı. Yeni veriyle, çok ekiple ve önceden yazılmış planla yapılmış benzer bir taramaya bu alanda Aralık 2026 itibarıyla rastlamadık. Süzgecin bu alanda da çalıştığını ise Pineau ve arkadaşları yazıyor: alan olumlu sonuç yayımlamaya eğilimli.

Negatif sonucun yayımlanabilmesi, sorunun nasıl kurulduğuna da bağlı. 99\. makalede sayılarını kullandığımız taramada Sharan Narang ve arkadaşları, Transformer'a önerilmiş değişiklikleri ortak bir kurulumda ölçtü ve çoğunun işe yaramadığını buldu. Çalışma yayımlandı. "Hangileri başka bir kurulumda da kazandırır" sorusunun cevabı ne çıkarsa çıksın bir şey öğretir. "Benim değişikliğim iyi mi" sorusu ise hayır cevabı alınca kolayca çekmecede kalır.

## Tekrarlanabilirliğin disiplini

Hangi işe ihtiyacın olduğunu amacın belirler. Yayımlanan sayının o koddan çıktığını görmek ya da kendi kodunda fark ettiğin bir hatayı yeniden ortaya çıkarıp izini sürmek için yeniden çalıştırmak yeter ve en ucuz yol odur. Bir yöntemi kendi sisteminde kullanacaksan tarifin yetip yetmediğini, bir bulguya dayanarak karar vereceksen yeni veride de çıkıp çıkmadığını bilmen gerekir.

Kendi sonucunu yazarken de başkasının tahmin etmek zorunda kalacağı şeyleri yaz: hiperparametreleri, verinin nasıl bölünüp hazırlandığını, kaç şey denediğini ve hangilerinin işe yaramadığını.

Başkasının sonucunda tek bir alışkanlık çoğu işi görür: bir sonucu kullanmadan önce, onu **kimin, hangi düzenekte, hangi sayıyla** elde ettiğini sor.

### Sırada ne var

Sıradaki iş, bir yöntemi başkasının kodu olmadan kurmayı kendi elimizle yapmak: 6\. ve 7\. makaledeki mimari, küçük sayılarla baştan sona. Sorgu, anahtar ve değer matrisleri hangi boyutlarda; bir token gerçekte hangi sayı dizisine dönüşüyor; tek bir ileri geçişin sonunda çıkan dağılım elle takip edilebilir mi?

## Kaynakça

- Gundersen, O. E. & Kjensmo, S. (2018). *State of the Art: Reproducibility in Artificial Intelligence*. AAAI 2018 (Proceedings of the AAAI Conference on Artificial Intelligence 32(1)), s. 1644–1651. [Bağlantı](https://doi.org/10.1609/aaai.v32i1.11503)
- Barba, L. A. (2018). *Terminologies for Reproducible Research*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/1802.03311)
- PyTorch (2024). *Reproducibility*. PyTorch 2.9 belgeleri; son güncelleme Kasım 2024. [Bağlantı](https://docs.pytorch.org/docs/2.9/notes/randomness.html)
- Bouthillier, X., Laurent, C. & Vincent, P. (2019). *Unreproducible Research is Reproducible*. ICML 2019, PMLR 97, 725–734. [Bağlantı](https://proceedings.mlr.press/v97/bouthillier19a.html)
- Raff, E. (2019). *A Step Toward Quantifying Independently Reproducible Machine Learning Research*. NeurIPS 2019. [Bağlantı](https://papers.nips.cc/paper_files/paper/2019/hash/c429429bf1f2af051f2021dc92a8ebea-Abstract.html)
- Gundersen, O. E., Cappelen, O., Mølnå, M. & Nilsen, N. G. (2025). *The Unreasonable Effectiveness of Open Science in AI: A Replication Study*. AAAI 2025 (Proceedings of the AAAI Conference on Artificial Intelligence 39(25)), s. 26211–26219. [Bağlantı](https://doi.org/10.1609/aaai.v39i25.34818)
- Pineau, J., Vincent-Lamarre, P., Sinha, K., Larivière, V., Beygelzimer, A., d'Alché-Buc, F., Fox, E. & Larochelle, H. (2021). *Improving Reproducibility in Machine Learning Research (A Report from the NeurIPS 2019 Reproducibility Program)*. Journal of Machine Learning Research 22(164), 1–20. [Bağlantı](https://jmlr.org/papers/v22/20-303.html)
- Haibe-Kains, B., Adam, G. A., Hosny, A., Khodakarami, F. ve ark. (2020). *Transparency and reproducibility in artificial intelligence*. Nature 586, E14–E16. [Bağlantı](https://doi.org/10.1038/s41586-020-2766-y)
- McKinney, S. M., Karthikesalingam, A., Tse, D., Kelly, C. J., Liu, Y., Corrado, G. S. & Shetty, S. (2020). *Reply to: Transparency and reproducibility in artificial intelligence*. Nature 586, E17–E18. [Bağlantı](https://doi.org/10.1038/s41586-020-2767-x)
- Kapoor, S. & Narayanan, A. (2023). *Leakage and the reproducibility crisis in machine-learning-based science*. Patterns 4(9), 100804. [Bağlantı](https://doi.org/10.1016/j.patter.2023.100804)
- Kapoor, S. & Narayanan, A. (2022). *Leakage and the Reproducibility Crisis in ML-based Science*. arXiv ön baskısı (hakemli değildir); Şekil 3'ün tabloları ekindedir. [Bağlantı](https://arxiv.org/abs/2207.07048)
- Open Science Collaboration (2015). *Estimating the reproducibility of psychological science*. Science 349(6251), aac4716. [Bağlantı](https://doi.org/10.1126/science.aac4716)
- Tyner, A. H. ve ark. (2026). *Investigating the replicability of the social and behavioural sciences*. Nature 652, 143–150. [Bağlantı](https://doi.org/10.1038/s41586-025-10078-y)
- Narang, S. ve ark. (2021). *Do Transformer Modifications Transfer Across Implementations and Applications?*. EMNLP 2021, 5758–5773. [Bağlantı](https://doi.org/10.18653/v1/2021.emnlp-main.465)
