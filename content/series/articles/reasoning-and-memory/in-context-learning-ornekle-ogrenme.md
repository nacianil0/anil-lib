---
article_id: article_4e930544-f765-47ec-bf6e-4a4b2fb018da
title: "In-Context Learning: Örnekle Öğrenme"
slug: in-context-learning-ornekle-ogrenme
category: reasoning-and-memory
level: intermediate
reading_order: 23
summary: "İsteme konan birkaç çözülmüş örnek, ağırlıklara dokunmadan modelin cevabını neden değiştirir? Etiketleri karıştırılmış, simgeye çevrilmiş ve anlamı kaydırılmış örneklerle modelin listeden ne aldığını ayırır, buna öğrenme denip denemeyeceğini tartar."
revised_at: "2026-12-24"
revision_note: "Etiketleri yanlış örneklerin bedeli, çeviri kazancı (oran değil puan), ince ayarla karşılaştırma ve örneklerin işe yarayıp yaramadığını anlama yöntemi düzeltildi."
tags:
  - ornekle-ogrenme
  - few-shot
  - gosterim
  - gorev-tanima
  - many-shot
content_hash: sha256:6f910775360bb34f1509c7f55b6beda8153d693519e08901913791f77df3b768
classification_version: 1
classification_batch: 5
---
## Ağırlıklar sabitken

Bir dil modeline şu dört satırı ver:

```
film harikaydı → olumlu
berbat bir gece → olumsuz
fena değildi → olumlu
izlemeye değer →
```

Model büyük olasılıkla "olumlu" yazar. Ondan yorumları ayırmasını isteyen bir cümle yok. Modelin içinde de hiçbir şey değişmez: tek bir gradyan hesaplanmaz, tek bir parametre güncellenmez. 19\. makalede uyarlamanın ucuz biçimleri bile bir eğitim koşusu istiyordu; burada eğitim yok.

Bu olguya alanda **örnekle öğrenme** (in-context learning) deniyor. Adı Tom Brown ve arkadaşlarının 2020'de yayımladığı GPT-3 çalışmasından geliyor. Sözcüğü sözcüğüne "bağlam içinde öğrenme" demek ve yalnız talimatla da olabiliyor; burada örnekli hâline bakıyoruz. İsteme konan çözülmüş örneklerin her birine alanın terimiyle **gösterim** (demonstration) denir; sunum anlamında değil, "modele yapılıp gösterilen bir örnek" anlamında. 5\. makalede adını gördüğümüz few-shot düzeni, dizinin başına birkaç gösterim koyup sonuna cevaplanacak yeni girdiyi eklemekten ibarettir.

Model bu örneklerden tam olarak ne alıyor? Ve ağırlıklarda hiçbir şey değişmiyorsa buna "öğrenme" demek ne kadar doğru?

## Etiketleri bozalım

Sewon Min ve arkadaşlarının EMNLP 2022'de sunduğu çalışma basit bir şey denedi: gösterimlerdeki etiketleri **rastgele** etiketlerle değiştirmek. Listedeki "olumlu" ve "olumsuz" sözcükleri kurayla yeniden dağıtılıyor; "film harikaydı" satırının karşısına "olumsuz" da düşebiliyor.

Beklenti açıktı. Denetimli eğitimde model kuralı etiketlerden çıkarır; etiketler kurayla dağıtılmışsa çıkarılacak bir kural kalmaz. Ölçülen ise şu oldu: rastgele etiketler performansı yalnızca **çok az** düşürüyor. 774 milyondan 175 milyar parametreye uzanan altı dil modelinde, on altı gösterimle, düşüş neredeyse her ölçümde 0 ile 5 puan arasında kaldı; ortalaması sınıflandırma görevlerinde 2,6 puan, çoktan seçmeli görevlerde 1,7 puan. Ortalama, tek tek işleri saklıyor: finans cümlelerini ayıran bir kümede fark bir modelde 14 puana yaklaştı.

Rastgele çekilince iki etiketli bir işte örneklerin yarısı doğru kalır. Bu yüzden bir adım daha attılar ve etiketlerin **hepsini** yanlış yaptılar. Dört ölçümün dördünde de sonuç örneksiz istemin üstünde kaldı. Üçünde örnek koymanın sağladığı kazancın yüzde 92'si, yüzde 100'ü ve yüzde 97'si korundu. Dördüncüsünde bedel belirgindi: GPT-J adlı modelin sınıflandırma sınavında kazanç yaklaşık 24 puandan 16 puana indi (iki değer de makalenin grafiğinden okundu).

