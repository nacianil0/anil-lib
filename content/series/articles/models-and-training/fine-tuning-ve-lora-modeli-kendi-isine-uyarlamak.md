---
article_id: article_7c3c04c1-dc47-48e7-b31d-b37a94e6916b
title: "Fine-Tuning ve LoRA: Modeli Kendi İşine Uyarlamak"
slug: fine-tuning-ve-lora-modeli-kendi-isine-uyarlamak
category: models-and-training
level: intermediate
reading_order: 19
summary: "Milyarlarca sayıdan oluşan bir modeli kendi işine uyarlamak için hepsini yeniden eğitmek gerekir mi? LoRA'nın yalnız küçük bir eki eğitmesinin neden çoğu zaman yettiğini ve hangi işlerde geride kaldığını deneylerle gösterir."
tags:
  - ince-ayar
  - lora
  - dusuk-rank
  - parametre-verimli-uyarlama
  - qlora
content_hash: sha256:9ff6062a220a67539c10746a00bae19736538ec0873ba45e50a9dfa9af431cc2
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "Küçük rankın her işte yettiği izlenimi ve yeni olgu yazmayı engellediği iddiası düzeltildi. GPT-3'te rank 4 ile eğitilen sayı da 4,7 milyon değil, yaklaşık 18,9 milyon."
---
## Sabit modelin sonu

Bir hukuk bürosu, hazır bir dil modelinin dilekçe taslaklarını kendi düzeninde yazmasını istiyor. Elinde birkaç bin örnek var, modelin ağırlıkları ise eğitim bittiğinden beri sabit duran 7 milyar sayı. Büro modeli bu örneklerle bir kez daha eğitebilir; 11\. makalede buna ince ayar demiştik. Peki bir yazı düzenini öğretmek için 7 milyar sayının hepsini yeniden ayarlamak gerekir mi?

Büro yarın düzeni değil, dava dosyalarının içeriğini öğretmek isteyebilir. 17\. makalede yeni olguların ince ayarla yavaş öğrenildiğini ve öğrenildikçe uydurmayı artırabildiğini görmüştük. Ucuzlatılmış bir ince ayar bu ikinci işi görebilir mi?

## Tam ince ayarın faturası

Bir modeli eğitirken bellekte önce **ağırlıklar** durur. 7 milyar parametreli bir model, 16 bitlik, yani 2 baytlık sayılarla 7 × 2 = 14 gigabayt tutar. Bu kadarı modeli çalıştırmaya yeter, eğitmeye yetmez. 3\. makaledeki geriye yayılım her ayarlanabilir parametre için bir türev üretir; bu **gradyanlar** ağırlıklar kadar yer ister. Üçüncü kalem **optimizatör durumudur**: 8\. makaledeki Adam, adım boyunu geçmişe bakarak seçtiği için her parametrenin yanında iki sayı daha saklar. Bütün bu sayılar 32 bitle, yani 4 baytla tutulursa ağırlıklar 28, gradyanlar 28, optimizatör 56, toplam 112 gigabayt eder. Bunlara ileri hesabın ara sonuçları eklenir; geriye yayılım onları kullanacağı için bellekte beklerler ve aynı anda işlenen örnek arttıkça büyürler.

Edward Hu ve arkadaşlarının ICLR 2022'de sunduğu çalışma, 175 milyar parametreli GPT-3'ün tam ince ayarı için gereken belleği 1,2 terabayt olarak veriyor. İkinci fatura eğitim bitince gelir: elinde modelin **tam bir kopyası** olur, GPT-3 ölçeğinde 350 gigabaytlık bir kontrol noktası. Eğitim biter, kopyayı saklamak sürer. Beş ayrı iş için beş ayrı ince ayar yaptıysan beş kopya saklarsın ve çalışma anında hangisini kullanacaksan onu belleğe yüklersin.

İki faturanın nedeni aynı: tek bir görev için bütün sayıları yeniden yazıyoruz. Peki bunu yapmak zorunda mıyız?

## İnce ayarın gerçek boyutu

