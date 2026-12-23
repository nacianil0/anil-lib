---
article_id: article_bbe0959b-8e31-451f-9c73-32b50dcc254f
title: "Transformer: Modern Dil Modellerinin Mimarisi"
slug: transformer-modern-dil-modellerinin-mimarisi
category: models-and-training
level: beginner
reading_order: 7
summary: "Dikkat tek başına bir dil modeli etmez. Transformer onu birkaç parçayla üst üste konabilen bir bloğa çevirir; o parçaların neden gerektiğini, kelime sırasının modele nereden geldiğini ve eğitimin neden paralel yürüyebildiğini adım adım kurar."
tags:
  - transformer
  - transformer-blogu
  - cok-basli-dikkat
  - pozisyon-kodlama
  - paralellik
content_hash: sha256:31c23484e135984766591ee138bc4aa29406c2473e844d3f7947a9be7b3d4303
classification_version: 1
classification_batch: 1
revised_at: "2026-12-23"
revision_note: "Üç yanlış düzeldi: öz-dikkat kısa dizide daha çok iş yapmaz; blokta ikinci alt-katman, dikkat yalnız ortalama aldığı için gerekir; çeviri kolunu ayıran yalnız maske değildir."
---
## Aynı bloğu üst üste koymak

6\. makalede kurduğumuz dikkat katmanı "yüz"ün vektörünü yanındaki "lira"ya bakarak yeniden yazıyordu. Aynı katman "yüz lira" ile "lira yüz"ü ayırt edemez, cümledeki bütün ilişkileri de tek bir ağırlık kümesiyle tartmak zorundadır. Üçüncü bir eksiği daha var: komşulardan getirdiği değerlerin ortalamasını alır ve orada durur.

Böyle bir işlem, üst üste konabilen ve büyük ölçekte eğitilebilen bir mimariye nasıl dönüşür? 5\. makalede adını anıp bıraktığımız Transformer, bu üç eksiği kapatan düzendir.

## "Dikkat yeterlidir" iddiası

Ashish Vaswani ve yedi arkadaşının 2017'de yayımladığı çalışmanın başlığı bir iddia taşır: *Attention Is All You Need*, yani dikkat yeter. Dikkat o sırada yeni değildi; 6\. makalede gördüğün gibi yinelemeli ağların yanına eklenmişti. Yeni olan, token'lar arasında bilgi taşıyan tek yol olarak onu bırakmaktı. Yazarlar yinelemeli katmanları çıkardılar. Dönemin öbür seçeneği olan evrişimli (convolutional) katmanları, yani yalnız yakın komşulara bakan küçük bir pencereyi dizi boyunca kaydıran katmanları da kullanmadılar. Başlığın söylemediği şu: her token'ı kendi başına işleyen sıradan ileri beslemeli katmanlar yerinde kaldı ve birazdan sayacağımız gibi dikkatten daha çok parametre taşıyorlar.

İddia çeviride sınandı. WMT 2014 İngilizce–Almanca test kümesinde taban model 27,3 BLEU aldı; o güne kadarki en iyi sonuç, birden çok modelin birleştirildiği bir topluluğun 26,36'sıydı. Büyük model 28,4'e çıktı. Üstünlük her dilde aynı değildi: İngilizce–Fransızcada taban model 38,1'de kaldı ve listedeki bütün rakiplerinin gerisindeydi.

Daha büyük fark eğitimin bedelindeydi. Taban model tek bir makinede, sekiz grafik işlemcisiyle, on iki saatte eğitildi; büyük model üç buçuk günde. Google'ın o dönemki çeviri sistemi taban modelinkinin yaklaşık yedi katı hesapla eğitilmişti ve 24,6 BLEU alıyordu. Süreler ölçülmüş, hesap miktarı ise kestirilmiştir: yazarlar süreyi, işlemci sayısını ve işlemci başına tahmini kapasiteyi çarpmışlar. Mertebesi güvenilir, ondalıkları değil.

## Bloğun anatomisi

Transformer'ın tekrarlanan yapı taşına blok diyoruz ve bir blok iki alt-katmandan oluşur. Birincisi çok başlı dikkat: 6\. makalede kurduğumuz tartım işleminin çoğaltılmış hâli. İkincisi ileri beslemeli katman (feed-forward layer): her token'ın vektörünü geniş bir ara boyuta açan, orada bir aktivasyondan geçiren ve tekrar eski boyuta indiren küçük bir ağ. Kritik ayrıntı, bu ikinci alt-katmanın her konuma ayrı ayrı ve aynı biçimde uygulanmasıdır; komşulara hiç bakmaz, yalnızca dikkatin getirdiği bilgiyi işler.

Her alt-katmanın etrafında iki önlem var. Alt-katmanın çıktısı girdisinin yerine geçmez, girdisinin üstüne eklenir; buna artık bağlantı (residual connection) denir. Ardından toplam, katman normalleştirmeden (layer normalization) geçer ve vektörün sayıları ortak bir ölçeğe çekilir. Şekil 1'deki 2017 sırası şudur: dikkat, ekleme, normalleştirme, ileri beslemeli katman, ekleme, normalleştirme. Sonraki modellerin çoğu normalleştirmeyi alt-katmanın önüne aldı; bloğun iki alt-katmanlı düzeni aynı kaldı.

