---
article_id: article_74b3baef-a0ec-400d-8fdf-75e2acfbe086
title: "Talimatla Eğitim: Supervised Fine-Tuning"
slug: talimatla-egitim-supervised-fine-tuning
category: models-and-training
level: intermediate
reading_order: 12
summary: "Bir talimat-cevap çifti modeli tam olarak nasıl değiştirir ve bin örnek, trilyonlarca token'lık bir ön eğitimin ardından davranışı değiştirmeye nasıl yetebilir? Kaybın neyi saydığını küçük bir örnekle kurar, az örneğin nereye kadar taşıdığını ölçümlerle gösterir."
tags:
  - denetimli-ince-ayar
  - talimat-ince-ayari
  - kayip-maskesi
  - lima
  - sentetik-veri
content_hash: sha256:7dfa02294260cf9ef5ef2ea23e94d5396a6869df2bdef6dcfa407cbd462c0729
classification_version: 1
classification_batch: 2
revised_at: "2026-12-23"
revision_note: "Düzeltildi: talimatla eğitim küçük modellere de yarayabilir; sayılan ilk tahmin cevabın ilk kelimesidir; sınırı modele maske değil özel işaretler bildirir; ince ayar olgu da ekleyebilir."
---
## Aynı döngü, bu kez cevabı insan yazıyor

Ham bir modele "Şu cümleyi soruya çevir: Kedi uyudu." yazarsan karşılığında soru gelmeyebilir; model aynı alıştırmanın ikinci sorusunu da yazabilir. Metni sürdürmeyi öğrendi, senin bir cevap beklediğini ona kimse göstermedi. Denetimli ince ayar (supervised fine-tuning, SFT) bunu örnekle gösterir: her talimatın yanına yazılmış bir cevap koyar ve modeli bu çiftlerle eğitmeye devam eder.

Öğrenme yöntemi değişmez. 2\. makaledeki döngü ve 8\. makaledeki sonraki token tahmini aynen sürer. Değişen iki şey var. Doğru devamı artık internetteki metin değil, o talimat için yazılmış cevap belirler; onu çoğu kez bir insan, bazen de aşağıda göreceğin gibi bir model yazar. İkinci fark daha az göze çarpar: ön eğitimde dizinin **her** konumu bir hedefti, burada yalnız cevabın token'ları hedeftir.

Talimatı neden saymıyoruz? Kullanımda onu sen yazarsın; modelin o token'ları doğru tahmin etmesi işine yaramaz. Talimat uzunsa puanı da o belirler: bin token'lık bir metnin elli token'lık özetini öğretirken bütün konumları sayarsan, puanlanan tahminlerin yüzde 95'i özetle değil metnin kendisiyle ilgili olur.

## Merdivenin yalnızca yarısı

8\. makalede bir cümlenin her token'ından bir hedef çıkarmıştık; bağlam her satırda bir token uzuyor, satırlar bir merdiven kuruyordu. Aynı merdiveni bir çift için kuralım. Talimat: "Şu cümleyi soruya çevir: Kedi uyudu." Cevap: "Kedi uyudu mu?" Yine sadeleştiriyoruz: her kelimeyi ve bu kez noktalama işaretlerini de birer token sayıyoruz; gerçek bir tokenizer başka türlü bölerdi.

| Tahmin | Modelin o ana kadar gördüğü | Hedef | Kayba girer mi? |
|---|---|---|---|
| 1–8 | talimatın o noktaya kadarki kısmı | sırayla Şu, cümleyi, soruya, çevir, :, Kedi, uyudu, . | hayır |
| 9 | Şu cümleyi soruya çevir: Kedi uyudu. | Kedi | evet |
| 10 | … Kedi uyudu. Kedi | uyudu | evet |
| 11 | … Kedi uyudu. Kedi uyudu | mu | evet |
| 12 | … Kedi uyudu. Kedi uyudu mu | ? | evet |
| 13 | … Kedi uyudu. Kedi uyudu mu? | cevap sonu | evet |

On üç token, ama yalnızca beş hedef; ön eğitimde on üç olurdu. "Kedi" iki kez geçiyor: altıncı sırada yalnız okunur, dokuzuncu sırada modelden onu tahmin etmesi beklenir. Oran 5 ÷ 13 = 0,385, yani konumların yüzde 38'i. Bu pay cevabın talimata göre uzunluğuna bağlıdır; aşağıda göreceğimiz LIMA kümesinde, yayımlanan uzunluklardan yaptığımız hesapla, token'ların yaklaşık yüzde 90'ı cevaptır.

