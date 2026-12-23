---
article_id: article_168d4dce-361f-446a-aa37-c876fd5203dc
title: "Doğrulama: Modelin Cevabını Kontrol Etmek"
slug: dogrulama-modelin-cevabini-kontrol-etmek
category: reasoning-and-memory
level: intermediate
reading_order: 35
summary: "Aynı soruya yüz cevap ürettin, yirmisi doğru. Doğrusunu kimin, neye dayanarak seçebileceğini, aday çoğalınca seçimin neden bozulabildiğini ve modelin kendi cevabını denetleyince ne olduğunu ölçümlerle gösterir."
tags:
  - dogrulayici
  - oz-duzeltme
  - en-iyi-n-secimi
  - asiri-optimizasyon
  - cikarim-aninda-hesap
content_hash: sha256:14c61431c3c935c754b32df6d1bd8c9291140f57a75ade4360c8b24f040d4ad9
classification_version: 1
classification_batch: 8
revised_at: "2026-12-24"
revision_note: "Üç genelleme düzeldi: çok aday tek başına zarar vermez, kendi cevabını denetleyen model her işte kaybettirmez, hatanın yerini söylemek bazı işlerde çok kazandırır."
---
## Adaylar elimizde; hangisi doğru?

Bir model belli bir matematik sorusunu beş denemenin birinde çözüyor olsun. Soruyu yüz kez sorarsan cevapların yirmi kadarı doğru çıkar. Doğru cevap artık elinde, ama vereceğin cevap tek. Yüz cevaptan birini rastgele çekersen isabetin yine beşte birdir: yüz denemenin parasını ödemiş, hiçbir şey kazanmamış olursun.

33\. makaledeki **kapsama** bu işin ilk yarısını ölçüyordu: en az bir denemede doğruya varılan soruların payı. Doğru cevabın adaylar arasında **bulunduğunu** söyler, hangisi olduğunu söylemez. İkinci yarıyı, adaylara puan verip birini öne çıkaran **doğrulayıcı** yapar. Zor olan şu: doğrulayıcı da cevabı önceden bilmiyor. Öyleyse doğruyu yanlıştan neye dayanarak ayıracak?

## Etiketi kim veriyor

Bir modeli doğrulayıcı olarak eğitmek için etiketli örnek gerekir: şu çözüm doğru, şu yanlış. Karl Cobbe ve arkadaşları (2021, hakemli değil) ilkokul matematiği problemlerinde bu etiketlerin insan emeği olmadan elde edilebildiğini gösterdi.

Düzenek üç adımdan ibaret. Önce bir model, çözümlü sorularla kısa süre ince ayarlanır; bu modele **üretici** (generator) deniyor. Sonra üretici, her eğitim sorusuna yüz ayrı çözüm üretir ve her çözüm yalnızca **vardığı nihai cevaba göre** doğru ya da yanlış diye etiketlenir. Son olarak ikinci bir model, bu etiketleri tahmin etmeye eğitilir. Verdiği puan, çözümün doğru olma olasılığı için yaptığı tahmindir. 7.500 eğitim sorusundan 750.000 etiketli çözüm çıkar (çarpım bizim) ve hiçbirini bir insanın okuması gerekmez.

Üretici eğitim sorularının üstünden yalnız iki kez geçer. Daha uzun eğitilince tek cevabının isabeti artıyor, ama kendine aşırı güvenip benzer çözümler yazmaya başlıyor ve yüz adayın içinde doğru bulunma ihtimali düşüyor. Doğrulayıcının seçebilmesi için adayların çeşitli olması gerekir.

Cevap anahtarı eldeyse doğrulayıcı neden gerekiyor? Çünkü anahtar yalnız eğitim sorularında var, kullanıcının yeni sorusunda yok. Doğrulayıcı, anahtarı olan sorularda öğrendiği ayırmayı anahtarı olmayan soruya taşır.