Armen Aghajanyan, Sonal Gupta ve Luke Zettlemoyer, ACL 2021'de yayımladıkları çalışmada bir modeli bir göreve uyarlamak için en az kaç sayıyı ayarlamak gerektiğini ölçtü. Deneyi bir ayar masası gibi düşünebilirsin. Yüz milyonlarca parametreyi tek tek değiştirmek yerine masaya birkaç yüz düğme koyuyorlar. Her düğme bütün parametreleri birden oynatıyor; hangisini ne kadar oynatacağı baştan rastgele seçilmiş ve sabit. Eğitim yalnız her düğmenin ne kadar çevrileceğini buluyor. Tam ince ayarın başarısının yüzde 90'ına ulaşan en küçük düğme sayısına **içsel boyut** (intrinsic dimension) diyorlar.

355 milyon parametreli RoBERTa-Large, iki cümlenin aynı anlama gelip gelmediğini soran MRPC görevinde bu düzeye **207 düğmeyle** ulaşıyor. Benzer işi soru çiftleri üzerinde yapan ve çok daha büyük bir veri kümesi olan QQP'de sayı 774.

Aynı aile içinde model büyüdükçe içsel boyut **küçülüyor**. MRPC'de BERT-Base 1.608 düğme isterken BERT-Large 1.037, RoBERTa-Base 896 isterken RoBERTa-Large 207 düğmeyle yetiniyor. Olası açıklama, büyük modelin göreve yakın temsilleri ön eğitimde zaten kurmuş olması.

Ölçülen, neyin yettiğidir; serbest bırakılan bir ince ayar bundan çok daha fazlasını değiştirir. Yine de sonuç bir tahmine kapı açıyor. Bütün model birkaç yüz sayıyla uyarlanabiliyorsa, belki her ağırlık matrisindeki değişim de birkaç yönle anlatılabilir. Düğme deneyi bunu kanıtlamaz, denemek gerekir. Üstelik düğmelerin neyi oynatacağı rastgele seçilmişti; hangi yönlerin kullanılacağını eğitimin kendisi seçerse daha azı da yetebilir.

## İki ince matris

**Düşük ranklı uyarlama** (low-rank adaptation, LoRA) bu tahminin üzerine kuruludur: ağırlık matrisini dondur, değişimi iki küçük matrisin çarpımı olarak öğren.

7\. makalede bir Transformer bloğunun matrislerini saymıştık. Diyelim model boyutu 4.096 ve elimizde bir kare ağırlık matrisi var. Bu matris 4.096 × 4.096 = 16.777.216, yani yaklaşık 16,8 milyon parametre taşır. Tam ince ayarda bu sayıların hepsi güncellenir.

LoRA bu matrise hiç dokunmaz. Onun yerine yanına iki matris koyar: biri 8 satır ve 4.096 sütunlu, öbürü 4.096 satır ve 8 sütunlu. Modelin kullandığı ağırlık artık donmuş matrisle bu ikisinin çarpımının toplamıdır ve eğitilen tek şey iki küçük matristir. Buradaki 8 sayısı eklenen güncellemenin **rankıdır** ve kaç yönde değişime izin verdiğimizi söyler.

"Kaç yönde" ifadesini küçük bir örnekte açalım, çünkü LoRA'nın neyi ucuzlattığı da neyi engellediği de buradan çıkıyor. Model boyutu 4.096 yerine 3, rank da 1 olsun. O zaman iki küçük matris birer vektöre iner: 8 × 4.096'lık matrisin yerini 1 × 3'lük bir satır, *a* = (0, 1, 1) alır; 4.096 × 8'lik matrisin yerini 3 × 1'lik bir sütun, *b* = (1, 2, 0). Çarpımları 3 × 3'lük bir güncelleme matrisidir ve her satırı *a*'nın bir katıdır: birinci satır (0, 1, 1), ikincisi (0, 2, 2), üçüncüsü (0, 0, 0). Dokuz sayılık bir matris, ama arkasında eğitilen yalnız 3 + 3 = 6 sayı var. Boyut büyüdükçe fark açılır: 4.096'da aynı düzen, 16,8 milyon sayılık bir güncellemeyi 8.192 sayıdan üretir.