Örnek sayısının etkisi de bu ölçümde erken duruyor. Dört gösterimle örneksiz düzenin çok üstüne çıkılıyor, sekizden sonra otuz ikiye kadar eğri düzleşiyor. Etiketler yanlışken bile kazanç sürüyorsa ve yeni örnekler bir şey katmıyorsa, gösterimler modele ne veriyor?

Görevin ne olduğunu. Model, ön eğitimde duygu sınıflandırmasını, çeviriyi, soru cevaplamayı zaten görmüştür; gösterimler ona bildiği işlerden hangisinin istendiğini söylüyor. "Olumlu" ve "olumsuz" sözcükleri yanlış satırda dursalar bile işin yorum ayırmak olduğunu belli eder. Bunu anlamaya birkaç satır yeter; onuncusu aynı şeyi yineler. Gösterimlerin modele *bilmediği* bir kuralı öğretip öğretemeyeceği ise ayrı bir soru.

Ölçülen modellerden biri bu soruya ipucu veriyor. MetaICL adlı o model, açıkça örnekle öğrenme hedefiyle eğitilmişti; yani eğitimi sırasında önüne gösterim listeleri konup sonuncusunun cevabını tahmin etmesi istenmişti. Onda rastgele etiketlerin maliyeti en çok iki puan. Yazarların tahminine göre bu eğitim, modeli biçim gibi kolay ipuçlarına yaslanmaya itiyor; hangi girdinin hangi etiketle eşleştiğini izlemek daha zor. Etiketin adı işi zaten ele veriyorsa zor yola girmek de gerekmez. MetaICL'in kendi makalesindeki bir deney bu ikinci nedeni destekliyor. Sınavda etiketler rastgele İngilizce sözcüklere çevrilince modelin başarısı yüzde 43,4'ten 30,1'e iniyor. Aynı model baştan böyle sözcüklerle eğitilince o sınavda yüzde 43,5 alıyor: ad ipucu vermeyince eşlemeye bakmayı öğrenmiş.

## Gösterimin dört bileşeni

Min ve arkadaşları bir gösterim listesinin taşıdığı bilgiyi dörde ayırdı: girdi–etiket eşlemesinin doğruluğu, girdilerin geldiği dağılım, etiket kümesinin kendisi ve girdi–etiket çiftlerinden oluşan biçim. Sonra bunları üst üste söktüler: önce etiketlerin doğruluğunu, onun üstüne girdileri ya da etiket adlarını, en son çift düzenini. Şekil 1 her adımda ne kaybedildiğini gösteriyor.

![Solda dört satırlık bir istem var: film harikaydı, olumlu; berbat bir gece, olumsuz; fena değildi, olumlu; en altta cevabı boş bırakılmış izlemeye değer. Sağda bu listenin taşıdığı dört bilgi ve bozulunca kaybedilen yazıyor. Girdi–etiket eşlemesi: çoğu ölçümde 0–5 puan. Girdi dağılımı: dört ölçümün üçünde 3–16 puan daha. Etiket kümesi: etiketi model yazıyorsa 5–16 puan daha. Biçim, yani girdi–etiket çiftleri: kazancın çoğu. Altta, ikinci ve üçüncü satırdaki kayıpların etiketleri zaten rastgele olan listeye göre ölçüldüğü yazılı.](assets/gosterimlerin-dort-bileseni.svg "Şekil 1 — Gösterimin hangi parçası taşıyor")

**Girdi dağılımı**, film yorumlarının yerine ilgisiz bir derlemden cümleler konarak bozuldu. Etiketleri zaten rastgele olan listeye göre, dört ölçümün üçünde 3 ila 16 puan daha gitti.

**Etiket kümesi**, "olumlu" ve "olumsuz" yerine rastgele İngilizce kelimeler konarak bozuldu. Burada kayıp, cevabın nasıl alındığına bağlı. Yorumu verip etiketi modele yazdırırsan 5 ila 16 puan daha düşüyor. Etiketleri sırayla kendin verip "bu etiketten sonra bu yorum ne kadar olası" diye bakarsan kayıp en çok 2 puan; modelin etiketi bilip yazması gerekmiyor.

**Biçim** için etiketler silinip yalnız girdiler ya da girdiler silinip yalnız etiketler art arda dizildi. Kazancın çoğu bununla gitti; sonuç örneksiz istemin yakınına, bazen altına indi.

