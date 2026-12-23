---
article_id: article_7c1b9d42-3fa6-4e07-95c8-1d8b0f6e2a34
title: "Sürekli Öğrenme ve Kişiselleştirme"
slug: surekli-ogrenme-ve-kisisellestirme
category: multimodal-and-future
level: advanced
reading_order: 112
summary: "Şirketin müdürü değişti ama model hâlâ eskisini söylüyor. Yeni bilgiyi modelin ağırlıklarına mı yazmalı, yoksa her soruda önüne mi koymalı? Yazı dört yolun neyi koruduğunu ve bedelini nerede ödettiğini karşılaştırıyor."
tags:
  - surekli-ogrenme
  - kisisellestirme
  - model-duzenleme
  - felaket-unutmasi
  - getirme
content_hash: sha256:aad3396d27ff63990b3df438b5a1415cd72480f49602ce340a5f4ac3efed1d3c
classification_version: 1
classification_batch: 27
revised_at: "2026-12-24"
revision_note: "Olgu düzeltmesi aynı kişi hakkındaki her soruya ulaşır, yine de sonuçları çoğu kez taşımaz. Tek düzenlemeyle çöküş bir kod hatasıymış. Eski ağırlıkları dondurmak unutmayı bitirmiyor."
---
## Dünya durmuyor, model duruyor

Bir model eğitildiği anda donar. Eğitim verisi toplandıktan sonra dünyada ne olduysa ağırlıklarda karşılığı yoktur. Bir şirketin genel müdürü değişir, bir kütüphanenin arayüzü değişir, bir kullanıcı şehir değiştirir; model eski cevabı aynı güvenle vermeyi sürdürür.

Kullanıcıya ait bilgi için 39\. ve 56\. makalelerde, dünyaya ait bilgi için 41\. ve 50\. makalelerde cevap aynıydı: bilgiyi dışarıda tut, gerektiğinde getir ve modelin okuduğu metne, yani bağlama koy. Ağırlıklara hiç dokunulmuyordu. Ama modele yeni bir programlama dili ya da bir mesleğin bütün dili öğretilecekse bunu her soruda bağlama yazamazsın. **Ağırlıkları değiştirmek gerektiğinde ne olur ve ne zaman gerekir?**

Yeni bilgiyi yazmanın dört yolu var: modeli baştan eğitmek, eğitmeye devam etmek, tek bir olguyu ağırlıkta düzeltmek, bağlama koymak. İlki çok pahalıdır. Öteki üçünün her biri başka bir şeyi bozar ya da eksik bırakır.

## Dört yol, dört ayrı fatura

Dördü de aynı soruya cevap verir: yeni bilgi nereye yazılsın?

**Baştan eğitmek.** Yeni veriyi karışıma katıp ön eğitimi yeniden koşmak. Eski veri de eğitimde olduğu için eskisi unutulmaz; sorun bedeldir. 106–109\. makalelerin konusu olan koşu haftalar sürer, binlerce kart ister, sık sık kesilip son kayıttan devam eder. Tek bir olgu değişti diye ödenecek bir bedel değil.

**Eğitmeye devam etmek.** Eldeki ağırlıkların üstünden yeni veriyle eğitimi sürdürmek; 19\. makaledeki sürekli ön eğitim ve düşük ranklı uyarlama (LoRA) bunun iki biçimi. Çok daha ucuzdur. Bedeli, 19'da adını koyduğumuz **unutma**: öğretilen konunun dışındaki işlerde başarının gerilemesi.

**Cerrahi düzenleme.** Alandaki adıyla **model düzenleme** (model editing): tek bir olguyu küçük bir ağırlık güncellemesiyle değiştirip gerisine dokunmamaya çalışmak. Saniyeler sürer. Bedeli hemen görünmez: olgudan çıkan öteki cevaplar çoğu kez düzelmez, düzenlemeler biriktikçe de model aşınır.

**Bağlama koymak.** Ağırlığa dokunmadan, doğru bilgiyi getirip pencereye yazmak. Bedeli her çağrıda yeniden ödenen token'lardır; üstelik doğru kayıt getirilmezse model eski cevabına döner.

![Üstte dört satırlı, dört sütunlu bir tablo; başlığı "Bir modeli güncel tutmanın dört yolu". Sütunlar yol, neye dokunur, maliyeti ve neyi bozar. Baştan eğitmek: bütün ağırlıklar, haftalar, bozmaz ama pahalıdır. Eğitmeye devam etmek: hepsi ya da bir ek, saatler ya da günler, alan dışı başarıyı. Vurgulu satırda cerrahi düzenleme: tek bir matris, saniyeler, sonucu ve birikince modeli. Bağlama koymak: hiçbir ağırlığa, her turda token, kayıt gelmezse cevap eski kalır. Tablonun altında her yolun ne zaman doğru seçenek olduğunu söyleyen dört satırlık bir liste var. En altta bir kutu: dördü de yeni bilgi nereye yazılsın sorusuna cevap verir; hangisinin uygun olduğunu değişen şeyin türü belirler.](assets/dort-guncelleme-yolu.svg "Şekil 1 — Bir soru, dört ayrı bedel")