![Yukarıdan aşağıya bir akış: girdi vektörü, çok başlı dikkat, toplama, katman normalleştirme, ileri beslemeli katman, toplama, katman normalleştirme, blok çıktısı. Dikkatin yanında 512, ileri beslemeli katmanın yanında 512, 2.048, 512 yazar. "Artık bağlantı" etiketli iki kesikli ok, alt-katmana girmeden ayrılan vektörü alt-katmanın çevresinden dolaştırıp toplamaya sokar. Çıktı bir sonraki bloğa gider. Köşede "2017'deki sıra" notu var.](assets/transformer-blogu.svg "Şekil 1 — Bir Transformer bloğunun içi")

Dikkatin yanına ikinci bir alt-katman konmasının nedeni, dikkatin yalnız ortalama almasıdır. Ağırlıkları softmax ürettiği için "kime ne kadar bakayım" kararı doğrusal değildir; ama getirilen içerik sadece ortalanır. İki komşunun değeri 1 ve 3 ise, ağırlıklar ne çıkarsa çıksın sonuç 1 ile 3 arasında kalır. Bunun bedeli en açık, soldan sağa yazan bir modelin ilk token'ında görünür. O token yalnız kendine bakabilir, ağırlığı hep 1'dir ve dikkat onun için düz bir çarpma-toplamaya iner. Blokta başka bir şey olmasaydı, 3\. makalede aktivasyonsuz katmanların başına gelen burada da olurdu: normalleştirmeyi saymazsak bütün yığın o token için tek bir doğrusal dönüşüme sadeleşirdi. İleri beslemeli katmanın aktivasyonu bunu engeller ve her konumda, getirilen bilgi üzerinde yeni bir hesap yapar.

Aynı bloğu üst üste koymanın ne kazandırdığını "Yüz lira verdim." cümlesinde görebilirsin. İlk blokta "lira" solundaki "yüz"ü okur ve vektörü yüz liralık bir miktarı taşımaya başlar. İkinci blokta "verdim" yalnız "lira"ya bakarak miktarı da almış olur, çünkü okuduğu vektör ham kelimeninki değil, bağlamını almış olandır. Tek blokta "verdim" iki ham kelimeyi ayrı ayrı görürdü; ikisinin tek bir miktar olduğu bilgisi henüz hiçbir vektörde yazmazdı. Eğitilmiş bir modelde iş bölümü bu kadar temiz çıkmayabilir, ama onu mümkün kılan budur: her blok, bir öncekinin yazdığı temsili okur. Bloklar aynı kalıptan çıkar; her tekrar kendi parametre kümesini taşıdığı için farklı bir iş öğrenebilir.

Özgün model bir çeviri sistemidir ve bu bloklardan iki yığın kurar. Kodlayıcı (encoder) kaynak cümleyi okur ve altı özdeş katmandan, yani altı bloktan oluşur. Kod çözücü (decoder) o okumaya bakarak hedef cümleyi kelime kelime yazar; o da altı katmandır, ama her katmanında fazladan bir dikkat alt-katmanı bulunur. Buna çapraz dikkat (cross-attention) denir: sorgu yazılmakta olan cümleden, anahtar ve değer okunmuş cümleden gelir.

Taban modelde vektör boyu 512, ileri beslemeli katmanın iç boyutu 2.048. 6\. makaledeki sorgu dönüşümü bir ağırlık tablosudur: 512 sayı girer, 512 sayı çıkar ve her girişle her çıkış arasında bir ağırlık durur. Böyle bir tabloya matris denir. Bir dikkat alt-katmanında dört kare matris vardır: sorgu, anahtar ve değer için birer tane, bir de dikkatin sonucunu son kez dönüştüren. Sembolle 4 × 512 × 512, sayıyla 4 × 262.144 = 1.048.576. İleri beslemeli alt-katman ise iki dikdörtgen matristir, 512 × 2.048 ve 2.048 × 512; yani 1.048.576 + 1.048.576 = 2.097.152. İç boyut vektör boyunun dört katı seçildiği için, sapma terimlerini iki tarafta da saymazsak oran tam olarak iki çıkıyor: bloğun işleyen yarısı, bakan yarısının iki katı parametre taşır.

Yığının sonunda bir adım daha var. Son blok her konum için yine 512 sayılık bir vektör üretir; 5\. makaledeki hedef ise sözlükteki her token için bir olasılıktı. Vaswani ve arkadaşları bu adımı girişteki embedding tablosuyla atar: vektör, tablonun yaklaşık 37.000 satırının her biriyle nokta çarpımına girer ve hangi satırla daha çok aynı yöne bakıyorsa o token'ın skoru yüksek olur. Girişte token'ı vektöre çeviren tablo, çıkışta vektörü token skorlarına çevirir. Bu ham skorlara logit denir. Softmax'tan geçtiklerinde toplamı bir olan bir dağılım çıkar, yani 5\. makalede tanımladığımız sonraki token dağılımı. Aynı işlem, başka yer: softmax dikkatin içinde bir konumun öbür konumlara verdiği ağırlıkları üretiyordu, burada sözlüğün tamamı üzerinde bir olasılık dağılımı üretiyor.

Kodlayıcının altı katmanında birer, kod çözücünün altı katmanında ikişer dikkat bulunduğu için toplam 18 dikkat alt-katmanı eder. İleri beslemeli alt-katman her katmanda bir tanedir, toplam 12. Ortak kullanılan embedding tablosu bir kez sayılır.