Yazarların önerdiği açıklama 5\. makaledeki eğitim hedefine dayanıyor: model önündeki metni sürdürür. Önünde "yorum → olumlu, yorum → olumsuz" diye giden bir dizi varsa en olası devam, yeni yorumun yanına aynı kümeden bir etiket yazmaktır. Etiketlerin bir bölümünün yanlış olması bu diziyi bozmaz. Çiftler sökülünce ise sürdürülecek bir düzen kalmaz.

Demek ki gösterim listesi önce bir **tarif**. "Şu türden bir girdi gelecek, şu kümeden bir etiket üreteceksin, bu biçimde." Model işi iyi biliyorsa tarifin eksiği bile yetebiliyor: Rishabh Agarwal ve arkadaşlarının 2024'teki ölçümünde, çözümleri silinmiş uzun bir matematik sorusu listesi, soruları çözümleriyle veren listeyi geçti.

## Görevi tanımak ile görevi öğrenmek

Jane Pan ve arkadaşlarının ACL 2023 Bulguları'nda yayımladığı çalışma, örnekle öğrenmeyi iki ayrı kuvvete ayırıyor. **Görev tanıma** (task recognition), modelin gösterimlere bakıp hangi görevin istendiğini anlaması ve ön eğitimden gelen bilgisini uygulamasıdır. **Görev öğrenme** (task learning) ise ön eğitimde hiç görülmemiş bir girdi–etiket eşlemesini gösterimlerden çıkarmasıdır.

İkisini ayırmak için aynı listeyi üç düzende verdiler. Etiketleri karıştırırsan öğrenilecek doğru bir kural kalmaz; ne kazanılıyorsa işi tanımaktan gelir. "Olumlu" ve "olumsuz" yerine A ve B gibi anlamsız simgeler koyup görevi ele veren bütün doğal dili kaldırırsan bu kez tanıyacak ad kalmaz; hangi simgenin neyi gösterdiği yalnız gösterimlerden çıkarılabilir. Doğru etiketlerde ikisi birden çalışır. Şekil 2'deki rastgele kutuda üç etiketten ikisinin doğru kaldığına dikkat et: rastgele, hepsi yanlış demek değil.

![Aynı duygu sınıflandırma görevi üç kutuda gösterilir. Doğru etiketler: harikaydı olumlu, berbat olumsuz, fena değil olumlu; altında tanıma ve öğrenme, çoğu ölçümde en iyi yazar. Rastgele etiketler: harikaydı satırına olumsuz düşmüş, öbür iki satır doğru kalmış; altında yalnızca görev tanıma, ölçekle değişmiyor yazar. Soyut simgeler: harikaydı B, berbat A, fena değil B; altında yalnızca görev öğrenme, kolay işlerde ölçekle yükseliyor yazar. En altta, simgenin etiket adından gelen ipucunu sildiği ve ölçümün on altı kümede, üç model ailesinde, 8 ile 32 arası gösterimle yapıldığı belirtilir.](assets/uc-etiket-duzeni.svg "Şekil 2 — Aynı görev, üç ölçüm düzeni")

On altı sınıflandırma kümesinde, üç model ailesinde (GPT-3, LLaMA ve OPT, 350 milyondan 175 milyar parametreye) ve 8, 16, 32 gösterimle ölçtüler. Kümelerin ortalamasında rastgele etiketli düzenin eğrisi neredeyse **düz**: model büyüdükçe de örnek sayısı arttıkça da yükselmiyor. Simgeli düzenin eğrisi ise ikisiyle birlikte **dikleşiyor**. 175 milyarlık modelde gösterim sayısı 8'den 32'ye çıkarken rastgele etiketli başarı yüzde 48 dolayında kalıyor; simgeli başarı yaklaşık yüzde 45'ten 60'a çıkıp doğru etiketlinin hemen altına geliyor. Körlemesine tahmin yüzde 41 tutturuyor (yüzdeler makalenin grafiğinden okundu).

Zor işte bu yükseliş yok. Bir cümlenin ötekinden çıkıp çıkmadığını soran kümelerde, 32 gösterimle, simgeli başarı en küçük GPT-3'te de en büyüğünde de yüzde 47–48 dolayında.