Şekil 1'in altındaki liste kararı taşıyor. Değişen şey bir alanın tamamı mı, tek bir olgu mu, yoksa yarın yine değişecek bir kayıt mı?

## Esneklik kazanınca kararlılık kaybediliyor

Bir modelin zamanla yeni şeyler öğrenirken eskisini de korumasına **sürekli öğrenme** (continual learning) denir. En düz yolu, gelen veriyle eğitmeye devam etmektir. Engel de orada çıkar.

Bir ağı önce A görevinde, sonra B görevinde eğitirsen, B'nin gradyanları A'nın çözümünü taşıyan ağırlıkları da değiştirir. Kayıpta artık A'yı soran bir terim yoktur; bir ağırlığın A için ne işe yaradığını B'nin gradyanı bilemez. James Kirkpatrick ve arkadaşlarının *Proceedings of the National Academy of Sciences*'ta yayımlanan çalışmasında A'daki başarı, B'nin eğitimi başlar başlamaz hızla düşüyor ve eğitim sürdükçe düşmeye devam ediyor. Unutmanın bu uç hâline **felaket unutması** (catastrophic forgetting) deniyor.

Dil modellerinde düşüş daha yavaş ama ölçülebiliyor. 19\. makaledeki çalışmada 7 milyar parametreli bir model kod talimatlarıyla eğitilirken, kodla ilgisi olmayan üç sınavın ortalaması birinci turun sonunda 0,595'ti; on altıncı turun sonunda 0,414'e inmişti. Dikkat edilecek nokta, eski işin ayrıca sınanmış olması. Kaybın artması tek başına unutmayı göstermez: 105\. makalede kendi küçük modelimizi asistanlaştırırken derlem kaybı 0,77 artmıştı, ama model bildiğini yitirmemiş, eskiden eşit gördüğü iki biçimden birini yeğlemeye başlamıştı.

Üç yakın sözcük burada yan yana geliyor. 19'daki **unutma**, uyarlamanın istenmeyen yan etkisidir. 68'deki **unutturma**, tehlikeli bilginin kasıtlı çıkarılmasıdır. 56'daki **seçici unutma**, bir bellek sisteminin artık geçersiz bir kaydı atabilmesidir. Üçü de "unutmak" fiilini kullanır; birincisi kaza, ikincisi niyet, üçüncüsü yetenektir.

German Parisi ve arkadaşlarının *Neural Networks*'te yayımlanan derlemesi sorunun adını veriyor: **kararlılık–esneklik ikilemi** (stability-plasticity dilemma). Yeni bilgiyi alabilmek için sistemin esnek, eskisini koruyabilmek için kararlı olması gerekir; ve aynı parametreler her iki işi de yapar.

Kirkpatrick ve arkadaşları ikilemi ağırlık ağırlık çözüyor. Eski görev için bütün ağırlıklar aynı derecede önemli değildir: bazılarını biraz oynatınca eski kayıp fırlar, bazıları neredeyse serbesttir. O hâlde yeni görev eğitilirken her ağırlığı eski değerine, **eski görevdeki önemiyle orantılı** sertlikte bir yayla bağla: önemli olan yerinden zor oynasın, önemsiz olan serbest kalsın. Yöntemin adı elastic weight consolidation (EWC); "elastic", yani esnek sözü yaydan geliyor.

Yayın sertliği kaybın çanak resminden çıkar. Eski görevin eğitimi bittiğinde çanağın dibindeyiz ve orada eğim sıfırdır. Bu yüzden bir ağırlığı oynatınca eski kaybın ne kadar artacağını eğim değil, çanağın o yöndeki dikliği, 95\. makaledeki adıyla eğrilik belirler: dar çanakta küçük bir oynama pahalıdır, geniş çanakta ucuz. Artış yaklaşık olarak yarım çarpı eğrilik çarpı uzaklığın karesidir. Ceza da bu tahminin kendisidir: eski veriyi bir daha göstermeden, eski kaybın ne kadar artacağını yeni kayba ekler. Eğriliği her ağırlık için ayrı ayrı tahmin eden sayıya Fisher bilgisi deniyor; aşağıdaki F o.