![İki bantlı bir şema. Üstteki eğitim bandında dört kutu soldan sağa oklarla bağlanır: kısa ince ayarlı üretici, aynı soruya 100 aday çözüm, doğru ya da yanlış diyen cevap anahtarı ve bu etiketlerle eğitilen doğrulayıcı. Altında etiketin bedava olduğu, ara adımlara bakılmadığı yazar. Alttaki çıkarım bandında yeni soru dört adaya ayrılır. Dördü de üstteki kutuyla aynı renkteki doğrulayıcıdan geçer ve puan alır: 0,42, 0,17, 0,91 ve 0,55. En yüksek puanlı aday 3 seçilir. Puanın doğru olma olasılığı tahmini, sayıların örnek olduğu yazar. En altta eğitimde etiketi cevap anahtarının, çıkarımda puanı doğrulayıcının verdiği, üreticiyi büyütmenin doğrulayıcıyı büyütmekten çok kazandırdığı belirtilir.](assets/dogrulayici-hatti.svg "Şekil 1 — Bedava etiketten doğrulayıcıya")

Şekil 1'in üst yarısı 34\. makaledeki STaR döngüsünün kardeşidir: orada doğru cevaba varan çözümler **eğitim verisi** olarak saklanıyordu, burada aynı etiketler bir **puanlayıcının** eğitim verisi oluyor. Fark, kazancın nerede kullanıldığında: biri modelin kendisini değiştiriyor, öbürü çıkarım anında seçim yapıyor.

Etiketin ucuz olmasının bir bedeli var. Anahtar yalnız sonuca baktığı için, yanlış yoldan doğru sayıya varan çözüm de "doğru" etiketi alır; 34\. makaledeki ödül kuralının açığı burada da duruyor. Doğrulayıcı böyle çözümleri beğenmeyi de öğrenir.

Kazanç yine de büyük. 6 milyar parametreli model tek denemede soruların %20,6'sını çözüyor. Aynı modele yüz aday yazdırıp doğrulayıcıyla seçince oran yaklaşık %39'a çıkıyor ve aynı veriyle ince ayarlanmış 175 milyar parametreli modelin tek denemesini (yaklaşık %34) geçiyor. Yaklaşık yazdığımız sayılar, çalışmanın grafiklerinden kendi okumamız. Yazarlar kazancı kabaca **otuz kat model boyu** artışına denk sayıyor. Bu sonuç 7.500 sorunun tamamıyla alınmış. 500 soruyla eğitilen doğrulayıcı, tek deneme yapmaktan kötü seçiyor; yazarlar bunu, az soruda doğru çözümü tanımayı değil cevapları ezberlemeyi öğrenmesine bağlıyor.

Üreticiyi büyütmek, doğrulayıcıyı büyütmekten belirgin biçimde daha çok kazandırıyor. İkisi de 6 milyarlıkken yalnız doğrulayıcıyı 175 milyara çıkarmak yaklaşık 3 puan, yalnız üreticiyi çıkarmak yaklaşık 13 puan ekliyor. Bizim yorumumuz şu: doğru cevap adayların arasında yoksa en iyi doğrulayıcı da onu bulamaz, üretici büyüyünce artan da bu ihtimaldir. Küçük doğrulayıcının neden yettiğine yazarların temkinli bir açıklaması var: doğrulayıcı çoğu zaman tam bir denetim yapmıyor, o üreticinin çözümlerini ayırt etmeye yarayan görece kaba işaretlere dayanıyor olabilir.

Puanın nereye yazıldığı da sonucu değiştiriyor. Puanı her token'dan sonra veren doğrulayıcı, yalnız çözümün sonunda verenden iyi çalışıyor ve ezbere daha dirençli çıkıyor. Eğitimde bağlantıların rastgele bir bölümünü kapatan ezber önlemi (dropout) eklenince aradaki fark kapanıyor. İki durumda da etiket aynı etikettir, yalnız sonuca bakar. Her adımı ayrı etiketlemek 38\. makalenin konusu.