Simgeler etiketin adından gelen ipucunu siler, ama övgü ile yergiyi ayırmayı model önceden biliyor olabilir. O zaman gösterimlerden öğrendiği yalnız "B övgünün işareti"dir. Daha sıkı bir sınavı Jannik Kossen ve arkadaşları yaptı: iki yazarın özel mesajlarından örnekler verip yeni bir mesajı hangisinin yazdığını sordular. Mesajlar hiç yayımlanmadığı için model onları ön eğitimde görmüş olamaz. LLaMA-2'nin 7 milyar parametreli sürümü bile rastgele tahminin üstüne çıktı.

Bu, önceki bölümün bulgusunu yanlışlamıyor; sınırını çiziyor. Tanıdık işte ve az örnekle görev tanıma ağır basar, yanlış etiketin ortalama bedeli küçük kalır. Model büyüdükçe ve örnek arttıkça ikinci kuvvet belirginleşir ve o kuvvet için etiketlerin doğruluğu şarttır: 175 milyarlık modelde doğru etiketin rastgeleye üstünlüğü 8 gösterimle yaklaşık 5, 32 gösterimle 14 puan. Küçük modelde de etiket önemsiz sayılmaz. Kossen'in ölçümünde 7 milyarlık model, gerçekten yapabildiği işlerin hemen hepsinde rastgele etiketle doğru cevaba daha düşük olasılık veriyor. Fark, modelin doğru etiketle bile rastgele tahmini geçemediği işlerde kayboluyor; ortalamayı küçülten de bu işler. "Etiketler önemsizdir" cümlesi, ölçümün yapıldığı koşula bağlı bir cümleydi.

Min ile Pan'ın ölçtüğü modeller, MetaICL dışında, yalnız metin sürdürmeyi öğrenmiş temel modeller. Jerry Wei ve arkadaşlarının 2023 tarihli, hakemden geçmemiş karşılaştırmasına göre talimatla eğitim, modelin etiketin bildik anlamına yaslanmasını, örnekten kural çıkarmasından daha çok güçlendiriyor. Sohbet modelleri de bu eğitimden geçer; "olumlu" sözcüğüne vermek istediğin yeni anlama daha çok direnebilirler.

## Yüzlerce örnek konunca

Pencere büyüyünce bu ikinci kuvvetin ne kadar ileri gidebildiği görülebilir hâle geldi. Agarwal ve arkadaşlarının NeurIPS 2024'te sunduğu çalışma, Gemini 1.5 Pro'nun Şubat 2024 sürümüyle, isteme birkaç örnek yerine yüzlerce ya da binlerce örnek koymayı ölçtü. Alandaki adı **many-shot**, yani çok örnekli istem.

Deneylerden biri bizim listenin bir benzeriyle yapıldı: finans cümleleri olumsuz, nötr ya da olumlu diye ayrılıyor. Yalnız etiketlerin anlamı birer kaydırıldı; olumsuza "nötr", nötre "olumlu", olumluya "olumsuz" dendi. Modelin alışkanlığı ile listedeki kural artık çelişiyor. Doğruluk 4 örnekle yüzde 56 dolayındayken 8 örnekle 50'ye iniyor, sonra 32 örnekle 84'e, 64 örnekle 92'ye çıkıyor (grafikten okunan değerler). Yazarların tahmini şu: az örnek modele bildiği, ama bu listeye uymayan beceriyi çağırtıyor; örnek çoğalınca görev öğrenme ağır basıyor ve listedeki kural alışkanlığı yeniyor.

Çok örnek yalnız kural değil, bilgi de taşıyabilir. Bemba, Zambiya'da konuşulan ve yazılı metni az olan bir dil; model onu az biliyor. İsteme bir yerine 997 İngilizce–Bemba çeviri çifti konunca çeviri puanı 28,3'ten 47,2'ye çıkıyor, Kürtçede 39,5'ten 44,0'a. Puanlar, 6\. makalede tanıştığımız BLEU ile aynı aileden bir cetvelden geliyor: chrF2++, üretilen çeviri ile referans çeviri arasındaki karakter ve kelime örtüşmesini ölçer, yüksek olan iyidir. O 997 örnek yaklaşık 85.000 token tutuyor.

Buradaki kazanç tariften gelmiyor; model tek örnekle de çeviri istendiğini anlıyor. Bembada aynı 25 çift, istem uzasın diye yinelendiğinde puan neredeyse yerinde saydı, yeni çiftler eklendikçe yükseldi. 21\. makalede soruya bir şey katmayan metin uzadıkça doğruluk düşmüştü; burada eklenen her satır yeni bilgi taşıyor. Sonuç her modele geçmiyor: GPT-4-Turbo ile Claude 3 Opus Bembada ilerledi, Kürtçede pek ilerlemedi.