Küçük bir örnekle görelim; sayılar bizim. İki ağırlıklı bir ağ düşün. A görevi bittiğinde çözüm θ\* = (2,0; −1,0) ve önem ölçüleri F = (10; 0,1) çıksın. Ceza terimi her ağırlık için `½ · F · (θ − θ*)²`. B görevi ikisini de bir birim oynatmak istiyor. Birinci ağırlığı bir birim oynatmanın cezası ½ × 10 × 1 = 5; ikincisininki ½ × 0,1 × 1 = 0,05. Yüz kat fark. B'nin gradyanı birinci ağırlığı ikincisi kadar oynatmak için yüz kat güçlü olmak zorunda; ucuz yol, yeniyi ikinci ağırlıkta öğrenmek. Her ağırlığı eski değerine aynı sertlikte bağlamak bu yolu kapatır. Çalışmada denendi: eski görev korunuyor ama yeni görev öğrenilemiyor.

Bu deneyler küçüktü: karıştırılmış rakam görüntüleri ve Atari oyunları. Dil modellerinde ölçülmüş daha sade yol, yeni verinin arasına eskisinden bir pay karıştırmaktır; 11\. makalede hizalama vergisini azaltan çare de buydu. Eski veri kayba geri girince onu koruyan gradyan da geri gelir. Adam Ibrahim ve arkadaşlarının *Transactions on Machine Learning Research*'te yayımlanan çalışmasında, yüzde 5 eski veri ve yeniden ayarlanan bir öğrenme oranıyla eğitimi sürdürülen 10 milyar parametreli model, baştan eğitmenin yarısı kadar hesapla baştan eğitilene denk bir ortalama başarıya ulaştı. Eskisinden daha uzak bir veride, Almancada, payı yüzde 25'e çıkardılar; bu deney 405 milyon parametreli daha küçük bir modelde yapıldı.

Eski ağırlıkların hepsini dondurup yalnız yeni eklenen parametreleri eğitmek de sorunu bitirecek gibi durur. Bitirmez, çünkü donan ağırlıktır, davranış değil. Ek aynı yolun üstündeyse eski soruların cevabı da ondan geçer. LoRA bu düzenin kendisidir. 19'daki kod eğitiminde, on altı turun sonunda genel sınavların ortalaması rank 16'lık ekle 0,609, rank 256'lık ekle 0,517, tam ince ayarla 0,414 çıkmıştı. Az öğrenebilen ek az unutur: kararlılığın bedeli esneklikle ödenir. Eski davranışa kayıpsız dönmenin yolu eki çıkarmaktır; o zaman da hangi sorunun hangi işe ait olduğunu bilmen gerekir.

## Cerrahi seçenek: tek bir olguyu değiştirmek

Değişen tek bir olguysa bütün modeli eğitmek fazla görünür. Modelin tanıdığı ünlü bir kişi olsun, adı Ayşe; Ayşe yeniden evlendi ve eşi artık Ali. Ağırlıklarda yalnız bunu değiştirmek istiyoruz.

Kevin Meng ve arkadaşlarının NeurIPS 2022'de sunduğu, 18\. makalede adını anmadan anlattığımız ROME (Rank-One Model Editing) bunun en bilinen biçimi. Dayandığı gözlem şu: bir Transformer'ın ileri beslemeli katmanı bir **çağrışımsal bellek** (associative memory) gibi okunabilir; bir anahtar vektörü girer, ona eşlenmiş bir değer vektörü çıkar. Öyleyse bir olguyu değiştirmek, o anahtara karşılık gelen değeri değiştirmektir. Anahtar, kişinin adının son token'ında katmanın içinde oluşan ara vektörden okunur. Yeni değer, "Ayşe'nin eşi" diye başlayan bir cümlede Ali adını çıkaracak biçimde aranır. Sonra tek bir orta katmanda, ileri beslemeli katmanın ikinci matrisine **rank-1** bir güncelleme eklenir.

Rank-1 güncelleme, belleğe tek bir anahtar için bir düzeltme notu eklemek gibi çalışır. Gelen her girdiye "`k*`'e ne kadar benziyorsun?" diye sorulur ve cevap kadar düzeltme eklenir. `k*`'in kendisi düzeltmenin tamamını alır, `k*`'e dik bir girdi hiç almaz, arada kalan bir girdi örtüştüğü kadar alır. Sembolle yazınca matrise tek bir dış çarpım, yani bir sütun ile bir satırın çarpımından çıkan matris eklenir: `W′ = W + Δ` ve `Δ = (v* − W k*) k*ᵀ`. Burada `v*` istenen yeni değer, `k*` birim uzunlukta anahtar. Bir `x` girdisi için `Δx = (v* − W k*)·(k*ᵀx)`; sağdaki çarpan, yani `x` ile `k*`'in nokta çarpımı, o "ne kadar benziyorsun" sorusudur.

