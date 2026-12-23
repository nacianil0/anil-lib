---
article_id: article_16f62c83-18b8-47c7-8ea4-8dd458511c53
title: "Yüzüncü Adım: Sezgiden Bilime — Haritanın Sentezi"
slug: yuzuncu-adim-sezgiden-bilime-haritanin-sentezi
category: foundations
level: advanced
reading_order: 100
summary: "Bir ağın eğitim hatası sıfır; öğrenmiş mi? Doksan dokuz makalenin birbirinden uzak konularını, bir sayıya sorulan aynı soru bağlıyor. Fazların birbirini nasıl doğurduğunu gösteren harita ve bu soruyu yeni bir sonuca uygulamanın yolu."
tags:
  - sentez
  - harita
  - geri-cagirma
  - olcut-secimi
  - arastirma-pratigi
content_hash: sha256:7c31e5e0e249eb0e8fad373e11213e6d080795cae079a7724125c2734341fae7
classification_version: 1
classification_batch: 24
revised_at: "2026-12-24"
revision_note: "2. makaledeki 3/14 sınırı ölçümle bulunmuş gibi anlatılıyordu; hesapla bulunmuştu. 0,114'lük kayıp farkının ölçüm değil formül çıktısı olduğu ve fazları neyin bağladığı da düzeltildi."
---
## Bir ara durak

Bir sinir ağına on sınıfa ayrılmış küçük resimler gösteriliyor. Eğitim bitince hata sıfır: ağ, gördüğü her resmin sınıfını doğru söylüyor. Öğrenmiş mi?

96\. makalede anlattığımız bir deneyde Chiyuan Zhang ve arkadaşları aynı ağı aynı ayarlarla iki kez eğitti. Birincisinde etiketler gerçekti, ikincisinde her resme rastgele bir etiket yapıştırıldı. İki eğitimde de hata sıfıra indi. Ağın hiç görmediği resimlerde ise doğruluk birincisinde yüzde 85,75, ikincisinde yüzde 9,78 çıktı; on sınıflı bir problemde kurayla tahmin zaten yüzde 10 tutturur. "Eğitim hatası sıfır" cümlesi iki durumda da doğru ve iki durumda da bambaşka bir şey anlatıyor. Etiketler gerçekken resimle etiket arasında yeni resimlerde de geçerli bir ilişki vardı. Rastgeleyken böyle bir ilişki yoktu ve hatayı sıfırlamanın tek yolu her resmi etiketiyle birlikte ezberlemekti. Sıfır, ağın verilen etiketlere uyabildiğini gösterir; uyarken ne öğrendiğini göstermez.

Buraya kadarki doksan dokuz makale metin üretmekten ajanlara, güvenlikten enerjiye, birbirinden uzak konulardan geçti. Bu deneydeki durum ise dönüp dönüp karşımıza çıktı: sayı doğruydu, hangi koşulda elde edildiği söylenmeyince yanlış anlaşılıyordu. Aynı soru, konuların birbirini nasıl doğurduğunu da açıklıyor.

## Zincirin biçimi

Serinin her fazı elimizde çalışan bir şeyle bitti. Ama o şey, sormadan kabul ettiğimiz bir koşulun altında çalışıyordu. Sonraki faz o kabulü soruya çevirdi.

31 ile 40 arasında modele adım adım yazdırdık, aynı soruyu çok kez denettik, cevapları bir doğrulayıcıdan geçirdik. Bütün bunlar gereken bilginin ağırlıklarda durduğunu varsayıyordu. Ağırlıklarda olmayan bir tarihi model yüz kez denese de hatırlayamaz; 41\. makale bu yüzden bilgiyi dışarıdan getirmekle başladı.

51 ile 60 arasında ajanları puanla, parayla, işi bitirme olasılığıyla ölçtük. Hepsi görevin ne olduğunu bildiğimizi varsayıyordu. 57'de görevi çözmeden puan toplayan ajanları görünce bu kabul sarsıldı ve 61, istediğimiz şeyi doğru yazıp yazamadığımızı sordu. 61'den 70'e kadar her güvenlik iddiası bir ölçüme dayandı. 71 de o ölçümlere döndü: ölçtüğümüz, gerçekten ölçmek istediğimiz şey mi?

