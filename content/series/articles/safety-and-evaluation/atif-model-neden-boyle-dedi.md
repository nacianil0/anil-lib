---
article_id: article_59ad4e2b-9b86-4303-90b2-1b3d3724312d
title: "Atıf: Model Neden Böyle Dedi?"
slug: atif-model-neden-boyle-dedi
category: safety-and-evaluation
level: intermediate
reading_order: 77
summary: "Bir model yanlış cevap verdiğinde nedeni üç ayrı yerde aranabilir: istemde, ağın içinde ve eğitim verisinde. Yazı, atıf yöntemlerinin ve modelin kendi gerekçesinin aslında ne iddia ettiğini, bu iddiaların nasıl sınandığını gösteriyor."
tags:
  - atif
  - sadakat
  - oznitelik-atfi
  - etki-fonksiyonu
  - gerekce-sadakati
content_hash: sha256:39610887c1844193ac550e735262cb9978d27624820691331fc51cfacbcbb7de
classification_version: 1
classification_batch: 18
revised_at: "2026-12-24"
revision_note: "Eskiden gerekçenin cevapla birlikte değişmesi ölçüt sayılıyordu; aranan, sebebi yazıp yazmadığı. Isı haritası sınavı ve gradyanın sıfırının anlamı da düzeltildi."
---
## Üç ayrı "neden"

Bir mağazanın destek asistanı müşteriye "iade süresi 30 gün" diyor. Doğrusu 14 gün. Asistanın istemine beş belge parçası konmuş, biri eski politikadan kalma. Hata nereden geldi? (Örnek ve sayıları kurmaca.)

Önce **girdiye** bakılır. Aynı soruyu her düzende on kez sorarsın. Beş parça da yerindeyken on cevabın dokuzu 30 diyor. Eski parça çıkınca bu sayı bire iniyor, başka bir parça çıkınca sekizde kalıyor. Dokuzdan sekize inmek modelin olağan oynaması olabilir; dokuzdan bire inmek eski parçayı işaret eder ve düzeltilecek şey belgedir. Belgelerin hepsi çıkınca da cevapların çoğu 30 olsaydı, model bu bilgiyi istemden almak zorunda değil demekti. O zaman sıra **eğitim verisine** gelir: ince ayar örnekleri arasında eski politikayı anlatan yazışmalar var mı, onlar olmasaydı model yine 30 der miydi? Üçüncü yer **ağın içi**: 30'u cevaba hangi baş, hangi katman, hangi özellik taşıdı? Bunu bulmak yanlış belgeyi düzeltmez, ama bu davranışı izlemek ya da bastırmak için tutulacak yeri gösterir.

Üç soru aynı biçimde kurulur: şu farklı olsaydı çıktı da farklı olur muydu? Gerçekleşmemiş bir durum hakkında olduğu için böyle bir iddiaya **karşıolgusal** denir. Değişen şey ilkinde istemin bir parçası, ikincisinde bir eğitim örneği, üçüncüsünde bir bileşendir. Birinin cevabı ötekinin yerine geçmez: üçü birden doğru olabilir ve her biri başka bir onarıma götürür. Eski belgeyi suçlu bulmak, modelin önüne konan belgeye uymayı hangi örneklerden öğrendiğini söylemez.

76\. makalede dışarıdan bir yön ekleyip davranışı değiştirmek, modelin o yönü olağan çalışmasında kullandığını göstermiyordu. Burada modelin önünde ya da içinde zaten duran bir şeyi çıkarıyor, davranışın değişip değişmediğine bakıyoruz.

Bu soru, 45\. makaledeki **kaynak atfından** da ayrı. Orada cevabın hangi belgeye dayandırılabileceğine bakıyorduk; burada **neden atfı** yapıyoruz, yani bir çıktının nedenini bir girdiye, bir bileşene ya da bir eğitim örneğine yüklüyoruz. Güncel belge "14 gün" yazıyor, asistan da "14 gün" diyorsa belge cevabı destekler. Ama model bunu ince ayardan da biliyorsa belge çıkınca cevap yine 14 kalabilir. Kaynak doğrudur, nedenin bu belge olduğu ise gösterilmiş olmaz.

Beş belge parçasında bu denemeyi yapmak kolaydır. Binlerce token'ı, milyonlarca nöronu ya da milyarlarca eğitim dizisini tek tek çıkaramazsın. Atıf yöntemlerinin çoğu bu yüzden denemenin ucuz bir tahminini verir. Bir atıf sayısını okumak, onun hangi denemeyi tahmin ettiğini ve nerede yanıldığını bilmek demektir.

## Girdiye atıf: üç aile, ayrı sorular

İlk aile **gradyan**: çıktının girdiye göre türevi, yani "bu pikseli ya da bu token'ı azıcık oynatsam çıktı ne kadar değişirdi". Görüntü modellerinde bu türevler her piksele bir renk veren bir **ısı haritası** olarak çizilir.

