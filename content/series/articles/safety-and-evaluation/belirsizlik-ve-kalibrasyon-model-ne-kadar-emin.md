---
article_id: article_e32d0f7f-090d-4368-86d3-64bf6574e36f
title: "Belirsizlik ve Kalibrasyon: Model Ne Kadar Emin?"
slug: belirsizlik-ve-kalibrasyon-model-ne-kadar-emin
category: safety-and-evaluation
level: intermediate
reading_order: 65
summary: "Bir model 'yüzde 80 eminim' dediğinde bu sayıya ne zaman inanabilirsin? Söylenen güvenin doğru çıkma oranıyla nasıl karşılaştırıldığını, neden bozulduğunu, nerelerden okunduğunu ve susmaya karar verirken ne zaman işe yaradığını gösterir."
tags:
  - kalibrasyon
  - belirsizlik
  - guvenilirlik-diyagrami
  - anlamsal-entropi
  - secici-tahmin
content_hash: sha256:429043e13e4794eea67366e73ec00087e8f31713047a368aaa6b652b0693eaa5
classification_version: 1
classification_batch: 15
revised_at: "2026-12-24"
revision_note: "Kararlı yanlışın kalibrasyon sorunu olmadığı ve sözle söylenen güvenin token olasılığını geçtiği iddiaları düzeltildi; tek sıcaklığın ne zaman yetmediği ve susmak için neyin gerektiği eklendi."
---
## "Eminim" ne demek

Hava durumu "yarın yüzde 70 yağmur" diyor ve ertesi gün yağmıyor. Tahmin yanlış mıydı? Tek güne bakarak bilemezsin. Yüzde 70 denen günleri toplar, kaçında yağdığını sayarsın; on günün yaklaşık yedisinde yağdıysa söz tutuyordur. Bir modelin "yüzde 80 eminim" demesi de ancak böyle sınanır: öyle dediği cevapların yaklaşık yüzde 80'i doğru çıkıyor mu? Modelin o sırada içinde ne olup bittiği bu ölçüye girmez. Söylediği yüzdeyle doğru çıkan cevapların oranı karşılaştırılır.

16\. makalede bu örtüşmeye **kalibrasyon** (calibration) demiştik. Sözü tutan bir yüzdeyle karar verebilirsin: yüksek olanı kullanır, düşük olanı bir insana sorarsın. Yine de tutması tek başına yetmez. Her cevabına aynı yüzdeyi yazan bir modelin sözü de tutabilir ve o model sana hangi cevabı sorman gerektiğini söylemez.

## Cetvel: güvenilirlik diyagramı ve beklenen hata

Bir tahmincinin yüzde p güvenle verdiği cevapların yüzde p'si doğru çıkıyorsa ve bu her p için geçerliyse, o tahminci **kalibreli**dir. Bu bir doğruluk ölçüsü değildir. Evet–hayır sorularını yazı turayla cevaplayıp her seferinde "yüzde 50" diyen biri kalibrelidir; her soruyu bilen ama hep "yüzde 60" diyen bir model kalibreli değildir.

Tek bir cevap ya doğrudur ya yanlış, oran ancak bir öbekte sayılır. Chuan Guo ve arkadaşlarının 2017'de sinir ağlarına uyguladığı yöntem bu yüzden tahminleri güvenlerine göre kutulara ayırır ve her kutunun ortalama güvenini doğruluğuyla karşılaştırır. Bunun çizimine **güvenilirlik diyagramı** (reliability diagram) denir: yatay eksende güven, düşeyde doğruluk vardır, kalibreli model köşegenin üzerindedir, köşegenin altında kalan kutular aşırı güveni gösterir. Sayısı ise **beklenen kalibrasyon hatasıdır** (expected calibration error, ECE; Naeini ve arkadaşları, 2015): her kutuda güvenle doğruluğun farkının mutlak değeri alınır, kutudaki cevap sayısıyla ağırlıklanıp toplanır. Şekil 1 bunu, sayılarını bizim seçtiğimiz yüz cevapla gösteriyor.

![Solda güvenilirlik diyagramı: yatay eksen güven, düşey eksen doğruluk, kesikli köşegen. Beş çubuğun doğruluğu 0,50, 0,55, 0,70, 0,75 ve 0,80; hepsi köşegenin altında kalıyor. Çubuk tepelerini köşegene bağlayan dikey çizgilerin yanında farklar yazıyor: 0,05, 0,10, 0,05, 0,10, 0,15. Sağda aynı kutuların tablosu: her kutuda 20 cevap, ortalama güvenler 0,55, 0,65, 0,75, 0,85 ve 0,95. Altta hesap: 0,2 çarpı 0,45 eşittir 0,09. Toplamdan da aynı sonuç çıkıyor: güvenler 75 doğru söylüyor, 66'sı doğru, fark 9 bölü 100. Notlara göre bu modelin hiçbir cevabında güven 0,5'in altında değil ve sayılar açıklama için seçildi.](assets/guvenilirlik-diyagrami-ve-ece.svg "Şekil 1 — Güvenilirlik diyagramı ve beklenen kalibrasyon hatası: yüz cevaplık bir hesap")