![On bir kutuluk dikey akış. Kutularda makale aralığı ve konusu, kutudan sonrakine inen okun yanında o aralıkta sorulmadan kabul edilen şey yazar. 1–10, metni sürdürmek; kabul: metni sürdürmek, soruya cevap vermektir. 11–20, asistan eğitmek; kabul: davranışı yalnız eğitim değiştirir. 21–30, istem yazmak; kabul: yazılan ara adımlar düşünmedir. 31–40, akıl yürütmek; kabul: gereken bilgi ağırlıklarda duruyor. 41–50, dışarıdan bilgi almak; kabul: aracın ne zaman çağrılacağı bellidir. 51–60, ajan kurmak; kabul: görevin ne olduğunu biliyoruz. 61–70, amaç ve güvenlik; kabul: ölçtüğümüz, ölçmek istediğimiz şeydir. 71–80, ölçmek, içine bakmak; kabul: giren de çıkan da metindir. 81–90, görüntü, ses, verimlilik; kabul: altındaki matematiği biliyoruz. 91–97, matematiğini kurmak; kabul: çalışmaları bizim yerimize okuyan var. 98 ve sonrası, okumak, deney kurmak (vurgulu).](assets/serinin-haritasi.svg "Şekil 1 — Her faz, öncekinin sormadan kabul ettiğini açıyor")

Şekil 1'deki oklar aynı güçte değil. 40'tan 41'e geçerken bir varsayım çöktü; 80'den 81'e geçerken çöken bir şey yoktu, yalnız o ana kadar hep metinle çalıştığımız için görüntü ve ses dışarıda kalmıştı. Bazı sorular faz sınırını da beklemedi. 21'de kurduğumuz bağlam penceresinin bellekteki bedeli aynı fazın içinde, 26'da hesaplandı. 71'in açtığı iki sorun, sınav sorularının eğitim verisine sızması ile puanı başka bir modele verdirmek, hemen arkadan 72 ve 73'te ele alındı.

Seriyi bağlayan ikinci bir ip daha var: bir kavram çok sonra, daha genel hâliyle geri geliyor. 2\. makalede üç evlik bir problemde kayıp, bir çanak çiziyordu ve çanağın dikliği 9,333'tü. Öğrenme oranına α dersek, her adım dibe olan uzaklığı (1 − 9,333 × α) ile çarpıyordu. Bu çarpan −1'e vardığında adım seni karşı yamacın aynı yüksekliğine bırakır; α biraz daha büyürse her adımda dipten uzaklaşırsın. Sınır bu yüzden 2 ÷ 9,333, yani 3/14 ≈ 0,214 çıkmıştı.

95\. makale aynı hesabı sabit öğrenme oranıyla inilen her karesel çanak için yaptı: dikliğin yerine λ koy, sınır 2/λ olsun; çanağın birden çok yönü varsa en dik yön belirler. 2'deki hesap yanlış değildi, dardı. Evlerin büyüklüğünü değiştirsen çanağın dikliği de değişir ve 3/14 işe yaramaz; 2/λ yeni sınırı verir. Önce tek bir örnek üzerinde kurulan kavramı sonra genel hâliyle yeniden kurmaya **bilinçli formalizasyon** diyoruz. İkinci anlatım birincisini silmez; onun hangi koşulda, ne kadar geniş bir alanda geçerli olduğunu söyler.

## Her yetenek bir fatura taşıyor

Bir modelin maliyeti sorulduğunda ilk akla gelen işlem sayısı. 8\. makalede bunun kaba kuralını kurmuştuk: eğitimde yapılan işlem ≈ 6 × parametre × token. Kural iki çarpanı birden istiyor; bir modelin "şu kadar token gördüğünü" bilmek, parametre sayısı bilinmeden harcanan hesabı vermez. 9\. makalede bunun sonucunu gördük. Kaplan ve arkadaşlarının 2020'deki tarifi yaklaşık 5,76×10²³ işlemlik bir bütçeyi 800 milyar parametre ile 120 milyar token'a ayırıyordu; Hoffmann ve arkadaşlarının 2022'deki tarifi aynı bütçeyi 69 milyar parametre ile 1,39 trilyon token'a.

