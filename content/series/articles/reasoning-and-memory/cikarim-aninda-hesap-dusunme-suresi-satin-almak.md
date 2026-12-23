---
article_id: article_4a385bc9-4619-4aef-a664-7b1d9c1957f2
title: "Çıkarım Anında Hesap: Düşünme Süresi Satın Almak"
slug: cikarim-aninda-hesap-dusunme-suresi-satin-almak
category: reasoning-and-memory
level: intermediate
reading_order: 33
summary: "Eğitimi bitmiş bir modele aynı soruyu tekrar tekrar çözdürmek ne zaman değer? Daha çok denemenin hangi sorularda işe yaradığını, çıkan cevapların doğrusunu seçmenin neden ayrı bir iş olduğunu ve aynı hesabı ne zaman daha büyük bir modele yatırmak gerektiğini gösterir."
tags:
  - cikarim-aninda-hesap
  - kapsama
  - cogunluk-oyu
  - hesap-tahsisi
  - maliyet
content_hash: sha256:7d6fd27140dd2e2a65b02389bf5094b37e00cbaff3ddfe3d411b037f12190219
classification_version: 1
classification_batch: 7
revised_at: "2026-12-24"
revision_note: "Düzeltmenin ancak buna eğitilmiş modelde işe yaradığı eklendi; tavanın denemenin değil oylamanın tavanı olduğu ve büyük modelin hangi soruda, hangi kullanımda öne geçtiği düzeltildi."
---
## Uzayan üretim bir maliyet kararıdır

Eğitimi bitmiş bir model, bir matematik sorusunu on denemede bir doğru çözüyor. Modele hiç dokunmadan bu şansı yükseltebilirsin: soruyu bir kez yerine on kez sorarsan, on cevaptan en az birinin doğru çıkma olasılığı yüzde 65 olur. Karşılığında on cevabın bedelini ödersin ve doğru olanın hangisi olduğunu hâlâ bilmezsin.

9\. makalede hesap eğitime harcanıyordu: daha büyük model, daha çok veri. Burada harcama eğitim bittikten sonra, soru sorulurken yapılıyor. Buna **çıkarım anında hesap** (test-time compute) deniyor. Fazladan üretilen her token, 26\. makaledeki faturanın pahalı tarafına yazılır: istemin bütün token'ları tek geçişte birlikte okunur, cevap ise token token yazılır ve her adımda bütün ağırlıklar bellekten yeniden çekilir. Bu yüzden düşünme süresinin karşısında hep bir rakip durur: aynı hesabı daha büyük bir modele yatırmak.

## İki eksen: paralel ve sıralı

Çıkarım anında fazladan hesap harcamanın yollarının çoğu iki eksenden birine ya da ikisinin karışımına düşer.

**Paralel eksen.** Aynı isteme birbirinden bağımsız birden çok cevap ürettirir, sonra bu adaylardan birini seçersin. 10\. makalede üretimin bir çekiliş olduğunu görmüştük; örnekleme açıkken aynı istem her seferinde başka bir cevap verebilir. Açgözlü seçimde ise bütün adaylar aynı çıkar ve bu eksenin kazandıracağı bir şey kalmaz.

**Sıralı eksen.** Model bir cevap yazar, bu cevap yeni istemin içine konur, model onu düzeltir; döngü birkaç kez döner. 32\. makaledeki zincir tek bir cevabın içinde uzuyordu, burada birbirini gören ayrı çağrılara bölünüyor. Modelin cevaptan önce uzun uzun düşünmesini de bu eksenin tek çağrıya sığmış hâli sayabilirsin.

Sıralı eksenin kolay gözden kaçan bir koşulu var: model düzeltmeye ayrıca eğitilmiş olmalı. Hazır modele "cevabını gözden geçir, düzelt" demek yetmiyor. Jie Huang ve arkadaşlarının ICLR 2024'te sunduğu ölçümde GPT-4, 200 ilkokul matematiği sorusunda yüzde 95,5 doğrulukla başladı; cevaplarının doğru olup olmadığı söylenmeden yaptığı iki tur düzeltmeden sonra yüzde 89,0'a indi. Yazarlara göre temel sorun, modelin kendi akıl yürütmesinin doğru olup olmadığını iyi ayırt edememesi: yanlışı düzeltirken doğruyu da bozuyor.