| Parça | Adet | Parametre |
|---|---|---|
| Dikkat alt-katmanı | 18 | 18.874.368 |
| İleri beslemeli alt-katman | 12 | 25.165.824 |
| Paylaşılan embedding tablosu | 1 | 18.944.000 |
| Toplam | | 62.984.192 |

Kâğıt üstünde yaklaşık 63 milyon çıkıyor, makalenin bildirdiği sayı ise 65 milyon. Saymadığımız sapma ve normalleştirme parametreleri bu farkın yalnız yüz bin kadarını açıklıyor; kalan iki milyona yakın parametrenin nereden geldiğini kaynak yazmıyor.

Bizi ilgilendiren, oran. İki alt-katman türünün toplamının yüzde 57'si ileri beslemeli tarafta duruyor; pay üçte ikiye çıkmıyor, çünkü kod çözücünün her katmanında iki dikkat var. Tek dikkatli bir blokta üçte ikidir. "Transformer eşittir dikkat" denklemi burada çatlar: dikkat bilgiyi taşır, bu iki tür içinde parametrelerin çoğunluğu ise onu işleyen taraftadır. Embedding tablosunu da sayınca ileri beslemeli katmanlar toplamın yüzde 40'ını, dikkat yüzde 30'unu tutar.

### İleri okuma notu: yığını eğitilebilir kılan iki önlem

Artık bağlantı fikri görüntü tanımadan geliyor. Kaiming He, Xiangyu Zhang, Shaoqing Ren ve Jian Sun 2016'da tuhaf bir gözlemi adlandırdı: katman ekledikçe ağ bir noktadan sonra kötüleşiyordu. Sebep ezber değildi, çünkü eğitim hatası da yükseliyordu. Buna bozulma dediler. Oysa derin ağ, fazladan katmanlarını girdiyi aynen geçirecek biçimde ayarlayıp sığ ağ kadar iyi olabilirdi; eğitim o çözümü bulamıyordu. Yazarlar sönen gradyanları da olası görmüyordu, yani karşımızda 3\. makaledeki sorunun akrabası var ama aynısı yok.

Çareleri, alt-katmanın çıktısını girdinin üstüne eklemek oldu. Böylece alt-katman temsili baştan üretmez, mevcut temsile eklenecek farkı öğrenir. İşe yarar bir katkısı yoksa sıfır üretmesi yeter, girdi dokunulmadan geçer. Toplama olmasaydı aynı katman, hiçbir şeyi bozmamak için bile girdisini kopyalamayı öğrenmek zorunda kalırdı. Yazarlar bu açıklamayı varsayım olarak sunar; ölçtükleri, toplamalı derin ağların sığ olanları geçtiğidir.

Transformer'da artık bağlantının bir işi daha var. Yihe Dong ve arkadaşları 2021'de, yalnız dikkatten kurulu bir yığında katman arttıkça bütün token'ların vektörlerinin birbirine yaklaştığını gösterdi. Her katman ortalama aldığı için farklar her adımda biraz daha silinir. Artık bağlantı girdiyi sonuca yeniden kattığı için her token kendinden bir parçayı bir sonraki katmana taşır; aynı çalışmada benzeşmeyi asıl önleyen de bu bağlantı çıktı.

Toplamanın bir yan etkisi, sayıların büyümesidir. Altı blokta on iki ekleme yapılır; her katkı bağımsız ve girdiyle aynı ölçekte olsaydı vektördeki tipik sayı √13, yani yaklaşık 3,6 katına çıkardı. Skor iki vektörün nokta çarpımı olduğundan, ikisi de 3,6 kat büyürse skor on üç kat büyür. 6\. makalede büyük skorların softmax'ı tek token'a kilitlediğini görmüştün. Katman normalleştirme bunu her alt-katmanda keser: bir vektörün kendi içindeki sayıların ortalamasını sıfıra, yayılımını bire çeker ve bunu yaparken başka token'lara ya da başka örneklere bakmaz. Ardından öğrenilen bir çarpan ve bir kayma uygulanır, yani model gerekirse ölçeği kendisi seçer. İşlemi Jimmy Lei Ba, Jamie Ryan Kiros ve Geoffrey Hinton 2016'da, hakem sürecinden geçmemiş bir ön baskıda tanımladı.

Yeri sonradan değişti. Vaswani ve arkadaşları normalleştirmeyi toplamadan sonra uyguluyordu; Alec Radford ve arkadaşlarının 2019 tarihli GPT-2 raporu onu her alt-bloğun girdisine taşıdığını yazar. Bu yerleşimde girdiden çıktıya uzanan toplama yolunun üstünde hiçbir işlem kalmaz. Ruibin Xiong ve arkadaşları 2020'de, eğitimin başında gradyanların bu yerleşimde ölçülü kaldığını gösterdi.

## Sekiz ayrı bakış

Tek ağırlık kümesi tek ortalama üretir ve ortalama, kimin ne söylediğini saklamaz. Bir token'ın bakması gereken iki komşunun değerleri (2 ; 0) ve (0 ; 2) olsun; ikisine eşit bakınca (1 ; 1) gelir. Komşuların ikisi de (1 ; 1) taşısaydı sonuç yine (1 ; 1) olurdu. "Verdim" hem kimin verdiğini hem neyin verildiğini arıyorsa, tek tartım iki cevabı birbirine karıştırır.