Model kullanılmaya başlayınca fatura başka kaynaklara da yazılıyor: 26'da belleğe, 28'de süreye, 60'ta paraya, 90'da enerjiye ve karbona. Bunlar aynı büyüklüğün farklı birimleri değil. Metreyi inçe çevirmek için tek bir sabit sayı yeter. İşlemi saniyeye çevirmek içinse çipin o işte ne kadar dolu çalıştığını bilmen gerekir: 26 ve 89'daki çip saniyede 275 trilyon işlem yapabiliyor, ama tek bir kişiye cevap yazarken ağırlıkların bellekten gelmesini beklediği için bu kapasitenin 229'da birini kullanıyor. İşlemi paraya çevirmek de fiyat listesini ister. 60'taki yirmi turluk ajan görevinde modele toplam 290 bin token'lık girdi gidiyor; tekrar eden kısım istem önbelleğinden okununca girdi aynı kalıyor, bedeli 56.600 token'ın fiyatına iniyor.

Kaynaklar birbirinden ayrı olduğu için bir yöntem birinden kazanıp öbüründen ödeyebilir. 28'deki spekülatif üretimde küçük bir model sıradaki token'ları önden tahmin ediyor, büyük model hepsini tek geçişte denetliyor. Cevap daha çabuk geliyor, ama tutmayan tahminlere harcanan işlem boşa gittiği için toplam işlem artıyor. 85'teki 671 milyar parametreli DeepSeek-V3, token başına yalnız 37 milyarını çalıştırıyor, ama hangi parçasının gerekeceği önceden bilinmediği için 671 milyarının tamamını bellekte tutuyor: hesapta kazanç, bellekte bedel. "Daha verimli" sözünü duyduğunda hangi kaynağın azaldığını, hangisinin arttığını sor.

## Amaç nereye yazılır

Bir modele ne istediğimizi doğrudan veremiyoruz; onu ölçülebilir bir şeyin içine yazmak zorundayız. 12'de bu, örnek cevaplardı. 13'te insanların "bu daha iyi" dediği cevaplardan eğitilen bir ödül modeli, 64'te yazılı ilkeler, 57'de ajanın geçmesi gereken bir sınama oldu. Yazdığımız şey her seferinde istediğimizin yerine duran bir vekildi.

Vekil bir süre iyi yol gösterir, sonra kovalandıkça istenen şeyden kopar. 13'te anlattığımız özetleme çalışmasında model, ödül modelinden yüksek puan alacak özetler yazmaya zorlandı. En uçta ödül modeli, okurların bu özetlerin neredeyse hepsini insan yazımı özete yeğleyeceğini söylüyordu; okurlar yaklaşık yüzde 6'sını yeğledi. Çünkü ödül modeli insan beğenisinin kendisi değil, sınırlı sayıda karşılaştırmadan çıkarılmış bir tahminiydi. Yalnız yüksek puan arayan model, sonunda o karşılaştırmalarda hiç geçmemiş türden özetler yazmaya başladı. Ödül modeli böyle özetlerde hiç sınanmamıştı; puan vermeyi sürdürdü, ama verdiği puan artık beğeniyi izlemiyordu.

Aynı desen 16'da liderlik tablosunun soru biçimine göre ayarlanan modellerde, 57'de işi yapmadan sınamayı geçiren kısayolu bulan ajanlarda yeniden göründü. Üçünde de cetvel başta işe yarıyordu, onu hedefe dönüştürmek bozdu.

## Dışarıya bağlanmak

Bilgi ağırlıklarda yoksa dışarıdan gelmeli, dedik; ama dışarıdan gelen her şey yeni bir hata yeri açıyor. 45'te üçünü ayırmıştık: doğru belge hiç gelmeyebilir, gelir de model onu bırakıp ezberinden cevap verebilir, ya da belgeyi okur ve içinde olmayan bir şey ekler. Son cevabın doğruluğu tek bir sayı olarak verildiğinde bu üçünden hangisinin bozulduğu görünmez.