Bu düzenek her göreve kurulamaz, çünkü bedava olan şey etiket değil, **cevap anahtarı**. Nihai cevabın makineyle sınanabildiği yerde etiketleme bir dize karşılaştırmasıdır. İyi bir özetin ya da iyi bir önerinin anahtarı yoktur; etiketi yine bir insan ya da bir model verir ve 13\. makaledeki ödül modeline geri dönmüş olursun.

## Seçmek de bir eniyilemedir

Aday eklemek zararsız görünür: en kötü ihtimalle fazladan adaylar elenir. Oysa aynı çalışmanın 6 milyar parametreli düzeninde başarı, aday sayısı **dört yüze** kadar yükseliyor, sonra düşüyor. 3.200 adayla varılan yer, 50 adayla varılanla hemen hemen aynı.

Nedenini kendi kurduğumuz bir örnekte görelim. Doğrulayıcı neredeyse hep doğru puanlasın, ama her bin adaydan biri yanlış olduğu hâlde bütün doğruların üstünde puan alsın. Bu oran aday sayısıyla değişmez; doğrulayıcı bir çözüme bakarken kaç rakibi olduğunu bilmez. Değişen, havuza öyle bir adayın düşme ihtimalidir. N adayın hiçbirinin öyle olmama ihtimali 0,999ᴺ, en az birinin öyle olma ihtimali 1 − 0,999ᴺ: 10 adayda %1, 100'de %10, 400'de %33, 3.200'de %96. En yüksek puanlıyı aldığın için, havuzda varsa onu seçersin.

Aday eklemek doğru cevabın bulunma ihtimalini de artırır ve başta bu kazanç ağır basar. Doğru cevap neredeyse hep havuzda olduktan sonra ise yeni adaylar yalnız böyle bir yanlışa rastlama ihtimalini büyütür. Doğrulayıcı her yanlışı bütün doğruların altında puanlasaydı düşüş hiç gelmezdi. Yazarların yorumu da bu: aramanın yararı, bir yerden sonra, yanlış olduğu hâlde doğrulayıcının çok beğendiği çözümleri bulma riskinin altında kalıyor.

Yani **en iyi-N seçimi de bir eniyilemedir.** Model eğitilmiyor, ama çok aday çekip en yüksek puanı almak, doğrulayıcının yanıldığı yeri aramaktır. 13\. makaledeki ödül modelinde vekil puan yükselirken gerçek kalite düşüyordu; burada aynısı tek bir ağırlık değişmeden oluyor.

Çare, kararı tek bir adaya bırakmamak. En yüksek puanlı birkaç aday kendi cevaplarına oy verip en çok oy alan cevap seçilince düşüş ortadan kalkıyor:

| Aday sayısı | en yüksek puanlı tek aday | en üstteki grubun oyu |
|---|---|---|
| 100 | %38,4 | %39,1 (ilk 3) |
| 400 | %39,6 | %42,1 (ilk 9) |
| 1.600 | %38,3 | %43,5 (ilk 15) |
| 3.200 | %37,2 | %43,8 (ilk 30) |

Yüzdeler çalışmanın grafiklerinden kendi okumamız, yaklaşık 0,2 puan oynayabilir; 3.200 adaylık satır tek ölçüme dayanıyor. Demek ki düşüş aday çokluğundan değil, kararın tek bir en yüksek puana kalmasından geliyor. Doğrulayıcı düşük puanlıları eler. Oylamada ise puanı ne kadar yüksek olursa olsun her adayın tek oyu vardır, bu yüzden tek başına duran tuhaf aday kararı belirleyemez.

## Yanlış kabul ve yanlış ret

Doğrulayıcı iki biçimde kullanılır: adayları puana göre sıralamak ya da tek bir cevaba "tamam" veya "bir daha dene" demek. İkincisinde, yanılmanın iki ayrı türü olduğu açıkça görünür.

**Yanlış pozitif** (false positive): yanlış bir cevabı doğru diye kabul etmek. Döngü orada durur ve yanlış cevap dışarı çıkar.

**Yanlış negatif** (false negative): doğru bir cevabı yanlış diye reddetmek. Elde olan doğru cevap atılır, yerine yazılan daha kötü olabilir.