Güncellemenin bir girdiye ne yaptığına bakalım. Girdi önce *a* ile çarpılıp tek bir sayıya iner. Girdi (1, 0, 0) ise bu sayı 0 × 1 + 1 × 0 + 1 × 0 = 0'dır ve güncelleme bu girdiyi hiç görmez. Girdi (0, 1, 0) ise sayı 1 olur ve çıktıya 1 × *b* = (1, 2, 0) eklenir. Girdi (0, 0, 1) için de sayı 1 çıkar ve yine (1, 2, 0) eklenir. Eğitim *a*'yı değiştirip bu son iki girdinin birine çok, ötekine az ekletebilir, ama rank 1'de eklenen her zaman *b*'nin bir katıdır. İki girdiye ayrı yönlerde düzeltme vermek için ikinci bir yön gerekir. Rank 8'de girdi sekiz sayıya sıkıştırılır, çıktıya sekiz sütunun bir karışımı eklenir. Hangi sekiz yönün kullanılacağını eğitim bulur, ama ne kadar sürerse sürsün sekizin dışına çıkamaz.

Şimdi gerçek boyuttaki sayıyı yapalım. Rank 8'de her iki küçük matris de 8 × 4.096 = 32.768 parametre taşır; toplam 65.536. Oran: 65.536 ÷ 16.777.216 = 0,0039, yani binde 3,9. Kare bir matriste bu oran, rankın iki katının model boyutuna bölümüdür. Matrisin kendisi model boyutunun karesiyle büyürken ek maliyet doğrusal büyür, dolayısıyla model büyüdükçe oran **küçülür**.