Model hangi aracı ne zaman çağıracağına kendisi karar vermeye başlayınca, yani 51'de ajan dediğimiz sisteme dönüşünce, başarının anlamı da değişti. 33'te bir soruyu defalarca denetip denemelerden en az birinin tutma olasılığına kapsama demiştik. Doğru cevabı yanlışından ayırabiliyorsan bir tanesinin tutması yeter. Müşterinin biletini değiştiren bir ajanda yetmez: her müşteri kendi biletinin doğru değişmesini ister. Bu yüzden 47'de pass^k'yi, yani k denemenin hepsinin tutma olasılığını tanımladık ve 57'de ajanları onunla ölçtük.

Tek denemede yüzde 90 başaran bir ajan düşün; denemeler birbirinden bağımsız olsun. On denemede en az birinin tutması neredeyse kesindir. Onunun birden tutma olasılığı ise 0,9'un onuncu kuvveti, yaklaşık 0,35. Ajan aynı, yüzde 90 aynı; hangi soruyu sorduğuna göre biri neredeyse kusursuz, öbürü kullanılamaz bir sistem anlatıyor. 40\. makale ikinci hesabı deneme yerine adıma uyguladı: bir görev ne kadar çok adım isterse hepsinin birden tutması o kadar zorlaşır.

## Tekrarlanan tek refleks

Bu konuların hepsinde aynı soru işe yaradı: **bu sayı neyin ölçüsü ve hangi koşulda geçerli?**

Sorunun gerekli olmasının nedeni, bir ölçümün hiçbir zaman yalnız ölçülen şeyden gelmemesi. Sayıyı model, sorular, soruların sorulma biçimi, başarı saydığın çıta ve hesap yöntemi birlikte üretir; elindeki tek rakamda hepsi karışmış durur. Hangisinin ne kadar pay taşıdığını görmenin yolu, ötekileri sabit tutup birini değiştirmektir. Şekil 2 bunu altı sayıya yapıyor.

![Altı satırlık liste. Her satırda bir makale numarası, bir sayı ve altında koşulu ya da kıyası değişince ne olduğu yazar. 9. makale: kayıp farkı 0,114 nat, formülden okunuyor; formül yeniden uydurulunca yaklaşık 0,06. 71. makale: sınav puanı 53,1; doğru şık hep A'dayken 68,2; hep D'deyken 41,2. 33. makale: onda bir olasılıkla çözülen soru: yüz denemede neredeyse kesin; binde bir olasılıkla çözülen soru: yüz denemede yüzde 9,5. 40. makale: yüzde 50 çıtasıyla görev ufku 110 dakika; yüzde 80 çıtasıyla yaklaşık 30 dakika. 96. makale: eğitim hatası sıfır, yeni resimlerde yüzde 85,75; etiketler rastgeleyken hata yine sıfır, yüzde 9,78. 98. makale: kabul edilenlerin yüzde 50,6'sını öbür komite reddetti; kura çeken bir komite yüzde 77,3'ünü reddederdi.](assets/ayni-refleks-alti-yerde.svg "Şekil 2 — Altı sayı ve koşulu değişince olan")

**Nasıl elde edildi?** Yukarıdaki iki bütçe tarifinin arasındaki kayıp farkı, 9\. makalede token başına 0,114 nat'tı; nat kaybın birimi, küçük kayıp daha iyi tahmin demek. Bu fark eğitilmiş iki modelden ölçülmedi. İki kayıp da Hoffmann ve arkadaşlarının deneylerine uydurduğu tek bir formülden okundu. Besiroglu ve arkadaşları formülü 2024'te yeniden uydurdu; onların katsayılarıyla fark yaklaşık 0,06'ya iniyor. İki değer de yayımlanmış katsayılarla bizim hesabımız. Yön aynı kaldı: küçük model ve bol veri yine önde. Büyüklük ise kabaca yarıya indi, yani "ne kadar önde" sorusunun cevabı formülü kimin uydurduğuna bağlıydı.