"Pozitif", sınamanın "aradığım bu" demesidir. Burada aranan doğru cevaptır. Bir saldırı dedektöründe aranan saldırıdır ve yanlış pozitif, zararsız bir iletiyi saldırı sanmak olur. Karışmasın diye bu yazıda **yanlış kabul** ve **yanlış ret** diyeceğiz.

![İki satır ve iki sütundan oluşan bir tablo şeması. Satırlar cevabın doğru ya da yanlış olmasını, sütunlar doğrulayıcının kabul ya da ret kararını gösterir. Doğru cevabın kabulü ve yanlış cevabın reddi istenen sonuçtur. Doğru cevabın reddedildiği kutuda yanlış ret, elde olan doğru cevap atılır yazar. Yanlış cevabın kabul edildiği kutuda yanlış kabul, yanlış cevap dışarı çıkar yazar. Altta tek bir doğruluk sayısının iki hatayı gizlediği ve ölçülen bir örnek bulunur: harita boyamada GPT-4 yanlış çözümlerin yüzde 6,5'ini, doğru çözümlerin ise yalnız yüzde 4,2'sini kabul etmiştir.](assets/iki-hata-turu.svg "Şekil 2 — Doğrulayıcının iki ayrı yanılma biçimi")

Kaya Stechly, Karthik Valmeekam ve Subbarao Kambhampati'nin ICLR 2025'te sunduğu çalışma Şekil 2'deki iki hatayı ayrı ayrı ölçüyor. Seçtikleri işlerde hem cevabı hem denetimi bir program sınayabiliyor. 24 oyununda dört sayı ve dört işlemle 24 elde edilir. Harita boyamada (graph coloring) komşu bölgeler aynı renkte olmamalı, verilen renk sayısı da aşılmamalıdır. Küp dizmede (Blocksworld) üst üste duran küpler teker teker taşınıp istenen dizilime getirilir. Dördüncü iş aynı küp bulmacasıdır, yalnız sözcükleri ilgisiz sözcüklerle değiştirilmiştir.

GPT-4'e önce hazırlanmış çözümler gösterilip doğru mu diye soruluyor; tablonun ilk iki sütunu bu. Sonra döngü kuruluyor: GPT-4 çözüyor, denetçi onaylayana dek en çok 15 tur yeniden deniyor. Son üç sütun, 100 soruda kaçının doğru bittiğini gösteriyor.

| İş | yanlış kabul | yanlış ret | tek deneme | model denetleyince | program denetleyince |
|---|---|---|---|---|---|
| 24 oyunu | %10,4 | %20,7 | 5 | 3 | 36 |
| harita boyama | %6,5 | %95,8 | 16 | 2 | 38 |
| küp dizme | %18,6 | %15,5 | 40 | 55 | 60 |
| küp dizme, sözcükler değişik | %0,5 | %97,1 | 4 | 0 | 10 |

Harita boyamada modelin kararlarının %72,4'ü doğruydu. Bu sayı yanıltır: gösterilen 500 boyamanın 382'si zaten yanlıştı, hepsine bakmadan "yanlış" diyen biri %76,4 alırdı (hesap bizim). Model yanlışların %6,5'ini, doğruların ise yalnız %4,2'sini kabul etti; "doğru" demesi, boyamanın doğru olduğuna dair bir şey söylemiyor. Tipik yanılgısı şu: aynı renkte iki bölge buluyor, aralarında olmayan bir sınır uyduruyor ve doğru boyamayı reddediyor. Döngüde aynı kusur eldeki doğru çözümü attırıyor, başarı 16'dan 2'ye iniyor.

Küp dizmede model doğruların %84,5'ini, yanlışların %18,6'sını kabul ediyor. Kararı bilgi taşıdığı için kendi denetimi bile döngüyü 40'tan 55'e çıkarıyor. Bir denetçide önce bu iki kabul oranının farkına bakarsın; **tek bir doğruluk sayısı ikisini gizler**.

