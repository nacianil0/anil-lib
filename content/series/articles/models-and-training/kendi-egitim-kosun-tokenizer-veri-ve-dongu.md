---
article_id: article_fe85b2e3-b957-4b0f-9e9e-86e6d71a6fe1
title: "Kendi Eğitim Koşun: Tokenizer, Veri ve Döngü"
slug: kendi-egitim-kosun-tokenizer-veri-ve-dongu
category: models-and-training
level: advanced
reading_order: 104
summary: "Küçücük bir dil modelini baştan sona kendimiz eğitiyoruz. Kaybı düşmeyi bıraktığında dilin kuralını öğrenmiş mi, yoksa yolda takılmış mı? Bunu ayırt etmek için eğitimden önce ne hesaplamak gerektiğini gösterir."
tags:
  - egitim-dongusu
  - bpe
  - sozluk-boyu
  - entropi-tabani
  - kosular-arasi-sapma
content_hash: sha256:15490de2dec7ee96b89105957dabbd73026352e6a226304d2c2d1c3f2773249f
classification_version: 1
classification_batch: 25
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeldi: okullarda kelimesinin kökü seyrek geçtiği için bölünüyor; büyük sözlük bu küçük modelde hesabı artırıyor; takılan koşuları sapma saymıyor."
---
## Ağırlıkları kim yazacak

Aynı küçük modeli aynı dört cümleyle, aynı ayarlarla beş kez eğittik. Koşudan koşuya yalnız ağırlıkların başlangıçtaki rastgele değerleri değişti. Üç koşuda kayıp 0,463 dolayında durdu, ikisinde 0,695 dolayında. İlk üç model dilin tek kuralını biliyor, son ikisi o kuralın geçtiği yerde yazı tura atıyor. Oysa takılan bir koşunun eğrisi de başaranınki gibi düzleşir ve bitmiş görünür. Kaybı düşmeyi bırakmış bir modele bakıp hangisi olduğunu nasıl anlarsın?

Model, 103\. makalede kurduğumuz 364 parametrelik Transformer. Orada ağırlıkları rastgeleydi ve tahmini, yedi kelimeye eşit pay veren düz tahminciden bile kötüydü. Şimdi o ağırlıkları eğitim yazacak. Önce, seri boyunca hazır aldığımız bir parçayı da kendimiz yapalım.

## Tokenizer'ı kendimiz kurmak

Derlem, bu serinin yayımlanmış ilk 102 makalesinin Türkçe gövdesi. Kaynakçaları, şekil sözdizimini ve bağlantı hedeflerini atıp metni küçük harfe çevirince geriye 255.071 kelime, 28.585 farklı kelime ve toplam 1.484.770 harf ile rakam kalıyor.

Harf düzeyinden başlıyoruz: her kelime harflerine bölünür ve sonuna bir kelime sonu işareti konur. Bu işareti `·` ile göstereceğiz. Sözlükte 85 birim var: 29 Türk harfinin yanında rakamlar, w, x, q, şapkalı harfler, formüllerdeki Yunan harfleri ve işaretin kendisi. Derlem bu hâliyle 1.484.770 + 255.071 = 1.739.841 token tutuyor, kelime başına 6,821. 4\. makaledeki iki uçtan biri bu: sözlük çok küçük, dizi çok uzun.

Şimdi Rico Sennrich ve arkadaşlarının ACL 2016'da kelime bölmeye uyarladığı algoritmayı, bayt çifti kodlamasını (BPE) çalıştırıyoruz: en sık geçen komşu ikiliyi bul, onu tek bir birime birleştir, tekrarla. İlk on iki birleştirme şunlar:

