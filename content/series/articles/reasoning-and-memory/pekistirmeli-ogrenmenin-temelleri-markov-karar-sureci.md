---
article_id: article_b9c5e861-b1de-4dba-9b12-7841f1d929e1
title: "Pekiştirmeli Öğrenmenin Temelleri: Markov Karar Süreci, Politika ve Ödül"
slug: pekistirmeli-ogrenmenin-temelleri-markov-karar-sureci
category: reasoning-and-memory
level: intermediate
reading_order: 37
summary: "Doğru cevabı göstermeden, yalnız sonda gelen bir sayıyla nasıl öğretirsin? Yazı bu problemi durum, eylem, geçiş ve ödülle kurar, bir seçimin iyiliğini küçük bir hesapla ölçer ve aynı kalıbı token token yazan bir dil modeline uygular."
revised_at: "2026-12-24"
revision_note: "0,99'luk iskonto sabırlı sayılıyor, düşük ödülün kendiliğinden geri ittiği ve sonda gelen ödülün hatalı adımı hiç ayırt edemeyeceği söyleniyordu. Üçü de düzeltildi."
tags:
  - pekistirmeli-ogrenme
  - markov-karar-sureci
  - politika
  - deger-islevi
  - kredi-atama
content_hash: sha256:a98964cf85e0caf3735f248124e11afe6de9bc4fc88eac86cf8cca5c7901529b
classification_version: 1
classification_batch: 8
---
## Karar veren bir şey, değişen bir dünya

Birine satranç öğretirken her hamlesini düzeltebilirsin. Ya da hiç karışmaz, oyun bitince yalnız "kazandın" ya da "kaybettin" dersin. İkinci yolda, oynadığı kırk hamlenin hangisinin işe yaradığını kendisi bulmak zorundadır. Bir dil modelini cevabına doğru ya da yanlış diyerek eğitmek ikinci yola benzer: model binlerce token yazar, sayı en sonda gelir. Böyle bir sayıdan öğrenmenin yöntemine **pekiştirmeli öğrenme** (reinforcement learning) denir.

Denetimli öğrenmede her girdinin doğru çıktısı elindedir. Burada doğru çıktı yok, yalnızca yaptığın şeyin ne kadar iyi gittiğini söyleyen bir sayı var ve o sayı hemen gelmeyebilir. Üstelik sayı yalnız yaptığın seçime aittir. Öbür yolu denemediysen ondan ne geleceğini bilemezsin. Ara sıra başka bir yolu denemek, yani **keşif** (exploration), bu yüzden işin parçasıdır.

Çerçeve dört parçadan kurulu. **Durum** (state): karar anında geleceği kestirmek için bilinmesi gereken her şey. **Eylem** (action): o durumda seçilebilecek şeylerden biri. **Ödül** (reward): eylemin ardından gelen sayı. **Geçiş** (transition): eylemin dünyayı hangi yeni duruma taşıdığı. Döngü buradan kapanır: yeni durumda yeniden karar verilir.

Bir topun iki çubuk arasında gidip geldiği eski Atari oyunu Pong'u al. Eylem çubuğu oynatmak, ödül puandaki değişim, geçiş de oyunun bu hamleden sonra vardığı yerdir. Durum için akla önce ekrandaki görüntü gelir ama tek kare yetmez: topun yerini gösterir, hangi yöne gittiğini göstermez. Son dört kareyi üst üste koyunca yön de görünür. Satrançta dört parçanın içi değişir. Eylem hamledir, geçişin içinde rakibin cevabı vardır, ödül yalnız oyun bitince gelir. Parçalar arasındaki ilişki aynı kalır.