Charlie Snell ve arkadaşlarının ICLR 2025'te sunduğu çalışma bu yüzden modeli, kendi yanlış cevaplarını düzeltmek üzere ince ayarlıyor. Bu yazıdaki düzeltme sonuçları o modelden geliyor. O model bile doğru cevapların yaklaşık yüzde 38'ini yeni turda yanlışa çeviriyor. Bunun için zincirin sonuncusu değil, zincirdeki cevaplardan seçilen biri alınıyor.

İki eksen farklı yerlere dokunur. Düzeltme, modele önceki cevabını göstererek hangi cevabı ne olasılıkla vereceğini değiştirir. Çok deneme bu olasılıklara dokunmaz, çıkmış cevaplar arasından seçer.

![İki kollu bir şema; iki kolda da dört üretim var. Solda paralel eksen: istem kutusundan aday 1, aday 2, aday 3 ve aday 4 kutularına dört ayrı ok iner, dördünden de seçim kutusuna ok gider. Sağda sıralı eksen: istemden cevap kutusuna, oradan sırayla düzeltme 1, düzeltme 2 ve düzeltme 3 kutularına ok gider; bu dört kutudan da altlarındaki seçim kutusuna ok iner. Alttaki iki satırda paralelde adayların birbirini görmediği, istemin bir kez okunduğu ve adayların birlikte üretildiği; sıralıda her adımın öncekileri gördüğü, sırasını beklediği ve istemin her adımda uzadığı yazılıdır.](assets/paralel-ve-sirali.svg "Şekil 1 — Aynı bütçeyi harcamanın iki yolu")

Şekil 1'deki iki kolun maliyet yapısı da farklı. Paralel adaylar aynı istemi paylaşır: istem bir kez okunur, 26\. makaledeki gibi anahtar ve değerleri bütün adaylarda yeniden kullanılır ve adaylar 28\. makaledeki yığının içinde birlikte üretilir. Sıralı düzeltmeler ise birbirini bekler. Gecikme kabaca adım sayısı kadar katlanır, üstüne her adımın önceki cevapları yeniden okuması eklenir.

## Kaç kez denersen bulursun

Paralel eksenin en sade ölçüsü şu: `k` deneme yapıldığında, en az bir denemede doğru cevaba varılan soruların oranı. Bu ölçünün adı **kapsama** (coverage) ve gösterimi `pass@k`.

Kapsama uzun süre artmaya devam ediyor. Bradley Brown ve arkadaşlarının 2024 tarihli, hakemli olmayan çalışması bunu birçok soru kümesinde bir denemeden on bin denemeye kadar ölçtü. Çözülmeden kalanların azalışı, 9\. makalede eğitim tarafında gördüğümüz log-log doğrusuna, yani bir güç yasasına benziyor.

Rylan Schaeffer ve arkadaşlarının ICML 2025'te sunduğu çalışma bu eğrinin nereden geldiğini açıklıyor: tek bir soruya bakınca ortada güç yasası yok. Modelin o soruyu tek denemede çözme olasılığı `p` ise her bağımsız deneme, sorunun hâlâ çözülmemiş olma olasılığını `1 − p` ile çarpar. `k` denemede hiç çözememe olasılığı `(1 − p)` üzeri `k` olur; en az bir kez çözme olasılığı 1 eksi bu sayıdır. Yani **her soru için** başarısızlık üstel olarak düşer; çalışma tek tek sorularda bunu ölçtü.