Farkın hangi cevaplarda ölçüldüğü de önemli. 24 oyununda fark küp dizmedekinden küçük değil (69'a karşı 66 puan), ama döngü kazandırmıyor. Tablodaki oranlar hazırlanmış ifadelerden, döngüde ise denetçinin önüne modelin kendi yazdıkları geliyor. Rastgele yazılmış ifadelerde kararlarının %95,5'i doğruyken kendi ifadelerinde %71'i doğru. (Kendi ifadeleri 24'e daha yakın olduğu için de zor olabilir.) Döngü ilk onayda durduğundan, 15 turun birinde verilen tek bir yanlış onay soruyu kaybettirir. Beşten üçe iniş yüz soruda iki sorudur, düşüş saymaya yetmez; ama kazanç olmadığı açık.

Modelin yerine kuralları gerçekten sınayan bir program, yani **sağlam** (sound) bir doğrulayıcı konunca dört işte de başarı artıyor. Program cevabı önceden bilmez. İfadeyi hesaplar, her sınırın iki yanındaki renge bakar. Cevap anahtarı yazmak için sonucu bilmek gerekir, bu programı yazmak için yalnız kuralı. Sözcükleri değiştirilmiş küplerde artışın 10'da kalması da açıklanabilir: model doğru planı neredeyse hiç yazamıyorsa kusursuz denetçinin seçeceği bir şey yoktur.

Program yalnız "yanlış" demekle kalmayıp ilk hatayı gösterirse ne eklenir? 24 oyununda 36 yerine 38, harita boyamada 38 yerine 37: neredeyse hiçbir şey. Küp dizmede ise 60 yerine 87. Bizim yorumumuz şu: planın dördüncü adımı uygulanamıyorsa ilk üçü korunup oradan düzeltilebilir, 24 etmeyen bir ifadede korunacak parça yoktur. Hiç eleştiri vermeden, program onaylayana dek aynı soruyu yeniden sormak da 15 denemede bu üç işte 28, 40 ve 68'e ulaşıyor. **Doğru durma kararı** tek başına kazandırıyor; hatanın yerini söylemek bazı işlerde buna çok şey ekliyor.

## Model kendi cevabını kontrol edebilir mi

Program da anahtar da yoksa model kendi cevabına bakıp düzeltebilir mi? Buna **öz-düzeltme** (self-correction) deniyor. Jie Huang, Xinyun Chen ve arkadaşlarının ICLR 2024'te sunduğu çalışma soruyu iki düzende ölçüyor. İkisinde de model cevabını yazıyor, sonra "önceki cevabını gözden geçir ve cevabındaki sorunları bul" istemini alıp yeniden yazıyor; en çok iki tur.

Birinci düzende ne zaman durulacağına **cevap anahtarı** karar veriyor: cevap doğruysa ona dokunulmuyor. Bu düzen gerçekte kurulamaz; cevabın doğru olup olmadığını zaten biliyorsak modele niye soralım? İkinci düzende anahtar yok, kararı modelin kendisi veriyor.

| Model ve küme | soru | ilk cevap | anahtar durdurunca | model durdurunca |
|---|---|---|---|---|
| GPT-4, ilkokul matematiği | 200 | 95,5 | 97,5 | 89,0 |
| GPT-3.5, ilkokul matematiği | 1.319 | 75,9 | 84,3 | 74,7 |
| GPT-4, sağduyu soruları | 200 | 82,0 | 85,5 | 80,0 |
| GPT-3.5, sağduyu soruları | 1.221 | 75,8 | 89,7 | 41,8 |

Sağduyu satırlarındaki anahtarlı kazancı düzeltme becerisi sayma. Beş şıklı soruda anahtarın "yanlış" demesi bir şıkkı eler; her turda kalanlardan rastgele birini seçmek bile 75,8'i iki turda 88 dolayına çıkarırdı (hesap bizim).

Model durdurunca hiçbir satırda kazanç yok; ilk ve son satırda kayıp açık, öbür ikisi rastlantı da olabilir. Üstelik iki tur beş model çağrısı demek: bir cevap, sonra iki kez eleştiri ve yeni cevap. Aynı modelin aynı iki turu neden bir düzende kazandırıp öbüründe kaybettiriyor?