**Hangi düzende soruldu?** 71\. makalede Zheng ve arkadaşlarının deneyi vardı: 30 milyar parametreli açık bir model, çoktan seçmeli bir genel bilgi sınavında 53,1 alıyor. Sorular ve seçenekler aynı kalıp doğru cevap her soruda A şıkkına taşınınca 68,2, D şıkkına taşınınca 41,2. Model yeni bir şey öğrenmedi, bir şey de unutmadı; puanı 27 puanlık bir aralıkta oynatan şıkların yeriydi. Aynı deneyde başka modeller başka şıkları kayırıyor, yani "A'ya taşı, puan artsın" diye bir kural da yok.

**Ne kadar zordu, çıta neredeydi?** 33'te bir soruyu yüz kez denemek, model onu her denemede onda bir olasılıkla çözüyorsa çözümü neredeyse kesinleştiriyordu. Olasılık binde birse aynı yüz deneme yalnız yüzde 9,5 kapsama getiriyor. 40'ta Kwa ve arkadaşları, 2025'in bir sınır modelinin yarı yarıya bitirebildiği işlerin bir insana 110 dakika sürdüğünü buldu. Aynı modelden beş işin dördünü bitirmesini istersen süre, ekibin sonradan yayımladığı sonuç dosyalarına göre yaklaşık 30 dakikaya iniyor. İkisi de o modelin 2025'teki sonucu, Aralık 2026'nın sınırı değil.

**Neyle kıyaslandı?** 98'de NeurIPS konferansı 2021'de 882 bildiriyi iki ayrı komiteye verdi. Bir komitenin kabul ettiklerinin yüzde 50,6'sını öbürü reddetti. Yazı tura gibi duruyor, değil. Bildirilerin yaklaşık yüzde 22,7'si kabul ediliyordu; kurayla seçen bir komite geri kalanı, yani yüzde 77,3'ü reddederdi. Demek ki hakemlik bir bilgi taşıyor. Ama seçim sıkılaştıkça üstünlük eriyor: yalnız sözlü ve öne çıkan sunumlar kabul edilseydi pay yüzde 88,8 olacaktı, kurada ise 96,9.

Koşul bazen kimse bir şey gizlemeden de kayboluyor. 72'de model sınav sorularını eğitim verisinde zaten görmüştü; puan doğru toplanmıştı ama hatırlamayı da ölçüyordu. 98'de yeni yöntemin ayarları haftalarca aranırken karşısındaki yöntem hazır ayarlarla çalıştırılıyordu; fark hem yöntemin hem de aramanın payını taşıyordu. İkisi de önceki bölümdeki kovalanan vekilden ayrı arızalar ve çareleri de ayrı: birinde görülmemiş soru, öbüründe eşit arama hakkı gerekiyor.

## Aynı sözcük, başka nesne

"Neyin ölçüsü?" sorusu bazen sözcükte takılır, çünkü seride birkaç sözcük birden fazla şeyin adı oldu.

**Değer.** 6\. makalede dikkat üçlüsünün üçüncü öğesiydi; 37\. makalede beklenen getirinin adı oldu. İkisi arasında hiçbir ilişki yok.

**Bellek.** 26\. makalede donanımın belleği, 39 ve 56'da ürünün hatırladığı şey. Birincisi bayt, ikincisi içerik.

**Kapsama.** 33\. makalede `k` denemenin en az birinde çözülen soruların oranı, 83'te üretilen görüntülerin çeşitlilik ölçüsü. İngilizcede aynı sözcüğü (coverage) taşıyan üçüncü bir ölçüye, modelin cevap vermeyi seçtiği soruların payına, 65'te karışmasın diye cevaplama oranı dedik.

**Güvenilirlik.** 50\. makalede getirilen belgenin niteliği, 57'de ajanın aynı görevi her seferinde bitirmesi, 71'de ölçüm aracının tekrarda tutarlı olması.