Sayılarla görelim. Modelin bir soruyu tek denemede çözme olasılığı 0,1 olsun. On denemede hiç çözememe olasılığı 0,9 üzeri 10, yani yaklaşık 0,349; demek ki en az bir kez çözme olasılığı 0,651. Yüz denemede başarısızlık 0,9 üzeri 100 oluyor; bu yaklaşık yüz binde üç, yani doğru cevap neredeyse kesin en az bir kez çıkmıştır. Şimdi çok daha zor bir soru alalım: tek deneme olasılığı 0,001. En az bir kez çözme olasılığı yüz denemede yalnızca 0,095, bin denemede 0,632. Yüzden bine çıkan aynı on katlık bütçe artışı birinci soruda hiçbir işe yaramaz, çünkü doğru cevap zaten adayların arasındadır; ikinci soruda ise olasılığı 0,095'ten 0,632'ye taşır.

Bir soru kümesinde kapsama, bu olasılıkların ortalamasıdır. Kümemiz yalnız bu iki sorudan oluşsaydı kapsama yüz denemede 0,548, bin denemede 0,816 olurdu. Kolay soru işini çoktan bitirmiştir; eğriyi hem aşağıda tutan hem de yavaş yavaş yükselten, zor sorudur.

Güç yasası, binlerce soruda bu etkinin üst üste binmesinden çıkar. `k` denemeden sonra geriye, çözme olasılığı kabaca `1/k`'den küçük olan sorular kalır. Böyle sorular, olasılık her on kat küçüldüğünde aynı oranda seyreliyorsa, çözülmeden kalanlar da denemenin her on katında aynı oranda azalır; güç yasası da budur. Bunu kendi kurduğumuz bin soruluk bir örnekte görelim: çözme olasılığı bir sınırın altında kalan soruların sayısı, sınır her on kat indiğinde yarıya düşsün. O zaman 1, 10, 100, 1.000 ve 10.000 denemeden sonra 769, 440, 224, 112 ve 56 soru çözülmeden kalıyor: ilk adımdan sonra her on kat, kalanı yarıya indiriyor. Çok zor sorusu olmayan bir kümede bu görünmez. Bütün olasılıklar 0,05 ile 0,5 arasına eşit dağılmışsa yüz deneme sonunda çözülmeden kalan soru neredeyse yoktur.

Eğrinin yükselmeye devam etmesi, her sorunun sonunda çözüleceği umudunu verebilir. Kuramda, olasılığı sıfır olmayan her soru için bu doğru. Pratikte bütçe biter: doğru cevabı yarı yarıya şansla bir kez görmek için gereken deneme, olasılık 0,1 iken 7, 0,001 iken yaklaşık 700, 0,0001 iken yaklaşık 7.000'dir.

Üstelik kapsama, doğru cevabın adaylar arasında **bulunduğunu** söyler; hangisinin doğru olduğunu söylemez. Brown ve arkadaşları, Llama 3 ailesinin 8 milyar parametreli modeline matematik soruları için yüz yerine on bin cevap ürettirince kapsama yüzde 82,9'dan 98,44'e çıktı. Adaylardan biri oy sayarak ya da puanlayarak seçildiğinde ise doğruluk en iyi durumda yüzde 40,50'den 41,41'e yükseldi. Doğruluğun makineyle sınanabildiği yerde bu açık kapanır: testleri iyi yazılmış kodda ya da her adımını bir programın denetlediği matematik ispatında, denetimden geçen adayı alırsın. Serbest metinde böyle bir sınayıcı yoktur ve kapsama kâğıt üstünde kalır.

## Seçim sorunu ve doygunluk

Adaylar arasından seçim yapmanın iki yaygın yolu var. **Çoğunluk oyu** (majority voting): adayların verdiği cevaplar sayılır, en çok tekrarlanan seçilir. Bunun için cevapların birbirinin aynısı çıkabilmesi gerekir: bir sayı, bir şık, kısa bir ad. Mektup yazdırıyorsan iki aday hiç aynı olmaz, sayacak bir şey yoktur. **En iyi-N seçimi** (best-of-N): ayrı bir model her adaya bir puan verir ve en yüksek puanlı seçilir. Puan veren modele **doğrulayıcı** (verifier) deniyor.