Yüz cevap beş kutuya yirmişer dağılıyor. İlk kutuda ortalama güven 0,55; yirmi cevabın onu doğru, doğruluk 0,50, fark 0,05. İkincide 0,65 ile 0,55, fark 0,10; üçüncüde 0,75 ile 0,70, fark 0,05; dördüncüde 0,85 ile 0,75, fark 0,10; beşincide 0,95 ile 0,80, fark 0,15. Her kutunun ağırlığı 20 ÷ 100 olduğundan hata 0,2 × (0,05 + 0,10 + 0,05 + 0,10 + 0,15) = 0,09. Aynı sayıya toplamdan da varılır. Model bu yüz cevabın 20 × (0,55 + 0,65 + 0,75 + 0,85 + 0,95) = 75'inin doğru olduğunu söylüyor, 66'sı doğru çıkıyor. Bütün kutular aynı yöne saptığı için aradaki 9 puan hatanın kendisidir. Kimi kutu fazla, kimi kutu az güvenli olsaydı toplamda sapmalar birbirini götürürdü, kutu kutu ölçülen hata ise kalırdı.

Bu sayıyı okurken iki şeye dikkat etmek gerekir. Birincisi, yirmi cevapta 0,05'lik fark tek bir cevaptır. Hesabımıza göre kusursuz kalibreli bir model bile böyle yüz cevaplık bir ölçümde ortalama 0,07 hata gösterir. Küçük bir denemeyle modele aşırı güvenli denmez; ölçüm yüzlerce, tercihen binlerce cevap ister. İkincisi, kutunun genişliği sonucu değiştirir. 0,95 güvenli on cevabın sekizi, 0,85 güvenli on cevabın onu doğru olsun. Hepsi tek kutuya düşerse güven de doğruluk da 0,90 çıkar ve hata görünmez olur; iki kutuda ise 0,15'tir. Farklı çalışmaların hataları bu yüzden yan yana konmaz, karşılaştırma aynı kutularla ve aynı çalışmanın içinde yapılır.

Kalibrasyonun neyi ölçmediğini görmek için aynı yüz cevaba iki güven kümesi daha yazalım. İlkinde beş kutunun güveni gerçek doğruluğa çekilsin: 0,50, 0,55, 0,70, 0,75, 0,80. İkincisinde her cevaba 0,66 denilsin, çünkü yüz cevabın 66'sı doğru. Üç modeli üç sayıyla ölçelim (hesap bizim):

| Söylenen güven | Kalibrasyon hatası | Eğri altı alan | Brier puanı |
|---|---|---|---|
| Şekil 1'deki gibi | 0,09 | 0,64 | 0,221 |
| Gerçek oranlara çekilmiş | 0 | 0,64 | 0,211 |
| Hepsine 0,66 | 0 | 0,50 | 0,224 |

Eğri altı alan (AUROC) şunu sorar: rastgele seçilmiş bir doğru cevabın güveni, rastgele seçilmiş bir yanlışınkinden yüksek mi? 1 hep yüksek, 0,5 yazı tura demektir. Güvenleri gerçek oranlara çekmek kalibrasyon hatasını sıfırlıyor ama bu alana dokunmuyor, çünkü cevapların sırası aynı kalıyor. Hepsine 0,66 demek de hatayı sıfırlıyor, ne var ki hiçbir cevabı öbüründen ayırmıyor.

Demek ki iyi bir güven iki şey ister. Dediği sayı tutmalı; bu kalibrasyondur. Doğru cevaba yüksek, yanlışa düşük değer vermeli; buna **ayırt etme** (discrimination) denir. 59\. makale aynı iki niteliği insanın güveniyle modelin güveni arasında karşılaştırmıştı. **Brier puanı** (Brier score) ikisini birden cezalandırır: her cevapta güvenle sonucun (doğruysa 1, yanlışsa 0) farkının karesi alınır, ortalaması hesaplanır, küçük olan iyidir. Glenn Brier bunu 1950'de hava tahmini için yazmıştı.