Aynı çiftler ağırlıklara yazılsaydı? Çalışma aynı 997 örnekle **denetimli ince ayar** da yaptı; Şekil 3 iki yolu yan yana koyuyor.

![İki dil için çeviri puanlarını veren çubuk grafiği. Bembada tek örnekli istemle taban model 28,3, aynı 997 örnekle denetimli ince ayar 47,7, 997 örnek isteme konduğunda 47,2 puan; son iki çubuk neredeyse eşit. Kürtçede taban 39,5, ince ayar 46,5, isteme konan örnekler 44,0 puan; ince ayar 2,5 puan önde. Altta puanların chrF2++ cetvelinden geldiği ve aynı örneklerin bir yanda ağırlığa yazıldığı, öbür yanda pencereye konduğu yazılı.](assets/cok-ornekli-ve-ince-ayar.svg "Şekil 3 — Aynı örnekler, iki ayrı yol")

Bembada iki yol neredeyse aynı yere varıyor: 47,7 ve 47,2. Kürtçede isteme konan örnekler 4,5 puan, ince ayar 7,0 puan kazandırıyor; istem, ince ayarın kazancının üçte ikisine yakınını alıyor. 19\. makalede Mistral'e bilgiyi ince ayarla yazmak doğruluğu 0,481'den ancak 0,504'e, aynı bilgiyi isteme koymak 0,875'e çıkarmıştı. Çeviride ince ayar da işe yarıyor. İki ölçümde ortak olan, bilginin ağırlığa hiç dokunmadan da verilebilmesi.

Bembada iki yol aynı yere varıyorsa ince ayara neden gerek var? Çünkü ikisinin bedeli farklı yerden çıkıyor. İsteme konan 997 örnek her çağrıda pencereden 85.000 token yer kapar; hesabı da, saklanıp yeniden kullanılmadıkça, her çağrıda baştan yapılır. Saklansa bile üretilen her yeni token bütün örneklere bakar, bu yüzden üretim süresi örnek sayısıyla doğru orantılı büyür. İnce ayar önceden ödenir; sonra istemde yalnız talimat ve soru kalır, ama taban model değişirse yeniden ödenir. Biri kiraya, öbürü yatırıma benziyor. Hangisinin ucuz olduğu, aynı görevi kaç kez çalıştıracağına bağlı.

## Mekanizma açıklamaları ve durdukları yer

Peki içeride ne oluyor? Aralık 2026 itibarıyla kapanmış bir açıklama yok; iki öneri, ikincisine yöneltilmiş ciddi bir itiraz ve modelin içine bakan bir araştırma hattı var.

**Birinci öneri: örtük Bayesçi çıkarım.** Bayesçi çıkarım, yeni kanıt geldikçe olası açıklamalardan hangisinin daha inandırıcı olduğunu yeniden tartmaktır. Sang Michael Xie ve arkadaşlarına (ICLR 2022) göre model bunu ön eğitimde öğreniyor: bir belgenin devamını doğru tahmin etmek için o belgenin hangi "kavram" etrafında yazıldığını kestirmesi gerekir. Gösterimler de aynı biçimde okunur. "Albert Einstein Almandı. Mahatma Gandhi Hintliydi. Marie Curie …" diye giden bir metinde model konunun uyruk olduğunu kestirir ve Polonyalı diye sürdürür. Bu, görev tanımayı iyi açıklıyor, görev öğrenmeyi açıklamıyor: yazarların deneyinde ön eğitimde hiç geçmemiş kavramlar gösterimlerle de çalışmadı. Kanıt da bir kuramdan ve küçük yapay bir veriyle eğitilmiş modellerden geliyor, gerçek bir dil modelinin içine bakmaktan değil.

**İkinci öneri: örtük gradyan inişi.** Johannes von Oswald ve arkadaşları (ICML 2023), softmax'ı çıkarılmış tek bir dikkat katmanının ağırlıklarının öyle seçilebildiğini gösterdi ki, katman örneklerdeki sayıları **tek bir gradyan inişi adımının** yapacağı gibi birleştiriyor.