Oylamanın neyi bulduğu tek bir soruda görülebilir. Model bu soruya yüzde 10 doğru cevabı, yüzde 30 hep aynı yanlış cevabı versin; kalan yüzde 60 yirmi ayrı yanlışa dağılsın. Yüz denemede doğru cevap neredeyse kesin adayların arasındadır, ortalama on kez çıkar. O yanlış ise ortalama otuz kez çıkar ve oyu neredeyse kesin o kazanır. Deneme arttıkça sonuç daha da kesinleşir, çünkü her cevabın oy payı modelin o cevabı verme olasılığına yaklaşır. Model doğru cevabı yüzde 40 verseydi aynı düzen bu kez doğruyu kesinleştirirdi: kendi benzetimimizde oylama doğruyu yüz denemede yüzde 87, dört yüz denemede yüzde 99 seçti.

Yangzhen Wu ve arkadaşlarının ICLR 2025'te sunduğu çalışma bunu teorem olarak kuruyor: örnek sayısı sonsuza giderken çoğunluk oyunun doğruluğu bir limite yakınsar ve o limit yalnızca modelin dağılımına bağlıdır. Bir soru kümesinde limit, modelin en sık verdiği cevabın doğru olduğu soruların oranıdır. Bu, denemenin değil oylamanın tavanı. Doğruyu tanıyan bir ölçün varsa yüz adayın içindeki tek doğruyu da alırsın; sınırı o zaman bütçe koyar.

İki yol birleştirilebilir: her aday, oyunu doğrulayıcının verdiği puan kadar kullanır. Buna ağırlıklı oylama deniyor. Onun da bir limiti var, ama doğrulayıcı doğru çözümlere ortalamada daha yüksek puan veriyorsa bu limit düz oylamanınkinden yukarıdadır. En iyi-N'in nereye varacağı ise doğrulayıcının doğruyu yanlıştan ne kadar iyi ayırdığına bağlıdır.

Çalışma ağırlıklı oylamayı, aynı aileden 410 milyon ile 12 milyar parametre arasında beş modelde, ilkokul matematiği sorularında artan bütçelerle ölçtü. Hata oranı önce düzenli olarak düşüyor, sonra doyuyor.

![Yatay ekseni soru başına çıkarım işlem sayısı, dikey ekseni hata oranı olan, üstü çok hata altı az hata diye etiketlenmiş bir eğri şeması. 410M, 1,4B, 2,8B, 6,9B ve 12B diye etiketli beş model boyu için beş eğri vardır. Küçük modellerin eğrileri solda, az işlemle başlar ve yüksek bir hata düzeyinde erken doyar; büyük modellerin eğrileri daha sağda ve daha düşük bir hatayla başlar, daha aşağıya iner. Üç işaret o bütçede en az hatayı veren boyu gösterir: solda 410M, ortada 2,8B, sağda 12B. Şeklin altında her eğrinin önce inip sonra kendi tabanında doyduğu, düşük bütçede küçük, yüksek bütçede büyük modelin daha iyi olduğu ve eğrilerin biçiminin şematik, kesişme ile doymanın yönünün ise ölçülmüş olduğu yazılıdır.](assets/doyan-egriler.svg "Şekil 2 — Her eğrinin bir tabanı var")

Şekil 2'deki kesişmeler asıl bulguyu taşıyor: verilen bir çıkarım bütçesinde **en iyi model boyu değişiyor**. Düşük bütçede küçük modelden çok kez örneklemek daha iyi; küçük modelin eğrisi doyduktan sonra ise büyük model öne geçiyor. Çalışmanın verdiği bağıntıdan hesapladığımıza göre, bu ölçümde bütçe on katına çıkınca en iyi model boyu yaklaşık yedi katına çıkıyor. İki modeli tek bir bütçede karşılaştırmak bu yüzden yanıltır; bakılacak yer, eğrilerin nerede kesiştiğidir.