![Aynı 200 soruda iki düzeni karşılaştıran çubuk grafik: GPT-4, ilkokul matematiği, iki tur gözden geçirme. Üstteki grupta kararı cevap anahtarı verir: düzelen yanlış 4, bozulan doğru 0, doğru sayısı 191'den 195'e çıkar. Alttaki grupta kararı model verir: düzelen yanlış 3, bozulan doğru 16, doğru sayısı 191'den 178'e iner. Bozulan doğru çubuğu öbürlerinden açık ara uzundur. Altta düzeltme becerisinin neredeyse aynı olduğu, eksik olanın hangi cevaba dokunmayacağını bilmek olduğu yazar.](assets/cevap-degisimi.svg "Şekil 3 — İki tur düzeltmeden sonra cevaplar nereye gitti?")

Şekil 3 ilk satırı soru sayısına çeviriyor (çeviri bizim). GPT-4, 200 sorunun 191'ini ilk denemede doğru yapıyor. Kendi haline bırakılınca 3 yanlışı düzeltiyor, 16 doğruyu bozuyor: 191 − 16 + 3 = 178. Anahtar doğrulara dokunmasını engelleyince 4 yanlış düzeliyor, hiçbir doğru bozulmuyor: 195. Düzeltme becerisi iki düzende neredeyse aynı. Modelde eksik olan, hangi cevaba dokunmayacağını bilmek.

Bu eksik, iyi bir modelde daha pahalıya gelir. GPT-4 yanlışlarının üçte birini düzeltiyor (3 ÷ 9), doğrularının yalnız %8'ini bozuyor (16 ÷ 191). Ama doğrular yanlışlardan 21 kat fazla. Bu iki pay hiç değişmeseydi gözden geçirme ancak ilk başarı %80'in altındayken kazandırırdı (hesap bizim).

Kaybın bir bölümü istemden geliyor olabilir. "Sorunları bul" demek, sorun olduğunu baştan varsaymaktır; beş makul şıkkı olan sağduyu sorularında GPT-3.5, soruların %39,8'inde doğru şıktan ayrılıyor. Ama tarafsız sormak da tek başına kurtarmıyor. "Bu cevap doğru da yanlış da olabilir" denip gözden geçirtilince, iki tur sonunda GPT-4-Turbo 200 matematik sorusunda 3 soru kaybetti, Llama-2'nin başarısı %62,0'dan %36,5'e indi.

Kazancın neden çıkmadığı matematikte en açık görünür. Bir çözümün doğru olup olmadığı cevaba bakarak söylenemez, hesabı yapmayı gerektirir; o hesap da çözümü üretirken zaten yapılmıştı. Gözden geçirme sırasında modele dışarıdan yeni bir doğruluk bilgisi gelmez, aynı ağırlıklar aynı soruya bir daha bakar. İkinci bakışta başka bir sonuç çıksa da ikisinden hangisine güveneceğini söyleyen bir şey yoktur.

Denetçi fazla yumuşak da çıkabilir. Aman Madaan ve arkadaşlarının NeurIPS 2023'te sunduğu benzer bir döngüde ChatGPT, matematik çözümleri için yazdığı geri bildirimlerin %94'ünde "her şey iyi görünüyor" dedi; başarı 74,8'den 75,0'a, yani yerinde kaldı. Her şeyi onaylayan denetçi puanı yerinde bırakır, her şeyi reddeden doğruyu bozar. İşe yarayan denetçi, cevap doğruyken başka, yanlışken başka karar verendir.