Buna kayıp maskesi (loss mask) denir: talimat token'larının kayba katkısı sıfırlanır, yalnızca cevap token'larının kaybı ortalamaya girer.

Bunu sayıyla görelim. Bir token'ın kaybı, modelin ona verdiği olasılığın doğal logaritmasının eksisidir (−ln p). Olasılık 1 ise kayıp 0'dır, olasılık küçüldükçe kayıp büyür. Model beş hedefe sırayla 0,40, 0,70, 0,50, 0,80 ve 0,25 olasılık vermiş olsun; sayıları açıklama için seçtik. Kayıplar 0,916, 0,357, 0,693, 0,223 ve 1,386 eder. Yuvarlamadan önceki toplam 3,576, ortalama 3,576 ÷ 5 = 0,715'tir. Sekiz talimat token'ı toplamda da bölende de yok. Onları sıfır sayıp on üçe bölseydik 0,275 çıkardı ve aynı cevap, sırf talimatı uzun diye daha iyi görünürdü.

Maskeyi 6\. makalede, sonra 7\. makalede nedensel maske olarak görmüştük; bu üçüncüsü ve yeri başka. Ötekiler modelin içindedir, dikkatin nereye bakabileceğini sınırlar ve kullanımda da çalışır. Kayıp maskesi modelin dışında, yalnız eğitimde uygulanır: modelin verdiği olasılıkları değiştirmez, hangilerinin puanlanacağını seçer.

![On üç kutuluk bir token şeridi. Soldaki sekiz solgun kutu "talimat: hedef değil" başlığını taşır: Şu, cümleyi, soruya, çevir, iki nokta, Kedi, uyudu, nokta. Sağdaki beş vurgulu kutu "cevap: hedef" başlığını taşır: Kedi, uyudu, mu, soru işareti, son. Her cevap kutusuna bir solundaki kutudan bir yay gelir; ilk yay noktadan çıkar. Beş cevap kutusundan inen oklar "kayıp ortalaması: 5 hedef" kutusunda birleşir. En alttaki ok, bağlamın talimatın başından son tahmine kadar uzadığını gösterir.](assets/kayip-maskesi.svg "Şekil 1 — Aynı dizi, iki farklı rol")

Şekil 1'de yaylar tahminin bir konum önceden yapıldığını gösteriyor. Model ilk sekiz token'ın hiçbirini tahmin ederken ceza almaz; sayılan ilk tahmin, noktadan sonra "Kedi" gelmesidir. Cevap token'ları iki iş görür: önce hedef olurlar, sonra bir sonraki tahminin bağlamına eklenirler. Talimatın tek işi bağlam olmaktır.

Talimat puanlanmıyorsa model onu okumayı nereden öğreniyor? Cevaptaki hatadan. Model cevabın her token'ını talimata bakarak tahmin eder; hata geriye yayılırken talimatı işleyen ağırlıklara da ulaşır ve onları cevabı iyileştirecek yönde düzeltir. Kayba girmemesi "görünmez" demek değil, "üretilmesi istenmiyor" demektir.

Bu kuralın sınırı da ölçüldü. Zhengyan Shi ve arkadaşları 2024'te, kaybı talimat token'larına da uygulamanın bazı durumlarda daha iyi sonuç verdiğini gösterdi. İki koşul belirleyici çıktı: talimatın cevaba göre uzun olması ve eğitim örneğinin az olması. Yazarlar kazancı aşırı öğrenmenin azalmasıyla açıklıyor. Cevap kısa, örnek azsa sayılan hedef de azdır; model aynı birkaç token'ı tekrar tekrar görüp ezberler, talimatı da saymak hedefi çoğaltır. Yukarıdaki uzun metin ve kısa özet örneği de bu koşula girer: elinde az özet varsa iki yolu da deneyip sonuca bakman gerekir. "Yalnızca cevaba kayıp" bir varsayılandır, yasa değil.

## Sınırı kim çiziyor?

Maske, kaybı hesaplayan kodun işidir; modele bir şey söylemez. Model eğitimde de kullanımda da yalnız bir token akışı görür. Talimatın nerede bitip cevabın nerede başladığını bilmesi için sınırın o akışın içinde yazılı olması gerekir.