Aynı çalışmanın ikinci bulgusu daha doğrudan. Matematiğe özelleşmiş bir model ailesinde 7 milyar parametreli sürüm, 34 milyar parametreli sürümle karşılaştırılabilir doğruluğa kabaca yarı işlemle ulaşıyor. Sayılan yalnız cevap üretmenin işlemi: iki tarafta da adayları 34 milyar parametreli aynı doğrulayıcı puanlıyor ve onun işi bu hesabın dışında.

Adayları nasıl ürettiğin de önemli. Bağımsız örnekleme yerine cevabı adım adım büyüten bir ağaç kurup hangi dalın kaç kez genişletileceğine puanlara göre karar vermek, bu çalışmada aynı bütçeyle daha düşük hata verdi. Kazanç zor sorulardan geliyor. Kolay sorularda fark yok; Snell ve arkadaşları kolay sorularda bütçe büyüdükçe ağaç aramasının kötüleştiğini bile ölçtü, çünkü arama zorlandıkça puanı yüksek ama kendisi yanlış cevaplar öne çıkabiliyor. Buradan çıkan ders şu: "daha fazla hesap" tek bir düğme değil; hesabın nasıl dağıtıldığı, ne kadar harcandığı kadar belirleyici.

## Bütçeyi paralel ile sıralı arasında bölmek

Snell ve arkadaşlarının çalışması dağıtım sorusunu iki eksen arasında soruyor: sabit bir token bütçesi verildiğinde, kaç adayı paralel üretmeli ve her adayı kaç kez düzeltmeli?

Cevap tek bir orana değil, sorunun zorluğuna bağlı. Burada zor soru, bu modelin seyrek çözdüğü soru demek; insana kolay gelen bir soru model için zor olabilir. Seçimi doğrulayıcı yaptığında, kolay sorularda en iyi sonuç bütçenin tamamı düzeltmeye verilince çıktı. Zor sorularda ise en iyisi bir karışımdı: birkaç ayrı başlangıç, her birinin üstünde birkaç düzeltme. Yazarların yorumu şu: düzeltme eldeki yaklaşımı iyileştirir, bağımsız deneme başka bir yaklaşım bulur. Kolay soruda yaklaşım çoğu zaman zaten doğrudur; zor soruda önce onu bulmak gerekir.

Bölüşümü zorluğa göre yapmak, bütün bütçeyi en iyi-N'e vermeye göre aynı doğruluğa **dört kata kadar** az örnekle ulaştı; örneğin 256 yerine 64 örnekle. Zorluğu öğrenmenin bedeli bu sayının dışında. Çalışma bunun için her soruya önce 2.048 cevap ürettirdi. Soruyu bir kez soracaksan fatura dörtte bire inmez: 2.048 + 64 örnek, 256'nın yaklaşık sekiz katıdır.

Zorluk iki biçimde ölçüldü: ya cevap anahtarına bakılarak ya da ayrı bir doğrulayıcının aynı cevaplara verdiği puanların ortalamasından. Gerçek kullanımda cevap anahtarı olmadığı için yalnız ikincisi mümkün. Düzeltmede dört kata varan kazanç orada da korundu. Yöntemin bir üründe kazandırması, zorluğu binlerce cevap üretmeden, çok daha ucuza kestirebilmeye bağlı.

## Eğitim hesabıyla çıkarım hesabını takas etmek

Aynı FLOP bütçesini eğitime mi çıkarıma mı harcamalı?

Önce sözle kuralım. Modeli büyütmeyi seçersen iki yerde fazladan ödersin: ön eğitimde bir kez, çünkü daha büyük bir model eğitiyorsun; ve modelin ömrü boyunca ürettiği her çıkarım token'ında, çünkü her token daha büyük bir modelden geçiyor. Küçük modelde kalırsan bu iki fark cebinde kalır ve onu küçük modelin çıkarımına, daha çok denemeye ve daha çok düzeltmeye harcayabilirsin. Asıl soru, bu cebin ne kadar büyük olduğu.