| # | Birleştirilen | Sonuç | Sıklık |
|---|---|---|---|
| 1 | n + kelime sonu | n· | 38.115 |
| 2 | r + kelime sonu | r· | 33.558 |
| 3 | e + kelime sonu | e· | 32.573 |
| 4 | i + kelime sonu | i· | 27.664 |
| 5 | a + kelime sonu | a· | 22.653 |
| 6 | a + r | ar | 20.306 |
| 7 | ı + kelime sonu | ı· | 18.929 |
| 8 | b + i | bi | 16.392 |
| 9 | d + e | de | 15.625 |
| 10 | l + e | le | 15.034 |
| 11 | k + kelime sonu | k· | 14.938 |
| 12 | a + n | an | 13.456 |

İlk beşinin hepsinde kelime sonu işareti var. Bunu Türkçenin eklerine yormak kolay, ama asıl neden işaretin kendisi. Her kelimede bir kez geçtiği için derlemin en sık birimi odur; sık geçen bir harfle kurduğu ikili de listenin başına çıkar. Bu beş satır yalnız şunu söylüyor: kelimelerin yüzde 61'i beş harften biriyle bitiyor (154.563 ÷ 255.071). İşaretin payını sınamak için sayımı makalelerin sonraki hâliyle yineledik ve her kelimenin harflerini kendi içinde karıştırdık. Ortada ek kalmadığı hâlde ilk beş birleştirmenin dördünde yine aynı işaret çıktı.

Türkçenin payı biraz sonra görünüyor. 27. birleştirme `yor·`: algoritma, kelimelerin nerede bittiğinden başka bir şey bilmeden, yalnız sayarak şimdiki zaman ekini buldu. Ama aynı sayım 19. sırada `bir·`i, 30. sırada `ve·`yi de veriyor. Ek aramıyor, sık geçen parçayı alıyor.

15\. makalede token sınırlarını dilbilgisinin değil sıklığın çizdiğini görmüştük. Türkçede ekler sık geçtiği için ikisi bir süre aynı yöne gidiyor, sonra ayrılıyor. 4\. makalenin örnek kelimesi "okullarda" bizim tokenizer'ımızda `ok | ul | larda·` diye bölünüyor: ek bulunmuş, kök ikiye kırılmış. `larda·` derlemde yüzlerce kelimenin sonunda geçiyor, ardına ek almış "okul" ise yalnız birkaç kez. Algoritma "okul"u, kelimenin onunla bittiği yerlerde (okul, ilkokul) öğreniyor, ama sonuna yapışık işaretle, `okul·` olarak; bu parça "okullarda"nın içinde kullanılamıyor. İşaretsiz `ok` + `ul` ikilisine de 6.400 birleştirme boyunca sıra gelmiyor, çünkü ondan sık binlerce ikili var. Bu tokenizer Türkçeyi değil, bu derlemi tanıyor.

## Sözlük boyunun marjinal getirisi

Kaç birleştirme yapacağımızı biz seçiyoruz. Aynı derlemi altı ayrı sözlükle okuyunca şu çıkıyor:

| Birleştirme | Sözlük | Token | Token/kelime | Eklenen birim başına silinen token |
|---|---|---|---|---|
| 0 | 85 | 1.739.841 | 6,821 | — |
| 100 | 185 | 1.051.052 | 4,121 | 6.888 |
| 400 | 483 | 726.244 | 2,847 | 1.090 |
| 1.600 | 1.669 | 474.331 | 1,860 | 212 |
| 3.200 | 3.242 | 389.428 | 1,527 | 54 |
| 6.400 | 6.343 | 330.996 | 1,298 | 19 |

Son sütun, iki satır arasında kaybolan token'ı aynı aralıkta sözlüğe eklenen birim sayısına bölüyor. İlk adımda (1.739.841 − 1.051.052) ÷ (185 − 85) = 6.888, son adımda (389.428 − 330.996) ÷ (6.343 − 3.242) ≈ 19. Sözlük sütunu 85 ile birleştirme sayısının toplamından biraz küçük, çünkü metinde hâlâ geçen birimleri sayıyor; bütün geçişleri daha büyük bir parçaya katılan birim düşüyor.