Güveni hep aynı yöne sapan bir modeli düzeltmeye bazen tek bir sayı yeter. **Sıcaklık ölçekleme** (temperature scaling), 10\. makaledeki sıcaklığı bu işe koşar: modelin bütün logit'lerini aynı T'ye böler. Bir sorunun üç seçeneğinde logit'ler 4, 1 ve 0 olsun. T = 1 iken olasılıklar 0,94, 0,05 ve 0,02'dir (yuvarlanmış); T = 2 iken 0,74, 0,16 ve 0,10. İlk seçenek hâlâ önde, yalnız güveni indi. Cevap değişmediği için doğruluk da değişmez. T'yi seçmek için doğru cevabı bilinen ayrı bir soru kümesi alınır ve doğru cevaplara verilen olasılıkları topluca en yüksek yapan değer aranır. Bu sorular modelin kullanılacağı sorularla aynı türden olmalıdır; yoksa başka bir işteki aşırı güveni düzeltmiş olursun.

Guo ve arkadaşları yüz sınıflı bir görüntü kümesinde, yüz on katmanlı bir ağın hatasını böyle 0,165'ten 0,013'e indirdi. Aynı kümede beş katmanlı eski bir ağın hatası düzeltilmeden 0,05'ti; büyük ağ daha doğru ama daha az kalibreliydi. Ağ eğitim örneklerinin neredeyse hepsini doğru bildikten sonra da kaybını düşürmeyi sürdürebilir, bunun için doğru cevaplara verdiği olasılığı büyütmesi yeter. Yeni sorularda doğruluk bu artışa yetişmez. Yazarlar bunu gözledikleri bir ilişki olarak sunuyor, nedenini kanıtladıklarını söylemiyor.

## Modeller kalibreli mi

Bir dil modelinin olasılıkları neden doğru çıkma oranıyla örtüşsün? Aynı türden on sorunun yedisinde A, üçünde B doğru olsun ve model A'ya her seferinde p olasılığı versin. Ortalama Brier cezası p = 0,5 iken 0,25, p = 0,7 iken 0,21, p = 0,9 iken yine 0,25'tir. En düşük ceza, gerçek oranı söyleyene gider. 8\. makaledeki ön eğitim kaybının formülü başkadır ama en düşük olduğu yer aynıdır: 0,7.

Şimdi cezayı kaldıralım, doğru cevaba 1 puan verelim ve model A'yı p olasılığıyla seçsin. Ortalama puan p = 0,5 iken 0,50, p = 0,7 iken 0,58, p = 0,9 iken 0,66 olur. En çok puanı, hep A diyen alır: 0,70. Kayıp yüzde 70'e yüzde 70 diyeni, ödül aynı cevabı her seferinde vereni en iyi sayıyor. 13\. makaledeki tercih eğitimi modeli ikinci yöne iter ve olasılıklar uçlara kayar. İlk yolun da bir sınırı var: ön eğitimin tutturduğu şey metindeki oranlardır. Metin bir konuda yaygın biçimde yanılıyorsa modelin olasılığı da yanılır.

Ölçümler bu ikiliye uyuyor, ama koşulları var. Saurav Kadavath ve arkadaşlarının 2022 tarihli, hakemli olmayan çalışmasında büyük modeller çeşitli çoktan seçmeli kümelerde kalibreli çıkıyor; yeter ki seçenekler harflendirilsin ve cevap "(B)" biçiminde istensin. Seçeneklerden biri "hiçbiri" yapılınca kalibrasyon bozuluyor. Model büyüdükçe iyileşiyor. Görüntü ağında ise büyük olan daha kötüydü. Zhengbao Jiang ve arkadaşları aynı karşıtlığı kendi dil modellerinde gördü; farkın, eğitim metninin de çok daha büyük olmasından gelebileceğini söylüyorlar.

Tercih eğitiminin etkisini iki rapor gösteriyor, ikisi de hakemli değil. Bir sağlayıcının 2023 raporunda, 16'daki çoktan seçmeli bilgi sınavının bir alt kümesinde ön eğitimden çıkan modelin kalibrasyon hatası 0,007; aynı model post-training'den sonra 0,074. Kadavath ve arkadaşları da insan geri bildirimiyle eğitilmiş modellerin çok kötü kalibreli göründüğünü, ama ölçülen üç sınavın üçünde de aynı sıcaklığın, 2,5'in, sorunu büyük ölçüde giderdiğini buluyor. Tek bir sayının yetmesi, seçenekler arasındaki farkların her soruda benzer ölçüde büyüdüğünü düşündürür. Yazarlar bu ölçümü hızlı bir deneme diye sunuyor ve daha yoğun bir eğitimin böyle düzelmeyecek bozulmalar yaratabileceğini ekliyor.