Çare, tartımı birkaç kez ayrı yapmaktır; bu ayrı tartımların her birine dikkat başı (attention head) denir. Aynı ağırlıklarla çalışan sekiz kopya sekiz kez aynı sonucu verirdi. Bu yüzden her başın kendi sorgusu, kendi anahtarı ve kendi değeri vardır: 512 sayılık vektörü, kendi öğrendiği üç matrisle 64'er sayıya indirir ve tartımını orada yapar. Matrisler eğitime rastgele ve birbirinden farklı başladığı için her baş ayrı bir ilişki türüne yoğunlaşabilir; hangisinin neye bakacağını kimse elle atamaz. Sekiz sonuç toplanmaz, yan yana konur (8 × 64 = 512), böylece hangi cevabın hangi baştan geldiği kaybolmaz. Dördüncü matris bu listeyi tek bir vektörde birleştirir.

Sekiz baş, sekiz kat hesap demek değil. Her başın çalıştığı boyut 512 / 8 = 64'e iner; 512 × 64'lük sekiz sorgu matrisi birlikte yine 512 × 512 ağırlık eder. Az önce saydığımız kare matris, sekiz başın matrislerinin yan yana hâlidir. Yazarların kendi ifadesiyle toplam hesap maliyeti de tam boyutlu tek başlı dikkatinkine benzer kalır.

Yazarlar baş sayısını değiştirip doğrulama kümesindeki çeviri kalitesini raporlar: tek başla 24,9, dört başla 25,5, sekiz başla 25,8, on altı başla 25,8, otuz iki başla 25,4. Bu beş sayı doğrulama kümesine aittir ve yukarıdaki 27,3 ile aynı cetvelde değildir; yalnızca kendi aralarında karşılaştırılabilirler. Tek baş belirgin biçimde geride. Otuz iki baş da geriliyor ve en olası nedeni başların daralması: toplam hesap sabit tutulduğu için her başa 512 / 32 = 16 sayı kalır. Aynı tabloda, baş sayısına dokunmadan yalnız sorgu ve anahtarı 16 sayıya indirmek de skoru 25,1'e düşürüyor.

2017'nin çeviri modelinde 18 dikkat alt-katmanı × 8 baş = 144 baş vardır. Bir katmanın sekiz başı birbirini beklemeden hesaplanır; katmanlar ise sırayla çalışır, çünkü her katman bir öncekinin çıktısını girdi alır.

## Sıranın nereden geldiği

Maskesiz bir dikkat katmanında cümledeki kelimelerin yerini değiştirdiğinde her token'ın çıktısı aynı kalır, yalnız dizideki yeri değişir. Sebebi aritmetik: dikkatin çıktısı bir toplamdır ve toplamın terimlerini karıştırmak toplamı değiştirmez. Bunun biçimsel adı permütasyona eşdeğerliktir (permutation equivariance); Juho Lee ve arkadaşlarının 2019'daki çalışması, maskesiz dikkat bloklarının bu özelliği taşıdığını açıkça yazar. 6\. makaledeki maske sırayı kısmen ele verir, çünkü her token kendinden önceki kadar komşu görür. Adi Haviv ve arkadaşları 2022'de, konum bilgisi hiç verilmeyen maskeli dil modellerinin rekabetçi kaldığını, maskesiz olanların ise öğrenemediğini ölçtü. Çeviri modelinin kodlayıcısında maske yoktur. Vaswani ve arkadaşları gerekçeyi buradan kurar: model tekrarlama ve evrişim içermediğine göre, konum bilgisi ayrıca enjekte edilmelidir.

Çözüm, sırayı girdiye eklemektir. Her konum için, embedding ile aynı boyda sabit bir sayı listesi üretilir ve bu liste, o konumdaki token'ın embedding'ine sayı sayı eklenir; buna pozisyon kodlaması (positional encoding) denir. Akla ilk gelen liste konum numarasının kendisidir, ama 500. konumda eklenen 500, embedding'in küçük sayılarını ezer. Numarayı cümlenin uzunluğuna bölmek de tutmaz: iki komşu arasındaki fark 10 token'lık cümlede 0,1, 1.000 token'lıkta 0,001 olur. Hep küçük kalan ve bir adımı her cümlede aynı anlama gelen bir işaret gerekiyor.

Çember üzerinde dönen bir nokta ikisini de sağlar. Noktanın yeri iki sayıyla yazılır, açısının sinüsü ve kosinüsüyle. İkisi de −1 ile 1 arasında kalır ve her yeni konumda nokta aynı açı kadar ilerler; "bir geri" 5. konumda da 500. konumda da aynı harekettir. Tek çember bir turdan sonra başa döneceği için gitgide yavaşlayan birçok çember yan yana kullanılır. Sembolle: çift numaralı boyutlara sin(pos / 10000^(2i/d)), tek numaralı boyutlara cos(pos / 10000^(2i/d)) yazılır; burada pos konum numarası, i boyut çiftinin sırası, d ise vektör boyudur, açılar da derece değil radyandır. Dört boyutlu bir oyuncak modelde ilk iki boyut sin(pos) ile cos(pos), son iki boyut sin(pos/100) ile cos(pos/100) olur.