Bunu sözlüğe eklenen özel token'lar (special token) yapar. Sıradan metinde geçmezler; kimin konuştuğunu, cevabın nerede başladığını ve bittiğini bildirirler. Yukarıdaki dökümde sade kalsın diye başlangıç işaretini atlamıştık. Eğitimdeki dizi aslında şuna benzer:

`[kullanıcı] Şu cümleyi soruya çevir: Kedi uyudu. [cevap başlıyor] Kedi uyudu mu? [cevap sonu]`

Son iki işaretin rolü farklıdır. "Cevap başlıyor" hedef değildir, çünkü kullanımda onu program koyar: istem bu işaretle biter, model oradan yazmaya başlar. "Cevap sonu" hedeftir, çünkü onu modelin üretmesi gerekir. 10\. makaledeki üretim döngüsü her turda bir token daha ister ve kendiliğinden durmaz. Model cevabın bittiğini bu işaretle bildirir, program da işareti görünce durur. Model bunu öğrenmemişse üretimi ancak dışarıdan, örneğin bir uzunluk sınırıyla kesebilirsin.

Bu işaretlerin bütününe sohbet biçimi ya da sohbet şablonu (chat template) denir; rollerin ve sistem istemlerinin nasıl kurulduğunu 24\. makale anlatıyor.

### İleri okuma notu: çok turlu sohbet

Gerçek sohbet verisi çoğu kez uzun bir dizidir: kullanıcı, asistan, kullanıcı, asistan. Kural aynen genişler. Kullanıcının turları yalnız bağlamdır, asistanın turlarının genellikle hepsi hedeftir. Beş soru ve beş cevaplık bir sohbette tek dizinin içinde beş ayrı kayıp bölgesi olur.

Bu, aynı sohbeti her cevap için baştan yazıp beş örnek yapmaktan ucuzdur, çünkü önceki turlar bir kez okunur. Birbirinden bağımsız soru-cevapları uç uca eklemek ise böyle bir kazanç getirmez; token sayısı da hedef sayısı da aynı kalır.

## Talimat verisi nereden gelir?

En doğrudan yol insanlara yazdırmaktır ve pahalıdır. InstructGPT'nin SFT kümesi 12.725 istemden oluşuyordu, arkasında kırk kişilik bir ekip vardı.

Daha ucuz yol, elde olanı dönüştürmektir. Yıllardır biriken etiketli dil işleme veri kümeleri zaten duruyordu: duygu sınıflandırması, çeviri, soru-cevap. Jason Wei ve arkadaşlarının 2021'de duyurduğu FLAN çalışması bunları doğal dilde talimata çevirdi. Her veri kümesi için elle **on ayrı talimat şablonu** yazdılar; çeşitlilik için bunların en çok üçü görevi tersine çeviriyordu, örneğin "bu yorumun duygusu nedir" yerine "şu duyguda bir film yorumu yaz" diyordu. Şekil 2 bunu tek bir satırda gösteriyor. Eğitimde her örnek, bu şablonlardan rastgele biriyle biçimlendirildi.

![Solda bir veri kümesinden tek satır: metin "Film beklediğimden çok daha iyiydi.", etiket "olumlu". Üç ok bu satırdan üç talimata gider. Birincisi yorumun duygusunu sorar, hedefi "olumlu"dur. İkincisi yazanın filmi beğenip beğenmediğini sorar, hedefi "Evet"tir. Vurgulu üçüncüsü "Olumlu bir film yorumu yaz." der; hedefi film cümlesinin kendisidir, yani etiket girdi olur. Notlar bunların on şablondan üçü olduğunu ve eğitimde her örneğin rastgele bir şablonla biçimlendiğini söyler.](assets/sablonla-talimata.svg "Şekil 2 — Var olan bir veri kümesi nasıl talimata çevrilir")

Sınavı dürüst tutmak için 62 veri kümesini on iki görev kümesine ayırdılar. Çeviride sınanacak model hiçbir çeviri verisi görmeden eğitildi; öteki görevlerde de aynı kural uygulandı. 137 milyar parametreli model, örnek gösterilmeden (zero-shot) sınandığı 25 veri kümesinin 20'sinde GPT-3'ü geçti. GPT-3 başka bir temel model olduğu için bu sonuç, talimatla eğitimin payını tek başına göstermez. Payı iki deney gösteriyor.