Bir modelin bir sınavda kalibreli çıkması, başka sorular için söz vermez. Shrey Desai ve Greg Durrett, kısa bir sahnenin nasıl süreceğini dört seçenekten bulmaya eğitilmiş bir modeli ölçtü. Aynı türden sorularda hata 0,018 idi. Yanlış seçenekleri modeli yanıltmak üzere hazırlanmış benzer bir kümede 0,119'a çıktı. Sıcaklık da kurtarmadı: modelin kendi kümesinde en iyi değer 1,10, yeni kümede 2,77 idi. İlk değerle ölçülünce yeni kümedeki hata ancak 0,112'ye indi. Kadavath'ın çalışmasında, cevabı üretmeden "bunu biliyor muyum" olasılığını, P(IK)'yi, söylemeye eğitilen model de başka türden sorulara taşınınca doğruyla yanlışı kısmen ayırmayı sürdürüyor, ama yüzdeleri tutmuyor. Kalibrasyon bir modelin özelliği değil, bir model–dağılım çiftinin özelliğidir.

## Güven nereden okunur

Çoktan seçmeli soruda güven, "(B)" token'ının olasılığıydı. Sohbet modeli çoğu zaman harf değil cümle yazar ve cümlenin olasılığı iki şeyi karıştırır: cevabın doğruluğunu ve o cevabın kaç başka biçimde söylenebileceğini. "Paris" demekle "Fransa'nın başkenti Paris" demek arasında kararsız kalan modelin iki cümleye verdiği olasılık da düşer, oysa cevabından emindir. Şekil 2 olasılığın yanına üç yol daha koyuyor.