| Konum | Boyut 0 | Boyut 1 | Boyut 2 | Boyut 3 |
|---|---|---|---|---|
| 0 | 0,000 | 1,000 | 0,000 | 1,000 |
| 1 | 0,841 | 0,540 | 0,010 | 1,000 |
| 2 | 0,909 | −0,416 | 0,020 | 1,000 |
| 3 | 0,141 | −0,990 | 0,030 | 1,000 |

Baştaki çifte bu tabloyla dönelim. "Yüz"ün vektörü (1 ; 1), "lira"nınki (0 ; 2) olsun ve ilk iki boyutu ekleyelim. "Yüz lira" dizilişinde "yüz" 0. konumdadır ve (1,000 ; 2,000) olur, "lira" ise (0,841 ; 2,540). "Lira yüz"de "lira" (0,000 ; 3,000), "yüz" (1,841 ; 1,540) olarak girer. Vektörlerin değişmesi tek başına yetmez: bunları eşit ağırlıkla toplasaydık iki diziliş yine aynı sonucu, (1,841 ; 4,540) verirdi.

Farkı ağırlıklar yaratır, çünkü skorlar da artık konumu taşıyan vektörlerden hesaplanır. Hesabı kısa tutmak için her vektör kendi sorgusu, anahtarı ve değeri olsun, maske de bulunmasın; skorları 6\. makaledeki gibi boyutun kareköküne, burada √2'ye bölüp softmax'tan geçirelim. Konum eklenmeden önce "yüz" iki dizilişte de kendine ve "lira"ya eşit ağırlık verir, çıktısı (0,500 ; 1,500) olur. Konum eklenince "yüz lira"da kendine 0,343, "lira"ya 0,657 verir ve çıktısı (0,896 ; 2,355) çıkar. "Lira yüz"de ağırlıkları 0,692 ve 0,308, çıktısı (1,274 ; 1,990) olur.

Tablodaki ritim farkı saat kollarına benziyor: ilk iki boyut konum değiştikçe hızla dönüyor, son iki boyut neredeyse kıpırdamıyor. Saniye kolu hızlı, saat kolu yavaş, ikisi birlikte tek bir anı belirtiyor. Saat on ikiden sonra yeniden bire döner; gerçek taban modelde ise en yavaş çiftin bir turu altmış bin konum kadar sürer (buna dalga boyu denir) ve modelin eğitildiği çeviri cümleleri bunun çok altındaydı. Benzetme bir yerde daha aksar: saati okumayı bilen her saati okur, oysa model eğitimde görmediği bir konumun kodunu okumayı öğrenmiş olmaz.

Sinüzoidal kodlamanın, öğrenilen alternatifinden daha iyi olduğu için seçildiği sık anlatılır. Birincil kaynak buna izin vermiyor. Vaswani ve arkadaşları iki sürümü karşılaştırıp neredeyse özdeş sonuç aldıklarını yazar, doğrulama kümesinde 25,8'e karşı 25,7. Sinüzoidali, eğitimde görülenden uzun dizilere geçebilir umuduyla seçmişlerdi. Umut sonradan sınandı ve tutmadı: Ofir Press ve arkadaşlarının 2022'deki ölçümünde bu kodlamayla eğitilen bir model, eğitildiği uzunluğun birkaç düzine token ötesinde bozulmaya başlıyor. Alec Radford ve arkadaşlarının 2018 tarihli GPT'si gibi öğrenilen bir konum tablosu kullanan modellerde ise görülmemiş konumun satırı bile yoktur.

Aralık 2026 itibarıyla, yalnız dikkat kullanan büyük modellerde alışılmış yol üçüncüsü: Jianlin Su ve arkadaşlarının 2021'de ön baskı olarak çıkan, 2024'te Neurocomputing dergisinde yayımlanan döndürmeli kodlaması. Burada konum vektöre eklenmez; sorgu ve anahtar, bulundukları konuma bağlı bir açıyla döndürülür. Açı konumla orantılı olduğundan, bir çifti 100 konum ileri taşımak ikisini de aynı açı kadar daha döndürür. İki vektörü aynı açıyla döndürmek ise nokta çarpımlarını değiştirmez. Bu yüzden kelimeler aynı kaldıkça 5. ile 3. konum, 105. ile 103. konumla aynı skoru verir: skora konumların kendisi değil, aralarındaki fark girer. Dikkati başka tür katmanlarla karıştıran yeni modellerin bir kısmı ise dikkat katmanlarına hiç açık konum bilgisi vermiyor. Döndürmenin uzun metinde nerede zorlandığı 25\. makalenin konusu.

## Herkes aynı anda masada

Yinelemeli bir katman telefon zinciri gibi çalışır: mesaj sırayla aktarılır ve herkes kendinden önceki kişiyi beklemek zorundadır. Öz-dikkat ise bir toplantı masasıdır, herkes aynı anda odadadır ve herkes herkesi tek seferde duyar. Masa benzetmesi bir yerde aksar: gerçek toplantıda insanlar yine sırayla konuşur ve herkesin herkesi duyması bedavaymış gibi görünür, oysa n kişilik masada n çarpı n konuşma çifti hesaplanır ve masa büyüdükçe maliyet karesiyle artar. Beklemenin kalkmasının nedeni, neyin okunduğudur. Yinelemeli katmanda bir konum, aynı katmanda bir önceki konumun sonucunu ister. Dikkatte ise bir alt katmanın zaten hazır olan çıktılarını okur; bu yüzden bütün konumların skorları tek bir işlemde hesaplanır.