İlkinde eğitimdeki görev kümesi birden yediye çıkarıldı ve hiç görülmemiş görevlerdeki ortalama puan 49,9'dan 63,5'e yükseldi. Kazanç, aynı satırı başka cümlelerle sormaktan çok, farklı görevleri aynı biçimde sormaktan geliyordu; veri kümesi başına şablon sayısını değiştirmek sonucu az oynattı. İkincisinde yöntemin bir parçası çıkarılıp sonuç yeniden ölçüldü (ayrıştırma deneyi, ablation): model aynı görevlerle ama talimatsız eğitilince dört görev kümesinin ortalaması 55,2'den 37,3'e indi. Demek ki farklı görevler tek başına yetmiyor; model, ne istendiğini doğal dilde okumayı da öğrenmek zorunda.

Aynı çalışmada kazanç yalnız büyük modellerde göründü. 68 ve 137 milyar parametrede görülmemiş görevler iyileşti, 8 milyar ve altında **kötüleşti**. Yazarlar olası bir neden önerdi: kırka yakın görevi öğrenmek küçük modelin kapasitesini dolduruyor olabilir. Ama bu, küçük modellerin genel kaderi çıkmadı. Hyung Won Chung ve arkadaşları 2022'de duyurdukları çalışmada başka bir model ailesini daha çok görevle eğitti ve 80 milyon parametreli modelde bile ortalama 6,1 puanlık, 250 milyonlukta 11,6 puanlık kazanç ölçtü. FLAN'daki düşüş o düzeneğin sonucuydu.

Hazır kümelerin asıl eksiği, insanların gerçekten istediği şeylere benzememeleridir. Bu kümeler otomatik puanlanabilen işlerde birikmiştir; kullanıcı ise çoğunlukla metin yazdırır, fikir ister. InstructGPT ekibi 175 milyar parametreli GPT-3'ü FLAN verisiyle de eğitti ve sonuç, insan yazımı cevaplarla eğitilen SFT modelinin gerisinde kaldı.

## Bin örnek yeter mi?

FLAN veri kümesi başına otuz bine kadar örnek kullanmıştı, InstructGPT toplam on üç bine yakın. Chunting Zhou ve arkadaşlarının 2023 tarihli LIMA çalışması binle denedi.

65 milyar parametreli bir LLaMa temel modelini yalnızca **1.000 örnekle** ince ayara soktular; ardından başka bir eğitim aşaması gelmedi. Örnekler özenle seçildi. Dört yüz Stack Exchange cevabı puan, uzunluk ve üslup kurallarıyla süzüldü; iki yüz wikiHow yazısı konular dengeli dağılacak biçimde örneklendi; iki yüz cevabı yazarlar kendileri yazdı; kalan iki yüzü bir yazma forumundan ve hazır bir talimat kümesinden geldi. Toplam yaklaşık 750.000 token. Aynı temel modelin ön eğitimi 1,4 trilyon token görmüştü: 1.400.000.000.000 ÷ 750.000 = 1.866.667, yani yaklaşık 1,9 milyon kat. Bin örneği on kez okusa bile 7,5 milyon token eder.

İnsan değerlendiriciler LIMA'nın cevaplarını, insan geri bildirimiyle eğitilmiş DaVinci003'ünkilere karşı yüzde 65 oranında eşit ya da üstün buldu. GPT-4'e karşı oran yüzde 43'tü; karşılaştırmaların yüzde 57'sinde GPT-4 daha iyiydi.

Peki örnek artsa ne olurdu? Aynı ekip 7 milyar parametreli bir modelde, süzülmüş Stack Exchange örneklerini 2.000'den 32.000'e çıkardı. ChatGPT'nin 1–6 arasında verdiği puan yerinde saydı. 2.000 örnekte süzgeci kaldırınca ise puan 3,83'ten 3,33'e indi; hepsi "nasıl yapılır" türünden olan wikiHow örneklerinde 3,49'da kaldı. Puanı örneğin sayısı değil, cevapların kalitesi ve soruların çeşitliliği belirlemişti.

Az örneğin yetmesi yinelemeden gelir. "Selam verme, doğrudan konuya gir" gibi bir biçim kuralı bin örneğin hepsinde aynıdır. Model onu bin kez görür, üstelik bu yazım tarzını ön eğitimden zaten tanır. Osmanlı vergi sisteminin nasıl işlediğini öğretmek istersen durum tersine döner: yüzlerce ayrı olgu vardır, her biri bin örneğin en çok bir ikisinde geçer ve birini öğrenmek ötekini öğretmez. Biçim ucuzdur, bilgi değildir.