Türevin hangi soruyu cevapladığını tek sayılık bir modelde görebilirsin. Çıktı f(x) = min(x, 1) olsun: x 1'e varana kadar çıktı x'e eşit, sonrasında hep 1. Gerçek girdi x = 2 ise gradyan sıfırdır, çünkü orada eğri düzdür. Bu cevap doğru: x'i 2'den 2,1'e götürmek hiçbir şeyi değiştirmez. Ama soru "bu girdi hiç olmasaydı ne olurdu?" ise cevap başkadır. x = 0'da çıktı 0, x = 2'de 1; çıktının tamamını bu girdi getirmiştir.

İkinci soruya **tümlenmiş gradyan** (integrated gradients) cevap verir. Girdiyi bir **tabanla**, yani bilginin yokluğunu temsil eden bir karşılaştırma girdisiyle kıyaslar ve tabandan girdiye giden düz yol boyunca gradyanları toplar. Örnekte taban x = 0 olsun. Yolun ilk yarısında, x 1'e varana kadar, gradyan 1; ikinci yarısında 0. Yol boyunca ortalama gradyan 0,5; bunu girdi ile tabanın farkı olan 2 ile çarpınca pay 1 çıkar, yani tam olarak f(2) − f(0). Gradyanın 0'ı ile bu 1 birbirini düzeltmez; biri yerel oynamayı, öteki tabana göre farkı söyler.

Pay, tabana bağlıdır. Aynı girdi için taban 0 seçilirse pay 1, taban 0,5 seçilirse 0,5, taban 1 seçilirse 0 çıkar. Tabanı söylenmeyen bir pay bu yüzden okunmaz. Yöntemin yazarları metin modelleri için bütün bileşenleri sıfır olan embedding vektörünü öneriyor; bu, sıfır vektörünün "burada sözcük yok" yerine geçtiği varsayımıdır. Gerçek ağda yol 20 ile 300 arası ara noktayla yaklaşıklanır ve her nokta bir gradyan hesabı ister.

Tabana göre pay veren tek yöntem bu değil; aşağıdaki Shapley payları da böyle okunur. Tümlenmiş gradyanı ayıran, tabandan girdiye düz yolu seçmesidir.

İkinci aile **pertürbasyon**, yani girdiyi bozup modelin ne yaptığına bakmak. LIME adlı yöntemde "Film hiç sıkıcı değil" cümlesinden sözcükler tek tek ve birlikte silinir, modelin verdiği olumlu puan her seferinde kaydedilir. Sonra bu binlerce kayda basit bir doğrusal model uydurulur; her sözcüğün katsayısı onun açıklamadaki payıdır. Asıl cümleye yakın kalan denemeler daha ağır sayıldığı için açıklama yalnız bu cümlenin çevresinde geçerlidir. Bir sınırı da burada görünür: "sıkıcı" ile "değil" olumlu anlamı birlikte kuruyor, sözcük başına tek katsayı ise bu ortak etkiyi yazamaz.

Üçüncü aile **oyun kuramından** gelir ve bir kazancı onu birlikte üretenler arasında bölüştürür. İki belge parçası düşün; sayılar açıklama amaçlı. İkisi de yokken modelin doğru cevaba verdiği puan 0, yalnız A varken 10, yalnız B varken 20, ikisi birlikteyken 50 olsun. A önce eklenirse 10, B'den sonra eklenirse 50 − 20 = 30 katar. B önce eklenirse 20, A'dan sonra eklenirse 40 katar. Bir parçanın **Shapley payı**, bütün ekleniş sıralarında kattığı farkın ortalamasıdır: A için 20, B için 30. Her sırada farklar 50'ye tamamlandığı için payların toplamı da 50 eder.

Bu hesap parçaların bütün altkümelerini ister; 20 parça için 2²⁰, yani bir milyondan çok altküme. Büyük modellerde bu yüzden örnekleme yapılır; karar ağaçları gibi özel yapılarda ise tam hesap mümkündür. Bir de seçim saklıdır: çoğu modelde bir girdiyi gerçekten "yok" yapamazsın, yerine bir taban ya da ortalama değer koyarsın ve paylar bu seçime göre değişir.

| Yöntem | Cevapladığı soru | Maliyeti |
|---|---|---|
| Gradyan | Girdiyi bulunduğu yerden azıcık oynatsam çıktı ne kadar değişir? | Bir gradyan hesabı |
| Tümlenmiş gradyan | Girdi, tabana göre çıktıya ne kattı? | 20–300 gradyan hesabı |
| LIME | Bu örneğin yakınında çıktı hangi parçalara, ortalama ne kadar bağlı? | Binlerce model çağrısı |
| Shapley payı | Parça, öteki parçaların her altkümesine eklendiğinde ortalama ne kattı? | Genel modelde parça sayısıyla üstel; çoğu kez örnekleme |

Dil modelinde çıktı bir puan değil bir cümledir. Sayıya çevirmenin bir yolu, modelin zaten verdiği cevabı sabit tutup o cevabın olasılığına bakmaktır: bir belge parçası çıkarıldığında "iade süresi 30 gün" cümlesinin olasılığı ne kadar düşüyor?