İki boyutta sayılarla görelim. Sayılar bizim; gerçek yöntem araya bir de kovaryans terimi koyuyor, onu şimdilik bir kenara bırakıyoruz. `W` birim matris olsun, yani her anahtar kendi değerine gitsin. Ayşe'nin anahtarı `k* = (1; 0)`, mevcut değeri `W k* = (1; 0)`, istediğimiz yeni değer `v* = (−1; 0)`. Fark `(−2; 0)`; güncelleme bu farkın `k*` ile dış çarpımı, yani ilk sütunu `(−2; 0)`, ikinci sütunu sıfır olan bir matris. Toplayınca `W′`'nün ilk sütunu `(−1; 0)`, ikinci sütunu `(0; 1)` oluyor.

Şekil 2 üç kişinin anahtarını sınıyor. Ayşe için `W′ k* = (−1; 0)`: düzenleme tuttu. Anahtarı `k*`'e **dik** olan başka bir kişi, `k₁ = (0; 1)` için `W′ k₁ = (0; 1)`: hiç değişmedi. İkisinin arasında duran üçüncü bir kişi, `k₂ = (0,6; 0,8)` için `W′ k₂ = (−0,6; 0,8)`: `k*` ile örtüşen 0,6'lık bileşeni yeniden yazıldı, dik 0,8'lik bileşeni kaldı.