Yazarlar bu fikre **yüzeysel hizalama hipotezi** (superficial alignment hypothesis) adını verdi: bir modelin bilgisi ve yetenekleri neredeyse tamamen ön eğitimde öğrenilir; hizalama ona yalnızca kullanıcıyla etkileşirken hangi biçim alt dağılımını kullanacağını, yani bildiği yazım tarzlarından hangisini seçeceğini öğretir. Model bin örnekte hiç geçmeyen bir konuda bu yüzden doğru cevap verebilir: bilgi ön eğitimdedir, örnekler onun nasıl söyleneceğini gösterir. Ön eğitimde de geçmemiş bir konuda aynı model yine akıcı yazar, ama doğru olmasının bir sebebi yoktur.

11\. makaledeki sınırın, yani post-training'in esas olarak yeni bilgi öğretmemesinin nedeni de budur. İnce ayar modele yeni olgular ekleyebilir, ama model bunları yavaş öğrenir ve öğrendikçe daha çok uydurmaya başlar (ölçümü 17\. makalede).

Biçimin ucuzluğu değerlendireni de yanıltır. Arnav Gudibande ve arkadaşları 2023'te, ChatGPT'nin çıktılarını taklit ederek eğitilen modelleri inceledi. İnsan değerlendiriciler bu modelleri ChatGPT ile yarışır buldu. Hedefli sınavlar ise taklit verisinde az temsil edilen görevlerde aradaki açığın neredeyse hiç kapanmadığını gösterdi. Modeller üslubu almış, bilgiyi alamamıştı ve okuyanlar bunu fark etmemişti.

Hipotez, ince ayarın biçimden fazlasını öğrettiği yerde zorlanır. Mohit Raghavendra ve arkadaşları 2024 tarihli ön baskılarında Llama-3 8B'yi iki ayrı bin örnekle eğitti. LIMA'nın genel sohbet örnekleriyle eğitilen model GSM8K matematik sorularının yüzde 14,7'sini, matematik örnekleriyle eğitilen yüzde 46,5'ini doğru çözdü. Matematik örnekleri çoğaltılınca biçimdeki iyileşme ilk yüz örnekte neredeyse tamamlandı, akıl yürütme ve işlem hataları ise azalmayı sürdürdü. Buna karşın iki modelin aynı sorulara verdiği cevapları karşılaştıran hakem model, yüzde 84,4 oranında sohbetle eğitilenin cevabını yeğledi.

Aralık 2026 itibarıyla biçimin nerede bitip yeteneğin nerede başladığı üzerinde uzlaşma yok. Yine de bu ölçümler bir yol gösteriyor. İstediğin şey bir cevap biçimiyse az ve iyi örnek yetebilir. Çok adımlı matematik gibi örnekle büyüyen bir beceri istiyorsan o işten çok örnek topla ve doğruluğu, cevabın beğenilmesinden ayrı ölç.

## Aynı koşu, iki cetvel

InstructGPT'nin SFT modeli 12.725 istem üzerinde **on altı epok** eğitildi, yani bütün örnekleri on altı kez gördü. Doğrulama kaybı daha birinci epoktan sonra kötüleşmeye başladı. Alışılmış kural bu noktada eğitimi kesmektir (erken durdurma, early stopping); ona uysalardı birinci epokta kalırlardı. Devam ettiler ve daha çok epok, bu aşırı öğrenmeye rağmen hem insan tercih puanlarını hem de insan tercihini tahmin eden ayrı bir modelin, ödül modelinin puanını yükseltti. Son modeli de bu ikinci puana göre seçtiler, çünkü insan tercihini doğrulama kaybından daha iyi öngörüyordu.

LIMA ekibi benzer bir kopukluk bildirdi: perplexity üretim kalitesiyle bağlantılı çıkmadı. Hangi epoktaki modeli kullanacaklarını, elli örneklik küçük bir kümeye bakarak beşinci ile onuncu epoklar arasından elle seçtiler.

![Aynı epok eksenini paylaşan iki grafik. Üstte doğrulama kaybı birinci epoka kadar düşer, sonra on altıncı epoka kadar yükselir; düşük olanı iyidir. Altta insan tercih puanı baştan on altıncı epoka kadar yükselir; yüksek olanı iyidir. Birinci ve on altıncı epoklar kesikli dikey çizgilerle işaretlidir ve ölçümün on altıda bittiği yazılıdır. Bir not, eğrilerin biçiminin şematik, yönlerinin ölçülmüş olduğunu söyler.](assets/iki-cetvel-sft.svg "Şekil 3 — Doğrulama kaybı yükselirken tercih puanı da yükseliyor")

