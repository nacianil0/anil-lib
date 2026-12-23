---
article_id: article_b7dd6202-b513-4d55-9e96-33cb155445eb
title: "Kuantizasyon: Modeli Küçültme Sanatı"
slug: kuantizasyon-modeli-kucultme-sanati
category: reasoning-and-memory
level: intermediate
reading_order: 27
summary: "Bir modelin sayılarını daha az bitle saklamak tam olarak neyi bozar? Sekiz sayılık bir küme üzerinde tek bir büyük sayının ötekilere ne yaptığını, kaç bite inmenin kazançlı olduğunu ve 'neredeyse aynı' sözünün hangi ölçümle sınanacağını gösterir."
tags:
  - kuantizasyon
  - aykiri-deger
  - egitim-sonrasi-kuantizasyon
  - bit-genisligi
  - olcum-disiplini
content_hash: sha256:fc1dff3a78c16545eadef7dd5331c05f4d5fdec3f002c402155beb6645adc947
classification_version: 1
classification_batch: 6
revised_at: "2026-12-24"
revision_note: "İki yanlış düzeldi: bütçe daralınca 4 bite kadar önce hassasiyet düşürülür, model sonra küçültülür; kuantizasyon çipin boşta bekleyen payını büyütmez, biraz daraltır."
---
## Sayıları küçültmek

175 milyar parametreli bir dil modelinin ağırlıkları, 16 bitlik sayılarla 350 gigabayt tutar ve 80 gigabaytlık beş kart ister. Aynı model, ağırlık başına 3 bitle tek karta sığabiliyor ve token başına süre 230 milisaniyeden 71'e iniyor. Hiçbir ağırlık silinmiyor, model baştan eğitilmiyor; yalnız sayılar kabalaştırılıyor. Kabalaşan bir sayı modelde neyi bozar?

Bu işin adını 19\. makalede koymuştuk: **kuantizasyon**, sayıları daha kaba bir ızgaraya yuvarlayarak bellekten kazanmak. Kazanç iki yerde görünür. Boşalan yere daha çok kullanıcı ya da daha büyük bir model sığar. Taşınan bayt da azalır: model cevabını yazarken her yeni token için bütün ağırlıklar baştan sona okunur (26\. makale), 16 yerine 8 bit bu yükü yarıya, 4 bit yaklaşık çeyreğe indirir.

Yer kazancı kesindir, hız kazancı koşulludur. Cevap ancak çip gerçekten okumayı bekliyorsa ve küçültülmüş sayıları geri açmak ucuzsa hızlanır. Ön dolumda ya da büyük bir yığında çip zaten hesapla meşguldür; orada yalnız ağırlığı küçültmek süreyi kısaltmaz.

## Izgaranın kendisi

16 bitlik bir sayı kendi ölçeğini yanında taşır. Yaygın 16 bitlik biçimlerden FP16'da 0,42'nin çevresindeki komşu iki değerin arası 0,00024, 6,3'ün çevresindekilerin arası 0,0039'dur; listede büyük bir sayının bulunması küçüğün hassasiyetini etkilemez. 4 bitte sayı başına ayrı bir ölçeğe yer kalmaz. Ölçek bütün kümeye ortak verilir ve her ağırlık yalnızca **on altı** koddan birine yuvarlanır.

Ortak ölçek için en basit seçim, kümedeki en büyük mutlak değeri ızgaranın ucuna koymaktır; böylece hiçbir ağırlık dışarıda kalmaz. Sekiz ağırlıktan oluşan küçük bir küme alalım:

| Ağırlık | 0,42 | −0,17 | 0,05 | −0,63 | 0,21 | 0,08 | −0,02 | 0,31 |
|---|---|---|---|---|---|---|---|---|
| 4 bit sonrası | 0,45 | −0,18 | 0,09 | −0,63 | 0,18 | 0,09 | 0,00 | 0,27 |

En büyük mutlak değer 0,63. İşaretli dört bit −8 ile 7 arasını kodlar; simetrik yuvarlamada −8 kullanılmaz, aralık −7 ile 7 olur ve 16 koddan 15'i işe yarar. Sekiz bitte de aralık −127 ile 127 olur. Buna göre ölçek çarpanı 7 ÷ 0,63 ≈ 11,11 ve ızgaranın adımı 0,63 ÷ 7 = 0,09. Her ağırlık bu adımın bir katına yuvarlanıyor: 0,42 × 11,11 = 4,67, en yakın tam sayı 5, geri çevrildiğinde 0,45. En büyük hata 0,04 civarında, yani kabaca ızgara adımının yarısı. Her ağırlık yerinde duruyor, yalnız değeri en yakın çizgiye kayıyor. Saklanan şey artık sekiz küçük tam sayı ve bir tane 16 bitlik **kuantizasyon sabiti**: buradaki 0,63.