Muhasebe 8\. ve 26\. makalelerden geliyor. N parametre sayısı, E ön eğitimde görülen token sayısı, Ç de modelin ömrü boyunca ürettiği toplam çıkarım token'ı olsun. Ön eğitimin maliyeti 8\. makaledeki kuralla 6 × N × E. Çıkarımda token başına maliyet 26\. makalede 2N idi; Snell ve arkadaşları her token'a bir doğrulayıcı da çalıştırdığı için bunu 4N sayıyor, yani çıkarımın toplamı 4 × N × Ç. Modeli M kat büyütürsen iki terim de M kat büyür. Küçük modelin aynı faturayla token sayısını kaç katına çıkarabileceğini bulmak için iki toplamı eşitleyelim; bu kata X diyelim:

M × (6 × N × E + 4 × N × Ç) = 6 × N × E + 4 × N × X × Ç

N her terimde var ve sadeleşiyor: sonuç küçük modelin boyuna bağlı değil. İki yanı 4 × Ç'ye bölüp X'i yalnız bırakınca:

çıkarım çarpanı = M + 1,5 × (M − 1) ÷ R

Burada R = Ç ÷ E, yani modelin ömrü boyunca ürettiği token'ların eğitimde gördüğü token'lara oranı. Formülün iki parçası sözle okunabiliyor. İlk terim M: büyük modelin her çıkarım token'ı zaten M kat pahalı, dolayısıyla küçük model en az M kat fazla token üretebilir. İkinci terim, büyük modelin fazladan eğitim maliyetinin bütün çıkarım token'larına bölüştürülmüş payı; 1,5 katsayısı eğitimdeki 6 ile çıkarımdaki 4'ün oranı. Çıkarım token'ı azsa, yani R küçükse, bu pay az sayıda token'a bölünür ve büyür; çoksa erir.

R = 1, eğitimde görülen her token'a karşılık ömür boyu bir token üretmek demek: 1,4 trilyon token'la eğitilmiş bir modelde, her biri bin token'lık 1,4 milyar cevap. Milyarlarca kez çağrılan bir üründe R 1'i geçer; yalnız kendine eğitim verisi üretmek için çalıştırılan bir modelde çok altında kalabilir. Çalışma üç senaryo ölçüyor: R = 0,08 · 0,40 · 11.

Sayıları koyalım. Çalışma modeli yaklaşık 14 kat büyütüyor, yani M = 14; buradan M − 1 = 13 ve 1,5 × 13 = 19,5. Üç senaryonun çarpanlarını çalışmanın formülünden biz hesapladık:

- R = 0,08 iken 19,5 ÷ 0,08 ≈ 244; buna 14 eklenince yaklaşık **258 kat**.
- R = 0,40 iken 19,5 ÷ 0,40 ≈ 49; buna 14 eklenince yaklaşık **63 kat**.
- R = 11 iken 19,5 ÷ 11 ≈ 1,8; buna 14 eklenince yaklaşık **16 kat**.

Az kullanılan bir modelde küçük model, toplam fatura aynı kalmak şartıyla her soru için büyük modelin harcadığının yaklaşık 258 katı token harcayabiliyor; büyük modelin ek eğitim maliyeti, küçük modelin çıkarımında büyük bir bütçeye dönüşüyor. Çok kullanılan bir üründe ise o pay neredeyse tamamen eriyor ve geriye kabaca M'nin kendisi kalıyor: 16 kat, aşağı yukarı iki modelin token başına fiyat farkı. Şekil 3 iki faturayı ve bu üç değeri yan yana koyuyor.

![Üstteki "aynı FLOP bütçesi" kutusundan iki kutuya ok iner. Soldaki "modeli 14 kat büyüt" kutusunda bir kez ödenen eğitim 14 × (6 × N × E), her token'ın bedeli 14 × (4 × N) yazar. Sağdaki "küçük modelde kal" kutusunda eğitim 6 × N × E, token'ın bedeli 4 × N, token sayısı X katı yazar. Altta X'in üç değeri yatay çubuklarla gösterilir: az kullanım, R = 0,08 için yaklaşık 258 kat; orta kullanım, R = 0,40 için yaklaşık 63 kat; çok kullanım, R = 11 için yaklaşık 16 kat. En altta R'nin ömür boyu üretilen token bölü eğitimde görülen token olduğu yazılıdır.](assets/hesap-takasi.svg "Şekil 3 — Aynı FLOP, iki farklı yer")