Küçük bir hesap bunu gösterir (sayıları biz seçtik). Gösterimler 1 → 2 ve 2 → 4, soru 3. Aranan kural y = w × x; başlangıçta w = 0, öğrenme oranı 0,1, kayıp karesel hatanın yarısı. Bu başlangıçta gradyan adımı her örneğin girdisiyle cevabını çarpıp toplar: w = 0,1 × (1×2 + 2×4) = 1. Yeni w ile 3'ün tahmini 3 olur. Dikkat aynı sayıları başka sırayla çarpar. Sorunun her örnekle uyumu 3×1 = 3 ve 3×2 = 6; bunlar örneklerin cevaplarıyla çarpılıp toplanır: 0,1 × (3×2 + 6×4) = 3. Tek adım doğru cevaba, 6'ya varmaz, ama iki yol aynı sayıyı verir. Yazarlar ayrıca küçük transformer'ları böyle sayı tahmini görevlerinde eğitip öğrenilen ağırlıkların bu kurguya benzediğini ölçtü. Demek ki 2\. makaledeki döngü, eğitim sırasında değil çıkarım sırasında, ileri geçişin içinde çalışıyor olabilir.

Bu hesap böyle bir ayarın bulunduğunu gösterir; gerçek bir dil modelinin onu kullandığını göstermez. Lingfeng Shen ve arkadaşlarının ICML 2024'te sunduğu, bir görüşü ölçümlerle savunan bildiri buradan itiraz ediyor. Deneyler modelleri **açıkça örnekle öğrenme hedefiyle** eğitiyor, oysa gerçek dil modellerinde bu yetenek kendiliğinden beliriyor; elle kurulan ağırlıklar da gerçek modellerin ağırlıklarına benzemiyor. LLaMA'nın 7 milyar parametreli sürümünde örnekle öğrenme ile gradyan inişi üç ayrı ölçütte farklı davranıyor. En açık fark **sırada** görülüyor. Bütün örneklere birden bakıp atılan bir gradyan adımında sıra yoktur, çünkü toplama sırayı bilmez; modelin cevabı ise 22\. makalede gördüğün gibi örneklerin sırasıyla değişiyor. Yazarların sonucu: eşdeğerlik hâlâ açık bir hipotez.

**Modelin içine bakanlar.** Eric Todd ve arkadaşları (ICLR 2024), az sayıda dikkat başının gösterilen görevin sıkışmış bir hâlini, tek bir vektörü taşıdığını buldu. O vektör örneksiz bir isteme eklendiğinde model görevi yine yapıyor. Andrew Gao ile William Gao'nun Kasım 2026 tarihli, hakemden geçmemiş çalışması da 3–4 milyar parametreli üç modelde simgeli etiketlerin yolunu adım adım izledi: orta katmanlardaki başlar her etiketin bulunduğu yere, önündeki örneğin sınıfını yazıyor; üst katmanlardakiler sorunun sınıfına uyan yeri bulup oradaki etiketi kopyalıyor. Bu, kısa cümle sınıflandırmasının resmi; bütün görevlerde böyle olup olmadığı bilinmiyor.

## Buna öğrenme demek doğru mu

Öğrenmeden ne anladığına bağlı. 1\. makaledeki ölçüye göre evet: bir program belli bir işte, ölçülen başarısını deneyimle artırıyorsa öğreniyordur. Kaydırılmış etiketlerde iş belli, ölçü doğruluk, deneyim örnekler; başarı yüzde 50'den 92'ye çıkıyor. 2\. makaledeki anlamıyla hayır: orada öğrenmek, modelin ayarlanabilir sayılarını örneklere bakarak ayarlamaktı. Burada o sayıların hiçbiri değişmiyor.

Kazancın geçici oluşu bundan. Model hiçbir şey saklamıyor: 21\. makalede kurduğumuz durumsuzluk burada da geçerli, örnekler pencereden çıktığı anda kazanılan her şey gider. Model örneklerden hem davranış hem bilgi alabilir, ikisini de ancak örnekler önündeyken kullanır. Kalıcılık ancak ağırlığa yazmakla ya da örnekleri her seferinde pencereye yeniden koymakla gelir.

Pencerede durmanın üstün bir yanı da var. 18\. makalede, ağırlıklara "A, B'dir" yönünde yazılmış bir ilişki ters yönde sorulduğunda çıkarılamıyordu; ama aynı ilişki **bağlamda** verildiğinde model tersini çıkarabiliyordu. Bağlamdaki bilgi dikkat yoluyla önünde duruyor; ağırlıktaki bilgi, eğitim sırasında hangi yönde kurulduysa o yönde çalışıyor.

## Örnek koymanın disiplini