![Kapalı bir döngü şeması. Solda politika diye etiketlenmiş karar veren birim kutusu, sağda durumu güncelleyen çevre kutusu vardır. Soldan sağa giden ok eylem diye adlandırılmıştır. Çevrenin altından çıkıp sola dönerek karar veren birime geri gelen tek bir yol vardır ve bu yolun üzerinde ödül ile yeni durum etiketleri yan yana durur. Döngünün altında bir zaman çizgisi bulunur; üzerindeki tikler sırasıyla durum, eylem, ödül, yeni durum ve yeni eylem diye işaretlenmiştir. Şeklin altında 13. makaledeki düzende tek bir eylem olduğu, bunun bütün cevap olduğu ve ödülü ödül modelinin verdiği yazılıdır.](assets/karar-dongusu.svg "Şekil 1 — Durum, eylem, ödül ve yeni durum")

Şekil 1 bir karar dizisini gösterir, öğrenmeyi göstermez. Karar verenin parametrelerini değiştirmek ayrı bir iştir; dil modellerinde bu, cevaplar toplandıktan sonra yapılır. 13\. makaledeki düzen bu dizinin en kısa hâlidir: model tek bir eylem seçer, o da bütün cevaptır; ödül modeli puanı verir ve deneme biter.

Çerçevenin adı **Markov karar süreci** (Markov decision process); Richard Bellman onu 1957'de bu adla tanımladı. Addaki sıfat bir koşulu taşır: bir sonraki durum ve gelecek ödül, yalnızca **şimdiki duruma ve seçilen eyleme** bağlıdır; oraya nasıl gelindiği önemli değildir. Pong'daki tek kare bu koşulu bozuyordu, çünkü aynı görüntü topun yönüne göre iki ayrı geleceğe açılır. Geçmişte gördüğün bir şey önemliyse çare kolaydır, onu duruma eklersin. Hiç görmediğin şeyi ise ekleyemezsin. Rakibin kapalı kartı böyledir: elinde durumun kendisi değil eksik bir görüntüsü kalır ve aynı görüntü iki ayrı doğru karar isteyebilir.

Bir **bölüm** (episode), başlangıç durumundan bitiş durumuna kadar olan tek bir denemedir. Bir bölümde toplanan ödüllerin toplamına **getiri** (return) denir. Toplam alınırken ileride gelecek ödüller çoğu zaman bir çarpanla küçültülür. Bu çarpana **iskonto** (discount factor) denir ve γ ile gösterilir. Ödüller sırasıyla r₁, r₂, r₃ ise getiri G = r₁ + γ·r₂ + γ²·r₃ + … olur: her adım gecikme, ödülü bir kez daha γ ile çarpar.

Sayıyla: bir bölümde sırasıyla 0, 0 ve 1 ödülleri toplanmış olsun. γ = 1 iken getiri 0 + 0 + 1 = 1'dir; γ = 0,9 iken 0 + 0 + 0,81; γ = 0,5 iken yalnızca 0,25. Aynı bölüm, aynı ödüller, üç farklı getiri.

## Bir sayıyla görelim

Getirinin değişmesi kararı da değiştirebilir. Bir soru sorulmuş olsun ve modelin iki seçeneği bulunsun.

Birinci seçenek, doğrudan cevap vermek. Diyelim bu yolda doğru cevap verme olasılığı 0,5; doğruysa ödül 1, değilse 0. Bu eylemin beklenen getirisi 0,5. Tek denemede ya 1 gelir ya 0; beklenen getiri, aynı soruyu çok kez sorsan elde edeceğin ortalamadır.

İkinci seçenek, önce bir ara adım yazmak. Ara adımın kendisi ödül getirmiyor, ödül yalnızca sonda veriliyor. Ama ara adım yazıldıktan sonraki durumda doğru cevap verme olasılığı 0,6'ya çıkıyor.

İskonto yokken, yani γ = 1 iken, ikinci seçeneğin beklenen getirisi 0 + 1 × 0,6 = 0,6. Bu, birinci seçeneğin 0,5'inden büyük; model ara adım yazmalı.

İskonto γ = 0,8 iken ikinci seçeneğin beklenen getirisi 0 + 0,8 × 0,6 = 0,48 oluyor ve birinci seçeneğin 0,5'inin altına düşüyor. Aynı model, aynı olasılıklar, ters karar. Şekil 2 iki hesabı yan yana koyuyor. Dönüm noktası iki yolun eşitlendiği yerdir: γ = 0,5 ÷ 0,6, yaklaşık 0,83.