Şekil 3'te eğrilerin biçimi şematiktir, ölçülmüş olan yönleridir; on altıncı epoktan sonrası ölçülmedi.

Kayıp kötüleşirken cevap nasıl iyileşebilir? İki token yeter; sayılar yine açıklama için. Model başta biçimi belirleyen token'a 0,50, içerik kelimesine 0,20 olasılık veriyor: kayıplar 0,693 ve 1,609, ortalama 1,151. Eğitim ilerleyince biçim oturuyor ve olasılığı 0,95'e çıkıyor. İçerikte ise model aynı anlama gelen başka bir kelimeye kayıyor, referans cevaptaki kelimeye 0,02 kalıyor: kayıplar 0,051 ve 3,912, ortalama 1,982. Kayıp yüzde 72 arttı, oysa okuyan için cevap düzeldi. Kayıp tek bir referans metne bakar ve oradaki bir kelimeye verilen çok küçük olasılık ortalamayı tek başına yükseltebilir. İnsan cevabın bütününe bakar.

Bu, "aşırı öğrenme iyidir" demek değil. 2\. makaledeki imza, yani eğitim hatası düşerken görülmemiş verideki hatanın yükselmesi, burada da ezberi gösteriyor. Göstermediği şey, cevabın insanın işine ne kadar yaradığı. İki cetvel her zaman ayrışmaz da: Shi'nin çalışmasında daha düşük test kaybı daha iyi cevaplarla birlikte geldi. Bu yüzden modeli tek başına kayba değil, istediğin işi doğrudan ölçen bir değerlendirmeye bakarak seç.

## Sentetik kestirme ve bedeli

Üçüncü yol, talimat verisini modele ürettirmektir. Yizhong Wang ve arkadaşlarının 2023 tarihli Self-Instruct çalışması bunu bir döngüye çevirdi. Elle yazılmış 175 tohum görevle başlanır. Her adımda modele havuzdan sekiz görev örnek gösterilir; model yeni talimatlar, sonra onlara girdi ve çıktı üretir. Var olanlara çok benzeyen, çok kısa ya da çok uzun talimatlar otomatik kurallarla elenir, kalanlar havuza eklenir.

GPT-3 bu yolla yaklaşık 52.000 talimat ve 82.000 örnek üretti ve kendi ürettiği veriyle eğitildi. Görülmemiş görevlerden oluşan bir sınavda, cevabın referansla ne kadar örtüştüğünü ölçen puanı 6,8'den 39,9'a çıktı; InstructGPT'nin ilk sürümü 40,8'deydi.

Yazarlar elemeden geçmiş veriden 200 talimatı birer örneğiyle elle inceledi:

| Soru | Evet oranı |
|---|---|
| Talimat geçerli bir görev tarif ediyor mu? | %92 |
| Girdi talimata uygun mu? | %79 |
| Çıktı doğru ve kabul edilebilir bir cevap mı? | %58 |
| Bütün alanlar geçerli mi? | %54 |

Talimatların yüzde 92'si anlamlı, ama her alanı geçerli örnekler yüzde 54'te kalıyor; verinin yaklaşık yarısı kusurlu. Süzgeç bunu yakalamadı, çünkü yinelemeye ve uzunluğa bakıyordu, doğruluğa değil. Yöntem yine de işe yaradı. Yazarlara göre kusurlu örneklerin çoğu doğru biçimdeydi ya da kısmen doğruydu ve talimat izlemeyi öğretmeye bunlar da yarıyordu: içeriği yanlış bir cevap da bir cevabın neye benzediğini gösterir. Bedeli, yanlış içeriğin de doğru cevap diye öğretilmesidir.

Böylece üç kaynağın her biri bir şeyi eksik bırakıyor. İnsan yazımı örnekler istediğin biçimi ve tonu taşır, ama pahalıdır. Hazır kümeler puanlanabilir görevlerde ucuz çeşitlilik verir, gerçek isteklere az benzer. Sentetik üretim ölçek sağlar; doğruluğu denetlemeyen bir süzgeçten hatayı da geçirir. Bu yüzden karıştırılırlar: 2024'te yayımlanan Tulu 3 tarifinin 939.344 istemlik SFT kümesinde üçü bir aradadır.