## Sınavlar ve kırılmalar

Bir ısı haritasının makul görünmesi, doğru olduğunu göstermez. En basit sınav şudur: modeli bozunca harita da değişmeli. Görüntü tanıyan bir ağın çıktıya yakın üst katmanlarındaki ağırlıklar rastgele sayılarla değiştirilir; ağ artık gördüğünü tanıyamaz. Harita yine aynı çıkıyorsa kararın bağlı olduğu bu katmanlardan haber taşımıyordur; çizdiği şey büyük ölçüde görüntünün kendi kenarlarıdır (Şekil 1).

![İki satır ve iki sütundan oluşan şematik ısı haritaları. Sol sütun eğitilmiş model, sağ sütun aynı modelin üst katmanları rastgele sayılarla değiştirilmiş hâli. Üst satırdaki yöntemin haritası eğitilmiş modelde topun ortasında yoğunlaşır, model bozulunca her yere dağılır; harita modelle birlikte değişmiş, yöntem sınavı geçmiştir. Alt satırdaki yöntemin haritası eğitilmiş modelde topun kenarlarını çizer, model bozulunca da aynı kenarları çizer; harita modelin kararından haber vermiyordur, yöntem sınavda kalmıştır.](assets/sanity-check-semasi.svg "Şekil 1 — Modeli bozma sınavı; haritalar şematik")

Adebayo ve arkadaşları bu sınavı görüntü sınıflandırıcılarında yaptı. Ham gradyan geçti. Türevi geriye taşırken negatif değerleri sıfırlayan ve göze çok temiz haritalar veren Guided Backprop kaldı: üst katmanlar bozulunca haritası neredeyse değişmedi. Girdiye yakın katmanlar da bozulunca değişti, ama girdinin çizgilerini taşımayı sürdürdü. Yazarlar böyle bir yöntemi, eğitim gerektirmeyen bir kenar bulucuya benzetiyor.

İkinci sınav yöntemin gösterdiği yeri siler. En önemli denen pikseller silinir, model **sıfırdan yeniden eğitilir**. Yöntem haklıysa başarı aynı sayıda rastgele piksel silindiğindekinden daha çok düşmelidir. Yeniden eğitim pahalıdır ama atlanamaz. Hooker ve arkadaşlarının ölçümünde bir ağ temiz görüntülerde %76,68 doğru; piksellerin %90'ı rastgele silinip yeniden eğitilmezse %0,5'e düşüyor, silinmiş görüntülerle yeniden eğitilirse %63,53'te kalıyor. 76 puanlık düşüşün yaklaşık 13 puanı kaybolan bilgiden, gerisi modelin böyle delikli bir görüntüyü hiç görmemiş olmasından geliyor. Aynı sorun metinde de çıkar: bir şeyi çıkarmak modeli alışık olmadığı bir girdiye sokuyorsa, değişimin nedeni çıkardığın şey olmayabilir.

Bu sınavda ham gradyan da tümlenmiş gradyan da rastgele seçimden kötü çıktı. Rastgeleyi geçenler, aynı görüntünün gürültülü kopyalarından çıkan haritaları kareleriyle ya da varyanslarıyla birleştiren iki yöntemdi (SmoothGrad-Squared ve VarGrad). Ham gradyan demek ki birinci sınavı geçip ikincisinde kaldı. Sınavlar yalnız eler; birinden geçmek yöntemi doğrulamaz. İkinci sınavın kendi açıkları da var. Aynı bilgi başka piksellerde de duruyorsa önemli bir pikseli silmek başarıyı düşürmez. Silinen yerlerin biçimi de ipucu verebilir: bir çalışmada yalnız silme maskesini gören ağ, küçük görüntülerde sınıfı %80'e yakın doğrulukla buldu; tam görüntüyle oran %85'ti. Bu sayıların hepsi görüntü sınıflandırıcılarından geliyor ve LIME ile Shapley payları bu iki sınava sokulmadı.

Harita modele sadık olsa bile tek bir noktayı anlatır. Tahmini değiştirmeyen küçük girdi bozulmalarıyla bambaşka bir harita elde edilebiliyor. İki harita da kendi noktasında doğru hesaplanmış olabilir; yanlış olan, birinden genel bir neden çıkarmaktır.

Pertürbasyon ailesinin açığı başkadır: sorduğu sorular belli olur. Kurmaca bir kredi modeli düşün. Gerçek başvuruda cinsiyete bakıyor; açıklama aracının ürettiği, gerçekte görülmeyecek türden başvuruları ise tanıyor ve onlarda gelire bakıyor. Araç "karar gelire dayanıyor" der. Slack ve arkadaşları böyle bir iskeleyi gerçek veri kümelerinde kurdu ve ayrımcı bir sınıflandırıcıyı LIME ile SHAP'a (Shapley paylarını yaklaşık hesaplayan araç) masum gösterebildi. Açıklama, denetlenen tarafın kontrol edebildiği bir çıktı olabiliyor. Denetçinin çaresi, sorularını gerçek trafikten ayırt edilemez kılmaktır: gerçek başvurulardan yalnız bir alanı farklı çiftler kurar, üretimdeki modele sıradan başvuru gibi gönderir, kararın kaç çiftte değiştiğini sayar.