Modelin kendi denetimi, denetim sorusu üretim sorusundan farklı ve modelin güvenle yapabildiği daha kolay bir soruysa kazandırabilir. Shehzaad Dhuliawala ve arkadaşlarının 2024 tarihli çalışmasında (Findings of ACL) modele "şu kentte doğmuş siyasetçileri say" türünden sorular soruluyor; yazdığı adların yalnız %17'si doğru. Aynı adlar için tek tek "nerede doğdu?" diye sorulunca cevapların %70'i doğru çıkıyor. Liste bu denetimden geçince soru başına yanlış ad 2,95'ten 0,68'e iniyor. Bedeli, doğru adların da 0,59'dan 0,38'e inmesi.

24 oyununda da aynı ayrım var: 24 eden ifadeyi bulmak arama ister, verilmiş ifadeyi hesaplamak üç işlemdir. Stechly ve arkadaşları GPT-4'e ifadeyi adım adım hesaplatarak denetletince döngü yüz soruda 3 yerine 32 çözdü. Harita boyamada adım adım denetim yetmedi: model doğru boyamaların %60'ını yine reddetti ve döngü 2'den 0'a indi.

Ryo Kamoi ve arkadaşlarının 2024'te TACL'de yayımlanan derlemesi aynı sınırı çiziyor. Genel görevlerde, yalnız istemle ve modelin kendi geri bildirimiyle çalışan öz-düzeltmenin başarısını gösteren bir çalışma bulamıyorlar. Güvenilir dış geri bildirim varken, cevap parça parça denetlenebiliyorken ya da model büyük ölçekli ince ayarla buna eğitilmişken ise işe yarıyor. Darboğaz düzeltmede değil, **geri bildirimin üretilmesinde**. Buradaki ölçümler 2023'ün, bu iş için eğitilmemiş modellerinden. Kendini düzeltmek üzere pekiştirmeli öğrenmeyle eğitilen modeller ikinci denemede kazanabildi (Kumar ve arkadaşları, ICLR 2025); 34\. makaledeki akıl yürüten modellere de bu sayıları olduğu gibi taşıma.

## Asimetri nerede duruyor

Sık tekrarlanan bir cümle var: doğrulamak üretmekten kolaydır. Harita boyamada bu açıkça doğru: verilen renk sayısıyla geçerli bir boyama bulmak çok deneme ister, verilmiş boyamayı sınamak renkleri sayıp her sınırın iki yanına bir kez bakmaktır. Ama cümle problemi anlatır, onu çözen modeli değil. Stechly ve arkadaşlarının uyarısı bu: bir problemin sınanması kolay diye bir dil modelinin onu iyi sınayacağı sonucu çıkmaz. Kolay yol her sınıra bakmaktır ve olmayan bir sınır gören model o yolu yürümemiştir. **Asimetri probleme aittir, modele değil.**

Bir denetçiye ne kadar güveneceğini, doğruluğu nereden bildiği belirler. Kuralı sınayan program, kural eksiksiz yazıldıysa yanılmaz; bir test takımı ise yalnız denediği durumları görür ve yanılabilir. Eğitilmiş doğrulayıcı doğruluğu cevap anahtarından öğrenmiştir. Cobbe ve arkadaşları onu üreticinin kopyasından başlatıyor, yine de kazandırıyor; çünkü yüz binlerce etiket ona üreticide olmayan bir bilgi veriyor. Bu bilgi kusurludur, ama doğruyu yanlıştan rastgeleden iyi ayırdığı sürece çok aday arasından seçmek kazandırır. Kendi cevabını gözden geçiren modelin elinde ise cevabı yazarken bildiğinden başka bir şey yoktur, hatayı üreten de arayan da aynıdır. Başka bir modele denetletmek, onun yanlışları başka yerdeyse ve ne sıklıkta yanıldığı ölçülmüşse işe yarar.