**Yanlılık.** 45 ve 73'te hakemin kayırması, 93 ve 96'da tahmincinin ortalamada kaçırdığı pay. İngilizcesi (bias) 3\. makaledeki nöronun sabit terimiyle de aynı; ona bu yüzden **sapma** demiştik.

**Yeniden üretme.** 9\. makalede bir çalışmanın bağımsız tekrarı, 55'te bir hatanın kasıtlı olarak yeniden oluşturulması.

Bir terimi gördüğünde hangi fazda olduğunu sormak, çoğu zaman hangi anlamda kullanıldığını da söyler.

## Sezgiden bilime

Bir kavram seride iki kez kuruluyorsa ilkini atlayıp doğrudan ikincisinden başlayabilir misin? Adımları izlersin, ama neye cevap verdiklerini kaçırırsın.

4\. makalede "kral"ın sayılarından "erkek"inkileri çıkarıp "kadın"ınkileri ekleyince "kraliçe"nin yakınına düşmüş, bunun gerçek kelimelerde ne sıklıkla tuttuğuna bakmıştık. 91\. makale aynı işleme başka bir soru sordu: token numaralarıyla da toplama çıkarma yapılır ama sonuç hiçbir anlam taşımaz, öyleyse embedding'lerde farkın bir anlamı olması neye dayanıyor? İlk makale "aritmetik doğru mu" diye soruyordu, ikincisi "bu soru neden sorulabilir" diye. 4'ü okumayan biri 91'deki matematiği izler, ama matematiğin hangi şaşırtıcı gözlemi açıkladığını bilmez.

Bu sıra bir zorunluluk değildi. Goodfellow, Bengio ve Courville'in yaygın ders kitabı doğrusal cebir ve olasılıkla başlar, derin ağlara ikinci kısımda gelir. Orada önce araçları edinir, neye yaradıklarını sonra görürsün. Burada önce soruyla karşılaşmayı seçtik; bunun bedeli, ilk anlatımların yalnız kendi örneklerinde geçerli olması ve sonradan geri dönmeyi gerektirmesi.

## Haritayı kendin çiz

Yeni bir sonuç gördüğünde aynı alışkanlığı dört soruya bölebilirsin. Uydurma bir duyuru alalım: "Yeni modelimiz yarı maliyetle rakibiyle aynı puanı alıyor."

**Sayı hangi koşulda elde edildi?** Puanın hangi sınavdan geldiğini, şıkların sırasının değiştirilip değiştirilmediğini, soruların eğitim verisinde bulunup bulunmadığını ararsın (71, 72). Duyuru bunları yazmıyorsa "aynı puan", iki modelin eşit olduğunu söylemez; biri şıkların yerinden, öbürü ezberden kazanmış olabilir.

**Sözcük burada neyin adı?** "Puan" tek denemenin doğruluğu mu, on denemenin en iyisi mi, on denemenin hepsinin tutması mı (33, 57)? Yukarıdaki yüzde 90'lık ajan bu üç tanımda üç ayrı puan alır.

**Karşılaştırma eşit mi?** Rakibin ayarları da aynı özenle arandı mı (98)? Aranmadıysa eşit puan, yeni modelin geride olduğunu saklıyor olabilir.

**Maliyet hangi kaynakta ölçüldü?** Yarıya inen token fiyatıysa bu bir satış kararı olabilir. Token başına çalışan parametre ise bellekteki yük aynı kalmış olabilir (85). Süreyse toplam işlem artmış olabilir (28).

Bu soruların cevabı çoğu kez çalışmanın ekinde ya da model kartındadır. Hiçbir yerde yazmıyorsa sayıyı yorumlamaya çalışma; koşulun bildirilmediğini söyle, sayıyı da o eksikle birlikte aktar. Dört soru cevaplansa bile bir şey açıkta kalır. İki model aynı sınavı aynı koşulda aldıysa ve biri 71,2, öbürü 70,8 yaptıysa koşullar aradaki farkı açıklamaz; farkın gerçek mi yoksa şans mı olduğunu da söylemez.