Kazancın böyle erimesi algoritmanın kendisinden geliyor. Bir birleştirme yan yana duran iki token'ı bire indirir, yani o ikili kaç kez geçiyorsa o kadar token siler. Birincisi 38.115 token siliyor, on ikincisi 13.456. Her adımda en sık ikili alındığı için en kazançlı işler başta bitiyor. Bir de dip var: birleştirmeler kelime sınırını aşmadığından derlem, kelime başına bir token'ın altına inemez.

Bedel ise erimiyor. Her yeni birim embedding tablosuna bir vektör ekler; bizim modelde bu 4 parametredir ve altı bininci birim de birincisi kadar tutar. Modelin tablo dışında kalan bölümü 364 − 28 = 336 parametre. Demek ki sözlük 336 ÷ 4 = **84 birimi** geçtiği anda tablo, modelin geri kalanından büyük oluyor. Yedi kelimelik dilimizde tablo toplamın yüzde 7,7'si; 6.343 birimlik sözlükte 25.372 parametre tutar ve geri kalanın 75 katına çıkardı.

Peki toplam iş azalır mı, artar mı? 8\. makaledeki kaba kurala göre eğitim hesabı, parametre sayısı ile token sayısının çarpımıyla büyüyor. Harf düzeyinde model 336 + 85 × 4 = 676 parametre, derlem 1.739.841 token; kendi hesabımızla çarpım 1,18 milyar. 6.343 birimlik sözlükte token 5,26 kat azalıyor, ama parametre 25.708'e çıkıyor ve çarpım 8,51 milyar oluyor. Metni en kısa hâliyle okuyan model yedi kat pahalı. En ucuzu, Şekil 1'de görüldüğü gibi, ikisinin arasında: 100 birleştirme.