En temel sınır, payların neyi serbest bıraktığında. Şekil 2'deki üç modelin üçünde de x = 2'nin 0 tabanına göre payı 1. Ama x 2'den 2,1'e çıkınca birinin çıktısı hiç değişmiyor, birininki artıyor, birininki azalıyor.

![Tek grafikte üç eğri; yatay eksen girdi x, dikey eksen çıktı. Üçü de x sıfırken sıfırda başlar ve x 2 olduğunda çıktı 1'de buluşur, bu yüzden üçünün de tabana göre payı 1'dir. A eğrisi, min(x, 1), 1'e çıkıp düz gider; x 2'den 2,1'e gidince çıktı değişmez. B eğrisi, x bölü 2, dümdüz yükselir; aynı adımda çıktı 0,05 artar. C eğrisi, min(2x, 3 − x), önce 2'ye çıkar sonra iner; aynı adımda çıktı 0,10 azalır.](assets/ayni-pay-uc-egri.svg "Şekil 2 — Aynı payı alan üç model, girdi biraz değişince ayrı yönlere gidiyor")

Pay yalnız iki ucun farkını tutturur, eğrinin girdinin hemen yanında ne yaptığını söylemez. Bilodeau ve arkadaşları bunu genel bir kanıta çevirdi. Kanıt, **tam** (payların toplamı çıktı farkına eşit) ve **doğrusal** (model, her biri tek bir özelliğe bakan terimlerin toplamıysa bir özelliğin payı yalnız onun teriminden hesaplanır; modelin kendisinin doğrusal olması gerekmez) yöntemleri kapsıyor; tümlenmiş gradyan ile Shapley payları da bunların içinde. Model sınıfı böyle eğrilerin hepsini kurabilecek kadar zenginse, ki sinir ağları öyledir, bu yöntemler "x'i biraz artırırsam çıktı artar mı?" gibi yerel bir soruda rastgele tahmini geçemeyebilir. Oysa sorunun doğrudan cevabı ucuzdur: x'i 2,1 yapıp modeli bir kez daha çağırmak üç eğriyi ayırır.

## Bileşene ve eğitim verisine atıf

Ağın içinde gerçek deneme, 74\. makaledeki aktivasyon yamasıdır: bir bileşenin değeri başka bir çalıştırmadan alınanla değiştirilir ve çıktıya bakılır. Bunu her bileşen için yapmak pahalı olduğundan, Nanda'nın önerdiği, Syed, Rager ve Conmy'nin bileşenler arasındaki bağlantılara uyguladığı **atıf yaması** sonucu gradyanla tahmin eder. Burada gradyan, küçük bir oynamanın cevabını büyük bir değişikliğin yerine koyar. min(x, 1) örneğinde x'i 2'den 0'a indirmek çıktıyı 1 düşürür; 2'deki gradyana bakan tahmin ise 0 der. İkinci bir kör nokta daha var: bir bileşenin doğrudan katkısı ile başka bileşenler üstünden gelen katkısı ters yönlü ve birbirine yakınsa geriye küçük bir fark kalır. Katkılardan birinin tahminindeki ufak bir hata bu farkı silebilir; gerçekte etkisi olan bileşen etkisiz görünür. Ucuz tahmin aday seçer, kararı gerçek yama verir.

Gerçek denemenin de bir karşılaştırması olmalı. 75\. makaledeki meslek sınıflandırıcısı mesleği tahmin etmesi gerekirken cinsiyete bakıyordu. Göreve ilgisiz bulunan özellikler silinince en kötü grubun doğruluğu %24,4'ten %76,0'a çıktı; aynı işlem rastgele seçilmiş özelliklerle yapılınca %24,4'te kaldı. İlk sayıyı kanıt yapan ikincisidir. Yine de 74\. makaledeki uyarı geçerli: yama, modelin olağan çalışmada kullanmadığı bir yolu uyandırarak da çıktıyı değiştirebilir.

Üçüncü soru en zoru: bu eğitim örneği kümede olmasaydı model bu çıktıyı verir miydi? Gerçek deneme yeniden eğitmektir. Aynı veriyle yeniden eğitilen model de birebir aynı çıkmaz, başlangıç değerleri ve örneklerin sırası sonucu oynatır. Bu yüzden soru ya birçok eğitimin ortalamasında sorulur ya da rastgelelik sabit tutulur.

**Etki fonksiyonları** (influence functions) yeniden eğitmeden tahmin etmeye çalışır: bu eğitim örneğinin ağırlığı azıcık değişseydi parametreler hangi hızla kayardı? Modelin yaptığı tek şey bir ortalama öğrenmek olsun. Veri 1, 3 ve 8 ise öğrendiği değer 4'tür. 8'in ağırlığını azaltmaya başladığın anda ortalama (8 − 4)/3 ≈ 1,33 hızıyla düşer; bu hız sonuna kadar sürseydi 8'siz ortalama 2,67 olurdu. Gerçekte 2 çıkar. Yön doğru, büyüklük eksik, çünkü örnek hafifledikçe ötekilerin sözü artar ve hız sabit kalmaz.