Veri ne kadar iyi olursa olsun kalan bir sınır var, o da kaybın kendisinden geliyor. SFT'nin öğrenme sinyali tek yönlüdür: "şu bağlamda şu token gelmeliydi." Bu sinyalle modele iyi bir cevabı gösterebilirsin, ama kötü bir cevabın kötü olduğunu söyleyemezsin. Kayıp yalnızca hedef token'a verilen olasılığa bakar; hedefin dışındaki her aday, neredeyse aynı anlama gelen bir eş anlamlı da olsa cevabı tamamen bozan bir kelime de olsa, aynı biçimde "yanlış" sayılır.

Elinde "bu cevap şundan daha iyi" gibi bir yargı varsa yarısını yine kullanabilirsin: iyi bulduğun cevabı örnek diye gösterirsin, bu da SFT'dir. Ama eğitim öteki cevabı hiç görmez. Modelin neyden uzak durması gerektiği ve iki cevabın arasının ne kadar açık olduğu kaybolur.

### Sırada ne var

"Kariyerime yeniden heves duymak için beş fikir say" isteğine iyi bir cevap yazılabilir, ama tek doğru cevabı yoktur. İki cevabı okuyup birini yeğlemek, birini baştan yazmaktan kolaydır. İnsanın bu ucuz yargısı, "bu daha iyi" demesi, bir eğitim sinyaline nasıl çevrilir?

## Kaynakça

- Shi, Z., Yang, A. X., Wu, B., Aitchison, L., Yilmaz, E. & Lipani, A. (2024). *Instruction Tuning With Loss Over Instructions*. Advances in Neural Information Processing Systems 37 (NeurIPS 2024). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/7ffb43adf37b3eeaba559098bc084cc6-Abstract-Conference.html)
- Ouyang, L. ve ark. (2022). *Training language models to follow instructions with human feedback*. Advances in Neural Information Processing Systems 35 (NeurIPS 2022). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract-Conference.html)
- Wei, J., Bosma, M., Zhao, V. Y., Guu, K., Yu, A. W., Lester, B., Du, N., Dai, A. M. & Le, Q. V. (2022). *Finetuned Language Models are Zero-Shot Learners*. ICLR 2022 (sözlü sunum). [Bağlantı](https://openreview.net/forum?id=gEZrGCozdqR)
- Chung, H. W. ve ark. (2024). *Scaling Instruction-Finetuned Language Models*. Journal of Machine Learning Research, 25(70), s. 1–53 (ön baskısı 2022, arXiv:2210.11416). [Bağlantı](https://jmlr.org/papers/v25/23-0870.html)
- Zhou, C., Liu, P., Xu, P., Iyer, S., Sun, J., Mao, Y., Ma, X., Efrat, A., Yu, P., Yu, L., Zhang, S., Ghosh, G., Lewis, M., Zettlemoyer, L. & Levy, O. (2023). *LIMA: Less Is More for Alignment*. Advances in Neural Information Processing Systems 36 (NeurIPS 2023). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2023/hash/ac662d74829e4407ce1d126477f4a03a-Abstract-Conference.html)
- Touvron, H. ve ark. (2023). *LLaMA: Open and Efficient Foundation Language Models*. Meta AI teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2302.13971)
- Gudibande, A., Wallace, E., Snell, C., Geng, X., Liu, H., Abbeel, P., Levine, S. & Song, D. (2024). *The False Promise of Imitating Proprietary Language Models* (ön baskı adı: *The False Promise of Imitating Proprietary LLMs*). ICLR 2024 (ön baskısı 2023, arXiv:2305.15717). [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/4db16435e3a5a2ef3fc39b8f0d12498d-Abstract-Conference.html)
- Raghavendra, M., Nath, V. & Hendryx, S. (2024). *Revisiting the Superficial Alignment Hypothesis*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2410.03717)
- Wang, Y., Kordi, Y., Mishra, S., Liu, A., Smith, N. A., Khashabi, D. & Hajishirzi, H. (2023). *Self-Instruct: Aligning Language Models with Self-Generated Instructions*. Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (ACL 2023), s. 13484–13508. [Bağlantı](https://aclanthology.org/2023.acl-long.754/)
- Lambert, N. ve ark. (2024). *Tulu 3: Pushing Frontiers in Open Language Model Post-Training*. Allen Institute for AI teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2411.15124)