Önce örneksiz sor. Cevap iyiyse örnek ekleme. Uzun uzun akıl yürütmek üzere eğitilmiş modellerde örnek, başarıyı düşürebiliyor: Weida Liang ve arkadaşlarının 2026'daki ölçümünde çözümlü tek bir örnek, böyle beş açık modelin bir matematik sınavındaki doğruluğunu kabaca 6–16 puan, üç örnek 35 puana varan ölçüde düşürdü. Buldukları nedenlerden biri, modelin benzer soruyu aynı soru sanıp örnekteki çözümü kopyalaması. Cevap kötüyse ya da istediğin düzende gelmiyorsa örnek ekle.

Aşağıdaki kurallar çoğunlukla 2022–2024 modellerindeki ölçümlere dayanıyor. Diyelim müşteri yorumlarını "şikâyet / öneri / teşekkür" diye ayırmak istiyorsun.

**Girdileri gerçek dağılımdan seç.** Örneklerin gerçek müşteri yorumları olsun; konuyla ilgisiz cümleler ölçülebilir biçimde zarar veriyor. Elinde çok örnek varsa hepsini koymak zorunda da değilsin. Amanda Bertsch ve arkadaşlarının ölçümünde her soru için ona en çok benzeyen örneği bulup koymak, bir banka sorusu kümesinde tek örnekle rastgele seçime göre 51,5 puan kazandırdı; 1.500 örnekte fark 4,9 puana indi. Hangi örneğin işe yarayacağını bulmak böylece kendisi bir arama işi oluyor.

**Etiket kümesini eksiksiz göster.** Üç etiketin üçü de örneklerde ya da talimatta geçsin; model hiç görmediği bir etiketi yazmaya daha az yatkın olur. Bu ölçülmüş bir kural değil, akla yatkın bir önlem. Bir sözcüğe alışılmış anlamından başka bir anlam yüklüyorsan yansız bir ad seç ve ne demek olduğunu talimatta yaz; birkaç örnek alışkanlığı yenmeye yetmeyebilir.

**Biçimi sabit tut.** Çiftleri alt alta, aynı düzende yaz ve aynı biçimi son girdide de koru. Model sıradaki satırı bu düzeni sürdürerek üretir.

**Etiketlerin doğruluğunu önemsememe lüksüne kapılma.** Yanlış etiketin ucuz kaldığı ölçümler on altı örnekle, çoğunlukla modelin tanıdığı işlerde yapıldı. Kural sana özgüyse, sözgelimi iade isteğini "öneri" sayıyorsan, model bunu ancak örneklerden çıkarabilir ve her yanlış etiket kuralı bulandırır.

**Sırayı ölç, tahmin etme.** Aynı örnekler farklı sırada farklı sonuç verebilir. Örnek çoğaldıkça bu oynama küçülür, sıfırlanmaz.

**Örneklerin bedelini hesaba kat.** Getiri bir yerde durur, bazı işlerde geri döner: bir özetleme sınavında 50 örnekten sonra puan düşmeye başladı.

Örneklerin kendi işinde ne yaptığını görmek için cevabı bilinen aynı soruları üç istemle sor: örneksiz, doğru etiketli örneklerle, etiketleri bilerek yanlış yazılmış örneklerle.

| Örneksiz | Doğru etiketle | Yanlış etiketle | Nasıl okunur |
|---|---|---|---|
| iyi | iyi | iyi | Model işi biliyor; örnek gerekmiyor. |
| iyi | iyi | kötü | Model işi biliyor ama önündeki örneğe uyuyor; yanlış örnek zarar verir. |
| iyi | kötü | kötü | Örnekler zarar veriyor; örneksiz sor. |
| kötü | iyi | iyi | Örnekler işi tarif ediyor. |
| kötü | iyi | kötü | Kural örneklerden geliyor; etiketler doğru olmak zorunda. |
| kötü | kötü | kötü | Örnekler işe yaramıyor; sorun etikette değil. |

Sonra örnek sayısını dört, sekiz, on altı, otuz iki diye ikişer kat artır ve eğrinin nerede düzleştiğine, nerede düşmeye başladığına bak. Birkaç düzine soru yalnız büyük farkı gösterir: 36 soruda tek bir soru 2,8 puan eder. Birkaç puanlık bir farka güvenmek için yüzlerce soru gerekir.

Buraya kadar istemi tek parça bir metin gibi ele aldık. Gerçek bir sohbette o metin sistem istemi, kullanıcı mesajı ve modelin cevabı diye bölümlere ayrılır. Bu bölümleri ayıran işaretler neye benziyor ve "sistem istemi" bir talimatı gerçekten ayrıcalıklı kılıyor mu?