Yüz token'lık bir cümlede yinelemeli katman yüz sıralı adım gerektirir, öz-dikkat bir adım; buna karşılık öz-dikkat 100 × 100 = 10.000 skor hesaplar. Dizi on katına çıkarsa yinelemeli tarafta bin sıralı adım olur, öz-dikkat tarafında hâlâ tek adım ama bir milyon skor. On kat uzunluk, yüz kat skor.

Karesel büyüme, öz-dikkatin her zaman daha çok iş yaptığı anlamına gelmez. Vaswani ve arkadaşlarının kaba ölçüsünde yinelemeli katman token başına 512 × 512 çarpma yapar, öz-dikkat ise skor başına 512. Bu ölçüyle iki uzunluğu hesaplayınca sıra değişiyor:

| Dizi | Yinelemeli katman | Öz-dikkat |
|---|---|---|
| 100 token | 100 sıralı adım, 26 milyon çarpma | 1 sıralı adım, 5 milyon çarpma |
| 1.000 token | 1.000 sıralı adım, 262 milyon çarpma | 1 sıralı adım, 512 milyon çarpma |

Dizi vektör boyundan, burada 512'den kısayken öz-dikkat daha az çarpma yapar; uzadıkça durum tersine döner. Bir cümle boyundaki dizide on bin skor grafik işlemcisinde aynı anda hesaplanabilir ve süreyi işlem sayısı değil, birbirini beklemek zorunda olan adımlar belirler. Çok uzun dizide ise karesel büyüyen skorlar hesabı da belleği de doldurur, darboğaz oraya geçer. Şekil 2 iki düzeni beş token'da gösteriyor.

![İki panel. Solda "Yinelemeli katman": t1'den t5'e beş kutu oklarla zincir gibi bağlı, üstlerinde 1'den 5'e adım numarası; altta "5 sıralı adım, her token bir öncekini bekler". Sağda "Öz-dikkat": aynı beş kutunun her çifti bir yayla bağlı; altta "1 sıralı adım, 5 × 5 = 25 skor, hepsi aynı anda" ve "10 çift × 2 yön + 5 kendine bakış". En altta: "Sağda bekleyen adım yok; skor sayısı diziyle karesel büyür".](assets/sirali-vs-paralel.svg "Şekil 2 — Sıralı bağımlılık ve paralel hesap")

> **Kendini yokla:** Transformer bütün konumları aynı anda işleyebiliyor. Bu paralellik neyi ucuzlattı, neyi ucuzlatmadı?

Eğitimi kısalttı. Eğitimde metin baştan bellidir: yüz token'lık bir parçada her konumun sıradaki token'ı bilinir, bu yüzden yüz tahmin tek geçişte yapılır. 6\. makaledeki maske her konumu kendinden sonrasına kapattığı için hiçbiri kendi cevabını göremez. Bekleyen adım kalmayınca donanım çok daha iyi doldurulur ve aynı eğitim daha kısa sürer; yapılan işlem azalmak zorunda değildir.

Metin üretimini ucuzlatmadı: üretim hâlâ token token ilerler, çünkü bir sonraki adımın girdisi az önce üretilen token'dır. Yüz token'lık bir cevap, yüz ayrı çalıştırma ister.

Ölçek çağının teknik önkoşulu birincisiydi: eğitim, tek bir dizinin içinde bile paralelleşebiliyordu.

## Üç kol: kim nereye bakabilir

Sonraki yıllarda mimari üç kola ayrıldı. İlk ikisi aynı bloğu kullanır; onları ayıran, hangi konumun hangi konumlara bakabildiğidir. Bir dikkat katmanında bu izni dikkat maskesi verir. Üçüncü kol iki yığını birlikte tutar.

Jacob Devlin ve arkadaşlarının 2019'da tanıttığı BERT yalnızca kodlayıcı tarafını kullanır; dikkat maskesi yoktur ve her token cümlenin tamamını görür. Böyle bir modele cümledeki bir sonraki token'ı sormak anlamsızdır, cevap zaten önündedir. Bu yüzden hedefi başkadır: token'ların yüzde 15'i seçilir, çoğunun yerine bir yer tutucu konur ve model asıllarını tahmin eder. Buna da maskeleme denir, ama girdiye uygulanır, dikkate değil. BERT 5\. makalenin tanımladığı anlamda bir dil modeli değildir ve soldan sağa metin yazmak için eğitilmemiştir.

Alec Radford ve arkadaşlarının 2018'de tanıttığı GPT yalnızca kod çözücü tarafını kullanır. Okunacak ayrı bir kaynak olmadığı için çapraz dikkat düşer, blokta tek bir dikkat kalır. Maskesi 6\. makalede kurduğumuz kuraldır: her token yalnızca kendisine ve kendinden öncekilere bakabilir. Buna nedensel maske (causal mask) denir; somut biçimi bir kare tablodur. Satırlar sorgu konumları, sütunlar anahtar konumlarıdır ve izin verilen hücreler, köşegen de içinde, tam olarak alt üçgeni doldurur.