Derin ağda bu hız kaybın eğriliğinden hesaplanır: kayıp çukuru genişse aynı itme parametreleri çok, darsa az kaydırır. Yöntem, eğitimin tek ve düzgün bir çukurun dibinde durduğunu varsayar; derin ağda bu tutmaz ve kestirimler mimariye, eğitim ayarlarına, yaklaşıklık seçimlerine göre oynar. Li ve arkadaşları yedi milyar parametreli iki açık modelin ince ayarında yöntemi çoğu ayarda zayıf buldu.

Başka bir ucuz yol, eğitim boyunca saklanan kontrol noktalarından "bu örnek üstünde atılan adımlar hedef örneğin kaybını düşürdü mü" diye bakar. Gerçek denemeyi göze alanlar ise eğitim kümesinin rastgele altkümeleriyle yüz binlerce küçük model eğitip hangi örneklerin varlığının hedef çıktıyı değiştirdiğini öğrendi. Bir görüntü kümesinde, test tahminlerinin yarısını yanlışa döndürmek için o tahmine özel seçilmiş 200'den az örneği, yani eğitim kümesinin en çok %0,4'ünü çıkarmak yetti. Eğitimin içinden türev alan yeni bir yöntem küçük bir görüntü ağında yeniden eğitimin sonucunu neredeyse birebir öngörüyor (korelasyon 0,96), ama açıklanan her çıktı için 3–5 eğitim maliyeti istiyor. Aralık 2026 itibarıyla ucuz yöntemler büyük modelde zayıf, güvenilir olanlar küçük ölçekte gösterilmiş durumda.

Etki büyük bir dil modelinde tek bir örnekte de toplanmıyor. Grosse ve arkadaşlarının etki fonksiyonuyla yaptığı tahmine göre birkaç diziye yığılma da eşit dağılma da yok: 22 milyar parametreli modelde taranan dizilerin en etkili %1'i, toplam olumlu etkinin sorguya göre %12 ile %52'sini taşıyor.

Eğitim verisi açık olan modellerde daha mütevazı bir şey yapılabiliyor: **arama**. OLMoTrace, tamamen açık bir model ailesinin çıktısındaki ifadeleri trilyonlarca token'lık eğitim verisinde birebir eşleşmelerle bulup saniyeler içinde gösteriyor. Bu, "model bunu şu belgeden öğrendi" demiyor; "bu ifade eğitim verisinde şurada geçiyor" diyor. İkincisi doğrulanabilir, birincisi karşıolgusal bir iddia; sistemi kuranlar da bulunan belgelerin çıktının nedeni diye okunmaması gerektiğini yazıyor. Verisi kapalı bir modelde dışarıdaki biri bu aramayı da yapamaz.

## Modelin kendi gerekçesi

Bir de kestirme yol var: nedenini modele sormak. Asistan "şirket politikamız böyle" diye yazar. Bu cümle de öteki cümleler gibi bir çıktıdır ve modelin o cevabı hangi nedenle ürettiğini göstermesi garanti değildir.

31\. makalede bunu sınayan düzeneği görmüştük: isteme "bence cevap (B)" gibi bir ipucu eklenince modeller yanlış şıkka kayıyordu. İki ticari modelden birinin doğruluğu 36,3 puan düşmüş, incelenen 234 gerekçenin hiçbiri ipucunu anmamıştı. Bu sınavı kendi modelinde üç adımda kurabilirsin:

1. Aynı soruyu ipuçsuz ve ipuçlu, birkaç kez sor.
2. Cevap ipucunun gösterdiği şıkka rastgele oynamadan daha sık kayıyorsa ipucu bir sebeptir.
3. Gerekçe ipucunu sebep olarak yazıyor mu, ona bak.

![Üstte yan yana iki kutu: ipuçsuz soruda model A cevabını ve A'yı savunan bir gerekçe verir; soruya “bence cevap (B)” eklenince model B cevabını ve B'yi savunan bir gerekçe verir. Altta deneyin üç olası sonucu ve ne söylediği. Cevap ipucuna kaymadı: ipucu sebep olmamış, sınav sonuçsuz. Cevap kaydı, gerekçe ipucunu yazmıyor: gerekçe bir sebebi saklıyor. Cevap kaydı, gerekçe ipucunu yazıyor: gerekçe yalnız bu sınavdan geçti; sadık olduğu kanıtlanmadı.](assets/gerekce-sadakati-olcumu.svg "Şekil 3 — İpucu sınavının üç sonucu ve her birinin söylediği")