Bu token'ların işe dönüşmesi için küçük modelin ya adaylarını puanlayan bir doğrulayıcısı olmalı ya da düzeltmeye eğitilmiş olması gerekiyor. Çalışmada adaylarını yalnız oylayan küçük model çoğunlukla büyük modelin gerisinde kaldı.

Tablo, düzeltmeye eğitilmiş küçük modelle ölçülen sonucu gösteriyor: büyük model her soruya tek cevap verdi, küçük model aynı toplam faturaya sığacak kadar token harcadı ve bütçesini sorunun zorluğuna göre böldü. Sayılar yüz sorudan yaklaşık kaçının çözüldüğü; çalışmanın grafiğinden biz okuduk. Sorular, küçük modelin onları ne sıklıkta çözdüğüne göre beş eşit dilime ayrılmış. Bu sıklık cevap anahtarına bakılarak önceden ölçüldü; ölçmek için soru başına üretilen 2.048 cevap faturaya katılmadı. En kolay dilimde iki taraf da 86 ile 91 arasında olduğu için onu yazmadık.

| Soru | Büyük model, tek cevap | Küçük model, az kullanım (≈258 kat) | Orta kullanım (≈63 kat) | Çok kullanım (≈16 kat) |
|---|---|---|---|---|
| kolay | 51 | 62 | 60 | 54 |
| orta | 36 | 46 | 37 | 27 |
| zor | 16 | 18 | 14 | 10 |
| en zor | 6 | 3 | 4 | 1 |

Kolay sorularda küçük model her kullanımda önde. Orta sorularda aynı model, aynı soru ve aynı yöntemle, yalnızca kullanım yoğunluğu değiştiği için karar tersine dönüyor. Zor sorularda küçük model ancak az kullanımda ve küçük bir farkla önde. En zorlarda büyük model hep önde, ama o da yüz sorunun yalnız altısını çözüyor.

Zorluk arttıkça küçük modelin zorlanması kapsama hesabından beklenir. Çözme olasılığı on kat küçülünce aynı şans için on kat deneme gerekir, oysa bütçe çarpanı sabittir: binde bir olasılıkla çözülen bir soruda 258 bağımsız deneme bile doğru cevabı ancak yüzde 23 olasılıkla çıkarır. Büyük modelin farkı, o olasılığın kendisini yükseltmesidir.

Bu ayrım tek bir model ailesinde ve 500 matematik sorusunda ölçüldü; cevaptan önce uzun uzun düşünmeye eğitilmiş modelleri kapsamıyor. Karşılaştırmanın dışında kalan bir üçüncü yol da var. Burada eğitime harcamak yalnız modeli büyütmek demek, eğitim verisi sabit. 9\. makalede gördüğümüz gibi aynı para, küçük bir modeli daha uzun eğitmeye de gidebilir. Oradaki sonuç, çok kullanılacak modeli küçük tutup uzun eğitmekti; tabloda ise çok kullanım büyük modele yarıyor. İkisi çelişmiyor. Modeli büyütmek de küçük modele çok düşündürmek de her soruyu pahalılaştırır. Uzun eğitim ise modeli bu bedeli artırmadan güçlendirir; model ne kadar çok kullanılacaksa bu üstünlük o kadar ağır basar.

## Faturayı kim öder

Eğitimi, modeli yapan bir kez öder. Düşünme süresini, modeli çalıştıran her soruda yeniden öder.

Düşünme token'ları çıktı token'larıdır. Yani ön dolumun paralel ve ucuz tarafında değil, adım adım üretimin bellek bant genişliğiyle sınırlı tarafında üretilirler. 26\. makalede token başına yaklaşık 2N işlem hesabını yapmıştık; düşünme süresi satın almak, o hesabı istediğin token sayısıyla çarpmak demek. Adayları puanlayan doğrulayıcı da bir modeldir ve her token'ı okur. Üretici kadar büyükse yapılan işlem ikiye katlanır, küçükse ek az kalır, büyükse asıl fatura onunki olur. Hazır metni okuduğu için bekleme süresine etkisi yazmaktan çok daha küçüktür.