Üçüncü kol 2017'nin çeviri modelinin düzenidir: maskesiz bir yığın okur, nedensel maskeli bir yığın yazar, ikincisi birincisine çapraz dikkatle bakar. İlk iki kol arasında mimari olarak yalnız maske değişir; eğitim hedefi de ona göre seçilir. Üçüncüye maske değiştirerek ulaşılmaz; ikinci bir yığın ve çapraz dikkatin kendi ağırlıkları gerekir. Şekil 3 üç kolu yan yana koyuyor.

![Beşe beş ızgaralar; satır sorgu, sütun anahtar konumu, dolu hücre "bakabilir", boş hücre "bakamaz" demek. "Kodlayıcı-yalnız, BERT 2019": bütün hücreler dolu, "Maske yok". "Kod çözücü-yalnız, GPT 2018": köşegen ve altı dolu, "Nedensel maske". "Kodlayıcı-kod çözücü, Transformer 2017": bir tam dolu ve bir alt üçgen ızgara, birincisinden ikincisine "Çapraz dikkat" oku. Altta: "İlk iki kolda blok aynı; ayıran, hangi konumun nereye bakabildiği" ve "Sağdaki kolda iki yığın ve çapraz dikkat var".](assets/dikkat-maskesi-kollari.svg "Şekil 3 — Üç mimari kol ve dikkat maskesi")

Üç kolu üç okur gibi düşünebilirsin: biri metnin tamamı önünde durup boşluk doldurur, biri sayfayı kartla kapatıp yalnızca okuduğu yere kadarını görür ve sıradaki kelimeyi tahmin eder, üçüncüsü aslında iki kişidir — biri kaynağı okur, öbürü ona bakarak hedefi yazar. Kart kaldırılabilir bir nesnedir ve "şimdilik bakma" demek gibi durur; maske ise mimarinin sabit bir parçasıdır, eğitimde de, hazır bir metnin bütün konumları tek seferde işlenirken de aynı biçimde uygulanır. İşlevsiz kaldığı tek yer, tek tek üretilen yeni token'dır; onun zaten bir "sonrası" yoktur.

Mimarisi açıklanmış büyük dil modellerinin neredeyse tamamı kod çözücü kolundan geliyor. Bu kolun her koşulda daha iyi olduğu sonucu çıkmaz. Thomas Wang ve arkadaşları 2022'de mimarileri yaklaşık aynı hesap bütçesiyle karşılaştırdı ve cevap koşullu çıktı. Yalnızca ham metinle yapılan ilk eğitim aşamasından sonra, hiç örnek görmeden yeni görevlere en iyi genelleyen modeller sonraki token hedefiyle eğitilmiş nedensel kod çözücülerdi. Modele çok sayıda görevi öğreten ikinci bir aşama eklendiğinde (12\. makalenin konusu) girdisinin tamamını gören ve boşluk doldurarak eğitilmiş modeller öne geçti.

Yaygınlığın nedenini bu deney ölçmüyor. Aynı çalışmanın saydığı iki özellik akla yatkın bir açıklama verir, ama bu bizim çıkarımımız. Birincisi, sıradaki token'ı tahmin ederek eğitilen kod çözücü, ek bir düzenek olmadan aynı işi yineleyerek metin yazar. İkincisi, aynı hesap bütçesinde kodlayıcı-kod çözücü bellekte yaklaşık iki kat yer tutar.

## Aynı iskelet, yedi yıl sonra

2017'nin modeliyle sonrakiler arasında ilk göze çarpan fark boydur.

| Model | Yıl | Parametre |
|---|---|---|
| Transformer (taban) | 2017 | 65 milyon |
| Transformer (büyük) | 2017 | 213 milyon |
| BERT (büyük sürüm) | 2019 | 340 milyon |
| GPT-2 (dört sürüm) | 2019 | 124 / 355 / 774 milyon ve 1,5 milyar |
| GPT-3 | 2020 | 175 milyar |
| Llama 3.1 405B | 2024 | 405 milyar |

GPT-2'nin kendi raporu aynı dört modeli 117, 345, 762 ve 1.542 milyon diye verir; tablo, OpenAI'ın model kartında yayımlanan ağırlıklar için yazdığı sayıları kullanıyor.

2017'nin taban modelinden Llama 3.1 405B'ye parametre sayısı yaklaşık altı bin katına çıktı. Eğitim hesabı çok daha sert büyüdü: yayımlanan tahminlere göre 3,3 × 10¹⁸ işlemden 3,8 × 10²⁵ işleme, yani on milyon kat mertebesinde. Aradaki makas, büyüyen modelin çok daha fazla metinle de eğitilmesinden geliyor; faturanın bu iki kaleme nasıl bölündüğü 9\. makalenin konusu.

İskelet ise az değişti. Meta'nın 2024 tarihli Llama 3 raporu, modelin 2017'nin standart Transformer mimarisini kullandığını, Llama 2'ye göre kazancın öncelikle veri kalitesi ile çeşitliliğinden ve artan eğitim ölçeğinden geldiğini yazar. Değişen parçaları Llama 2 raporu sayar: normalleştirmenin yeri ile türü, ileri beslemeli katmandaki aktivasyon, pozisyon kodlaması ve büyük sürümlerde dikkatin anahtar-değer düzeni. Bunlar bloğun içinde kalan değişiklikler. İleri beslemeli katmanı uzmanlara bölen modeller 85\. makalede, dikkatin yerine başka katmanlar koyanlar 86\. makalede.

## Sihir değil, ayarlanabilir bir fonksiyon