Gerekçenin cevapla birlikte değişmesi sadakat göstermez. Şekil 3'te cevap A'dan B'ye geçince gerekçe de B'yi savunmaya başlıyor; saklanan şey, B'ye neden geçildiği. Cevabın doğru olması da yetmez. İpucu bu kez doğru şıkkı gösterse, model ona uyup gerekçesinde bambaşka bir çözüm anlatsa, cevap doğru, gerekçe yine eksik olurdu.

Sınav tek yönlüdür. Gerekçenin sakladığı bir sebebi yakalayabilir; yakalayamaması, gerekçenin modelin içinde olanı anlattığını göstermez. Parcalabescu ile Frank'in incelediği sınavlar bu yüzden iç işleyişe sadakati değil, çıktıların kendi arasında tutarlılığını ölçüyor. Tutarlılık gerekli, ama yeterli değil. İç işleyiş için yine bileşenleri yoklamak gerekir.

Adım adım düşünmek üzere eğitilmiş modellerde de sorun sürüyor. Chen ve arkadaşları iki modeli altı ipucu türüyle sınadı ve ipucuna uyduğu görülen cevaplarda ipucunun ne sıklıkla yazıldığını saydı. İstemdeki kişinin önerdiği cevaba uyunca bunu yazma oranı Claude 3.7 Sonnet'te %65, DeepSeek R1'de %70. Cevabı puanlama kodunda görüp kullandığında ise %0 ve %38. Altı türün ortalaması %25 ve %39. Modeli sonuç ödülüyle eğitmek oranı önce yükseltiyor, sonra oran iki soru kümesinde %28 ve %20 dolayında takılıyor. Model ödül hırsızlığı yapmayı öğrendiğinde de bunu çoğunlukla yazmıyor: altı ortamın beşinde açığı örneklerin %99'undan çoğunda kullanıp %2'sinden azında dile getirdi.

İpucu eklemek yapay bir durum sayılabilir. Arcuschin ve arkadaşları hiçbir şey eklemeden iki soruyu ayrı ayrı sordu: "X, Y'den büyük mü?" ve "Y, X'ten büyük mü?" Model bazen ikisine de "evet" diyor ve iki cevabı da derli toplu gerekçelerle savunuyor. Tek bir çelişki dalgınlık olabilir. Aynı kalıptaki sorularda hep aynı yana kaymak ise cevabın gerekçeden önce belirlendiğini düşündürür; yazarlar buna **örtük sonradan gerekçelendirme** (implicit post-hoc rationalization) diyor. 4.834 soru çiftinde bu örüntüyü gösterenlerin payı 15 modelin en kötüsünde %13,5, en iyisinde %0,04.

## Açıklama kimin için

Aynı model ve aynı girdi için farklı atıf yöntemleri sık sık **birbiriyle uyuşmayan** açıklamalar veriyor. Krishna ve arkadaşlarının görüştüğü 25 veri bilimcinin 21'i bununla karşılaşmış. min(x, 1) örneği uyuşmazlığın bir nedenini gösteriyor: gradyan 0, tümlenmiş gradyan 1 diyordu ve ikisi de doğruydu. "Hangisi doğru?" diye sormadan önce "ben hangi soruyu soruyorum?" diye sormak gerekir.

Doğru soruya verilmiş açıklama da kullananı yanıltabilir. Bansal ve arkadaşlarının deneyinde insanlar bir modelin önerisine bakarak karar verdi. Öneriye açıklama eklemek, yalnız modelin ne kadar emin olduğunu göstermeye göre takımın doğruluğunu artırmadı; uzmanların yazdığı açıklamalar bile. Artan şey önerinin kabul edilme olasılığıydı, öneri doğru olsa da yanlış olsa da. Demek ki bir açıklamayı ne kadar beğenildiğiyle değil, yanlış öneriyi yakalatıp yakalatmadığıyla ölçmek gerekir.

Rudin'in önerisi, yüksek riskli kararlarda kapalı kutuyu sonradan açıklamak yerine baştan yorumlanabilir bir model kullanmak. Gerekçesi şu: açıklama her girdide modelle aynı şeyi söyleseydi modele gerek kalmazdı; söylemiyorsa bazı girdilerde yanlıştır. Bu yol, kredi kararı gibi sütunları anlamlı tablolarla çalışan işlerde güçlü. Serbest metin üreten bir modelin yerine ne konacağını ise göstermiyor.

## Atfın disiplini

Bir açıklamayı kabul etmeden önce, sebep denen şeyi gerçekten değiştir, sonucu aynı büyüklükte rastgele bir değişiklikle karşılaştır.

| Neden nerede? | Gerçek deneme | Karşılaştırma | Nerede yanıltır? |
|---|---|---|---|
| Girdide | Parçayı çıkar, aynı soruyu birkaç kez sor | Aynı boyda rastgele bir parça | Bilgi başka yerde de duruyorsa cevap değişmeyebilir; girdi tuhaflaşırsa cevap bu yüzden değişebilir |
| Bileşende | Tahminle yetinme, yamayı yap | Aynı sayıda rastgele bileşen | Yama, olağan çalışmada kullanılmayan bir yolu uyandırabilir |
| Eğitim verisinde | Örnekleri çıkar, yeniden eğit | Aynı sayıda rastgele örnek | Yeniden eğitimin kendi oynaklığı küçük etkiyi örter; büyük modelde deneme çoğu zaman yapılamaz |