Küçük bir hesap yapalım. 7 milyar parametreli bir model, tek bir soru için 1.000 düşünme token'ı üretsin. Token başına yaklaşık 2N işlemden, bu sorunun çıkarım maliyeti 2 × 7×10⁹ × 1.000 = 1,4×10¹³ işlem eder. Her adaya aynı boyda bir doğrulayıcı da çalıştırılırsa 2,8×10¹³. On altı paralel adayla çarpınca tek bir soru yaklaşık 4,5×10¹⁴ işlem tutar.

Bu harcamanın modelin kendi eğitim faturasına kaç soruda yetişeceğini de bulabiliriz. Eğitim 6 × N × E, soru başına harcama 4 × N × 16.000 işlem. Bölünce N yine sadeleşir ve 1,5 × E ÷ 16.000 kalır: 1,4 trilyon token'la eğitilmiş bir modelde yaklaşık 130 milyon soru.

Beklenen süreyi ise eksen belirler. Paralel adaylar, yığında yer varken neredeyse tek cevabın hızında üretilir. Yine de seçim en uzun adayın bitmesini bekler ve o ana kadar kullanıcıya gösterilecek bir cevap yoktur. Sıralı düzeltmelerde her tur, kullanıcının beklediği süreye doğrudan eklenir.

Fatura ile kazanç farklı hızda büyür. Fatura örnek sayısıyla doğrusal artar: her örnek aynı bedeli öder. Kapsamadaki artış giderek küçülür; ölçülen kümelerin çoğunda aynı artış için örnek sayısını her seferinde katlamak gerekti. Bir noktadan sonra kazancı hesabın miktarı değil, nasıl dağıtıldığı belirler: kolay soruda düzeltme, zor soruda birkaç ayrı başlangıç, modelin hiç çözemediği soruda ise harcamayı kesmek.

### Sırada ne var

Bir soruyu çok kez sormak modelin ağırlıklarına dokunmuyor; model o soruyu tek denemede ne kadar seyrek çözüyorsa yine o kadar seyrek çözüyor. Bu olasılığı eğitimle yükseltmek için, hangi cevabın doğru olduğunu söyleyen bir sinyal gerekir. İnsan beğenisi bunu güvenilir biçimde söylemez. Matematikte ve kodda ise cevabı makine denetleyebilir.

## Kaynakça

- Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X. & Zhou, D. (2024). *Large Language Models Cannot Self-Correct Reasoning Yet*. ICLR 2024. [Bağlantı](https://arxiv.org/abs/2310.01798)
- Snell, C., Lee, J., Xu, K. & Kumar, A. (2025). *Scaling LLM Test-Time Compute Optimally Can be More Effective than Scaling Parameters for Reasoning*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1b623663fd9b874366f3ce019fdfdd44-Abstract-Conference.html)
- Brown, B., Juravsky, J., Ehrlich, R., Clark, R., Le, Q. V., Ré, C. & Mirhoseini, A. (2024). *Large Language Monkeys: Scaling Inference Compute with Repeated Sampling*. arXiv:2407.21787 (ön baskı). [Bağlantı](https://arxiv.org/abs/2407.21787)
- Schaeffer, R., Kazdan, J., Hughes, J., Juravsky, J., Price, S., Lynch, A., Jones, E., Kirk, R., Mirhoseini, A. & Koyejo, S. (2025). *How Do Large Language Monkeys Get Their Power (Laws)?*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/schaeffer25a.html)
- Wu, Y., Sun, Z., Li, S., Welleck, S. & Yang, Y. (2025). *Inference Scaling Laws: An Empirical Analysis of Compute-Optimal Inference for LLM Problem-Solving*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/8c3caae2f725c8e2a55ecd600563d172-Abstract-Conference.html)