Bu haritanın bir de kasıtlı boşluğu var. Buraya kadar hiçbir makale, bir Transformer'ı baştan sona kendi elleriyle kurmadı; mimarinin parçaları 6 ve 7'de ayrı ayrı anlatıldı, eğitim döngüsü 8'de ölçek düzeyinde kuruldu, ama ikisi hiç birleştirilmedi. Bu boşluk bilinçli ve haritanın ilerisinde duruyor.

### Sırada ne var

Koşulları eşitledin ve elinde hâlâ farklı iki sayı var. Aynı model aynı sınava başka sorularla girse puanı yine biraz oynardı. Aradaki fark bu oynamadan büyük mü ve bunu söyleyebilmek için kaç soru gerekir?

## Kaynakça

- Zhang, C., Bengio, S., Hardt, M., Recht, B. & Vinyals, O. (2017). *Understanding deep learning requires rethinking generalization*. ICLR 2017. [Bağlantı](https://openreview.net/forum?id=Sy8gdB9xx)
- Kaplan, J., McCandlish, S., Henighan, T., Brown, T. B., Chess, B., Child, R., Gray, S., Radford, A., Wu, J. & Amodei, D. (2020). *Scaling Laws for Neural Language Models*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2001.08361)
- Hoffmann, J., Borgeaud, S., Mensch, A., Buchatskaya, E., Cai, T., Rutherford, E., de Las Casas, D., Hendricks, L. A., Welbl, J., Clark, A. ve ark. (2022). *An empirical analysis of compute-optimal large language model training*. Advances in Neural Information Processing Systems 35 (NeurIPS 2022). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/c1e2faff6f588870935f114ebe04a3e5-Abstract-Conference.html)
- Pope, R., Douglas, S., Chowdhery, A., Devlin, J., Bradbury, J., Levskaya, A., Heek, J., Xiao, K., Agrawal, S. & Dean, J. (2023). *Efficiently Scaling Transformer Inference*. MLSys 2023. [Bağlantı](https://arxiv.org/abs/2211.05102)
- DeepSeek-AI (2024). *DeepSeek-V3 Technical Report*. arXiv ön çalışması (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2412.19437)
- Stiennon, N., Ouyang, L., Wu, J., Ziegler, D., Lowe, R., Voss, C., Radford, A., Amodei, D. & Christiano, P. F. (2020). *Learning to summarize with human feedback*. Advances in Neural Information Processing Systems 33 (NeurIPS 2020). [Bağlantı](https://proceedings.neurips.cc/paper/2020/hash/1f89885d556929e98d3ef9b86448f951-Abstract.html)
- Besiroglu, T., Erdil, E., Barnett, M. & You, J. (2024). *Chinchilla Scaling: A Replication Attempt*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2404.10102)
- Zheng, C., Zhou, H., Meng, F., Zhou, J. & Huang, M. (2024). *Large Language Models Are Not Robust Multiple Choice Selectors*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=shr9PXz7T0)
- Kwa, T., West, B., Becker, J., Deng, A., Garcia, K., Hasin, M., Jawhar, S., Kinniment, M., Rush, N., Von Arx, S. ve ark. (2025). *Measuring AI Ability to Complete Long Software Tasks*. NeurIPS 2025. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/85069585133c4c168c865e65d72e9775-Abstract-Conference.html)
- METR (2026). *Task-Completion Time Horizons of Frontier AI Models*. Açık veri ve sık sorulan sorular, son güncelleme 8 Eylül 2026 (hakemli değildir). [Bağlantı](https://metr.org/time-horizons/)
- Beygelzimer, A., Dauphin, Y. N., Liang, P. & Wortman Vaughan, J. (2023). *Has the Machine Learning Review Process Become More Arbitrary as the Field Has Grown? The NeurIPS 2021 Consistency Experiment*. NeurIPS 2021 program başkanlarının raporu; hakemlikten geçmemiştir (arXiv:2306.03262). [Bağlantı](https://arxiv.org/abs/2306.03262)
- Goodfellow, I., Bengio, Y. & Courville, A. (2016). *Deep Learning*. MIT Press. [Bağlantı](https://www.deeplearningbook.org/)