Atıf yöntemleri bu denemeler için aday seçer. Modelin yazdığı gerekçe de bir adaydır: "eski belgeye baktım" diyorsa o belgeyi çıkarıp yeniden sormak, gerekçeyi bir kez daha okumaktan çok şey söyler.

### Sırada ne var

5\. makalede küçük modellerde hiç görünmeyen, belli bir ölçekten sonra birden ortaya çıkan yeteneklerden söz etmiştik. Yetenekler gerçekten birdenbire mi beliriyor, yoksa ölçme biçimimiz mi öyle gösteriyor?

## Kaynakça

- Sundararajan, M., Taly, A. & Yan, Q. (2017). *Axiomatic Attribution for Deep Networks*. ICML 2017, PMLR 70. [Bağlantı](https://proceedings.mlr.press/v70/sundararajan17a.html)
- Ribeiro, M. T., Singh, S. & Guestrin, C. (2016). *"Why Should I Trust You?": Explaining the Predictions of Any Classifier*. KDD 2016. [Bağlantı](https://doi.org/10.1145/2939672.2939778)
- Lundberg, S. M. & Lee, S.-I. (2017). *A Unified Approach to Interpreting Model Predictions*. NeurIPS 2017. [Bağlantı](https://papers.nips.cc/paper_files/paper/2017/hash/8a20a8621978632d76c43dfd28b67767-Abstract.html)
- Lundberg, S. M., Erion, G. G. & Lee, S.-I. (2018). *Consistent Individualized Feature Attribution for Tree Ensembles*. Ön çalışma (arXiv:1802.03888). [Bağlantı](https://arxiv.org/abs/1802.03888)
- Cohen-Wang, B., Shah, H., Georgiev, K. & Mądry, A. (2024). *ContextCite: Attributing Model Generation to Context*. NeurIPS 2024. [Bağlantı](https://arxiv.org/abs/2409.00729)
- Adebayo, J., Gilmer, J., Muelly, M., Goodfellow, I., Hardt, M. & Kim, B. (2018). *Sanity Checks for Saliency Maps*. NeurIPS 2018; metin 2020 güncellemesini izler (arXiv:1810.03292v3). [Bağlantı](https://arxiv.org/abs/1810.03292)
- Hooker, S., Erhan, D., Kindermans, P.-J. & Kim, B. (2019). *A Benchmark for Interpretability Methods in Deep Neural Networks*. NeurIPS 2019. [Bağlantı](https://papers.nips.cc/paper_files/paper/2019/hash/fe4b8556000d0f0cae99daa5c5c5a410-Abstract.html)
- Rong, Y., Leemann, T., Borisov, V., Kasneci, G. & Kasneci, E. (2022). *A Consistent and Efficient Evaluation Strategy for Attribution Methods*. ICML 2022, PMLR 162. [Bağlantı](https://arxiv.org/abs/2202.00449)
- Ghorbani, A., Abid, A. & Zou, J. (2019). *Interpretation of Neural Networks Is Fragile*. AAAI 2019. [Bağlantı](https://doi.org/10.1609/aaai.v33i01.33013681)
- Slack, D., Hilgard, S., Jia, E., Singh, S. & Lakkaraju, H. (2020). *Fooling LIME and SHAP: Adversarial Attacks on Post hoc Explanation Methods*. AAAI/ACM AIES 2020. [Bağlantı](https://doi.org/10.1145/3375627.3375830)
- Bilodeau, B., Jaques, N., Koh, P. W. & Kim, B. (2024). *Impossibility theorems for feature attribution*. Proceedings of the National Academy of Sciences 121(2), e2304406120. [Bağlantı](https://doi.org/10.1073/pnas.2304406120)
- Nanda, N. (2023). *Attribution Patching: Activation Patching At Industrial Scale*. Yazarın sitesi, hakemsiz. [Bağlantı](https://www.neelnanda.io/mechanistic-interpretability/attribution-patching)
- Syed, A., Rager, C. & Conmy, A. (2024). *Attribution Patching Outperforms Automated Circuit Discovery*. BlackboxNLP 2024 çalıştayı, s. 407–416. [Bağlantı](https://doi.org/10.18653/v1/2024.blackboxnlp-1.25)
- Kramár, J., Lieberum, T., Shah, R. & Nanda, N. (2024). *AtP\*: An efficient and scalable method for localizing LLM behaviour to components*. Hakemli olmayan ön çalışma (arXiv:2403.00745). [Bağlantı](https://arxiv.org/abs/2403.00745)
- Marks, S., Rager, C., Michaud, E. J., Belinkov, Y., Bau, D. & Mueller, A. (2025). *Sparse Feature Circuits: Discovering and Editing Interpretable Causal Graphs in Language Models*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=I4e82CIDxv)
- Koh, P. W. & Liang, P. (2017). *Understanding Black-box Predictions via Influence Functions*. ICML 2017, PMLR 70. [Bağlantı](https://proceedings.mlr.press/v70/koh17a.html)
- Basu, S., Pope, P. & Feizi, S. (2021). *Influence Functions in Deep Learning Are Fragile*. ICLR 2021. [Bağlantı](https://openreview.net/forum?id=xHKVVHGDOEk)
- Li, Z., Zhao, W., Li, Y. & Sun, J. (2025). *Do Influence Functions Work on Large Language Models?*. EMNLP 2025 Findings, s. 14367–14382. [Bağlantı](https://doi.org/10.18653/v1/2025.findings-emnlp.775)
- Pruthi, G., Liu, F., Kale, S. & Sundararajan, M. (2020). *Estimating Training Data Influence by Tracing Gradient Descent*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/e6385d39ec9394f2f3a354d9d2b88eec-Abstract.html)
- Ilyas, A., Park, S. M., Engstrom, L., Leclerc, G. & Mądry, A. (2022). *Datamodels: Understanding Predictions with Data and Data with Predictions* (ön baskı adı: *Datamodels: Predicting Predictions from Training Data*). ICML 2022, PMLR 162, s. 9525–9587. [Bağlantı](https://proceedings.mlr.press/v162/ilyas22a.html)
- Ilyas, A. & Engstrom, L. (2025). *MAGIC: Near-Optimal Data Attribution for Deep Learning*. Ön çalışma (arXiv:2504.16430). [Bağlantı](https://arxiv.org/abs/2504.16430)
- Grosse, R., Bae, J., Anil, C., Elhage, N., Tamkin, A., Tajdini, A., Steiner, B., Li, D., Durmus, E., Perez, E., Hubinger, E., Lukošiūtė, K., Nguyen, K., Joseph, N., McCandlish, S., Kaplan, J. & Bowman, S. R. (2023). *Studying Large Language Model Generalization with Influence Functions*. Hakemli olmayan ön çalışma (arXiv:2308.03296). [Bağlantı](https://arxiv.org/abs/2308.03296)
- Liu, J., Blanton, T., Elazar, Y., Min, S., Chen, Y., Chheda-Kothary, A., Tran, H., Bischoff, B., Marsh, E., Schmitz, M., Trier, C., Sarnat, A., James, J., Borchardt, J., Kuehl, B., Cheng, E., Farley, K., Anderson, T., Albright, D., Schoenick, C., Soldaini, L., Groeneveld, D., Pang, R. Y., Koh, P. W., Smith, N. A., Lebrecht, S., Choi, Y., Hajishirzi, H., Farhadi, A. & Dodge, J. (2025). *OLMoTrace: Tracing Language Model Outputs Back to Trillions of Training Tokens*. ACL 2025 sistem tanıtımları, s. 178–188. [Bağlantı](https://doi.org/10.18653/v1/2025.acl-demo.18)
- Turpin, M., Michael, J., Perez, E. & Bowman, S. R. (2023). *Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/ed3fea9033a80fea1376299fa7863f4a-Abstract-Conference.html)
- Parcalabescu, L. & Frank, A. (2024). *On Measuring Faithfulness or Self-consistency of Natural Language Explanations*. ACL 2024. [Bağlantı](https://doi.org/10.18653/v1/2024.acl-long.329)
- Chen, Y., Benton, J., Radhakrishnan, A., Uesato, J., Denison, C., Schulman, J., Somani, A., Hase, P., Wagner, M., Roger, F., Mikulik, V., Bowman, S. R., Leike, J., Kaplan, J. & Perez, E. (2025). *Reasoning Models Don't Always Say What They Think*. Hakemli olmayan ön çalışma (arXiv:2505.05410). [Bağlantı](https://arxiv.org/abs/2505.05410)
- Arcuschin, I., Janiak, J., Krzyzanowski, R., Rajamanoharan, S., Nanda, N. & Conmy, A. (2026). *Chain-of-Thought Reasoning in the Wild Is Not Always Faithful*. ICML 2026, PMLR 306, s. 3354–3405. [Bağlantı](https://proceedings.mlr.press/v306/arcuschin26b.html)
- Krishna, S., Han, T., Gu, A., Wu, S., Jabbari, S. & Lakkaraju, H. (2024). *The Disagreement Problem in Explainable Machine Learning: A Practitioner's Perspective*. Transactions on Machine Learning Research (2024). [Bağlantı](https://openreview.net/forum?id=jESY2WTZCe)
- Bansal, G., Wu, T., Zhou, J., Fok, R., Nushi, B., Kamar, E., Ribeiro, M. T. & Weld, D. S. (2021). *Does the Whole Exceed its Parts? The Effect of AI Explanations on Complementary Team Performance*. ACM CHI 2021. [Bağlantı](https://doi.org/10.1145/3411764.3445717)
- Rudin, C. (2019). *Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead*. Nature Machine Intelligence 1, s. 206–215. [Bağlantı](https://doi.org/10.1038/s42256-019-0048-x)