![Dört satırlı tablo; sütunlar güven kaynağı, neye bakar, neyi ister ve ne zaman yanıltır. Token olasılığı "(B)" gibi bir token'ın ya da tek bir yazılışın olasılığına bakar, olasılıklara erişim ister; aynı anlam birçok biçimde söylenince ve tercih eğitiminden sonra yanıltır. Sözle söylenen güven modelin yazdığı "yüzde 80 eminim"e bakar, yalnız metin ister; yüzdeler 80 ile 100 arasına yığılır. Tekrarın uyuşması on cevabın aynı çıkıp çıkmadığına bakar, on çağrı ister; hep aynı yanlışı veren modele emin der. Anlamsal entropi on cevabın kaç anlama dağıldığına bakar, on çağrı ve bir sınıflandırıcı ister; aynı kusuru taşır, yüzde de vermez. Altta dördünün de davranışa baktığı yazılıdır.](assets/guvenin-dort-kaynagi.svg "Şekil 2 — Güvenin dört kaynağı ve her birinin yanılttığı yer")

En ucuz yol sormaktır. Modelden cevabının yanına bir yüzde yazmasını istersin; buna **sözel güven** (verbalized confidence) denir. Katherine Tian ve arkadaşları bunu tercih eğitimli modellerde, aynı soruyu on kez sorup en sık gelen cevabın payını güven saymakla karşılaştırdı. İyi çalışan istemlerden biri tek yanıtta dört aday cevap ve her birine bir olasılık istiyordu: bir modelde üç bilgi kümesindeki hata 0,140, 0,256 ve 0,451'den 0,054, 0,065 ve 0,203'e indi. Yazarlar bu istemi, insanlarda başka cevapları da düşünmenin aşırı güveni azaltmasından esinlenerek kurmuş. Üstünlük her modelde ve her istemde aynı değil.

Söylenen yüzdelerin bilinen kusuru yığılmadır. Miao Xiong ve arkadaşlarının ölçtüğü modeller çoğunlukla 80 ile 100 arasında, beşin katı olan sayılar yazıyor. Hepsi birbirine yakın yüzdeler doğruyu yanlıştan zor ayırır: aynı çalışmada bir modelin sözel güveni 0,522, token olasılığı 0,605 eğri altı alan veriyor; ikisi de yazı turanın 0,5'ine yakın. Yüzde istemezsen geriye üslup kalır ve o daha da zayıf bir işarettir. Sabrina Mielke ve arkadaşlarının incelediği bir sohbet modelinin kendinden emin bir dille verdiği bilgi cevaplarının yalnızca yüzde 14'ü doğruydu.

Üçüncü yol tekrardır: aynı soruyu on kez sor, cevapların uyuşmasına bak. 36\. makalede gördük, yanlışlar çoğunlukla dağılır, doğruya giden yollar aynı cevapta buluşur. Uyuşma bu yüzden doğruluğun işaretidir, kanıtı değildir. Jeremy Cole ve arkadaşları güveni, modelin en olası cevabının on denemede kaç kez aynen geldiğiyle ölçtü. Birden çok anlama gelebilen sorularda kalibrasyon hatası, cevabın kendi olasılığı kullanılınca 0,316, tekrar kullanılınca 0,120 çıktı. Doğruluğu yüzde 80'de tutarak cevaplanabilen soruların payı da yüzde 17,4'ten 26,2'ye yükseldi.

Serbest metinde "aynı cevap" ne demektir? 17\. makaledeki çözüm, cevapları sözcüklerine göre değil anlamlarına göre toplamaktı. Bunu küçük bir sınıflandırıcı yapar: birinci cümle doğruysa ikincisi de doğru olur mu, diye bakar. İki yönde de "evet" çıkarsa iki cevap aynı kümeye girer. Şekil 3'ün solundaki beş cevabın üçü Paris'i, biri Lyon'u, biri Marsilya'yı söylüyor. Beşini ayrı dize sayarsan model, 5\. makaledeki yol ayrımı sayısıyla, beş yol arasında kalmış görünür. Anlama göre toplayınca paylar 3/5, 1/5 ve 1/5 olur, sayı 2,6'ya iner. Beşi de aynı anlama gelseydi 1 olurdu. **Anlamsal entropi** (semantic entropy) bu ikinci sayının logaritmasıdır; model kaç anlam arasında dağılıyorsa o kadar büyür.

![Solda "Fransa'nın başkenti?" sorusuna beş cevap: "Paris", "Paris'tir" ve "Fransa'nın başkenti Paris" tek kümede, "Lyon" ikinci, "Marsilya" üçüncü kümede. Dize sayılırsa 5, anlam sayılırsa 2,6 yol ayrımı yazıyor. Altta ayrı bir kutu: beş kez "Lyon", tek küme, 1 yol ayrımı, kararlı ama yanlış. Sağda Kuhn ve arkadaşlarının tablosu: ortalama küme sayısı doğru cevaplanan sorularda CoQA'da 1,27 ve TriviaQA'da 1,89, yanlış cevaplananlarda 1,77 ve 3,89. Hatayı öngörmede anlamsal entropinin eğri altı alanı 0,77 ve 0,83, yalnızca küme sayısınınki 0,66 ve 0,79. Not: on örnek yanlış sorularda ortalama 1,8 ile 3,9 anlama dağılıyor.](assets/anlamsal-entropi-uc-kume.svg "Şekil 3 — Anlamsal entropi: beş dize, üç anlam; kararlı yanlış ise tek küme")

Lorenz Kuhn ve arkadaşlarının şekildeki ölçümünde yanlış cevaplanan sorular ortalamada daha çok anlama dağılıyor, ama hepsi değil. Küme sayısı en az 1 olabileceğinden, CoQA'daki 1,77'lik ortalama yanlış cevaplanan soruların en az yüzde 23'ünde on örneğin tek bir anlamda toplandığını gösterir (hesap bizim: iki ve daha çok kümeye düşenler en çok yüzde 77 olabilir).

Sebastian Farquhar ve arkadaşlarının 2024'te *Nature*'da çıkan çalışması yöntemin hedefini buna göre daraltıyor: 17'de adı geçen **konfabülasyon**, yani yanlış ve keyfî üretim. Model doğruyu taşımadığı için aynı soruya her seferinde başka bir cevap verebilir. Beş veri kümesi ve altı açık modelin otuz birleşiminde anlamsal entropi hatayı ortalama 0,790 eğri altı alanla öngörüyor. Dizeler üzerinden hesaplanan düz entropide bu 0,691, modelin son katmanından doğru–yanlış öngörmeye eğitilmiş bir sınıflandırıcıda 0,687. Bunların hepsi ayırt etme ölçüsüdür. Anlamsal entropi yüzde vermez, hangi cevaba daha az güvenileceğini söyler; yüzdeye çevirmek için cevabı bilinen sorularda ayrıca saymak gerekir.

Yöntem, modelin her seferinde aynı biçimde verdiği yanlışı yakalayamaz, çünkü ölçtüğü şey dağılmadır. On soru düşün, her birinde on örneğin onu da aynı çıksın. Sekiz soruda cevap doğru, ikisinde kararlı bir yanlış olsun. Uyuşmadan okunan güven hepsinde 1, doğruluk 0,8, kalibrasyon hatası 0,2'dir. Güveni hepsinde 0,8'e indirirsen hata sıfırlanır, ama iki yanlış öbür sekizden yine ayrılmaz. Kararlı yanlış böylece ortalamada hesaba katılabilir; hangi cevabın yanlış olduğunu bulmak için tekrarın dışında bir şey, bir kaynak ya da doğrulayıcı gerekir.

Bir beşinci kaynak davranışa değil içeriye bakıyor. Amos Azaria ve Tom Mitchell, modelin ara katmanlarındaki aktivasyondan bir cümlenin doğru mu yanlış mı olduğunu öngören bir sınıflandırıcı eğitti; isabet bir modelde yüzde 71, öbüründe 83. Birinci modele örnek gösterip doğrudan sormak yüzde 56'yı geçmiyor; ikincisi için böyle bir ölçüm yok. Demek ki aktivasyonlarda doğrulukla birlikte giden bir iz var. Bu izin modelin "bildiği" şey mi, doğrulukla birlikte görülen başka bir özellik mi olduğu ayrı bir sorudur.

## Güven ne işe yarar

İlk iş susmaktır. Güveni bir eşiğin altında kalan sorularda cevap vermemeye **seçici tahmin** (selective prediction) denir ve iki sayıyla ölçülür. **Cevaplama oranı** (coverage) cevaplanan soruların payıdır; 33'teki kapsamayla aynı İngilizce sözcük, başka nesne. **Risk** ise cevaplananlar içindeki yanlışların payıdır. Şekil 1'in modeline eşik koyalım:

| En düşük güven | Cevaplama oranı | Doğruluk | Risk |
|---|---|---|---|
| 0,55 | %100 | 0,66 | 0,34 |
| 0,65 | %80 | 0,70 | 0,30 |
| 0,75 | %60 | 0,75 | 0,25 |
| 0,85 | %40 | 0,775 | 0,225 |
| 0,95 | %20 | 0,80 | 0,20 |

Model 0,09'luk hatasına rağmen iyi seçiyor. Güvenleri sırayı bozmadan gerçek oranlara çekseydik kutuların sırası, dolayısıyla cevaplanan sorular ve doğruluk aynı kalırdı. En güvenilir cevapları seçip gerisinde susmak için ayırt etme yeter. 64\. makaledeki insan hakemler de bundan yararlanmıştı: yüzde 75'in altındaki güvenle verilen kararlar ayrılınca kalanların doğruluğu 94'e çıkmıştı. Her cevaba 0,66 diyen kalibreli model ise ya hepsini cevaplar ya hiçbirini.

Sıra da bozulabilir. İki tür soru karışınca aynı 0,6, birinde yüzde 80, öbüründe yüzde 45 doğruluk demek olabilir. Amita Kamath ve arkadaşları modeli, eğitildiği türden ve yabancı türden soruların eşit karışımıyla sınadı; model yabancı sorularda aşırı güvenliydi. Çözümleri, modelin bir soruda yanılıp yanılmayacağını öngören küçük bir kalibratördü. Onu eğitirken başka bir yabancı türden sorular da gösterdiler; doğruluk yüzde 80'de tutulurken cevaplama oranı yüzde 48,2'den 56,1'e çıktı.

Eşik dışarıdan verilmiş bir sayıysa kalibrasyon gerekir. Sınav "yüzde 90'dan eminsen cevapla" desin ve yanlışa 9 puan ceza yazsın. Şekil 1'in modeli 0,95 dediği yirmi soruyu cevaplar: 16 doğru, 4 yanlış, 16 − 4 × 9 = −20 puan. Güvenleri gerçek oranlara çekilmiş hâli en yüksek 0,80 diyebildiği için susar ve 0 alır.

Cezanın 9 olması başa baş hesabından gelir. Güveni tam t olan bir cevap ortalamada ne kazandırmalı ne kaybettirmelidir: t × 1 = (1 − t) × ceza. Buradan ceza = t ÷ (1 − t) çıkar. Eşik 0,9 ise 9, 0,75 ise 3, 0,5 ise 1; 17'deki sınavın 1/3 puanlık cezası da 0,25'lik eşiğe denk gelir. Eşiği aşmayan cevap kaybettirir: eşik 0,75 iken 0,3 güvenli bir tahminin beklenen puanı 0,3 − 0,7 × 3 = −1,8'dir, susmak 0 getirir.

Yaygın sınavların çoğunda eşik sıfırdır. Adam Kalai ve arkadaşlarının 2026'da *Nature*'da çıkan çalışmasının incelediği on ölçütün dokuzu doğruya 1, yanlışa da "bilmiyorum"a da 0 veriyor. Bunun neyi ödüllendirdiği iki modelin aynı 4.326 kısa bilgi sorusundaki sonucunda görülüyor. Biri yüzde 20,6 doğru, 76,8 yanlış cevap veriyor, yüzde 2,6'sında susuyor. Öbürü yüzde 16,0 doğru, 20,8 yanlış, 63,2 cevapsız. Doğruluk tablosu birinciyi öne koyar. Yanlışa 1 puan ceza yazılsaydı yüz soruda birinci −56,2, ikinci −4,8 puan alırdı (hesap bizim).

Yazarlara göre uydurmanın post-training'den sonra da sürmesinin bir nedeni bu puanlama. Sınavı değiştirip modeli yeniden eğiterek bunu sınamış değiller. Önerileri, eşiği sorunun talimatına açıkça yazmak. Ne var ki eşiği yazmak, ona uyulacağı anlamına gelmiyor. Şubat 2026'da sınanan dört öncü model, 0,75'lik ve 0,9'luk eşiğe denk gelen puanlama soruya yazıldığında dördü de eksi puan aldı; hiç cevap vermeyen 0 alırdı. Modelin eşiğe uyabilmesi için kendi yüzdesinin tutması gerekir.

17'deki "kalibre model bazı olgularda uydurmak zorundadır" sonucu bununla çelişmez, çünkü orada sözcük başka bir uyumu anlatıyordu: üretilen metnin istatistiği eğitim metnininkine uyuyor mu? Buradaki anlamda kalibreli bir model aynı soruda düşük bir yüzde yazabilir ya da susabilir. Susmayı ödüllendirmeyen bir sınav ise bunu öğretmez. Aynı şey 13'teki ödül modeli için de geçerli: sinyal hoşa gideni ödüllendiriyorsa, kendinden emin görünen cevap da hoşa gider.

Susmayı doğrudan öğretmenin de bir bedeli var. Qinyuan Cheng ve arkadaşları bir modelin neyi bildiğini aynı soruyu on kez sorarak belirledi, bilmediklerine "bilmiyorum" cevabını yazıp ince ayar yaptı. Modele susması yalnız istemle söylendiğinde yerinde retlerin payı yüzde 29,6, doğru cevapların payı 37,4 idi. İnce ayar ilkini 46,2'ye çıkardı, ikincisini 28,6'ya indirdi: model bildiği soruların daha çoğunda sustu. Ardından gelen tercih eğitimi doğru cevapları 39,3'e geri getirdi, yerinde retler 38,6'ya geriledi.

Güveni okuyan insansa cümlenin biçimi de sonucu değiştiriyor. Sunnie Kim ve arkadaşlarının deneyinde 404 kişi sekiz tıp sorusunu yanıtladı; isteyen başka kaynağa da bakabiliyordu. Bir grup dışında herkes, bilerek soruların yalnız yarısında doğru cevap veren bir sistemi de görüyordu. Uyarısız sistemle doğruluk yüzde 63,9'du. Cevapların yarısına "emin değilim ama…" gibi birinci tekil kişiyle bir uyarı eklenince 72,8'e çıktı. "Belirsiz ama…" gibi kişisiz uyarıda 67,9'du ve bu fark istatistiksel olarak anlamlı değildi. Sistemin cevabını hiç görmeyenler 74,2'deydi. Uyarı, yanlış cevaba uymanın zararını azaltmış ama sistemsiz düzeyin üstüne çıkarmamıştı. Uyarılar cevaplara rastgele konduğu için deney cümlenin etkisini ölçüyor. Uyarı yalnız yanlış cevaplarda çıksa ne kazandırırdı, bunu söylemiyor.

## Kalibrasyonun disiplini

Bir modelin yüzdesine dayanarak karar vereceksen şu sırayı izleyebilirsin:

1. Kendi işinden, doğru cevabını bildiğin birkaç yüz soru topla. Başka bir sınavda ölçülmüş kalibrasyon senin sorularına taşınmayabilir.
2. İhtiyacını adlandır. En güvenilir cevapları seçip gerisini insana bırakacaksan eşik ile doğruluk tablosunu çıkar. "Yüzde 90'ın altındakini yayımlama" gibi sabit bir kuralın varsa o eşiğin üstündeki öbekte söylenenle gerçekleşeni karşılaştır.
3. Güvenler hep aynı yöne sapıyorsa soruların bir yarısıyla tek bir sıcaklık seç, öbür yarısında dene.
4. Yüksek güvenli yanlışları tek tek oku. Model onlarda her seferinde aynı şeyi söylüyorsa hiçbir güven ayarı onları doğrulardan ayırmaz; o konu için kaynak ya da doğrulayıcı koy.
5. Model, istem ya da soru türü değişince baştan say.

### Sırada ne var

Bu makalede kalibrasyonu bozan şey tercih eğitimiydi ve bozulmanın bir kısmını tek bir sıcaklık geri alabiliyordu. Ama 13'teki ödül modeli hoşa gideni ödüllendiriyorsa bozulan yalnızca olasılıklar olmayabilir. On denemede de aynı doğru cevabı veren bir model, kullanıcı karşı çıkınca ne yapar?

## Kaynakça

- Guo, C., Pleiss, G., Sun, Y. & Weinberger, K. Q. (2017). *On Calibration of Modern Neural Networks*. ICML 2017, PMLR 70. [Bağlantı](https://proceedings.mlr.press/v70/guo17a.html)
- Naeini, M. P., Cooper, G. F. & Hauskrecht, M. (2015). *Obtaining Well Calibrated Probabilities Using Bayesian Binning*. AAAI 2015. [Bağlantı](https://doi.org/10.1609/aaai.v29i1.9602)
- Brier, G. W. (1950). *Verification of Forecasts Expressed in Terms of Probability*. Monthly Weather Review 78(1), s. 1–3. [Bağlantı](https://doi.org/10.1175/1520-0493(1950)078%3C0001:VOFEIT%3E2.0.CO;2)
- Kadavath, S., Conerly, T., Askell, A., Henighan, T., Drain, D., Perez, E., Schiefer, N., Hatfield-Dodds, Z., DasSarma, N., Tran-Johnson, E., Johnston, S., El-Showk, S., Jones, A., Elhage, N., Hume, T., Chen, A., Bai, Y., Bowman, S., Fort, S., Ganguli, D., Hernandez, D., Jacobson, J., Kernion, J., Kravec, S., Lovitt, L., Ndousse, K., Olsson, C., Ringer, S., Amodei, D., Brown, T., Clark, J., Joseph, N., Mann, B., McCandlish, S., Olah, C. & Kaplan, J. (2022). *Language Models (Mostly) Know What They Know*. Anthropic, hakemli olmayan ön çalışma (arXiv:2207.05221). [Bağlantı](https://arxiv.org/abs/2207.05221)
- Jiang, Z., Araki, J., Ding, H. & Neubig, G. (2021). *How Can We Know When Language Models Know? On the Calibration of Language Models for Question Answering*. Transactions of the Association for Computational Linguistics 9, s. 962–977. [Bağlantı](https://doi.org/10.1162/tacl_a_00407)
- OpenAI (2023). *GPT-4 Technical Report*. Hakemli olmayan teknik rapor (arXiv:2303.08774). [Bağlantı](https://arxiv.org/abs/2303.08774)
- Desai, S. & Durrett, G. (2020). *Calibration of Pre-trained Transformers*. EMNLP 2020. [Bağlantı](https://doi.org/10.18653/v1/2020.emnlp-main.21)
- Tian, K., Mitchell, E., Zhou, A., Sharma, A., Rafailov, R., Yao, H., Finn, C. & Manning, C. D. (2023). *Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback*. EMNLP 2023. [Bağlantı](https://doi.org/10.18653/v1/2023.emnlp-main.330)
- Xiong, M., Hu, Z., Lu, X., Li, Y., Fu, J., He, J. & Hooi, B. (2024). *Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=gjeQKFxFpZ)
- Mielke, S. J., Szlam, A., Dinan, E. & Boureau, Y.-L. (2022). *Reducing Conversational Agents' Overconfidence Through Linguistic Calibration*. Transactions of the Association for Computational Linguistics 10, s. 857–872. [Bağlantı](https://doi.org/10.1162/tacl_a_00494)
- Cole, J. R., Zhang, M. J. Q., Gillick, D., Eisenschlos, J. M., Dhingra, B. & Eisenstein, J. (2023). *Selectively Answering Ambiguous Questions*. EMNLP 2023. [Bağlantı](https://doi.org/10.18653/v1/2023.emnlp-main.35)
- Kuhn, L., Gal, Y. & Farquhar, S. (2023). *Semantic Uncertainty: Linguistic Invariances for Uncertainty Estimation in Natural Language Generation*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=VD-AYtP0dve)
- Farquhar, S., Kossen, J., Kuhn, L. & Gal, Y. (2024). *Detecting hallucinations in large language models using semantic entropy*. Nature 630, s. 625–630. [Bağlantı](https://doi.org/10.1038/s41586-024-07421-0)
- Azaria, A. & Mitchell, T. (2023). *The Internal State of an LLM Knows When It's Lying*. Findings of EMNLP 2023. [Bağlantı](https://doi.org/10.18653/v1/2023.findings-emnlp.68)
- Kamath, A., Jia, R. & Liang, P. (2020). *Selective Question Answering under Domain Shift*. ACL 2020. [Bağlantı](https://doi.org/10.18653/v1/2020.acl-main.503)
- Kalai, A. T., Nachum, O., Vempala, S. S. & Zhang, E. (2026). *Evaluating large language models for accuracy incentivizes hallucinations* (ön baskı adı: *Why Language Models Hallucinate*). Nature, 653, s. 1047–1051. [Bağlantı](https://doi.org/10.1038/s41586-026-10549-w)
- Cheng, Q., Sun, T., Liu, X., Zhang, W., Yin, Z., Li, S., Li, L., He, Z., Chen, K. & Qiu, X. (2024). *Can AI Assistants Know What They Don't Know?*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/cheng24i.html)
- Kim, S. S. Y., Liao, Q. V., Vorvoreanu, M., Ballard, S. & Vaughan, J. W. (2024). *"I'm Not Sure, But...": Examining the Impact of Large Language Models' Uncertainty Expression on User Reliance and Trust*. FAccT 2024. [Bağlantı](https://doi.org/10.1145/3630106.3658941)