![Yan yana iki panel. Soldaki anahtarlar panelinde başlangıçtan çıkan üç ok: düzenlenen kişinin anahtarı k yıldız (1; 0) sağa, k₁ (0; 1) yukarı, k₂ (0,6; 0,8) çapraz. Not: k₁, k yıldıza dik; k₂ onunla 0,6 örtüşüyor. Sağdaki değerler panelinde kesikli soluk oklar güncelleme öncesini gösteriyor. Güncellemeden sonra W′k yıldız sola, (−1; 0) noktasına dönüyor; W′k₁ yerinde kalıyor, değişmedi; W′k₂ (−0,6; 0,8) oluyor. Altta: k₁ ve k₂ başka kişilerin anahtarlarıdır; aynı kişi hakkındaki soruların anahtarı k yıldıza yakındır, düzeltme hepsine gelir. En altta sayıların açıklama amaçlı olduğu, W'nin birim matris alındığı ve gerçek yöntemin bir kovaryans terimi eklediği yazılı.](assets/rank-bir-guncellemenin-geometrisi.svg "Şekil 2 — Düzeltme, anahtarla örtüştüğü kadar")

Diklik başka kişileri korur: anahtarı Ayşe'ninkine ne kadar dikse o kişi düzeltmeden o kadar az pay alır. Gerçek bir modelde anahtarlar tam dik değildir; kovaryans terimi, düzeltmeyi öbür anahtarları en az bozacak yöne çevirmek içindir.

Ayşe hakkındaki öbür soruları ise diklik korumaz. Anahtar sorudan değil, kişiden okunur. "Ayşe'nin eşi kim?" ile "Ayşe'nin kayınbiraderi kim?" ada gelene kadar aynıdır; model soldan sağa okuduğu için ikisinde aynı anahtarı üretir ve düzeltme ikisine de aynen gelir. Soru adla başlamıyorsa, örneğin "Nerede doğdu Ayşe?" deniyorsa, öndeki sözcükler anahtarı biraz kaydırır, ama onu asıl belirleyen yine addır. ROME da anahtarı, adın önüne kısa rastgele metinler koyup ortalama alarak bulur. Düzeltme ise tek bir soruda doğru adı çıkaracak biçimde ayarlanmıştı. Öbür sorularda iki ayrı şey ters gidebilir. Ayşe'nin doğum yeri gibi hiç değişmemesi gereken bir cevap bozulabilir. Kayınbiraderi gibi değişmesi gereken bir cevap da düzelmeyebilir: onun için modelin önce Ali'ye, oradan Ali'nin kardeşine gitmesi gerekir ve düzeltme bu ikinci adımı kurmaz.

Yazarların GPT-2 XL ile yaptığı ölçümde düzenleme örneklerin yüzde 99,8'inde tutuyor; aynı olgu başka sözcüklerle sorulunca yüzde 88,1'inde. Bu sınavda model cevabı baştan sona kendi yazmıyor, doğru cevabın önceki token'ları önüne hazır konuyor. Wanli Yang ve arkadaşlarının ACL 2025'te sunduğu çalışmada aynı soru kümesinde cevabı modelin kendisi yazınca, ROME'un tuttuğu düzenlemelerin oranı 7–8 milyar parametreli üç modelde yüzde 61 ile 82 arasında kaldı. Bu sayıların hepsi düzenlenen olguyu soruyor. Olgudan çıkan cevapları ve hiç dokunulmaması gerekenleri sormuyor.

## Cerrahinin üç faturası

**Birinci fatura: sonuçlar çoğu kez taşınmıyor.**

Sınırı Meng ve arkadaşları kendileri yazıyor. Modele "Seattle'ın simgesi Space Needle'dır" cümlesinde başka bir simge öğretirsen, "Space Needle hangi şehrin simgesidir?" sorusunun cevabı değişmez. İki yön ayrı saklanır ve iki ayrı düzenleme ister.

Roi Cohen ve arkadaşlarının *Transactions of the Association for Computational Linguistics*'te yayımlanan çalışması bunu yaklaşık beş bin düzenlemelik bir kümeyle ölçüyor (RippleEdits). Altı ölçütten üçü değişmesi gereken sonuçları sınıyor; kayınbiraderi sorusu burada. Biri aynı kişiyi başka adıyla soruyor, ikisi değişmemesi gerekenlere bakıyor. Yalnız düzenlemenin tuttuğu ve modelin gereken öteki bilgiyi önceden bildiği sorular sayılıyor. Yani model Ali'nin kardeşini zaten biliyor.

Yine de ROME ile düzenlenen LLaMA 7B, sonuç sorularının yalnız yüzde 37'sini doğru cevaplıyor; GPT-2 XL'de bu oran 34, GPT-NeoX'te 47 (üç sonuç ölçütünün, üç veri alt kümesi üzerinden ortalaması; hesap bizim). Eksik olan bilgi değil, iki bilginin birleşmesi; 46\. makaledeki bileşim açığının bir benzeri. Düzeltmenin Ayşe hakkındaki her soruya geldiği de ölçümde görünüyor: LLaMA 7B, düzenlenen kişinin bu olguyla ilgisiz, önceden doğru bildiği özelliklerinin yalnız yüzde 40'ını koruyor.

Yanlış cevap her zaman eski cevap da değil. Araştırmacıların tek tek incelediği 200 yanlışın, modele göre yüzde 20 ile 27'sinde eski cevap sürüyor; kalanında model ya cevap vermiyor ya da başka bir şey söylüyor. Tek bir alt kümeye bakmak da yanıltıyor: GPT-2 XL, aynı ilişkinin öteki nesnelerini yakın tarihli olgularda yüzde 100, rastgele seçilmiş olgularda yüzde 9,9 koruyor.

**İkinci fatura: düzenlemeler birikince model aşınıyor.**

Akshat Gupta, Anurag Rao ve Gopala Anumanchipalli'nin ACL 2024 bulguları programında yayımlanan çalışması aynı modele arka arkaya düzenleme yapıyor. Yeni düzenlemeler uzun süre yüzde 100'e yakın tutuyor. Dönüş noktası kimi koşuda 100, kimisinde 1.000 düzenlemede geliyor; model orada eski düzenlemelerin büyük bölümünü birden unutuyor ve yenilerini almamaya başlıyor. Ama aşınma o noktadan önce başlıyor: düzenlemeler hâlâ tutarken benzer olgulardaki doğruluk düzenli olarak düşüyor, önceki düzenlemelerin bir kısmı siliniyor. Şekil 2'deki `k₂` bunun küçük hâli: her düzeltme, benzeyen anahtarlara da biraz pay verir ve paylar toplanır.

Yalnız son düzenlemeyi sınayan biri bunu görmez, çünkü o tutmuştur. Her düzenlemeden sonra yeni olguyu, eski düzenlemeleri ve dokunmadığın birkaç olguyu birlikte sınaman gerekir.

Aynı çalışma bir de ani çöküş buldu. Yazarların **devre dışı bırakan düzenleme** (disabling edit) dediği tek bir güncelleme modeli kullanılamaz hâle getiriyordu. Böyle bir güncelleme katmanın ağırlıklarını özgün hâlinden ortalama 3,339×10⁻⁴ uzağa taşıyordu, sıradan bir düzenleme 8,156×10⁻⁷; oranı biz alalım, yaklaşık 400 kat. Aynı olgu modele **ilk** düzenleme olarak verildiğinde de model çöküyordu. Demek ki neden birikme olamazdı; kusur yöntemde ya da kodunda aranmalıydı.

Aynı yıl iki ayrı ekip onu kodda buldu. Yukarıda `k*`'i birim uzunlukta kabul etmiştik; gerçek güncelleme, farkı anahtarın kendisiyle çarpımına böler. İlk kod bu hesapta aynı anahtarın iki ayrı hâlini karıştırıyordu. İkisi birbirinden çok farklı çıkınca bölen sıfıra yaklaşıyor, güncelleme patlıyordu. Gupta ve arkadaşlarının ölçümünde, art arda 5.000 düzenlemeden sonra GPT-J'de tutma oranı ilk kodla yüzde 62,4, düzeltilmiş kodla 97,9; ani çöküş kayboldu. Birikme kaybolmadı: Lukas Thede ve arkadaşlarının ICML 2025'te sunduğu ölçümde, gerçek Wikidata değişiklikleriyle art arda düzenlenen 7–8 milyarlık modeller, düzeltilmiş kodla da ilk birkaç yüz düzenlemede hızla bozuluyor.

**Üçüncü fatura: bilginin nerede durduğunu bilmek, nereyi düzenleyeceğini söylemiyor.**

ROME'un orta katmanları seçmesinin gerekçesi, nedensel izlemenin olguyu orada göstermesiydi. 18\. makalede gördüğümüz gibi Peter Hase, Mohit Bansal, Been Kim ve Asma Ghandeharioun'un NeurIPS 2023'te sunduğu çalışma bu gerekçeyi sınadı. İzlemenin gösterdiği yer ile olgunun hangi katmanda başarıyla düzenlenebildiği arasındaki bağıntı **sıfıra yakın** çıktı: birini bilmek ötekini tahmin ettirmiyor. Olgunun durmadığı bir katmana yazmak nasıl işe yarayabilir? Yazarların önerdiği açıklamaya göre bilgi katmanlar boyunca birikir ve başka bir katmanda eklenen güçlü bir düzeltme eskisinin payını bastırabilir. Bu bir varsayım; o çalışmada sınanmadı.

## Değişikliğin sonuçları olmalı mı

Hangi yolun doğru olduğunu, güncellemeden ne beklediğin belirler: yeni bilgi başka cevapları da değiştirmeli mi?

Cohen ve arkadaşları aynı sınavı en yalın yolla da yaptı: ağırlığa hiç dokunmadan, yeni olguyu istemin başına yazdılar. LLaMA 7B'de doğru cevaplanan sonuç soruları yüzde 37'den 73'e, korunan ilgisiz bilgiler yüzde 40'tan 75'e çıktı (Şekil 3). Altı ölçütün ortalamasında istem, ağırlık düzenlemesini LLaMA'da 29, GPT-NeoX'te 12 puan geçiyor. Her ölçütte değil: GPT-NeoX'te üç sonuç ölçütünün birinde ağırlık 56,0, istem 52,6 alıyor.

![İki grup hâlinde dört yatay çubuk; başlığı "Aynı olgu iki ayrı yere yazılınca", model LLaMA 7B. Birinci grup, değişmesi gereken sonuç cevaplarında doğru yüzdesi: ağırlığa yazılınca 37, bağlama yazılınca 73. İkinci grup, aynı kişinin değişmemesi gereken bilgilerinde doğru yüzdesi: ağırlığa yazılınca 40, bağlama yazılınca 75. Altta: yeni olgu isteme hazır yazıldı, depodan getirilmedi; yalnız düzenlemenin tuttuğu ve modelin gereken bilgiyi önceden bildiği sorular sayıldı; sayılar Cohen ve arkadaşlarının üç alt kümesinin ortalamasıdır.](assets/cerrahinin-uc-faturasi.svg "Şekil 3 — İki yol da eksik, biri çok daha az")

Fark, bilginin durduğu yerden geliyor. Pencereye yazılan şey modelin her adımda okuduğu bir girdidir: "Ayşe'nin eşi artık Ali" cümlesi kayınbiraderi sorulurken de oradadır ve model ondan Ali'ye, Ali'den kardeşine gidebilir. Ağırlığa yazılan şey ise tek bir eşlemenin çıktısıdır; hangi soru için ayarlandıysa onun cevabını taşır.

Bağlama yazmak sonucu mümkün kılar, garanti etmez. 37 ve 73, yeni olgu isteme hazır yazıldığında ölçüldü. Kayıt bir depodan getirilecekse önce bulunması gerekir. "Ayşe'nin kayınbiraderi kim?" sorusunda Ali'nin adı geçmez; Ali'nin kardeşini söyleyen kayıt aramada çıkmayabilir. Thede ve arkadaşlarının ölçümünde, beş modelin ortalamasında, getirme değişen olgunun kendisini yüzde 45'ten 97'ye çıkardı, iki adımlı soruları ise yalnız 40'tan 49'a (ortalamalar bizim). İki olgunun birden doğru getirildiği örnekler yüzde 10'da kaldı; ikisi de geldiğinde bile model onları birleştirmekte zorlandı. Bu yolu öne geçiren, kusursuz olması değil, hatasının onarılabilmesi: eksik kaydı ekler, yanlış kaydı düzeltirsin.

Kişiselleştirme aynı kararın kullanıcı ölçeğindeki hâli. Alireza Salemi ve arkadaşlarının ACL 2024'te sunduğu ölçüt kümesi (LaMP) yedi görev kuruyor: kullanıcının geçmiş yazıları, işaretlemeleri ve tercihleriyle bir sınıflandırma ya da üretim. Profilin tamamı pencereye çoğu kez sığmıyor, sığsa da her çağrıda işlemek pahalı. Yazarlar bunun yerine soruya en yakın parçaları getiriyor; yani 41–44\. makalelerin getirme hattını kişinin kendi geçmişine uyguluyorlar. Bu, ince ayarlı küçük bir modeli kendi kişiselleştirilmemiş hâline göre ortalama yüzde 23,5, hiç ince ayar görmemiş büyük bir modeli yüzde 12,2 iyileştiriyor. İki sayı iki ayrı modelden geldiği için birbiriyle yarıştırılamaz.

Kullanıcı başına eğitim de ölçülmüş bir yol. Zhaoxuan Tan ve arkadaşlarının EMNLP 2024'te sunduğu çalışma aynı yedi görevde her kullanıcı için küçük bir düşük ranklı ek eğitti; ek ile getirme birlikte, yalnız getirmeden göreli yüzde 2,48 iyi çıktı. Hangisini kuracağını, yazılacak şeyin bir üslup mu yoksa değişebilen bir olgu mu olduğu belirler. Süren bir üslup küçük bir ekle öğretilebilir. Kullanıcının oturduğu şehir ise kayıtta durmalı: taşındığında eski kaydı silmek yeter. Eğitilmiş bir ekte böyle bir silme işlemi yok; ekin tamamını çıkarabilirsin, içinden tek bir olguyu çekip alamazsın.

Kararı beş soruyla verebilirsin (Şekil 4).

![Beş satırlı bir tablo; başlığı "Bu değişiklik nereye yazılır", sütunlar soru, ağırlığa ve bağlama. Ne sıklıkta değişiyor: seyrek; sık olabilir. Vurgulu satır, sonuçları taşınmalı mı: çoğu kez taşınmıyor; kayıt gelirse daha sık. Kaç kişi için geçerli: herkes için aynıysa; kişiye özelse. Geri alınabilir mi: ayrı bir güncelleme; kaydı silmek yeter. Bedeli nerede ödeniyor: eğitimde ve unutmada; her turda token ve arama. Altta "Ölçülen dayanak" kutusu: LLaMA 7B'de sonuç sorularının %73'ü bağlama, %37'si ağırlığa yazınca doğru; kayıt depodan getirilince iki adımlı soruların başarısı yalnız 40'tan 49'a çıkıyor. En altta vurgulu satırın ağırlık sütununun tek olgu düzeltmesini anlattığı ve sayıların Cohen ile Thede'nin ölçümleri olduğu yazılı.](assets/degisiklik-nereye-yazilir.svg "Şekil 4 — Karar beş soruya iniyor")

İkinci satır yöntemin ne yapabildiğini sorar, öteki dördü maliyeti ve işletmeyi. Bir ürünün fiyatı her gün değişiyor, sepet toplamı ve ücretsiz kargo sınırı da ona bağlı olsun. Her gün bir düzenleme yapmak, her gün biraz daha aşınma demektir. Fiyattan çıkan cevapların da değişmesi gerektiği için tek olgu düzeltmesi zaten yetmez. Geriye bağlama yazmak kalır. 50\. makaledeki haber ölçümünde de yeniye en hızlı uyan yol dizini güncellemekti ve eski sorular neredeyse hiç bozulmuyordu; modeli ayrıca yeniden eğitmek bunun üstüne kazanç ekliyordu. Tersine, hiçbir başka cevabın dayanmadığı ve bir daha değişmeyecek yanlış bir doğum yılı için tek bir düzeltme yeterli olabilir; yine de o kişinin öteki bilgilerinin yerinde durduğuna bakmak gerekir.

## Şu an dürüstçe söylenebilecekler

**Nereye yazılacağını değişen şeyin türü belirler.** Sık değişen, kişiye özel, geri alınması gereken ya da başka cevapları da değiştiren bilgi bağlama uyar. Yeni bir alan ya da süren bir üslup eğitime, çoğu kez küçük bir eke uyar. Başka hiçbir cevaba dokunmayan tek bir olgu ağırlıkta düzeltilebilir.

**Düzenlemenin tutması, modelin sağlam kaldığını göstermez.** Bozulan yer düzenlenen olgu değil, onun sonuçları, aynı kişinin öteki bilgileri ve önceki düzenlemelerdir. Onları sormayan bir sınav aşınmayı da göstermez.

İki sınır ciddi. Birincisi, düzenleme ölçümleri küçük ve orta boy açık modellerde yapıldı. Mart 2026'da yayımlanan bir yöntem (UltraEdit) 27 milyar parametreye kadar modellerde denendi ve ilk yöntemlerden çok daha uzun dayandığını, modelin genel yeteneğini 20 bin düzenleme boyunca koruduğunu bildiriyor. Aralık 2026 itibarıyla daha büyük modellerde böyle bir ölçüm bulamadık. İkincisi, "sonuçların taşınması" ölçütü bir olgunun sonuçlarını Wikidata'dan türetiyor; yani ölçülen şey dünyanın değil, bir bilgi tabanının tutarlılığı. 71\. makalenin geçerlilik zinciri burada da geçerli: ölçüt, ölçmek istediği şeyin bir vekili.

### Sırada ne var

Bilgi yalnızca eskimiyor; bazen henüz yok. Sıradaki makale modeli bilginin **üretildiği** yere, laboratuvara götürüyor. Bir dil modeli yeni bir bilimsel iddia üretebiliyorsa, o iddianın doğru olduğunu kim söylüyor? Üretmek ile doğrulamak arasındaki bedel farkı, yapay zekânın hangi bilimde işe yaradığını belirliyor mu?

## Kaynakça

- Kirkpatrick, J., Pascanu, R., Rabinowitz, N., Veness, J., Desjardins, G., Rusu, A. A. ve ark. (2017). *Overcoming catastrophic forgetting in neural networks*. Proceedings of the National Academy of Sciences, 114(13), s. 3521–3526. [Bağlantı](https://doi.org/10.1073/pnas.1611835114)
- Biderman, D., Portes, J., Gonzalez Ortiz, J. J. ve ark. (2024). *LoRA Learns Less and Forgets Less*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=aloEru2qCG)
- Parisi, G. I., Kemker, R., Part, J. L., Kanan, C. & Wermter, S. (2019). *Continual lifelong learning with neural networks: A review*. Neural Networks, 113, s. 54–71. [Bağlantı](https://doi.org/10.1016/j.neunet.2019.01.012)
- Ibrahim, A., Thérien, B., Gupta, K., Richter, M. L., Anthony, Q., Lesort, T., Belilovsky, E. & Rish, I. (2024). *Simple and Scalable Strategies to Continually Pre-train Large Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2403.08763)
- Meng, K., Bau, D., Andonian, A. & Belinkov, Y. (2022). *Locating and Editing Factual Associations in GPT*. Advances in Neural Information Processing Systems 35. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/6f1d43d5a82a37e89b0665b33bf3a182-Abstract-Conference.html)
- Yang, W., Sun, F., Tan, J., Ma, X., Cao, Q., Yin, D., Shen, H. & Cheng, X. (2025). *The Mirage of Model Editing: Revisiting Evaluation in the Wild*. Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics, s. 15336–15354. [Bağlantı](https://aclanthology.org/2025.acl-long.745/)
- Cohen, R., Biran, E., Yoran, O., Globerson, A. & Geva, M. (2024). *Evaluating the Ripple Effects of Knowledge Editing in Language Models*. Transactions of the Association for Computational Linguistics, 12, s. 283–298. [Bağlantı](https://doi.org/10.1162/tacl_a_00644)
- Gupta, A., Rao, A. & Anumanchipalli, G. (2024). *Model Editing at Scale leads to Gradual and Catastrophic Forgetting*. Findings of the Association for Computational Linguistics: ACL 2024, s. 15202–15232. [Bağlantı](https://aclanthology.org/2024.findings-acl.902/)
- Gupta, A., Baskaran, S. & Anumanchipalli, G. (2024). *Rebuilding ROME: Resolving Model Collapse during Sequential Model Editing*. Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, s. 21738–21744. [Bağlantı](https://aclanthology.org/2024.emnlp-main.1210/)
- Yang, W., Sun, F., Tan, J., Ma, X., Su, D., Yin, D. & Shen, H. (2024). *The Fall of ROME: Understanding the Collapse of LLMs in Model Editing*. Findings of the Association for Computational Linguistics: EMNLP 2024, s. 4079–4087. [Bağlantı](https://aclanthology.org/2024.findings-emnlp.236/)
- Thede, L., Roth, K., Bethge, M., Akata, Z. & Hartvigsen, T. (2025). *WikiBigEdit: Understanding the Limits of Lifelong Knowledge Editing in LLMs*. Proceedings of the 42nd International Conference on Machine Learning. [Bağlantı](https://arxiv.org/abs/2503.05683)
- Hase, P., Bansal, M., Kim, B. & Ghandeharioun, A. (2023). *Does Localization Inform Editing? Surprising Differences in Causality-Based Localization vs. Knowledge Editing in Language Models*. Advances in Neural Information Processing Systems 36. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/3927bbdcf0e8d1fa8aa23c26f358a281-Abstract-Conference.html)
- Salemi, A., Mysore, S., Bendersky, M. & Zamani, H. (2024). *LaMP: When Large Language Models Meet Personalization*. Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics, s. 7370–7392. [Bağlantı](https://aclanthology.org/2024.acl-long.399/)
- Tan, Z., Zeng, Q., Tian, Y., Liu, Z., Yin, B. & Jiang, M. (2024). *Democratizing Large Language Models via Personalized Parameter-Efficient Fine-tuning*. Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, s. 6476–6491. [Bağlantı](https://aclanthology.org/2024.emnlp-main.372/)
- Gu, X., Huang, Z., Gu, J.-C. & Zhang, K. (2026). *UltraEdit: Training-, Subject-, and Memory-Free Lifelong Editing in Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2505.14679)