![İki dallı bir karar şeması. Üstte soru kutusu vardır; ondan iki ok ayrılır. Sol dal doğrudan cevap vermeyi gösterir; ucunda beklenen getirinin 0,5 olduğu yazılıdır. Sağ dal önce ara adım yazmayı gösterir; ara adım kutusunun kendisinde ödülün sıfır olduğu, ondan sonraki cevap kutusunda ise beklenen ödülün 0,6 olduğu belirtilir. Şeklin alt kısmında iki satırlık bir karşılaştırma vardır: iskonto bir iken sağ dalın getirisi 0,60 ve sol daldan büyüktür; iskonto 0,8 iken sağ dalın getirisi 0,48'e iner ve sol daldan küçük olur. Kazanan dal her iki satırda ayrı ayrı işaretlenmiştir.](assets/iskonto-karari.svg "Şekil 2 — Aynı sayılar, iki farklı iskonto")

Geç gelen ödülü ucuzlatmak iki iş görür. Hiç bitmeyen bir görevde ödüllerin toplamı sonsuza gidebilir ve iki yolu karşılaştıramazsın; 1'den küçük bir γ toplamı sonlu tutar. Biten bir görevde ise ne kadar ileriye bakılacağını ayarlar. 33\. makalede düşünme token'larının faturanın pahalı tarafına yazıldığını görmüştük. γ'yı küçültmek bu sabırsızlığı eğitimin hedefine yazmanın bir yoludur: geç gelen ödül ucuzlayınca uzun düşünmek pahalılaşır. Dil modeli eğitiminde γ yine de çoğu zaman 1 alınır; nedeni aşağıda.

## Politika, değer ve avantaj

Örnekteki ara adımın ödülü 0'dı. Onu iyi bir seçim yapan, ardından gelecek olanlardı. Ardından ne geleceği de karar verenin sonra nasıl davranacağına bağlıdır, bu yüzden önce davranışın kendisine bir ad gerekir.

**Politika** (policy), bir durum verildiğinde hangi eylemin seçileceğini söyleyen kuraldır. Genellikle tek bir eylemi göstermez, eylemler üzerinde bir olasılık dağılımı verir. Dil modelinin her adımda sözlük üzerinde kurduğu dağılım böyle bir politikadır.

**Değer işlevi** (value function), bir durumdan başlayıp o politikayı izlemeye devam edersen beklediğin getiridir. Sözle: "buradan sonrası ne kadar iyi?" Yukarıdaki örnekte, ara adım yazılmış durumun değeri 0,6 idi. 35\. makalede puanını her token'dan sonra veren doğrulayıcı da benzer bir soruya cevap veriyordu: yarım kalmış çözüme bakıp doğru cevapla bitip bitmeyeceğini kestiriyordu. Aynı sorunun eylem başına sorulmuş hâline **eylem-değeri** denir: "bu durumda şu eylemi seçersem beklediğim getiri nedir?" γ = 0,8 iken karşılaştırdığımız iki sayı, 0,5 ve 0,48, birer eylem-değeriydi.

Buradaki "değer", 6\. makaledeki dikkat üçlüsünün değeriyle karışmasın. Oradaki, bir token'ın taşıdığı içerik vektörüdür; buradaki, gelecekte toplanması beklenen ödüldür. İki kavramın sözcükten başka ortak yanı yok.

İki büyüklükten biri öbüründen hesaplanır. Sözle: bir durumda bir eylemi seçmenin değeri, o eylemin hemen getirdiği ödül artı eylemin götürdüğü yeni durumun iskontolanmış değeridir. Sembollerin adları şunlar: s şimdiki durum, a seçilen eylem, r o eylemin hemen getirdiği ödül, s′ eylemin götürdüğü yeni durum; V bir durumun değeri, Q bir durum-eylem çiftinin eylem-değeri. Aynı durumda aynı eylem hep aynı yere götürüyorsa (belirlenimci geçiş) denklem Q(s, a) = r + γ · V(s′) olur; çevre zar atıyorsa aynı ifadenin beklenen değeri alınır. Sayıyla: örneğimizde s soru, a "önce ara adım yaz", r = 0, γ = 0,8, s′ ara adımın yazılmış olduğu durum ve V(s′) = 0,6, dolayısıyla Q = 0,48. Bellman'ın adıyla anılan bu denklem, uzun bir bölümün hesabını tek adımlık parçalara böler.

Bu değerler hazır gelmez, onları da öğrenmek gerekir ve denklem bunun için bir hedef verir. Bir eylemin tahmini, "ödül artı yeni durumun iskontolanmış tahmini" ile tutmuyorsa aradaki fark bir hata sinyalidir ve tahmin o yöne çekilir. Sayıyla: modelimiz başlangıçta "önce ara adım yaz" eyleminin değerini 0,70 sanıyor olsun. Eylem denenir, ödül 0 gelir ve ara adımın yazılmış olduğu durumun tahmini değeri 0,6'dır; hedef 0 + 0,8 × 0,6 = 0,48. Tahmin hedefin 0,22 üstünde kalmış, yani eylem sanıldığı kadar iyi değil; tahmin 0,48'e doğru bir adım çekilir. 2\. makaledeki kayıp fonksiyonunun buradaki karşılığı budur; fark, hedefin sabit bir etiket değil, modelin kendi bir sonraki tahmini olması.

Tahmini tahminle düzeltmek boşa dönen bir çember gibi görünür. Onu doğruya bağlayan yer bölümün sonudur: son adımda bir sonraki tahmin yoktur, hedef gelen ödülün kendisidir. Önce sona yakın tahminler düzelir, sonra onlara bakan öncekiler. Bu öğrenme biçiminin adı zamansal farktır (temporal difference).

**Avantaj** (advantage), bir eylemin değeri ile durumun değeri arasındaki farktır: "bu eylem, burada yapılacak ortalama şeyden ne kadar iyi?" Ortalama, politikanın eylemleri seçme olasılıklarıyla alınır. γ = 1 olsun ve model bu soruda on denemenin yedisinde doğrudan cevap, üçünde ara adım yazsın. Soru durumunun değeri 0,7 × 0,5 + 0,3 × 0,6 = 0,53'tür. Ara adımın avantajı 0,60 − 0,53 = +0,07, doğrudan cevabınki 0,50 − 0,53 = −0,03. Ödülü 0 olan adım, modelin ortalamasından iyi olduğu için biraz daha sık yazdırılmalıdır.

Ödül mutlak, avantaj görelidir. Kolay bir soruda dört cevap da doğruysa hepsinin ödülü 1, avantajı 0'dır ve o sorudan öğrenme sinyali gelmez.

34\. makaledeki GRPO bu farkı cevap düzeyinde kestirir: durum istemdir, eylem bütün cevaptır, ortalama da aynı soruya üretilen cevaplardan gelir. Çıkan tek sayı cevabın her token'ına aynen yazılır. Hangi token'ın onu hak ettiği açık kalır.

## Dil modeli bu çerçeveye nasıl oturuyor

**Durum**, o ana kadar elde olan dizidir: istem artı üretilmiş token'lar. **Eylem**, sözlükten seçilen bir sonraki token'dır; eylem kümesi, 4\. makaledeki sözlüğün kendisidir. **Geçiş**, seçilen token'ın dizinin sonuna eklenmesidir ve **belirlenimcidir**: çevrede hiçbir rastlantı yoktur, bütün belirsizlik politikanın kendi çekilişindedir. **Bölüm**, tur sonu token'ıyla biter. **Ödül** ise 34\. makaledeki gibi çoğu zaman yalnızca sonda verilir: cevap doğru mu, biçim düzgün mü.

![Soldan sağa uzanan tek sıralık dokuz kutu. İlk dört kutu istem token'larını temsil eder ve soluk çizilmiştir; onları dört üretilmiş token kutusu ile bir tur sonu kutusu izler. Dizinin üstünde iki etiket bulunur: ilk altı kutuyu kapsayan bir köşeli ayraç durumun o ana kadarki dizi olduğunu, yedinci kutuya inen bir ok ise eylemin sonraki token olduğunu söyler. Kutuların altındaki ödül satırında üretilmiş token'ların her birine sıfır, tur sonu kutusuna bir ya da sıfır yazılmıştır. Şeklin altında geçişin belirlenimci olduğu ve seçilen token'ın dizinin sonuna eklendiği, ödülün seyrek olduğu ve sayının yalnızca sonda geldiği, tek bir sayının binlerce karara dağıtılacağı ve bu sorunun adının kredi atama olduğu yazılıdır.](assets/token-mdp.svg "Şekil 3 — Token üretimi bir karar dizisi olarak")

Durum bütün dizi olduğu için Markov koşulu kendiliğinden sağlanır, geçmiş zaten içeridedir. 5\. makaledeki bigram durumu tek sözcüğe indirdiği için "hava çok" ile "çorba çok"u ayıramıyordu. Bütün diziyi durum saymanın bedeli, her token'ın yeni bir durum açmasıdır: aynı yarım cevaba bir daha pek uğranmaz. İstemin ucunda durup aynı soruya on altı cevap yazdırmak ve ortalamalarını almak kolaydır, cevabın ortasında böyle hazır bir ortalama yoktur.

Eğitimde araya genellikle ayrıca rastgele token sokulmaz, cevaplar modelin kendi dağılımından çekilir. Keşif bu yüzden modelin aynı soruya farklı cevaplar yazabilmesinden ibarettir. Sıcaklık bu çeşitliliği artırabilir, kesme kuralları daraltır. Doğru bir çözüm hiç örneklenmezse bütün ödüller 0 kalır, cevaplar arasında fark oluşmaz ve o sorudan bir şey öğrenilmez.

34\. makalede tek bir cevabın azami uzunluğunun 32.768 token olduğunu okumuştuk. O cevap, Şekil 3'teki gibi, sonunda tek bir sayı alıyor. Yani otuz iki bini aşkın karar aynı sayıyı paylaşmak zorunda.

Bu soruna alanın verdiği ad **kredi atama** (credit assignment): elde tek bir sonuç varken, o sonucu üreten kararların hangisinin işe yaradığını nasıl söyleyeceksin? Değer işlevi buna bir cevaptır. Her token'dan sonra "buradan doğru cevaba varılır mı?" sorusuna bir tahmin verir; iyi öğrenilmişse tahmin, hatalı bir adımdan sonra düşer. Ama onu iyi öğrenmek ayrı ve pahalı bir iştir.

Değer işlevi yoksa ne olduğuna bir örnekle bak. Bir zincir on adımdan oluşsun, üçüncü adımda hatalı bir işlem yapılsın ve bu hata dördüncü adımda tesadüfen telafi edilerek nihai cevap doğru çıksın. Ödül sondaysa, o cevabın bütün token'ları aynı olumlu işareti alır: hatalı üçüncü adımın olasılığı da artırılır. Bu tek çözümden hatanın yeri okunamaz, çünkü eldeki tek sayı zincirin tamamına aittir.

Çok sayıda çözüm birikince tablo değişir. Hatalı adımı içeren on çözümün sekizi yanlış, içermeyen on çözümün sekizi doğru bitsin. Yirmi çözümün ortalaması 0,5'tir; doğru olan +0,5, yanlış olan −0,5 pay alır. Hatalı adımın payı 2 × 0,5 − 8 × 0,5 = −3, sağlam adımınki +3 eder. Hatalı adım bu kez geri itilir. Yani yalnız sondaki sayıyla da öğrenilebilir; bedeli, şansın etkisini ortalamada eritecek kadar çok örnektir.

Yığının da çözemediği bir durum var. Yanlış bir gerekçe sonucu hiç bozmuyorsa onu içeren çözümler içermeyenler kadar doğru biter ve payı sıfıra yakın kalır. Sorun artık payın dağıtılmasında değil, ödülün gerekçeye hiç bakmamasındadır. 34\. makaledeki "sonuç ödülü gerekçeyi denetlemez" uyarısı bunu söylüyordu.

## Politikayı oynatmanın en sade yolu

Doğru ya da yanlış diyen bir kuralın türevi yoktur; parametreleri hangi yöne iteceksin? Türevi alınan şey ödül değil, seçilen token'ın olasılığıdır. İtiş 5\. makaledekinin aynısıdır: token'ın olasılığı artırılır, toplam 1 kaldığı için ötekilerin payı azalır. İki fark var. Token'ı gerçek bir metin değil modelin kendisi seçmiştir ve itişin gücünü bölümün getirisi belirler. Ronald Williams'ın 1992'de yayımladığı bu yöntemin adı REINFORCE'tur.

Kuralı çıplak getiriyle uygularsan bir boşluk kalır. Getiri 1 ise cevabın token'ları daha olası olur, 0 ise hiçbir şey değişmez; yanlış cevap hiçbir şey öğretmez. "Düşük" getirinin geri itmesi için neye göre düşük olduğu söylenmelidir. Bu yüzden getiriden bir **taban** (baseline) çıkarılır. Dört cevabın ikisi doğruysa ortalama 0,5'tir: doğrular +0,5 ile ileri, yanlışlar −0,5 ile geri itilir.

Çıkarılan sayı seçilen eyleme bağlı değilse güncellemenin beklenen yönü değişmez. İki yollu örnekte bunu elle görebilirsin. 0,7 olasılıklı doğrudan cevap seçildiğinde itiş, onun softmax'tan önceki puanını 1 − 0,7 = 0,3 ile orantılı artırır; ara adım seçildiğinde aynı puanı 0,7 ile orantılı azaltır. Her denemeye aynı sabit eklenirse ortalamadaki etkisi 0,7 × 0,3 − 0,3 × 0,7 = 0 olur. Sık seçilen çok kez ama az, seyrek seçilen az kez ama çok itilir ve ikisi birbirini götürür.

Tabanın ikinci kazancı oynaklıkta. Getiri bir çekilişin sonucudur; aynı politika bir denemede 1, öbüründe 0 alabilir ve güncelleme bu gürültüyü izler. Ortalamaya yakın bir taban itişleri küçültüp gürültüyü azaltır. Ortalamadan uzak bir taban ise artırabilir: taban 10 olsaydı doğru cevap −9, yanlış cevap −10 alırdı ve her güncellemede asıl belirleyici, o sırada hangi cevabın çekildiği olurdu. Sutton ve Barto'nun ders kitabı da durumun değerini doğal taban olarak önerir. Onu seçtiğinde getiriden geriye kalan şey, eylemin avantajının bir tahminidir.

Akla bir zorluk daha gelir. Politikayı değiştirince yalnız seçimlerin değil, kendini içinde bulduğun durumlar da değişir. Bu ikinci etkiyi hesaba katmak için dünyanın nasıl işlediğini bilmen gerekirmiş gibi görünür. Richard Sutton ve arkadaşlarının 1999'da NIPS'te sunduğu politika gradyanı teoremi gerekmediğini gösterir: politikanın kendi denemelerinden ortalama almak yeter. Yani çevreyi modellemeden politikayı iyileştirebilirsin.

Geriye itişin boyu kalıyor. 2\. makalede bunu öğrenme oranı ayarlıyordu ve örnekler sabitti. Burada örnekleri modelin kendisi yazıyor. Dört cevaplık bir grupta aslında daha iyi olan yol şans eseri iki kez yanlış çıkabilir. Modeli aynı dört cevapla defalarca itersen o yolu neredeyse bir daha denemez ve yanıldığını öğrenecek örneği de üretmez.

Bu yüzden bir turda ne kadar uzağa gidileceğine sınır konur. Yaygın yöntem yakınsal politika optimizasyonudur (proximal policy optimization, PPO). Turun başında bir token'ın olasılığı 0,20 olsun. ε = 0,2 ayarıyla, iyi çıkmış bir cevapta onu 0,20 × 1,2 = 0,24'ün üstüne, kötü çıkmış bir cevapta 0,20 × 0,8 = 0,16'nın altına itmenin ek kazancı yoktur. Kırpma terimi denen şey budur. Sonraki turda ölçü, o günkü yeni olasılıktır. 13\. makaledeki KL cezası ise hep başlangıç modeline göre ölçülür: kırpma tek bir sıçramayı, ceza toplam uzaklaşmayı frenler. PPO'nun tanıtıldığı 2017 tarihli çalışma **hakemli değildir**; ilk yazarı John Schulman'ın iki yıl önce ICML'de sunulan güven bölgeli yöntemi (TRPO), aynı işi eski ve yeni politika arasındaki KL uzaklığına konan bir kısıtla görüyordu. GRPO da bu kırpmayı kullanır, yalnız tabanı ayrıca eğitilen bir değer modelinden değil grubun ortalamasından alır.

## Çerçeve nereye kadar oturuyor

Volodymyr Mnih ve arkadaşlarının Nature'da 2015'te yayımladığı çalışma, girdisi yalnızca ekran pikselleri ve puan olan bir öğrenme tarifini, yani aynı algoritmayı, mimariyi ve ayarları, kırk dokuz Atari oyununun her birinde ayrı bir ağ eğitmek için kullandı. Ağların yirmi dokuzu, rastgele oyunun 0, profesyonel insan test oyuncusunun 100 sayıldığı ölçekte yüzde 75'i geçti. Uzun vadeli plan isteyen Montezuma's Revenge'de ise rastgele oyunun düzeyinde kaldı. Bu sistem politikayı ayrıca öğrenmiyordu. Q'yu, yukarıdaki 0,70'ten 0,48'e düzeltme gibi adım adım öğreniyor, sonra Q'su en yüksek eylemi seçiyordu; keşif için arada bir rastgele birini deniyordu.

Kullanılan iskonto 0,99'du. Bire yakın durduğu için sabırlı görünür. Oysa sistem saniyede on beş karar veriyordu; on saniye sonra gelen bir puan 150 karar uzaktaydı ve 0,99¹⁵⁰ ≈ 0,22 ediyordu. Bir γ'nın ne kadar sabırlı olduğunu adım sayısı söyler.

Dil modelinde γ'nın genellikle 1 alınması da buradan anlaşılır. Cevap bir yerde bittiği için toplamı sonlu tutacak bir çarpana ihtiyaç yoktur. 0,99 seçseydin bin token'lık bir cevapta sondaki ödülden ilk token'a yüz binde dört kalırdı. Bedeli şu: γ = 1 iken eğitim uzunluğu görmez, doğruluğu azıcık artıran her uzatmayı kâr sayar. Baştaki tersine dönüş artık eğitim hedefinde değil **faturada** yaşanır. Uzunluğu cezalandırmak isteyen düzen bunu ayrı bir ödül bileşeni olarak yazar. 34\. makalede dil karışmasını önleyen ödül bileşeni başarıyı biraz düşürmüştü; uzunluk cezasının da bedelsiz olacağını varsayma.

Dil modeli Atari'den bölümün boyunda da ayrılır. Eylemi token sayarsan bölüm binlerce karardır, bütün cevabı tek eylem sayarsan tek karardır. Puan ikinci ölçekte verilir, parametreler birincide itilir. Kredi atama bu iki ölçek arasındaki boşluktur.

Ödülün kendisi de değişir. 13\. makaledeki InstructGPT düzeninde KL cezası ödülden düşülür: her token, modeli başlangıç noktasından ne kadar uzaklaştırdıysa o kadar eksi alır. Bu düzende ara token'ların ödülü tam sıfır değildir. Amaç da en çok ödülü toplamak değil, başlangıç modelinden fazla uzaklaşmadan ödülü artırmaktır.

Değer işlevini kestiren modelin bedeli de ağırdır. Çoğu düzende politikaya yakın boyda ikinci bir ağdır ve 19\. makaledeki bellek muhasebesi burada da geçerlidir: ağırlıklar, gradyanlar ve optimizatör durumu bir kez daha ödenir. GRPO bu modeli atar ve belleği kurtarır. Karşılığında cevabın bütün token'ları aynı payı alır, yani kredi atama sorunu büyür. Bu takas yüzünden değer modeli terk edilmiş değil. InstructGPT 6 milyar parametreli bir değer modeli kullanıyordu; 2025'te yayımlanan hakemsiz VAPO çalışması da onu uzun akıl yürütme eğitimine, payı adımlara daha isabetli dağıtabildiği gerekçesiyle geri getirdi.

Çerçevenin vermediği bir güvence var: ödülün doğru yazıldığını varsayar. Eğitim, istediğin şeyi değil ödüle yazdığın şeyi çoğaltır; 13\. makaledeki aşırı optimizasyon buydu.

Açık kalan soru, sonda gelen tek sayının binlerce karara nasıl dağıtılacağı. Peki sayıyı sonda değil, her adımda verseydik?

## Kaynakça

- Bellman, R. (1957). *A Markovian Decision Process*. Journal of Mathematics and Mechanics, 6(4), s. 679–684. [Bağlantı](http://www.iumj.indiana.edu/IUMJ/FULLTEXT/1957/6/56038)
- Shao, Z. ve ark. (2024). *DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models*. arXiv (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2402.03300)
- Williams, R. J. (1992). *Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning*. Machine Learning, 8, s. 229–256. [Bağlantı](https://doi.org/10.1007/BF00992696)
- Sutton, R. S. & Barto, A. G. (2018). *Reinforcement Learning: An Introduction* (2. baskı). MIT Press. [Bağlantı](http://incompleteideas.net/book/the-book-2nd.html)
- Sutton, R. S., McAllester, D., Singh, S. & Mansour, Y. (1999). *Policy Gradient Methods for Reinforcement Learning with Function Approximation*. NIPS 1999. [Bağlantı](https://papers.nips.cc/paper_files/paper/1999/hash/464d828b85b0bed98e80ade0a5c43b0f-Abstract.html)
- Schulman, J., Wolski, F., Dhariwal, P., Radford, A. & Klimov, O. (2017). *Proximal Policy Optimization Algorithms*. arXiv (hakemli değildir). [Bağlantı](https://arxiv.org/abs/1707.06347)
- Schulman, J., Levine, S., Moritz, P., Jordan, M. I. & Abbeel, P. (2015). *Trust Region Policy Optimization*. ICML 2015, PMLR 37. [Bağlantı](https://proceedings.mlr.press/v37/schulman15.html)
- Mnih, V., Kavukcuoglu, K., Silver, D., Rusu, A. A., Veness, J., Bellemare, M. G., Graves, A., Riedmiller, M., Fidjeland, A. K., Ostrovski, G., Petersen, S., Beattie, C., Sadik, A., Antonoglou, I., King, H., Kumaran, D., Wierstra, D., Legg, S. & Hassabis, D. (2015). *Human-level control through deep reinforcement learning*. Nature, 518, s. 529–533. [Bağlantı](https://www.nature.com/articles/nature14236)
- Ouyang, L. ve ark. (2022). *Training language models to follow instructions with human feedback*. NeurIPS 2022. [Bağlantı](https://arxiv.org/abs/2203.02155)
- Yue, Y. ve ark. (2025). *VAPO: Efficient and Reliable Reinforcement Learning for Advanced Reasoning Tasks*. arXiv (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2504.05118)