Şimdi, Şekil 1'in alt yarısındaki gibi, aynı sekiz sayıdan yalnız −0,63'ü −6,3 yapalım, yani on katına çıkaralım. Ölçek ona göre kurulur ve adım 0,9'a çıkar. Kalan yedi sayının hepsi 0,9'un yarısından küçük olduğu için hepsi **sıfıra** yuvarlanır. Tek bir **aykırı değer** (outlier), kümenin geri kalanını silmiştir.

![İki sayı doğrusu alt alta. Üsttekinde ızgara adımı 0,09'dur. −0,63 en soldaki çizginin tam üstünde durur; yanında hata olmadığı ve ölçeği bu sayının koyduğu yazar. 0,05 ağırlığı 0,09 çizgisine, 0,42 ağırlığı 0,45 çizgisine çekilir; hata en fazla adımın yarısı kadardır. Alttakinde aynı sekiz ağırlıktan biri kendi değerinin on katına çıkarılmıştır: −0,63 yerine −6,3. Izgara adımı 0,9 olur ve kalan yedi ağırlığın hepsi aynı çizgiye, sıfıra düşer.](assets/izgara-ve-aykiri-deger.svg "Şekil 1 — Aynı ızgara, tek bir aykırı değerle")

Zararı sınırlamanın ilk yolu, bir ölçeği daha az ağırlığa paylaştırmaktır. −6,3'lü kümeyi iki dörtlüğe böl. İlk dörtlüde −6,3'ün komşuları yine silinir. İkinci dörtlü (0,21; 0,08; −0,02; 0,31) kendi ölçeğini alır: adım 0,31 ÷ 7 ≈ 0,044 olur, sayılar 0,22; 0,09; 0 ve 0,31 diye saklanır, en büyük hata 0,02'de kalır. Aykırı değer yalnız ölçeği onunla paylaşanlara zarar verir.

Tek bir kuantizasyon sabitini paylaşan ardışık ağırlık kümesine **blok** denir; 7\. makaledeki Transformer bloğuyla aynı şey değildir. Küçük bloğun bedeli sabitin kendisidir. 16 bitlik bir sabit 64 ağırlıkta bir yazılıyorsa parametre başına 16 ÷ 64 = 0,25 bit ek maliyet gelir: 4 bit aslında 4,25 bittir ve küçülme 4 değil 3,76 kattır. Dörtlü blokta aynı sabit ağırlık başına 4 bit daha ister: 4 bit aslında 8 bit olur, küçülme 4 kattan 2 kata iner. 4 bit için yapılan ölçümler bu yüzden 64 ile 128 arası blokları öneriyor.

## Aykırı değerler nerede yaşıyor

Gerçek modellerde −6,3'ün rolünü çoğunlukla ağırlıklar değil **aktivasyonlar** oynar. 3\. makalede aktivasyon, nöronun sonundaki fonksiyonun adıydı. Aynı sözcük, o fonksiyondan çıkıp katmanlar arasında akan sayılar için de kullanılır; burada kastettiğimiz bu sayılar. Çarpma 8 bitlik tam sayılarla yapılacaksa onlar da yuvarlanır ve onların da ortak bir ölçeği olur.

Dört aktivasyon 1; −0,8; 0,5 ve 20 olsun. 8 bitte adım 20 ÷ 127 ≈ 0,157'dir ve ilk üç sayı 6, −5, 3 kodlarını alır: 127'ye kadar çıkabilen ölçeğin yalnız ilk altı basamağına sıkışırlar. 20'yi ayırınca aynı üç sayı 127, −102 ve 64 olur.

20'nin ayrılabilmesi, yerinin belli olmasına bağlı. Model her token için binlerce sayılık bir vektör taşır; bu listenin belirli bir sırasına **boyut** (kaynaklarda kanal) denir. LLM.int8() adlı yöntemi geliştirenlerin ölçümünde bazı boyutlardaki sayılar ötekilerin yirmi katına kadar çıkıyor ve bunlar hep aynı birkaç boyutta beliriyor. 6,7 milyar parametreli modelde, 2.048 token'lık bir metin işlenirken ağın tamamında 150.000 aykırı değer sayılıyor; hepsi aynı **altı** boyutta. Model büyüdükçe yayılıyorlar: küçük modellerde katmanların yaklaşık dörtte birinde, 6,7 milyar parametrede hepsinde görülüyorlar.

Akla gelen ilk çare o büyük sayıyı kırpıp ızgarayı yeniden inceltmektir. Sekizlik kümede dene: −6,3 yerine −0,63 yazınca öteki yedi sayı eski hassasiyetine döner. Ama bütün girdiler 1 olsa ağırlıkların toplamı −5,42 iken kırpılmış küme +0,27 verir. Küçükler kurtulur, sonuç kaybolur.

Gerçek modelde de o birkaç boyut sıfırlanınca dikkatin en çok baktığı token'a verdiği ortalama pay yaklaşık yüzde 40'tan 20'ye iniyor, perplexity 7 ile 11 katına çıkıyor. Aynı sayıda rastgele boyut sıfırlandığında ise pay en çok yüzde 0,3 azalıyor, perplexity yalnız yüzde 0,1 artıyor.

Kırpılamadıkları için ayrı tutulurlar. LLM.int8() aykırı boyutları 16 bitte bırakır, kalan yüzde 99,9'u 8 bitle çarpar. Ayrılan boyutlar binlercesinin yanında birkaç tane olduğundan belleğe ancak binde bir ekler: 176 milyar parametreli açık model BLOOM'un bellekteki yeri 1,96 kat küçülür ve sınav doğruluğu korunur. Çarpmayı ikiye bölmenin bedeli ise sürede görünür. Aynı modelde, tek istekte, token başına süre 239 milisaniyeden 253'e çıkmıştır: bellek yarıya indi, cevap hızlanmadı.

## Yuvarlamayı akıllandırmak

Aykırı değerler ayrılınca kalan sayılara her yönde 8 bitte 127, 4 bitte yalnız 7 adım düşer. En kötü hata yarım adım olduğundan, bir sayının hatası 8 bitte kümedeki en büyük değerin yüzde 0,4'ünü geçmezken 4 bitte yüzde 7'sini bulabilir. 4 bitte sorun tek bir dev sayıdan her sayıdaki küçük hataya kayar. Aşağıdaki yöntemler aktivasyonlara dokunmaz, yalnız ağırlıkları yuvarlar.

En basit yöntem, her ağırlığı ötekilerden bağımsız olarak en yakın ızgara noktasına götürmektir: **en yakına yuvarlama** (round-to-nearest). Tablo onu GPTQ adlı yöntemle karşılaştırıyor. Sayılar, Vikipedi maddelerinden derlenmiş WikiText2 metninde ölçülen perplexity, yani 5\. makaledeki içsel ölçü; küçük olan iyidir.

| OPT modeli | 16 bit | 4 bit, en yakına | 4 bit, GPTQ | 3 bit, en yakına | 3 bit, GPTQ |
|---|---|---|---|---|---|
| 30 milyar | 9,56 | 10,98 | 9,63 | 1,6×10³ | 10,27 |
| 66 milyar | 9,34 | 110 | 9,55 | 6,1×10³ | 14,16 |
| 175 milyar | 8,34 | 10,54 | 8,37 | 7,3×10³ | 8,68 |

30 milyarlık satırdan başla. 4 bitte en yakına yuvarlama perplexity'ye 1,42 ekliyor, GPTQ yalnız 0,07. Karşılaştırmak için: aynı ailede 13 milyarlık modele inmek 0,57 ekler (10,13). 66 milyarlık modeldeki sıçrama ailenin geneline uymuyor; yazarlara göre nedeni, bu modelin ilk katmanlarındaki çok sayıda ölü birim, yani çıktısı hep sıfır kalan nöronlar olabilir.

GPTQ'nun farkı, yuvarlamayı bağımsız kararlar dizisi olarak görmemesi. Kümemizden iki ağırlık al: 0,42 ve 0,05. Izgara adımı 0,09, iki girdi de 1 olsun; doğru toplam 0,47. Ayrı ayrı yuvarlanınca 0,45 + 0,09 = 0,54 çıkar: iki hata da yukarı doğrudur ve birikir. GPTQ önce 0,42'yi 0,45'e yuvarlar, sonra oluşan 0,03'lük fazlayı aynı çıktıyı besleyen, **henüz yuvarlanmamış** komşudan düşer. 0,05 − 0,03 = 0,02 olur ve sıfıra yuvarlanır. Toplam 0,45'tir; hata +0,07'den −0,02'ye inmiştir. İkinci ağırlık tek başına bakınca daha kötü saklandı, çıktı ise doğruya yaklaştı. Hedef tek tek ağırlıkları korumak değil, katmanın çıktısını korumak.

Bu telafi, iki girdi birlikte büyüyüp küçülüyorsa işe yarar; ilişkisiz iki girdide zarar bile verir. Hangi girdilerin birlikte davrandığını ölçmek için modelden küçük bir **kalibrasyon kümesi** geçirilir: C4 adlı web derleminden rastgele seçilmiş 128 parça, her biri 2.048 token. Bütün işlem 175 milyar parametreli bir model için tek bir kartta yaklaşık dört saat sürüyor. Model yeniden eğitilmediği, hazır hâliyle tek geçişte yuvarlandığı için bu yola **eğitim sonrası kuantizasyon** (post-training quantization) denir.

Tablonun 3 bitlik sütununda en yakına yuvarlama bütünüyle çöküyor, ama suçlu yalnız bit sayısı değil. Bu tabloda matrisin koca bir satırı tek ölçeği paylaşıyor. 7 milyar parametreli Llama 2'yi aynı basit yuvarlamayla 3 bite indiren başka bir çalışmada, satır başına tek ölçekle perplexity 539, 128 ağırlıkta bir ölçekle 6,66 çıkıyor; modelin 16 bitlik hâli 5,47. Bit sayısı ve yöntem aynı; değişen, bir ölçeği kaç ağırlığın paylaştığı.

Baştaki 175 milyarlık modele dönelim. 4 bitte ağırlıkları 87,5 gigabayt tutar ve 80 gigabaytlık karta sığmaz; 3 bite inilmesinin nedeni bu. 3 bitte, embedding ve çıkış katmanları 16 bitte bırakılsa bile yaklaşık 63 gigabayt tutuyor ve önbelleğiyle birlikte tek karta sığıyor. Tek istekte token başına süre beş karttaki 230 milisaniyeden 71'e, yani 3,2 kat iniyor. Okunan bayt ise 16 ÷ 3 ≈ 5,3 kat azalmıştı. Süre aynı oranda kısalmıyor, çünkü içinde ağırlıkları geri açmak ve çarpmak gibi azalmayan işler de var.

AWQ adlı yöntem hataya girdinin tarafından bakar. Bir ağırlığın yuvarlama hatası çıktıya, o ağırlığı çarpan girdiyle büyüyerek geçer; aynı hata büyük girdide daha pahalıdır. Bu yüzden hangi ağırlığın korunacağına **ağırlığa değil aktivasyona** bakarak karar verilir. 6,7 milyarlık OPT 3 bite indirildiğinde perplexity 23,54. Ağırlıkların yüzde biri 16 bitte tutulunca, seçim aktivasyona göreyse 11,39'a, ağırlığın kendi büyüklüğüne göreyse ancak 22,37'ye iniyor.

AWQ önemli ağırlığı 16 bitte tutmak yerine yuvarlamadan önce büyütür. Adım 0,09 iken 0,05 ağırlığı 0,09'a yuvarlanır, hata 0,04 olur. Önce ikiyle çarparsan 0,10 yine 0,09'a yuvarlanır; sonucu ikiye bölünce 0,045 kalır ve hata 0,005'e iner. Fazla büyütmek ise bloğun en büyük değerini yükseltip komşuların ızgarasını kabalaştırır.

Yuvarlamayı metne göre ayarlamanın riski, 2\. makaledeki aşırı öğrenmenin bu alandaki karşılığıdır. Aynı 6,7 milyarlık modelde kalibrasyon şirket e-postaları yerine tıp özetleriyle yapılınca, e-posta metninde GPTQ'nun perplexity'si 45,5'ten 50,4'e çıkıyor. Metinden yalnız ortalama aktivasyon büyüklüğünü alan AWQ'da artış 0,5.

## Kaç bit?

Elimizde iki eksen var: modelin parametre sayısı ve hassasiyet, yani sayı başına bit. Toplam model biti ikisinin çarpımıdır ve hem bellek hem taşıma bu çarpıma bağlıdır. 30 milyarlık bir model 8 bitte, 60 milyarlık bir model 4 bitte aynı yeri tutar: 240 gigabit. Hangisini çalıştırmalı?

Dettmers ve Zettlemoyer bu soruyu 19 milyondan 176 milyara kadar beş model ailesinde, 3 ile 16 bit arasında, 35.000'den fazla deneyle taradı. Sabit bir bütçede hassasiyeti 16'dan 4'e indirmek başarıyı **istikrarlı biçimde artırıyor**, 3 bitte ise ilişki tersine dönüyor; tek istisna, 3 bitte biraz daha iyi çıkan 176 milyarlık BLOOM.

Başarıyı artıran kabalığın kendisi değil, boşalan yere sığan parametredir. 30 milyarlık OPT'nin dört kısa sınavdaki ortalama başarısı 16, 8 ve 4 bitte aynı: 0,695. 16'dan 4'e inince model neredeyse hiçbir şey kaybetmiyor ve aynı yere dört kat parametre sığıyor. 3 bitte başarı 0,631'e düşüyor, kazanılan yer ise yalnız üçte bir. İlk alışveriş kârlı, ikincisi zararlı.

![Yatay ekseni gigabit olarak toplam model biti, dikey ekseni ortalama başarı olan bir grafik; OPT ailesi, noktalar ölçülmüş modeller. 4 bitlik çizgi en üstte, 8 bitlik onun az altında, 16 bitlik daha altta ilerler. 3 bitlik çizgi en alttadır, 66 milyarlık modelde 0,37 ile eksenin altına düşer. 100 gigabit çevresi boyanmıştır; buraya sığan dört seçenek: 30 milyar 4 bitte 0,695; 13 milyar 8 bitte 0,673; 6,7 milyar 16 bitte 0,655; 30 milyar 3 bitte 0,631.](assets/bit-genisligi-ve-basari.svg "Şekil 2 — Aynı bit bütçesi, farklı hassasiyet")

Şekil 2'de boyalı şeride bak: yaklaşık aynı yere sığan dört seçenekten en başarılısı, en büyük modelin 4 bitlik hâli. Baştaki soruda da 60 milyarlık 4 bit önde ama fark küçük: iki ölçümün arasından hesapladığımda yaklaşık 0,70, 30 milyarlık 8 bit ise 0,695.

Buradan iki adımlı bir kural çıkar. 4 bitin üstündeysen önce hassasiyeti düşür; boşalan yere daha büyük bir model koyabilirsin. 4 bitte hâlâ sığmıyorsan daha az bit yerine **daha küçük bir model** seç.

3 bitin zararlı çıkması ise bir yasa değil, o günkü yuvarlamanın sınırı. Bu ölçümdeki yöntemler hiçbir kalibrasyon metnine bakmıyordu ve modeller 2022'den kalmaydı. 2024'te yayımlanan QuIP#, 3 bitlik modellerin 4 bitliklerden daha iyi ölçeklendiği ilk eğitim sonrası yöntem olduğunu bildirdi. Az önce 539 ile 6,66'sını gördüğümüz Llama 2, 3 bitte onunla 5,79'a iniyor. 4 bitten başla; altına, 175 milyarlık modeldeki gibi bir bit fazladan bir kart demekse ve kaybı kendi görevinde ölçebiliyorsan in.

## "Neredeyse aynı" ne demek?

4 bitlik modelin 16 bitlikle neredeyse aynı olduğu sözünü iki ölçüm sınırlıyor.

Birincisi kapasite. 18\. makaledeki ölçümde bir model parametre başına yaklaşık iki bit olgu saklıyordu ve bu oran **8 bite indirildiğinde bile korunuyordu**. Aynı çalışmanın orada anmadığımız sonucu şu: 4 bitte kapasite parametre başına 0,7 bite düşüyor. Kaplanan yere bölünce sıralama değişiyor. Saklanan her bit, 16 bitlik modelde 2 ÷ 16 = 0,125, 8 bitlikte 2 ÷ 8 = 0,25, 4 bitlikte 0,7 ÷ 4 = 0,175 bit olgu taşıyor. Kısa sınavların ortalamasında aynı bütçenin en iyisi 4 bitti; olgu saklamada 8 bit. Ölçüm yapay biyografilerle ve tek bir hazır yuvarlama yöntemiyle yapıldı; yine de modeli ansiklopedi gibi kullanacaksan sınav puanına bakıp karar verme.

İkincisi davranış. Dutta ve arkadaşları altı kuantizasyon düzenini yedi sınavda karşılaştırdı. Doğruluk farkı çoğunlukla küçük: sıfır ile iki puan arası. Ama ikinci bir sayı daha ölçtüler, **cevap değişimi** (flips): doğrudan yanlışa ya da yanlıştan doğruya dönen cevapların oranı. 70 milyarlık Llama 2, GPTQ ile 4 bite inince çoktan seçmeli MMLU sınavında yarım puandan az kaybediyor, cevaplarının ise yüzde 4,3'ü taraf değiştiriyor.

Yüzlerce cevap değişirken puan nasıl yerinde kalıyor? Dört şıklı bir soruda doğru cevabın bozulması kolaydır; yanlış cevabın ise üç şıktan doğru olanına denk gelmesi gerekir. Dengeyi, hangi cevapların değiştiği kuruyor. Aynı modelde doğru cevapların yüzde 3,7'si, yanlışların yüzde 9,5'i değişiyor: model kararsız kaldığı sorularda fikir değiştirir ve yanlışları da çoğunlukla kararsız kaldıklarıdır.

Puana çevirelim. Başlangıçta doğruluk yüzde 63,2. Doğruların yüzde 3,7'si 2,3 puan eder; taraf değiştiren 4,3 puanın kalan yaklaşık 2 puanı yanlıştan doğruya dönenlerdir ve kaybın çoğunu örter. Yanlışların yüzde 9,5'i ise 3,5 puandır; aradaki yaklaşık 1,5 puan bir yanlış şıktan ötekine geçer ve başarıya dokunmaz. Yani "aynı puan" iki modelin aynı olduğunu göstermiyor, yalnızca hatalarının aynı sayıda olduğunu gösteriyor.

Sınavın türü de sonucu değiştiriyor. Yalnız ağırlıkları 8 bite indirmek, denenen düzenlerin en zararsızı: Qwen2 ve Llama 3 modellerinde MMLU cevaplarının yüzde 0,6 ile 2,3'ünü oynatıyor. Aynı modeller adım adım çözülen matematik sorularına geçince oran yüzde 2 ile 6'ya çıkıyor. Serbest metinde fark daha da açık. LLM.int8(), 70 milyarlık Llama 2'nin MMLU puanını yalnız yarım puan oynatıyor; ama yazarlar cevapları elle okuduklarında, öznel olduğunu belirttikleri bir değerlendirmeyle, küçültülmüş hâli belirgin biçimde daha kötü buluyor.

## Neyi kuantize ediyoruz?

"4 bitlik model" sözü, neyin 4 bitte olduğunu söylemez. Aralık 2026'da okuduğum iki model kartından Kimi K2 Thinking'inkinde yalnız ağırlıklar, NVIDIA'nın DeepSeek-R1-0528 sürümününkinde ağırlıklarla birlikte aktivasyonlar 4 bitte. Üç ayrı hedef var ve her birinin kazancı başka yerde görünür.

**Ağırlıklar.** Kazanç doğrudan adım adım üretimdedir: token başına taşınan 2N bayt yarıya ya da çeyreğe iner. Bir uyarıyla: GPTQ gibi yalnızca ağırlığı kuantize eden yöntemlerde çarpma hâlâ 16 bitte yapılır, ağırlıklar okunurken çözülür. Kazanılan şey taşımadır, işlem değil. 26\. makaledeki çip, okuduğu her bayt için 229 işlem yapabiliyordu. 16 bitlik ağırlık bayt başına 1, 4 bitlik ağırlık 4 işlem ister; tek kullanıcıda çipin çalışan payı 1/229'dan 4/229'a, yani yüzde 0,4'ten 1,7'ye çıkar. Boşta bekleyen pay biraz daralır ama çipin neredeyse tamamı yine boştur.

**Aktivasyonlar.** Çarpmanın kendisinin de ucuzlaması için ağırlık ve aktivasyonun ikisi de çipin doğrudan çarpabildiği dar bir biçimde olmalı. Zor olan taraf aktivasyondur, çünkü aykırı değerler oradadır. Her boyuta kendi ölçeğini vermek doğruluğu geri getirir, ama çip bu çarpımları tam sayı olarak toplar; her birinin ölçeği başkaysa toplanamazlar.

SmoothQuant farkı ağırlığın içine taşır. Aktivasyon 20, onu çarpan ağırlık 0,1 olsun: 20 × 0,1 = 2. Aktivasyonu 10'a böl, ağırlığı 10'la çarp: 2 × 1 = 2. Çarpım aynı kalır, aktivasyon kümesinin en büyüğü 20'den 2'ye iner ve ızgarası on kat incelir. Ağırlık biraz zorlaşır, ikisi de 8 bite sığar. Sonuç 1,56 kata varan hızlanma ve yarıya inen bellek: 530 milyarlık bir model, 16 bitte 1.060 gigabaytla sığmadığı 640 gigabaytlık sekiz kartlı sunucuya 8 bitte sığar. O çalışmada dar biçim 8 bitlik tam sayıydı; Aralık 2026 itibarıyla 4 bitlik biçimleri doğrudan çarpan çipler de var.

**Anahtar-değer önbelleği.** 26\. makalede 128.000 token'lık tek bir sohbetin önbelleği 16 bitle 42 gigabayt tutuyordu; 2 bitte yaklaşık 5 gigabayt tutar. KIVI adlı yöntem bunu yaparken ölçeği dikkatle paylaştırıyor. Önbelleği bir tablo gibi düşün: satırlar token, sütunlar boyut. Anahtar tablosunda birkaç sütun hep çok büyüktür; ölçek sütuna verilince zarar o sütunda kalır. Değer tablosunda böyle sütunlar yok; ölçek satıra, yani token'a verilir.

Ölçülen tepe bellek sekiz değil 2,6 kat azalıyor, çünkü içinde 16 bitte kalan ağırlıklar da var. Kazanç tek kullanıcının hızından çok kullanıcı sayısında: yığın büyüklüğü dört kata kadar büyüyebiliyor, iş hacmi, yani birim zamanda bütün kullanıcılara üretilen token, 2,35 ile 3,47 kat artıyor.

## Fazla eğitilmiş model neden daha kırılgan?

Buraya kadar hazır bir modeli sonradan yuvarladık. Öteki yol, eğitim sürerken ağırlıkları yuvarlanmış hâlleriyle kullanıp modeli ızgaraya alıştırmaktır: **kuantizasyona duyarlı eğitim** (quantization-aware training). Baştan yapılabildiği gibi, hazır bir modele kısa bir ek eğitimle de yapılabilir; Gemma 3'te yaklaşık 5.000 adım, 4 bite inmenin perplexity'de açtığı kaybı yüzde 54 azalttı. Yalnız ağırlıkları yuvarlamak eğitim maliyetini düşürmez, çünkü çarpımlar yüksek hassasiyette yapılır. Ama ağırlıklar kaba ızgaraya uyum sağlar ve kayıp yukarıdaki hesaplara uymaz.

Sonradan yuvarlamanın bedeli, modelin ne kadar eğitildiğine de bağlı. Kumar ve arkadaşları 465 ön eğitim koşusuyla şunu buldu: yuvarlamanın yol açtığı bozulma, model **daha çok veriyle eğitildikçe artıyor**.

Bunu "çok eğitilmiş model 4 bitte daha kötüdür" diye okuma. 4 bitteki hata iki parçadan oluşur: 16 bitteki hata ve yuvarlamanın eklediği. Uydurma sayılarla, az eğitilmiş modelde 3,0 + 0,1 = 3,1; çok eğitilmiş modelde 2,6 + 0,3 = 2,9. Yuvarlama ikincisine üç kat zarar verdi, ikincisi yine de daha iyi. Ek veri ancak ikinci parçayı, birincisini küçülttüğünden daha çok büyütmeye başladığında zarar verir. Yazarların önerdiği ama ölçmediği açıklama şu: çok veri gören model aynı ağırlıklara daha çok bilgi sıkıştırır, aynı bozulma daha çok şeye dokunur.

Dönüm noktası bit sayısına çok duyarlı. Parametre başına 1.000 token dolayında eğitilmiş modellerde etki 5 bit civarında hissediliyor, altında baskın oluyor; 8 bitte zarar görmek için gerçek dışı miktarda veri gerekiyor. 9\. makaledeki Chinchilla parametre başına yaklaşık 20 token'la eğitilmişti; 36 trilyon token gören 0,6 milyarlık Qwen3'te bu oran 60.000. Ölçüm en çok 220 milyon parametreli modellerle, 1.000 dolayındaki orana kadar ve yalnız kayba bakarak yapıldı; ötesi yazarların öngörüsü.

## Kuantizasyonun disiplini

**Kendi görevinde ölç.** Yayımlanmış bir perplexity farkı senin işinde ne kaybettiğini söylemez, çünkü kayıp göreve ve dile göre değişir. 8 milyarlık çok dilli Aya modelinde 4 bit, bir okuduğunu anlama sınavındaki Türkçe başarıyı yüzde 58,1'den 50,1'e, İngilizceyi 77,0'dan 73,8'e indirdi. 8 bitte Türkçe hiç düşmedi.

Kendi Türkçe istemlerinden ellisini iki sürüme de rastgelelik kapalıyken ver. Doğru sayısını karşılaştırmakla yetinme; değişen cevapları say ve oku. Aynı koşuda belleği ve token başına süreyi ayrı ayrı yaz. Değişen cevaplar işini bozuyorsa 8 bite dön ya da kuantizasyona duyarlı eğitilmiş bir sürüm ara.

## Kaynakça

- Frantar, E., Ashkboos, S., Hoefler, T. & Alistarh, D. (2023). *OPTQ: Accurate Quantization for Generative Pre-trained Transformers* (ön baskı adı: *GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers*). ICLR 2023. [Bağlantı](https://arxiv.org/abs/2210.17323)
- Dettmers, T. & Zettlemoyer, L. (2023). *The case for 4-bit precision: k-bit Inference Scaling Laws*. ICML 2023, PMLR 202, s. 7750–7774. [Bağlantı](https://proceedings.mlr.press/v202/dettmers23a.html)
- Dettmers, T., Lewis, M., Belkada, Y. & Zettlemoyer, L. (2022). *LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale*. NeurIPS 2022 (bildiri sayfasındaki başlık *GPT3.int8(): 8-bit Matrix Multiplication for Transformers at Scale*). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/c3ba4962c05c49636d4c6206a97e9c8a-Abstract-Conference.html)
- Shao, W. ve ark. (2024). *OmniQuant: Omnidirectionally Calibrated Quantization for Large Language Models*. ICLR 2024 (Llama 2'nin satır ve 128'lik blok ölçeğiyle ölçümü, Tablo 1). [Bağlantı](https://arxiv.org/abs/2308.13137)
- Lin, J., Tang, J., Tang, H., Yang, S., Chen, W.-M., Wang, W.-C., Xiao, G., Dang, X., Gan, C. & Han, S. (2024). *AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration*. MLSys 2024. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2024/hash/42a452cbafa9dd64e9ba4aa95cc1ef21-Abstract-Conference.html)
- Tseng, A., Chee, J., Sun, Q., Kuleshov, V. & De Sa, C. (2024). *QuIP#: Even Better LLM Quantization with Hadamard Incoherence and Lattice Codebooks*. ICML 2024. [Bağlantı](https://arxiv.org/abs/2402.04396)
- Allen-Zhu, Z. & Li, Y. (2025). *Physics of Language Models: Part 3.3, Knowledge Capacity Scaling Laws*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2404.05405)
- Dutta, A., Krishnan, S., Kwatra, N. & Ramjee, R. (2024). *Accuracy is Not All You Need*. NeurIPS 2024. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/e0e956681b04ac126679e8c7dd706b2e-Abstract-Conference.html)
- Moonshot AI (2025). *Kimi-K2-Thinking* model kartı. [Bağlantı](https://huggingface.co/moonshotai/Kimi-K2-Thinking)
- NVIDIA (2025). *DeepSeek-R1-0528-FP4* model kartı. [Bağlantı](https://huggingface.co/nvidia/DeepSeek-R1-0528-FP4)
- Xiao, G., Lin, J., Seznec, M., Wu, H., Demouth, J. & Han, S. (2023). *SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models*. ICML 2023, PMLR 202. [Bağlantı](https://proceedings.mlr.press/v202/xiao23c.html)
- NVIDIA (2025). *Introducing NVFP4 for Efficient and Accurate Low-Precision Inference*. [Bağlantı](https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/)
- Liu, Z., Yuan, J., Jin, H., Zhong, S., Xu, Z., Braverman, V., Chen, B. & Hu, X. (2024). *KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/liu24bz.html)
- Google (2025). *Gemma 3 QAT Models: Bringing state-of-the-Art AI to consumer GPUs*. [Bağlantı](https://developers.googleblog.com/en/gemma-3-quantized-aware-trained-state-of-the-art-ai-to-consumer-gpus/)
- Kumar, T., Ankner, Z., Spector, B. F., Bordelon, B., Muennighoff, N., Paul, M., Pehlevan, C., Ré, C. & Raghunathan, A. (2025). *Scaling Laws for Precision*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2411.04330)
- Qwen Team (2025). *Qwen3 Technical Report*. [Bağlantı](https://arxiv.org/abs/2505.09388)
- Marchisio, K. ve ark. (2024). *How Does Quantization Affect Multilingual LLMs?* Findings of EMNLP 2024. [Bağlantı](https://arxiv.org/abs/2407.03211)