## Kaynakça

- Brown, T. B., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html)
- Min, S., Lyu, X., Holtzman, A., Artetxe, M., Lewis, M., Hajishirzi, H. & Zettlemoyer, L. (2022). *Rethinking the Role of Demonstrations: What Makes In-Context Learning Work?*. EMNLP 2022, s. 11048–11064. [Bağlantı](https://aclanthology.org/2022.emnlp-main.759/)
- Min, S., Lewis, M., Zettlemoyer, L. & Hajishirzi, H. (2022). *MetaICL: Learning to Learn In Context*. NAACL 2022 (arXiv:2110.15943). [Bağlantı](https://arxiv.org/abs/2110.15943)
- Agarwal, R., Singh, A., Zhang, L. M., Bohnet, B., Rosias, L., Chan, S. ve ark. (2024). *Many-Shot In-Context Learning*. NeurIPS 2024. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/8cb564df771e9eacbfe9d72bd46a24a9-Abstract-Conference.html)
- Pan, J., Gao, T., Chen, H. & Chen, D. (2023). *What In-Context Learning "Learns" In-Context: Disentangling Task Recognition and Task Learning*. Findings of ACL 2023, s. 8298–8319. [Bağlantı](https://aclanthology.org/2023.findings-acl.527/)
- Kossen, J., Gal, Y. & Rainforth, T. (2024). *In-Context Learning Learns Label Relationships but Is Not Conventional Learning*. ICLR 2024 (arXiv:2307.12375). [Bağlantı](https://arxiv.org/abs/2307.12375)
- Wei, J., Wei, J., Tay, Y., Tran, D., Webson, A., Lu, Y. ve ark. (2023). *Larger language models do in-context learning differently*. Hakemsiz ön baskı, arXiv:2303.03846. [Bağlantı](https://arxiv.org/abs/2303.03846)
- Xie, S. M., Raghunathan, A., Liang, P. & Ma, T. (2022). *An Explanation of In-context Learning as Implicit Bayesian Inference*. ICLR 2022 (arXiv:2111.02080). [Bağlantı](https://arxiv.org/abs/2111.02080)
- von Oswald, J., Niklasson, E., Randazzo, E., Sacramento, J., Mordvintsev, A., Zhmoginov, A. & Vladymyrov, M. (2023). *Transformers Learn In-Context by Gradient Descent*. ICML 2023, PMLR 202, s. 35151–35174. [Bağlantı](https://proceedings.mlr.press/v202/von-oswald23a.html)
- Shen, L., Mishra, A. & Khashabi, D. (2024). *Position: Do pretrained Transformers Learn In-Context by Gradient Descent?*. ICML 2024, PMLR 235, s. 44712–44740. [Bağlantı](https://proceedings.mlr.press/v235/shen24d.html)
- Todd, E., Li, M. L., Sharma, A. S., Mueller, A., Wallace, B. C. & Bau, D. (2024). *Function Vectors in Large Language Models*. ICLR 2024 (arXiv:2310.15213). [Bağlantı](https://arxiv.org/abs/2310.15213)
- Gao, A. & Gao, W. (2026). *A Circuit for In-Context Learning*. Hakemsiz ön baskı, arXiv:2611.05344. [Bağlantı](https://arxiv.org/abs/2611.05344)
- Berglund, L., Tong, M., Kaufmann, M., Balesni, M., Stickland, A. C., Korbak, T. & Evans, O. (2024). *The Reversal Curse: LLMs trained on "A is B" fail to learn "B is A"*. ICLR 2024 (arXiv:2309.12288). [Bağlantı](https://arxiv.org/abs/2309.12288)
- Liang, W., Fu, Z., Wang, H., Nie, Z., Zhang, Y., Yao, T. ve ark. (2026). *From Harm to Help: Turning Reasoning In-Context Demos into Assets for Reasoning LMs*. Findings of EMNLP 2026, s. 1333–1355. [Bağlantı](https://aclanthology.org/2026.findings-emnlp.66/)
- Bertsch, A., Ivgi, M., Xiao, E., Alon, U., Berant, J., Gormley, M. R. & Neubig, G. (2024). *In-Context Learning with Long-Context Models: An In-Depth Exploration*. arXiv:2405.00200. [Bağlantı](https://arxiv.org/abs/2405.00200)