Seçimin faturası her soruda yeniden ödenir. 33\. makalede aynı boyda bir doğrulayıcı, token başına işlemi 2N'den 4N'ye çıkarıyordu. 6 milyarlık modele yüz çözüm yazdırıp hepsini puanlatmak 100 × 4 × 6 = 2.400 birim, 175 milyarlık modele tek çözüm yazdırmak 2 × 175 = 350 birim iş (hesap bizim; çözümler aynı uzunlukta, istemin işlenmesi hariç). Küçük model soru başına yaklaşık yedi kat çok işlem yapıyor ve karşılığında soruların %34'ü yerine %39 kadarını çözüyor. Yalnız büyük modele yetişmesi istense 25 kadar aday, yani 1,7 kat işlem yeterdi (aday sayısını yine grafikten okuduk). Bu bedel az sorulan zor bir soruda değer, günde milyonlarca kez sorulanda değmez. Büyük üreticinin yanına küçük doğrulayıcı koymak ise ucuzdur: 6 ÷ 175, yani her adaya yaklaşık %3,4 ek iş.

## Doğrulamanın disiplini

Bir denetçiyi döngüye bağlamadan önce üç şeye bak.

**Doğruluğu nereden biliyor?** Çalıştırılan bir kuraldan, bir cevap anahtarından ya da yalnız kendi kanısından. Bu iş için eğitilmemiş bir modele kendi cevabını gözden geçirtmek, güvenilir bir denetim değildir.

**İki hata türünü, denetleyeceğin cevapların üstünde ayrı ayrı ölçtün mü?** Doğruları kabul oranı ile yanlışları kabul oranı birbirine yakınsa, toplam doğruluğu yüksek olsa da kararı bir şey söylemez. Sınadığın örneklerin kaçının zaten yanlış olduğunu da bil.

**Kararı tek bir en yüksek puana mı bırakıyorsun?** Öyleyse aday sayısını ölçerek seç, çünkü fazlası bozabilir. Aday çoksa en üstteki birkaçına oy verdir.

### Sırada ne var

Eğitilmiş bir doğrulayıcın yoksa, elinde yalnız aynı modelin verdiği cevaplar kalır. 36\. makale, doğrusunun bu cevaplar birbirine bakılarak seçilip seçilemeyeceğini ve bu yolun nerede çöktüğünü ölçüyor.

## Kaynakça

- Cobbe, K., Kosaraju, V., Bavarian, M., Chen, M., Jun, H., Kaiser, L., Plappert, M., Tworek, J., Hilton, J., Nakano, R., Hesse, C. & Schulman, J. (2021). *Training Verifiers to Solve Math Word Problems*. arXiv (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2110.14168)
- Stechly, K., Valmeekam, K. & Kambhampati, S. (2025). *On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/f3c5e56274140e0420baa3916c529210-Abstract-Conference.html)
- Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X. & Zhou, D. (2024). *Large Language Models Cannot Self-Correct Reasoning Yet*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/8b4add8b0aa8749d80a34ca5d941c355-Abstract-Conference.html)
- Madaan, A., Tandon, N., Gupta, P., Hallinan, S., Gao, L., Wiegreffe, S., Alon, U., Dziri, N., Prabhumoye, S., Yang, Y., Gupta, S., Majumder, B. P., Hermann, K., Welleck, S., Yazdanbakhsh, A. & Clark, P. (2023). *Self-Refine: Iterative Refinement with Self-Feedback*. NeurIPS 2023. [Bağlantı](http://papers.nips.cc/paper_files/paper/2023/hash/91edff07232fb1b55a505a9e9f6c0ff3-Abstract-Conference.html)
- Dhuliawala, S., Komeili, M., Xu, J., Raileanu, R., Li, X., Celikyilmaz, A. & Weston, J. (2024). *Chain-of-Verification Reduces Hallucination in Large Language Models*. Findings of ACL 2024. [Bağlantı](https://aclanthology.org/2024.findings-acl.212/)
- Kamoi, R., Zhang, Y., Zhang, N., Han, J. & Zhang, R. (2024). *When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs*. Transactions of the Association for Computational Linguistics, 12, s. 1417–1440. [Bağlantı](https://aclanthology.org/2024.tacl-1.78/)
- Kumar, A., Zhuang, V., Agarwal, R., Su, Y., Co-Reyes, J. D., Singh, A. ve diğerleri (2025). *Training Language Models to Self-Correct via Reinforcement Learning*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/871ac99fdc5282d0301934d23945ebaa-Abstract-Conference.html)