1\. makaledeki düğmeli kutu hâlâ geçerli: Transformer da girdiyi çıktıya bağlayan, üzerinde ayarlanabilir sayılar olan bir fonksiyondur. Değişen, düğmelerin sayısı ve dizilişidir. Blokta yeni bir öğrenme yasası yok; 2\. makaledeki döngü (tahmin, kayıp, gradyan inişi) olduğu gibi çalışıyor. Bu döngü 2017'de sekiz grafik işlemcili bir makinede on iki saat sürdü; yedi yıl sonra aynı iskelet on altı bine varan grafik işlemcisinde haftalarca koştu.

Transformer bir zekâ tarifi değil, bağlamı tartıp temsili yeniden yazan bir katman yığınıdır. Yaptığını küçültmek de doğru olmaz: yinelemeyi bırakması, bir metnin bütün konumlarını eğitimde aynı anda işlemeyi mümkün kıldı. Bir kapı da açık kalsın: dikkat, dizideki uzak bağlantıları kurmanın tek yolu değil; aynı işi karesel maliyet ödemeden yapmayı deneyen mimariler var ve onları 86\. makale ele alıyor.

### Sırada ne var

Mimari hazır ve boş: bloklar dizili, ama hiçbir ağırlık henüz bir şey öğrenmedi. Bu boş mimariye trilyonlarca token verildiğinde tam olarak ne oluyor; hangi veri, ne kadar hesap, ne kadar süre?

## Kaynakça

- Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł. & Polosukhin, I. (2017). *Attention Is All You Need*. NeurIPS 2017 (arXiv:1706.03762). [Bağlantı](https://arxiv.org/abs/1706.03762)
- He, K., Zhang, X., Ren, S. & Sun, J. (2016). *Deep Residual Learning for Image Recognition*. CVPR 2016, s. 770–778. [Bağlantı](https://arxiv.org/abs/1512.03385)
- Dong, Y., Cordonnier, J.-B. & Loukas, A. (2021). *Attention Is Not All You Need: Pure Attention Loses Rank Doubly Exponentially with Depth*. ICML 2021, PMLR 139, s. 2793–2803. [Bağlantı](https://proceedings.mlr.press/v139/dong21a.html)
- Ba, J. L., Kiros, J. R. & Hinton, G. E. (2016). *Layer Normalization*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/1607.06450)
- Radford, A., Wu, J., Child, R., Luan, D., Amodei, D. & Sutskever, I. (2019). *Language Models are Unsupervised Multitask Learners*. OpenAI teknik raporu (hakemli değildir). [Bağlantı](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- Xiong, R., Yang, Y., He, D., Zheng, K., Zheng, S., Xing, C., Zhang, H., Lan, Y., Wang, L. & Liu, T.-Y. (2020). *On Layer Normalization in the Transformer Architecture*. ICML 2020, PMLR 119, s. 10524–10533. [Bağlantı](https://proceedings.mlr.press/v119/xiong20b.html)
- Lee, J., Lee, Y., Kim, J., Kosiorek, A. R., Choi, S. & Teh, Y. W. (2019). *Set Transformer: A Framework for Attention-based Permutation-Invariant Neural Networks*. ICML 2019. [Bağlantı](https://arxiv.org/abs/1810.00825)
- Haviv, A., Ram, O., Press, O., Izsak, P. & Levy, O. (2022). *Transformer Language Models without Positional Encodings Still Learn Positional Information*. Findings of EMNLP 2022. [Bağlantı](https://arxiv.org/abs/2203.16634)
- Press, O., Smith, N. A. & Lewis, M. (2022). *Train Short, Test Long: Attention with Linear Biases Enables Input Length Extrapolation*. ICLR 2022. [Bağlantı](https://arxiv.org/abs/2108.12409)
- Radford, A., Narasimhan, K., Salimans, T. & Sutskever, I. (2018). *Improving Language Understanding by Generative Pre-Training*. OpenAI teknik raporu (hakemli değildir). [Bağlantı](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- Su, J., Ahmed, M., Lu, Y., Pan, S., Bo, W. & Liu, Y. (2024). *RoFormer: Enhanced transformer with Rotary Position Embedding*. Neurocomputing, 568, 127063. [Bağlantı](https://doi.org/10.1016/j.neucom.2023.127063)
- Liu, X., He, Z. & Qiu, X. (2026). *Mechanics of Long-Context Hybrid Models Part 1.1: From Hybrid Attention to Hybrid Position*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2610.10114)
- Devlin, J., Chang, M.-W., Lee, K. & Toutanova, K. (2019). *BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding*. NAACL-HLT 2019, s. 4171–4186. [Bağlantı](https://aclanthology.org/N19-1423/)
- Wang, T., Roberts, A., Hesslow, D., Le Scao, T., Chung, H. W., Beltagy, I., Launay, J. & Raffel, C. (2022). *What Language Model Architecture and Pretraining Objective Works Best for Zero-Shot Generalization?*. ICML 2022, PMLR 162, s. 22964–22984. [Bağlantı](https://proceedings.mlr.press/v162/wang22u.html)
- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- OpenAI (2019). *GPT-2 model kartı*. GitHub (hakemli değildir). [Bağlantı](https://github.com/openai/gpt-2/blob/master/model_card.md)
- Touvron, H. ve ark. (2023). *Llama 2: Open Foundation and Fine-Tuned Chat Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2307.09288)