![Altı sözlük boyu için yan yana iki çubuk dizisi. Soldaki dizi derlemin kaç milyon token tuttuğunu gösteriyor ve aşağı doğru hep kısalıyor: 85 birimde 1,74; 185 birimde 1,05; 483 birimde 0,73; 1.669 birimde 0,47; 3.242 birimde 0,39; 6.343 birimde 0,33. Sağdaki dizi mikro modelde parametre çarpı token'ı milyar cinsinden veriyor: 1,18, sonra en kısa çubuk olarak 1,13, ardından 1,65, 3,33, 5,18 ve 8,51. Token azalırken iş önce biraz düşüyor, sonra hızla büyüyor.](assets/sozluk-boyunun-getirisi.svg "Şekil 1 — Token azalırken bu küçük modelde iş büyüyor")

Büyük modelde sonuç tersine döner. Tablo vektör boyuyla doğru orantılı büyür, blokların matrisleri ise onun karesiyle; model genişledikçe tablo küçük bir paya iner. 15\. makaledeki karşılaştırma bu dönüşü gösteriyordu: sözlük 50 binden 100 bine çıkınca GPT-2'nin küçük sürümünde iş 100'den 125'e çıkıyor, GPT-3'te 96'ya iniyordu.

## Dört cümle ve dürüst bir sınır

Aynı hesap, kurduğumuz tokenizer'ı bu modelde neden kullanmadığımızı da söylüyor. Tablodaki en küçük BPE sözlüğü bile 185 × 4 = 740 parametre ister, modelin geri kalanının iki katından fazla. Eğiteceğimiz dilde ise yalnız yedi ayrı kelime var; her birini bir token saydık. Dilin dört geçerli cümlesi şunlar: `başla kedi bugün uyudu`, `başla kedi dün uyudu`, `başla köpek bugün havladı`, `başla köpek dün havladı`. Tek kural, fiilin özneye uyması. Aradaki zarf fiil hakkında hiçbir şey söylemediği için doğru fiili bulmak isteyen model bir önceki kelimeyle yetinemez, iki öncekine bakmak zorundadır.

Eğitim verisi bu dört cümlenin tamamı. Ayrılmış bir test kümesi yok ve olamaz, çünkü dilin başka geçerli cümlesi kalmadı. Bu yüzden modelin genellemesi hakkında hiçbir şey söyleyemeyiz; yalnız dört cümleyi ne kadar iyi modellediğini ölçebiliriz. 102\. makaledeki veri sızıntısında test kümesinin bilgisi eğitime karışıyordu, burada test kümesinin kendisi yok. Bunu söylemeden verilen düşük bir kayıp, okura genelleme gibi görünür.

## Döngü

Her adımda dört cümle birden işleniyor. Bir cümlede üç tahmin var: `başla`dan özne, özneden zarf, zarftan fiil. Adım başına on iki hedef ediyor.

```
400 adım boyunca, t = 1, 2, …, 400:
    kayıp        = on iki hedefte −ln p(doğru kelime) ortalaması
    gradyan      = kaybın 364 parametreye göre türevleri
    oran         = çizelge(t)
    parametreler = AdamW(parametreler, gradyan, oran)
```

Başlangıç ağırlıkları 103\. makaledeki gibi 0,35 standart sapmayla rastgele çekiliyor, ama bu kez yuvarlanmıyor. AdamW, 95\. makalede kurduğumuz eniyileyici; gradyan ortalamasının katsayısı 0,9, kareler ortalamasınınki 0,999, ağırlık sönümü 0,01. Çizelge 8\. makaledekinin küçük hâli: öğrenme oranı ilk 40 adımda doğrusal olarak 0,05'e çıkıyor, sonra 400. adıma kadar kosinüs eğrisiyle tepe değerin onda birine, 0,005'e iniyor.

| Adım | Öğrenme oranı | Kayıp |
|---|---|---|
| 1 | 0,00125 | 2,1207 |
| 5 | 0,00625 | 2,0156 |
| 10 | 0,01250 | 1,8583 |
| 20 | 0,02500 | 1,3742 |
| 40 | 0,05000 | 0,5790 |
| 80 | 0,04864 | 0,4654 |
| 160 | 0,03875 | 0,4630 |
| 400 | 0,00500 | 0,4629 |

Bu koşu 80. adımdan sonra neredeyse kıpırdamıyor. Eğitim bittiğinde model dört cümlenin dördünde de doğru fiile 0,999 olasılık veriyor, yani kuralı öğrenmiş. Bunu fiillere tek tek bakarak gördük; 0,4629 sayısı tek başına aynı şeyi söylemiyor.

## Kaybın durduğu yer bir sayıdır ve o sayıyı biz yazdık

0,4629'un iyi olup olmadığını anlamak için bu dilde kaybın en çok nereye kadar inebileceğini bilmek gerekir. Dili biz yazdığımız için bunu eğitimden önce hesaplayabiliyoruz.

Üç tahmin konumu var. Birincide bağlam yalnızca `başla` ve devamı eşit olasılıkla `kedi` ya da `köpek`; hiçbir model bunu bilemez, kaybın alt sınırı ln 2 = 0,6931. İkincide bağlam özneyi içeriyor ama devamı yine eşit olasılıkla `bugün` ya da `dün`; yine ln 2. Üçüncüde fiili özne belirliyor, dolayısıyla alt sınır sıfır. Üçünün ortalaması 2 × ln 2 ÷ 3 = 0,46210. İkinci yoldan da aynı sayı çıkıyor: dört cümle eşit olasılıklı, bir cümlenin belirsizliği ln 4 = 1,3863; üç hedefe bölünce 0,46210.

Model dört cümleyi ezberleyip kaybı sıfıra indiremez mi? Burada indiremez. `başla`nın ardından iki cümlede `kedi`, iki cümlede `köpek` geliyor ve model aynı bağlama tek bir olasılık dağılımı verebiliyor. `kedi`ye 0,7 verirse iki cümlede kazandığını öbür ikisinde fazlasıyla geri öder: −(ln 0,7 + ln 0,3) ÷ 2 = 0,780, yani 0,6931'den kötü. En iyisi yarı yarıya bölünmek.

Modelimizin konum başına kayıpları 0,6939 · 0,6938 · 0,0010. Üçü de kendi sınırının en çok binde bir üstünde. Ortalamada arada 0,0008 var; öğrenilebilecek neredeyse her şey öğrenilmiş.

Bu alt sınır 94\. makaledeki entropi, 2\. makaledeki indirgenemez hatanın dil modelindeki karşılığı. Gerçek bir derlemde değerini kimse bilmez. Üstelik orada uzun bağlamların çoğu bir kez geçer ve tek devamı vardır; model o devamı ezberleyip eğitim kaybını dilin belirsizliğinin de altına indirebilir. Bu yüzden gerçek bir modelde ayrılmış metindeki kayba bakılır. O eğri de düzleştiğinde dört ayrı şey söylüyor olabilir: dilde öğrenilecek bir şey kalmamıştır, modelin boyu yetmiyordur, eğitim metni azdır ve model onu ezberliyordur ya da öğrenme bir düzlükte bekliyordur.

Alt sınır ne kadar yol kaldığını söylüyor. Ne kadar yol alındığını görmek için basit tahmincilerin kaybı da gerekiyor.

| Tahminci | Kayıp |
|---|---|
| Düz tahmin, yedi token eşit | 1,9459 |
| Tekli sayım | 1,7918 |
| İkili sayım | 0,6931 |
| **Mikro-GPT** | **0,4629** |
| Dilin entropisi | 0,4621 |

Düz tahmin hiçbir şey bilmiyor ve ln 7 ödüyor. Tekli sayım, yani 5\. makaledeki unigram, bağlama bakmıyor; tek bildiği `başla`nın hiçbir zaman sıradaki kelime olmadığı. Payını kalan altı kelimeye bölüp ln 6 ödüyor. İkili sayım yalnız bir önceki kelimeye bakan bir tablo ve her konumda adayları ikiye indiriyor: ln 2. Fiilde de ikide kalıyor, çünkü önündeki zarf özneyi ele vermiyor.

Mikro-GPT'nin ikili sayıma karşı kazancı 0,6931 − 0,4629 = 0,2302 nat. Bu, ln 2'nin üçte birine (0,2310) çok yakın, çünkü kazanç üç hedeften yalnız birinde, fiilde. Özneyi iki adım geriden taşımanın bu dildeki değeri bu kadar.

## Beş tohum, iki ayrı sonuç

Buraya kadar tek bir koşuya baktık. 101\. makalede tek koşuyla verilen kararın ne sıklıkla yanıldığını görmüştük, o yüzden aynı kurulumu beş ayrı tohumla çalıştırdık. Tohum, rastgele sayı üretecini başlatan sayıdır: aynı tohum aynı 364 başlangıç ağırlığını verir, başka bir tohum modeli başka bir noktadan yola çıkarır. Veri, adım sayısı ve öğrenme oranı aynı kaldığı için tablodaki bütün fark buradan geliyor.

| Tohum | Son kayıp | Nerede durdu |
|---|---|---|
| 7 | 0,46286 | dilin entropisinde |
| 11 | 0,46425 | dilin entropisinde |
| 23 | 0,69411 | ikili sayımın kaybında |
| 42 | 0,46333 | dilin entropisinde |
| 101 | 0,69545 | ikili sayımın kaybında |

> **Kendini yokla:** 23 ve 101 numaralı modeller 0,695 dolayında kaldı. Bu, hiçbir şey öğrenmedikleri anlamına mı geliyor?

Hayır; hiçbir şey bilmemenin kaybı 1,9459. Bu iki model cümlenin düzenini çıkarmış: her konumda yedi adayı ikiye indiriyorlar. Kuramadıkları tek şey özne ile fiil arasındaki bağ, bu yüzden fiilde yazı tura atıyorlar. Başarısızlığın yerini, basit tahmincilerin kaybını önceden hesapladığımız için görebiliyoruz.

Aynı kurulumun iki ayrı yerde bitmesinin nedeni, o bağın iki parçalı olması. Doğru fiili söylemek için model hem özneyi geriden taşımalı hem de `uyudu` ile `havladı`yı birbirinden ayırmalı; biri olmadan öbürü kaybı düşürmez. Bunu iki sayıya indirelim: a öznenin ne kadar taşındığı, b fiillerin ne kadar ayrıldığı, doğru fiilin üstünlüğü a × b, fiildeki kayıp ln(1 + e^(−a × b)) olsun. İkisi de 0,1 iken kayıp 0,688; a'yı iki katına çıkarmak onu ancak 0,683'e indirir. İkisi de 2 olsaydı kayıp 0,018 olurdu. İkisi de küçükken zemin neredeyse düzdür ve gradyan modele çok az yol gösterir. Başlangıç ağırlıkları kimi modeli bu düzlüğün kenarına, kimini ortasına bırakır.

23 numaralı model bu açıklamaya uyuyor; iki parça da küçük kalmış. Fiili seçecek son vektör `kedi`li ve `köpek`li cümlede neredeyse aynı: aralarındaki uzaklık en çok 0,014, kuralı öğrenen üç modelde ise 5,5'in üstünde. Özne çıkışa ulaşmamış. `uyudu` ile `havladı`nın vektörleri arasındaki uzaklık da 0,50'de kalmış, öğrenen modellerde 2,3'ün üstünde. Model doğru fiile 0,50 olasılık veriyor; gradyanının uzunluğu başta 1,8 iken 160. adımda 0,013'e inmiş.

AdamW küçük gradyanı büyüterek modeli kurtarabilirdi, çünkü adımı geçmiş gradyanların büyüklüğüne böler. Ama bu büyüklüğü tutan ortalama, 0,999 katsayısıyla yaklaşık bin adımı hatırlar, koşu ise 400 adım: baştaki büyük gradyanlar düzlükteki adımı küçültmeyi sürdürür. Katsayıyı 0,9'a, yani belleği on adım dolayına indirince beş tohumun beşi de 0,4621'e ulaştı. Belleğe dokunmadan eğitimi 800 adıma uzatmak da takılan iki koşuyu kurtardı: 0,4628 ve 0,4631.

"Beşte iki" ise bu kurulumun gerçek oranı değil. Aynı ayarlarla bin tohum koşunca 76'sı, yani yüzde 8'i takıldı; beş tohumumuz kötü denk gelmiş. (800 adım bu 76 koşunun 57'sini kurtarıyor, hepsini değil.) Beş koşu iki ayrı sonucun varlığını göstermeye yetti, sıklığını ölçmeye yetmedi. Oran başlangıca da bağlı: ağırlıkları 0,02 standart sapmayla, yani çok daha küçük çekince bin koşunun 300'ü takıldı.

Beş sayının ortalaması 0,556 ve standart sapması 0,127. Ama **hiçbir koşu 0,556 vermedi.** Değerler tek bir yerin çevresinde toplanıyorsa ortalama tipik sonucu anlatır. İki ayrı yerde toplanıyorsa aradaki boşluğa düşer ve hiçbir koşuyu anlatmaz.

![0,40'tan 0,70'e uzanan yatay bir kayıp ekseni üzerinde beş koşu. Üç nokta, tohum 7, 11 ve 42, dilin entropisi 0,4621 çizgisinin hemen yanında üst üste duruyor. İki nokta, tohum 23 ve 101, ikili sayımın kaybı 0,6931 çizgisinin yanında. Aradaki boşlukta içi boş bir işaret ortalamayı, 0,556'yı gösteriyor; orada hiç koşu yok. Eksenin altındaki ayraç ortalama artı eksi bir sapmayı çiziyor: 0,429'dan 0,683'e. Ayraç boşluğu içine alıyor, sağdaki iki koşuyu dışarıda bırakıyor.](assets/bes-tohum-iki-sonuc.svg "Şekil 2 — Ortalama, hiçbir koşunun vermediği sayı")

Şekil 2'de ortalama artı eksi bir sapma, hiç koşunun durmadığı boşluğu içine alıyor ve beş koşunun ikisini dışarıda bırakıyor. Böyle bir sonucun özeti, kaç koşunun nerede bittiğidir: üç koşu 0,463'te, iki koşu 0,695'te. Yalnız 7, 11 ve 42 numaralı tohumları görseydik yöntemin çalıştığını, yalnız 23 ile 101'i görseydik çalışmadığını yazacaktık.

## Ablasyonların söylemediği

Konum embedding'i, ikinci blok ve ikinci baş bu modelde bir işe yarıyor mu? Her satırda bir parçayı çıkarıp ya da bir ayarı değiştirip modeli yine beş tohumla eğittik.

| Koşul | Ortalama ± sapma | Tam modele fark | 0,69'da kalan koşu |
|---|---|---|---|
| Tam model | 0,55600 ± 0,12669 | — | 2 |
| Konum embedding'i yok | 0,50968 ± 0,10368 | −0,04632 | 1 |
| Tek blok, 208 parametre | 0,46338 ± 0,00045 | −0,09262 | 0 |
| Tek baş, aynı parametre sayısı | 0,51252 ± 0,10838 | −0,04349 | 1 |
| Isınma yok, sabit oran 0,05 | 0,46457 ± 0,00405 | −0,09143 | 0 |
| Tepe oran 0,005 | 0,50360 ± 0,01739 | −0,05240 | — |
| Tepe oran 0,5 | 0,69762 ± 0,27936 | +0,14162 | — |
| 100 adım | 0,53783 ± 0,09346 | −0,01817 | — |

Son sütunu ortalamadan geri hesapladık. Dilin entropisine inen koşular 0,4635, takılanlar 0,6948 dolayında bitiyor; her takılan koşu beşlinin ortalamasını (0,6948 − 0,4635) ÷ 5 = 0,0463 yukarı çeker. Tek başlı modelde (0,51252 − 0,4635) ÷ 0,0463 ≈ 1,06, yani bir koşu. Son üç satırda bu hesap geçmiyor, çünkü orada koşular iki yerden birinde bitmemiş.

Standart sapma bu sayımın yerini tutmaz. Bir koşunun takılmasıyla dört koşunun takılması aynı sapmayı verir; hiçbiri takılmasa da hepsi takılsa da sapma sıfıra iner. Küçük sapma, koşuların aynı yerde bittiğini söyler, iyi bir yerde bittiğini değil. Tepe oran 0,005 satırında sapma 0,017, ama beş koşu da 0,47 ile 0,54 arasında yarım kalmış; on kat küçük adımla 400 adım yetmemiş. Tepe oran 0,5'te ise sapmanın bu kadar büyümesi için en az bir koşunun 1,0'ın üstünde bitmesi gerekir: adım modeli dağıtmış.

Tek blokta hiç koşu takılmadı, tam modelde ikisi takıldı. İkinci blok zararlı mı? Yalnız bu tabloyu görseydik takılma olasılığını beşte ikiden yüzde 40 sanırdık. O durumda bile beş koşunun hiçbirinin takılmaması 0,6⁵ ≈ yüzde 8 olasılıkla çıkar. Oranlar gerçekten yüzde 40 ve sıfır olsa kurulum başına on iki koşu da az gelirdi: 12'de 5'e karşı 12'de 0, Fisher'in kesin testinde p = 0,037 verir, ama yüzde 40'lık bir oranda on iki koşunun en az beşinin takılması yüzde 56 olasılıklıdır.

Üç kurulumu altı yüzer tohumla koşunca takılanların sayısı tam modelde 50, tek blokta 30, tek başta 79 çıktı; yani yüzde 8, 5 ve 13. Beş tohumluk tablo birinci farkı olduğundan çok büyük, ikincisini ters yönde göstermiş.

99\. makaledeki gibi ortalamaların belirsizliğine geçmek de yetmiyor. Tam modelin ortalamasındaki belirsizlik 0,127 ÷ √5 ≈ 0,057. Bir değişiklik beş koşunun beşini de dilin entropisine indirse fark 0,556 − 0,462 = 0,094 olurdu, yani bu belirsizliğin iki katından az. Bu tablo hiçbir iyileştirmeyi gürültüden ayıramazdı. 99'daki karşılaştırmada koşular tek bir değerin çevresinde 0,005 kadar oynuyordu ve ortalama iş görüyordu; burada sayılması gereken, takılan koşular.

En açık uyarı son satırda: dörtte bir süre eğitilen model, tam eğitilenden daha iyi görünüyor. Buradan konum embedding'inin, ikinci bloğun ya da ikinci başın gereksiz olduğu çıkmaz; söylenebilecek cümle "ölçemedik"tir. Dilin onlara az iş bıraktığı doğru: `kedi` hep ikinci, `bugün` hep üçüncü sırada geldiği için kelimeyi gören model yerini de bilir ve fiil için bakması gereken tek bir kelime vardır.

### İleri okuma notu: dikkat ağırlığı tek başına yetmiyor

Kuralı öğrenen modelde, fiilin tahmin edildiği üçüncü konumun geriye nasıl baktığını açalım. Birinci bloğun birinci başında ağırlıklar `başla` 0,355 · `kedi` 0,375 · `bugün` 0,270. Model doğru fiile 0,999 olasılık veriyor, ama bu başın özneye ayırdığı pay `başla`ya ayırdığından yalnız yüzde 6 fazla.

Aynı konumu `köpek`li cümlede açınca ağırlıklar en çok 0,0215 değişiyor. Okunan değer vektörleri arasındaki en büyük fark ise 0,6410, başın çıktısındaki en büyük fark 0,2244. Beklenen de buna yakın: ağırlıklı ortalama, öznedeki farkı özneye verdiği pay kadar geçirir, 0,375 × 0,641 ≈ 0,24. Düz bir dağılım bile özne bilgisini taşıyor. Ağırlık ne kadar taşındığını belirliyor, neyin taşındığını söylemiyor.

Modelin bu başa dayanıp dayanmadığı da buradan okunmaz; öteki üç başa bakmadık bile. Bunu müdahale gösterir: özneyi bir başta gizle, yani payını sıfırlayıp öteki iki kelimeye dağıt, sonra doğru fiilin olasılığı düşüyor mu bak. Özneyi yalnız bu başta gizleyince olasılık 0,999'dan 0,823'e indi. Öteki üç başta tek tek gizleyince 0,993 · 0,909 · 0,999 kaldı; 0,909'a düşüren baş özneye 0,593 pay veriyordu. İlk bloğun iki başında birden gizleyince ise 0,512'ye, yazı turaya düştü. Tek tek bakınca model en çok, haritası neredeyse düz olan başa dayanıyor; harita bunu göstermiyordu. 6\. makalede aktardığımız Sarthak Jain ve Byron Wallace çalışması da başka tür ağlarda benzer bir sonuca varmıştı: ağırlıkların sıralaması, girdilerin tahmine etkisiyle zayıf örtüşüyordu.

### Sırada ne var

Eğittiğimiz model `başla kedi` gördüğünde `bugün` ile `dün` arasında yarı yarıya bölünüyor. Veri ikisini de eşit sıklıkta gösterdiği için doğrusu bu. Ama biz ikisinden birini yeğliyorsak, doğrusu olmayan bir soruda modele kendi tercihimizi öğretmemiz gerekir. Bir sonraki makale bunu aynı 364 parametre üzerinde deniyor.

## Kaynakça

- Sennrich, R., Haddow, B. & Birch, A. (2016). *Neural Machine Translation of Rare Words with Subword Units*. ACL 2016, s. 1715–1725. [Bağlantı](https://aclanthology.org/P16-1162/)
- Jain, S. & Wallace, B. C. (2019). *Attention is not Explanation*. NAACL-HLT 2019, s. 3543–3556. [Bağlantı](https://aclanthology.org/N19-1357/)