![Solda "tam ince ayar" başlığı altında 4.096 × 4.096'lık kare matris ve "16.777.216 parametre eğitilir" yazısı. Sağda "LoRA ile uyarlama": aynı boyda, "donmuş" yazılı kare matris, artı işareti, 4.096 × 8'lik dik ince matris, çarpı işareti ve 8 × 4.096'lık yatık ince matris; altında "65.536 parametre eğitilir". İnce matrislerin uzun kenarı karenin kenarıyla aynı uzunlukta. Altta oran, 65.536 ÷ 16.777.216 = binde 3,9, ve ince matrislerin kalınlığının görünsün diye büyütüldüğü notu.](assets/tam-matris-ve-dusuk-rank.svg "Şekil 1 — Aynı katman, iki ayrı bütçe")

Hu ve arkadaşları GPT-3'te her bloğun yalnız sorgu ve değer matrislerini rank 4 ile uyarladığında eğitilen sayı yaklaşık **18,9 milyona** iniyor: 96 blok × 2 matris × 2 ince matris × 12.288 × 4 (çarpma bizim). Bu, modelin yaklaşık on binde biri. Oran Şekil 1'dekinden de küçük, çünkü model boyutu 12.288, rank 4 ve blokta yalnız iki matris uyarlanıyor. Eğitim belleği 1,2 terabayttan 350 gigabayta düşüyor; saklanan kontrol noktası ise 350 gigabayt yerine yaklaşık **35 megabayt**.

Eklenen parça modeli baştan bozmaz. Küçük matrislerden biri rastgele küçük sayılarla, öbürü ise **sıfırla** başlatılır. Böylece eğitimin ilk anında çarpımları sıfırdır, model tam olarak başladığı yerdedir ve uyarlama oradan büyür. İkisi birden sıfır olsaydı model yine aynı yerde başlardı, ama oradan hiç ayrılamazdı: birinin gradyanı öbürünün sayılarıyla çarpılarak bulunur, sıfırla çarpılınca o da sıfır kalır.

Bellekte küçülen, faturanın ikinci ve üçüncü kalemidir. Gradyan ve optimizatör durumu yalnızca **eğitilen** parametreler için tutulur, bu yüzden rank 8'de ikisi de binde birkaça iner. Birinci kalem küçülmez: donmuş ağırlıklar bellekte durmayı sürdürür. Eğitim süresi de aynı oranda kısalmaz, çünkü her örnek yine bütün modelden geçer ve hata yine bütün modelden geri taşınır. Hu ve arkadaşları GPT-3'te kart başına saniyede işlenen token'ın 32,5'ten 43,1'e çıktığını bildiriyor: eğitilen sayı on bin kat azalmış, hız üçte bir artmış. Bu da tek bir düzenin sonucu; ince matrisler her adıma ek çarpma kattığı için LoRA'nın tam ince ayardan yavaş kaldığı düzenler de ölçüldü (Biderman ve ark., 2024).

Eğitim bittikten sonra iki küçük matrisin çarpımı bir kez hesaplanıp donmuş matrise eklenebilir. Ortaya çıkan matris, sıradan bir ağırlık matrisidir; model cevap üretirken fazladan hiçbir işlem yapmaz.

## Ailenin geri kalanı

Az parametreyle uyarlamanın iki yolu daha var ve her birinin bir bedeli. Neil Houlsby ve arkadaşlarının ICML 2019'da sunduğu çalışma **adaptör** (adapter) fikrini kurdu: bloğun içine öğrenilebilir küçük katmanlar eklemek. Dil anlama görevlerinden oluşan GLUE sınav takımında, görev başına parametrelerin yalnızca yüzde 3,6'sını ekleyerek tam ince ayarın 0,4 puan yakınına geldiler. Bedeli şu: eklenen katmanlar model cevap üretirken de oradadır, yani her cevap biraz daha yavaş üretilir.

Xiang Lisa Li ve Percy Liang'ın ACL 2021'de sunduğu **önek ayarı** (prefix-tuning) ağırlıklara hiç dokunmaz, dizinin başına öğrenilebilir sanal token'lar ekler. Tablodaki veriyi cümleye dökme görevlerinde parametrelerin binde birini eğiterek tam ince ayara yakın sonuç aldılar. Bunun da bir bedeli var: sanal token'lar, modelin bir seferde görebildiği metin miktarından yer kapar. O miktarın neden sınırlı olduğu 21\. makalenin konusu.

LoRA iki bedelden de kaçınabilir: çarpım donmuş matrise eklendiğinde cevap üretirken ek işlem kalmaz, girdiden de yer almaz. Ama eklemek zorunda değilsin. Birleştirilmiş model aynı anda tek bir işe hizmet eder. Küçük matrisleri ayrı tutarsan bellekte tek bir taban model durur, farklı işlerin ekleri (bunlara da adaptör denir) üzerine takılıp çıkarılır ve farklı işlerden gelen istekler aynı gövdeyle cevaplanır; karşılığında her cevapta küçük bir ek hesap yapılır.

Rank 8'de 7 milyarlık bir modelin bütün matrislerine takılan ek yaklaşık 20 milyon sayı, yani 40 megabayttır (kendi hesabımız). Hu ve arkadaşlarının hesabı da saklama farkını gösteriyor: GPT-3'ün 100 ayrı uyarlaması eklerle yaklaşık 354 gigabayt, tam kopyalarla 35 terabayt tutar.

## Rank ne kadar küçülebilir

Hu ve arkadaşları en küçük değeri de denedi: rank 1, yani uyarlanan her matriste tek yön. GPT-3'te bu 4,7 milyon sayı demek. Düz dille sorulan bir soruyu veritabanı sorgusuna çeviren WikiSQL görevinde sonuç 73,4 puan oldu; tam ince ayar 73,8 almıştı. Nedeni için bir ipucu da buldular. Rank 8 ile rank 64'ün öğrendikleri karşılaştırıldığında yalnız en güçlü yön ortaktı, tek yönün yetmesi de buna uyuyor. Yazarlar ötekilerin çoğunun eğitimde biriken gürültü olabileceğini düşünüyor.

Bulgularının sınırını da yazdılar: küçük rankın her işte yetmesini beklemiyorlardı. Hedef görev, modelin ön eğitimde gördüğünden başka bir dildeyse bütün modeli yeniden eğitmek daha iyi sonuç verebilirdi. Demek ki rankın ne kadar küçülebileceği, öğretilecek şeyin modelin bildiklerinden ne kadar uzak olduğuna bağlı.

Dan Biderman ve arkadaşlarının 2024'te TMLR'de yayımladığı çalışma bunu Llama-2-7B modelinde, iki ayrı alanda, kod ve matematikte ölçtü. Veriyi de iki ayrı düzende verdiler. Birincisi tanıdık: yaklaşık 100 bin talimat-cevap çiftiyle 12\. makaledeki gibi denetimli ince ayar. İkincisi yeni bir şey: yaklaşık 20 milyar yapılandırılmamış token'la **sürekli ön eğitim** (continued pretraining), yani 8\. makaledeki ön eğitimi, dar bir alanda ve eğitilmiş bir modelin üzerinden devam ettirmek. Aşağıdaki sayılar kodda 164 programlama sorusu için yazılan çözümlerin testleri geçen payı, matematikte 1.319 sorunun doğru cevaplanan payı.

| Veri ve alan | Rank 16 | Rank 64 | Rank 256 | Tam ince ayar |
|---|---|---|---|---|
| Talimat, kod | 0,358 | 0,417 | 0,498 | 0,497 |
| Talimat, matematik | 0,580 | 0,624 | 0,634 | 0,642 |
| Ham metin, kod | 0,162 | 0,196 | 0,224 | 0,263 |
| Ham metin, matematik | 0,158 | 0,163 | 0,202 | 0,293 |

Talimat satırlarında her ayarın en iyi turu, ham metin satırlarında 20 milyar token'ın sonundaki değer var.

Talimat verisinde cevap alana göre değişiyor. Kodda 16 yön, tam ince ayarın yüzde 72'sinde kalıyor (0,358 ÷ 0,497); ancak 256 yön yetişiyor. Matematikte 64 yön bile yakın, 256 yönle geriye kalan 0,008'lik fark ise 1.319 soruluk bir sınavda gürültüden ayrılmaz (kendi hesabımız). Yazarların tahmini, İngilizce matematik sorularının modelin ön eğitimde okuduklarına koddan daha yakın olduğu.

Ham metinde 256 yön bile iki alanda da geride. Kaba bir hesap nedenini düşündürüyor. Rank 256, bu modelin bütün matrislerine takıldığında yaklaşık 640 milyon sayı eğitir. 20 milyar token'ı bu sayılara paylaştırırsan sayı başına 31 token düşer; tam ince ayarın 7 milyar sayısında ise yaklaşık 3. 18\. makaledeki ölçümde bir parametre yaklaşık 2 bit bilgi saklıyordu; 31 token'ın taşıdığı bunun çok üstündedir. Hesap büyüklük sırası verir, her şeyi açıklamaz. Kodun talimat kümesi 73 milyon token'dır ve rank 64'ün eğittiği 160 milyon sayıya sığacak gibi görünür, ama rank 64 orada da geride kaldı. Sığmayan veride LoRA'nın geri kalmasını bekleyebilirsin; verinin sığması ise yeteceğini garanti etmez.

Yazarlar farkın olası bir nedenini ağırlıklarda da aradı. Kod ham metniyle yapılan tam ince ayarın bir matriste yarattığı değişimin yüzde 90'ını anlatmak için gereken rank, tipik LoRA yapılandırmalarından **10 ila 100 kat** yüksek çıktı. Bu, Aghajanyan'ın 207'siyle çelişmiyor, çünkü ikisi farklı şeyi sayıyor. 207, bütün model için eğitilen sayıların adedi; rank, tek bir matrisin kaç yönde değişebildiği. Tek bir düğme, 64 × 64'lük bir matrisin bütün sayılarını rastgele oranlarla oynattığında rankı 64 olan bir değişim yaratır (küçük bir denemeyle baktık). Aynı matriste rank 1 LoRA 128 sayı eğitir, ama değişimi tek yönlüdür.

Serbest ince ayarın oynattığı yönlerin ne kadarı gerekliydi, bu ölçüm söylemiyor. Bir bölümü işe yarıyor olmalı, çünkü aynı veride 256 yön yetmedi.

Serbestliğin bir bedeli var. Aynı modeller, eğitildikleri konuyla ilgisi olmayan üç sınava da girdi; bunlar sağduyu ve fen soruları. İnce ayarın, kendi verisinin konusu dışındaki işlerde başarıyı geriletmesine **unutma** (forgetting) denir. Kod talimatlarıyla on altı tur eğitimin sonunda üç sınavın ortalaması rank 16'da 0,609, rank 64'te 0,510, rank 256'da 0,517, tam ince ayarda 0,414. Rank büyüdükçe model yeni işi daha iyi öğreniyor, eski işlerinden de genellikle daha çok kaybediyor; burada 64 ile 256 birbirine çok yakın. Matematikte bu etki zayıf: rank 256 0,567'ye, tam ince ayar 0,559'a iniyor.

Çalışmanın başlığı bunu söylüyor: LoRA daha az öğrenir ve daha az unutur. LoRA'da modeli koruyan, rankın küçük tutulmasıdır. Bu yüzden rankı seçerken yeni işin sınavının yanında eski işlerden bir sınav da çalıştırırsın: yeni iş tutmuyorsa rankı büyütür, eskiler bozuluyorsa küçültürsün. Yazarların önerileri de amaca göre değişiyor. LoRA'yı talimat verisi için öneriyorlar, ham metinle sürekli ön eğitim için önermiyorlar. Kod gibi uzak bir alanda, bellek yetiyorsa, eki yalnız dikkat matrislerine değil bloğun bütün matrislerine takıp rankı alışılmış 16–64 yerine 256'ya çıkarmayı, öğrenme oranını da tam ince ayarınkinden yaklaşık on kat yüksek seçmeyi salık veriyorlar. Bu ayar korumayı azaltır, eki de büyütür: 7 milyarlık modelde rank 256, bütün parametrelerin yüzde 9,5'i kadar sayı eğitir ve 1,28 gigabayt tutar (kendi hesabımız).

## Dört bit ve tek kart

LoRA gradyan ve optimizatör maliyetini çözdü; donmuş ağırlıkların bellekteki yeri duruyordu. 65 milyar parametreli bir modelin 16 bitlik tam ince ayarı 780 gigabayttan fazla bellek istiyor. LoRA'ya geçince geriye 16 bitlik donmuş gövde kalır: 65 milyar × 2 bayt = 130 gigabayt. Birazdan göreceğimiz deneyde tek bir hızlandırıcı, yani grafik işlemcisi gibi bir hesap kartı var ve belleği 48 gigabayt; bu gövde ona sığmaz. Gövdenin her sayısı dört bite, yani yarım bayta inerse 32,5 gigabayt kalır (ara iki hesap bizim).

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman ve Luke Zettlemoyer'in NeurIPS 2023'te sunduğu QLoRA bunu yaptı. Fikir, donmuş ağırlıkları daha az bitle saklamak: **kuantizasyon** (quantization), sayıları daha kaba bir ızgaraya yuvarlayarak bellekten kazanmak. Çalışma taban modeli dört bite indiriyor, LoRA adaptörlerini ise daha ince sayılarla eğitiyor; gradyanlar dört bitlik ağırlıkların içinden geçip adaptörlere ulaşıyor. Kuantizasyonun kendi mekanizması ve neyi ne kadar bozduğu 27\. makalenin konusu.

Kaba saklamaya izin veren, ağırlığın donmuş olmasıdır. Dört bit yalnız 16 ayrı değer demektir. Basamakları 0,09 aralıklı bir ızgarada 0,45'te duran bir ağırlığa eğitimin 0,001'lik adımını ekle ve yeniden yuvarla: sonuç yine 0,45'tir. Yüz kez yinele, yerinden kıpırdamaz; oysa yuvarlamasaydın 0,55'e varırdı. Eğitilen bir ağırlık bu ızgarada öğrenemez. Donmuş ağırlıkta kaybolacak adım yoktur, adımlar ince sayılı adaptörlerde birikir.

Sonuçta 65 milyar parametreli modelin eğitimi, adaptörler ve gradyanlarla birlikte 45 gigabayta iniyor ve 48 gigabaytlık tek bir karta sığıyor.

Aynı çalışma, ürettiği modelin bir sohbet sınavında ChatGPT'nin başarısının yüzde 99,3'üne ulaştığını bildiriyor. 16\. makalenin sorularıyla okuyunca anlamı daralıyor: sınav 80 sorudan oluşuyor, puanı GPT-4 veriyor, belirsizlik ±4,4 puan ve yazarlar da bu aralıkları çok geniş buluyor. Sayı tek başına "bu model ChatGPT kadar iyidir" demiyor.

## Düşük rank yeni bilgi ekler mi

Büro modele dava dosyalarının içeriğini öğretmek isterse iki ayrı soru doğar. Ağırlığa yazmak yeni olgu ekler mi? Rankı küçültmek bunu nasıl değiştirir?

Birinciyi Oded Ovadia ve arkadaşları EMNLP 2024'te yayımladıkları çalışmada ölçtü. Bu deneyde LoRA yok; yöntem tarifinde düşük ranklı bir güncellemeden söz edilmiyor. Modellerin eğitim kesim tarihinden sonraki bir döneme ait 910 çoktan seçmeli soru hazırladılar. Her soruda dört seçenek var: rastgele işaretleyen 0,25 alır, olguyu bilmeden seçenekleri eleyebilen bir model bunun üstüne çıkar. Aynı bilgiyi iki yoldan verdiler. Birinde ilgili belgelerin ham metniyle yukarıda tanımladığımız sürekli ön eğitimi yapıp bilgiyi ağırlıklara yazdılar, öbüründe metni üretim anında modelin önüne koydular.

7 milyar parametreli Mistral, hiçbir müdahale olmadan 0,481 doğruluk veriyor. İnce ayardan sonra 0,504; 910 soruda bu fark gürültüden ayrılmıyor (kendi hesabımız). Aynı bilgi üretim anında önüne konduğunda ise 0,875 (Şekil 2). Llama 2'de belgelerle ince ayar doğruluğu yükseltmek bir yana, 0,353'ten **0,219'a düşürüyor**.

İkinci deney bir ipucu veriyor. Belgeler birkaç tur boyunca okutulmuştu, yani tekrar vardı. Doğruluğu yükselten, her bilgi parçasının on ayrı cümleyle yeniden yazılması oldu: Mistral 0,588'e, Llama 2 0,392'ye çıktı. Yazarların tahmini, bir cümleyi ezberlemenin içeriğini bilmek anlamına gelmediği. 18\. makalede "A, B'dir" cümlesiyle eğitilen modelin "B, A'dır" yönünü öğrenmediğini görmüştük; tek yazımdan gelen olgu da o yazımın biçimine bağlı kalıyor olabilir. Bu doğruysa aynı belgeyi yüz kez okutmak, onu farklı cümlelerle anlatmanın yerini tutmaz.

![Mistral 7B'nin eğitim kesiminden sonraki 910 soruda doğruluğunu 0,0 ile 1,0 arasında gösteren dört yatay çubuk. Üstten alta: taban model 0,481; ince ayarla ağırlığa yazmak 0,504; on yeniden yazımla ince ayar 0,588; üretim anında önüne koymak 0,875. Dikey kesikli çizgi, dört seçenekten rastgele işaretlemenin vereceği 0,25 düzeyini gösteriyor. Alttaki not: aynı olguyu tek yazımla eğitmek az, metni önüne koymak çok kazandırıyor.](assets/agirliga-yazmak-mi-onune-koymak-mi.svg "Şekil 2 — Aynı olgu, iki ayrı kanal")

0,875'i kendi belgelerinde hemen bekleme. Buradaki sorular modelin önüne konan metinlerden yazıldığı için doğru parçayı bulmak kolaydı. İki yolu birleştirmek de yalnız metni vermekten iyi çıkmadı: Mistral'de 0,810 ve 0,830.

İkinci soruyu, rankın etkisini, Estelle Zheng ve arkadaşları 2026'da QLoRA ile ölçtü. Qwen3-4B'ye 1.938 talimat örneğiyle, adları değiştirilmiş harita bilgileri öğrettiler ve olguları eğitimde geçmeyen cümlelerle sordular. Her ayarın yüzde 95 doğruluğa en çok yaklaştığı noktada tam ince ayar soruların yüzde 76,1'ini, rank 8 yüzde 79,4'ünü, rank 16 yüzde 93,3'ünü, rank 32 yüzde 94,6'sını doğru cevapladı. Küçük rank burada tam ince ayarın gerisinde kalmıyor. Bedel başka yerde çıkıyor: model, öteki sınavlardaki başarısının tam ince ayarda yüzde 96,9'unu, rank 8'de yüzde 97,5'ini, rank 16'da yüzde 89,9'unu, rank 32'de yalnız yüzde 73,3'ünü koruyor. Rankı 8'den 16'ya çıkarmak çok şey öğretmiş, 32'ye çıkarmak az şey ekleyip çok unutturmuş. Bu, tek model ailesinde ve küçük bir veri kümesinde yapılmış bir ölçüm.

Demek ki büronun dosyaları için engel yalnız rank değil. Ham metni okutmak soruya cevap vermeyi pek öğretmiyor. Soru-cevap biçiminde ve farklı cümlelerle verilen olgular yazılabiliyor, ama onları iyi tutturan ayar modelin başka işlerini bozabiliyor. Dosya değiştiğinde de eğitimi yinelemen gerekir.

O hâlde LoRA ne için iyi? Cevap 11\. ve 12\. makalelerin ayrımında: **davranış** ucuzdur, **bilgi** pahalıdır. Bir modele belirli bir biçimde cevap vermeyi, belirli bir alanın diliyle konuşmayı, belirli bir çıktı düzenine uymayı öğretmek düşük ranklı bir güncellemeyle yapılabilir, çünkü bunlar büyük olasılıkla modelin zaten sahip olduğu yeteneklerin yeniden düzenlenmesidir. Biderman ve arkadaşlarının karma talimat verisiyle yaptığı ölçüm de bu yönde: puanı GPT-4'ün verdiği 80 konuşmalık bir sohbet sınavında rank 16 bile tam ince ayardan ayırt edilemedi, ama bu kadar küçük bir sınavın belirsizliği büyüktür. Büronun dilekçe düzeni bu tür bir iş. Modelin hiç görmediği olguları yüklemek ise başka bir iştir; onlar için çoğu zaman daha iyi yol, metni üretim anında modelin önüne koymaktır. Doğru metnin nasıl bulunacağı 41\. makalenin konusu.

### Sırada ne var

Bu makale boyunca ağırlık matrisine erişebildiğimizi varsaydık. LoRA için donduracağın, yanına iki matris ekleyeceğin, sonunda birleştireceğin bir matris olmalı. Oysa pek çok modele yalnızca bir arayüzden ulaşılıyor. Ağırlıkları indirilebilen modeller ise "açık" diye anılıyor; peki bu sözcük tam olarak neyi kastediyor?

## Kaynakça

- Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L. & Chen, W. (2022). *LoRA: Low-Rank Adaptation of Large Language Models*. ICLR 2022. [Bağlantı](https://openreview.net/forum?id=nZeVKeeFYf9)
- Aghajanyan, A., Gupta, S. & Zettlemoyer, L. (2021). *Intrinsic Dimensionality Explains the Effectiveness of Language Model Fine-Tuning*. ACL-IJCNLP 2021, s. 7319–7328. [Bağlantı](https://aclanthology.org/2021.acl-long.568/)
- Biderman, D., Portes, J., Gonzalez Ortiz, J. J. ve ark. (2024). *LoRA Learns Less and Forgets Less*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=aloEru2qCG)
- Houlsby, N., Giurgiu, A., Jastrzębski, S., Morrone, B., de Laroussilhe, Q., Gesmundo, A., Attariyan, M. & Gelly, S. (2019). *Parameter-Efficient Transfer Learning for NLP*. ICML 2019, PMLR 97, s. 2790–2799. [Bağlantı](https://proceedings.mlr.press/v97/houlsby19a.html)
- Li, X. L. & Liang, P. (2021). *Prefix-Tuning: Optimizing Continuous Prompts for Generation*. ACL-IJCNLP 2021, s. 4582–4597. [Bağlantı](https://aclanthology.org/2021.acl-long.353/)
- Dettmers, T., Pagnoni, A., Holtzman, A. & Zettlemoyer, L. (2023). *QLoRA: Efficient Finetuning of Quantized LLMs*. NeurIPS 2023. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2023/hash/1feb87871436031bdc0f2beaa62a049b-Abstract-Conference.html)
- Ovadia, O., Brief, M., Mishaeli, M. & Elisha, O. (2024). *Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs*. EMNLP 2024, s. 237–250. [Bağlantı](https://aclanthology.org/2024.emnlp-main.15/)
- Zheng, E., Warichet, S., Helbert, E. & Cerisara, C. (2026). *Learning New Facts with QLoRA: An Acquisition-Retention Frontier*. Findings of EMNLP 2026, s. 19397–19407. [Bağlantı](https://aclanthology.org/2026.findings-emnlp.918/)
