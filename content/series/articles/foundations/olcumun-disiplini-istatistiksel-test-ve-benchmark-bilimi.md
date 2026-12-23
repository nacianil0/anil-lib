---
article_id: article_59baffe4-3bdb-4336-857d-525fc54a65d5
title: "Ölçümün Disiplini: İstatistiksel Test ve Benchmark Bilimi"
slug: olcumun-disiplini-istatistiksel-test-ve-benchmark-bilimi
category: foundations
level: advanced
reading_order: 101
summary: "İki modelin puanı arasındaki farka ne zaman gerçek diyebilirsin ve bunun için kaç ölçüm gerekir? Kararı veren hesabı küçük bir sınav üzerinde kuruyor; aynı soruları görmenin neden önemli olduğunu ve daha çok ölçmenin hangi hatayı düzeltemediğini gösteriyor."
tags:
  - istatistiksel-anlamlilik
  - guven-araligi
  - oynaklik-kaynaklari
  - coklu-karsilastirma
  - tahminci-yanliligi
content_hash: sha256:b0ea99896f74551e8a6ab2586d2ae8d4936d7a53a195753d9b5a5e9b379684ca
classification_version: 1
classification_batch: 24
revised_at: "2026-12-24"
revision_note: "Üç düzeltme: 51 kat ucuzluk, ayar aramasını bir kez yapmaktan geliyor; farklı istemle ölçülen ortak sorular da eşleştirilebilir; gerçek farkları kaçıran, ortalama almak değil sabit eşik."
---
## İki makalenin buraya bıraktığı borç

Beş yüz soruluk bir sınavda A modeli yüzde 71,6, B modeli yüzde 68,4 aldı. Arada 3,2 puan var. A gerçekten daha mı iyi, yoksa bu beş yüz soru ona mı denk geldi?

Kuşkulanmak yerinde, çünkü bir puan bir örneklemdir: başka beş yüz soru seçilseydi başka bir sayı çıkardı. 71\. makaledeki hesapla, doğruluğu yüzde 70 dolayındaki bir modelin puanı beş yüz soruda yaklaşık ±4, on dört bin soruda ±0,8 puan oynar. 16\. ve 22\. makale bu yüzden iki soruyu buraya bırakmıştı: hangi fark gerçek sayılır ve bunu söyleyebilmek için kaç soru gerekir? 99\. makale aynısını koşular için sordu: beşer koşunun ortalamasından çıkan 0,003'lük fark, 0,0026'lık belirsizliğin yanında ne anlatır?

## Sıfır hipotezi ve p değeri

Kurulum tersten işler. İddian "A modeli B'den iyi" ise sınadığın cümle onun karşıtıdır: **sıfır hipotezi** (null hypothesis), yani "gerçek fark sıfırdır ve gözlediğim şey çekilişin ürünüdür". Karşıtını sınarsın, çünkü "fark sıfır" hesabı yapılabilen tek bir dünyadır; orada hangi farkın ne sıklıkta çıkacağı bulunabilir. "A daha iyi" ise ne kadar iyi olduğunu söylemez, bu yüzden ondan bir olasılık çıkmaz.

Sonra tek bir soru sorulur: sıfır hipotezi doğru olsaydı, gözlediğim kadar ya da daha büyük bir farkı görme olasılığım ne olurdu? Bu olasılığın adı **p değeri** (p-value). Küçükse, gözlenen fark "fark yok" dünyasında beklenmedik demektir ve sıfır hipotezi reddedilir. Alışılmış eşik 0,05'tir. Bu eşiği seçen, gerçek fark yokken en çok yirmi ölçümün birinde "fark var" demeyi göze alır; böyle bir yanlış alarma **yanlış pozitif** denir. 0,05'in kendisi bir gelenektir, ama hangi eşik kullanılacaksa ölçümden önce seçilir. Sonucu gördükten sonra seçilen eşik yanlış alarmı sınırlamaz.

Üç yanlış okuma yaygındır.

Birincisi: p değeri, iddianın doğru olma olasılığı **değildir**. p 0,04 çıktığında "A yüzde 96 olasılıkla daha iyi" diyemezsin, çünkü hesap baştan iki modeli eşit saydı. Küçük bir sayım farkı gösteriyor; sayılar bizim. Yüz fikir deniyorsun, onu gerçekten işe yarıyor. Eşiğin 0,05, deneyin de gerçek iyileşmelerin yüzde 80'ini yakalıyor. İşe yaramayan doksan fikirden ortalama 4,5'i şansla, işe yarayan on fikirden 8'i haklı olarak anlamlı çıkar. Anlamlı çıkan 12,5 sonucun 4,5'i, yani yüzde 36'sı yanlıştır. Fikirlerin yarısı iyi olsaydı bu pay yüzde 6'da kalırdı. Eşik de test de aynı; değişen, fikirlerin deneyden önce ne kadar makul olduğu ve p değeri bunu taşımaz.

İkincisi: p değeri farkın **büyüklüğünü** söylemez. Sıfır olmayan bir fark, ne kadar küçük olursa olsun, yeterince büyük bir kümede anlamlı çıkar. "Anlamlı" sözü "sıfırdan ayırt edilebiliyor" demektir, "önemli" demek değil.

Üçüncüsü: "anlamlı değil", "fark yok" demek değildir. "Bu ölçümle ayırt edemedim" demektir. 43\. makaledeki getirme deneyinde aday sayısını 200'e indirmek, 43 sorguda anlamlı bir fark göstermemişti. 6.980 sorguluk kümede ise 1.000 adayla bile küçük düşüş anlamlı çıktı. İkinci ölçümün elinde yüz altmış kat sorgu vardı.

Alanda bu okumalardan önce gelen bir eksik daha var: testin hiç yapılmaması. Rotem Dror, Gili Baumer, Segev Shlomov ve Roi Reichart'ın ACL 2018'de sunduğu inceleme, bir önceki yılın aynı konferansındaki 180 deneysel bildiriyi tarıyor. Yalnızca 63'ünde herhangi bir anlamlılık testi var; o 63'ün 21'i testin adını yazmıyor; adını yazan 42'nin 6'sı yanlış testi kullanıyor. Yanlış seçimlerin ortak yanı, testin **varsayımını** çiğnemek. Test seçmeden önce üç soru bunu önler: ölçü bir ortalama mı, gözlemler sürekli mi kategorik mi, ve iki sistem **aynı örnekleri** mi gördü?

Doğruluk bir ortalamadır ve her cevap ya doğru ya yanlış olduğu için gözlemler kategoriktir; aşağıdaki örnek bu duruma uyuyor. 6\. makaleden beri kullandığımız BLEU ise ortalama değil, bütün test kümesinde toplanan eşleşme sayılarından hesaplanan bileşik bir orandır. Böyle bir ölçüde yeniden örnekleme (bootstrap) iş görür. Elindeki kümeden, çektiğini geri atarak aynı boyda yeni bir küme kurar, puanı hesaplar ve bunu bin kez yinelersin. Puanları sıralayıp iki uçtan yüzde 2,5'ar atınca kalan, yüzde 95 aralığıdır. İki sistemi karşılaştırırken ikisini de aynı çekilen sorularda puanlarsın; biri bin çekilişin en az 975'inde öndeyse fark anlamlı sayılır. Sınırın 950 olmamasının nedeni, hangisinin öne geçeceğini baştan bilmemen: yüzde 5'lik yanılma payı iki yöne yarı yarıya bölünür.

Yöntem elindeki kümeyi dünyanın yerine koyar; küme küçükse dünyayı kötü temsil edebilir ve aralık da yanılır. Küçük kümenin her testte görülen ikinci derdi, küçük farkı seçememesidir. Philipp Koehn EMNLP 2004'te sunduğu deneylerde, bin çekilişin yüzde 95'inde önde olmayı yeterli sayıyor. Üç yüz cümle, sistemler arasında iki BLEU puanı varken denemelerin yaklaşık üçte ikisinde karara yetiyor. Fark yarım puanken yüz denemenin yalnız 13'ünde karar çıkıyor, onun da biri yanlış yönde.

## Eşleştirmenin getirisi

Üçüncü soru, iki sistemin aynı örnekleri görüp görmediği, deneyin boyutunu belirler.

İki model ayrı kümelerde ölçülmüşse puanları birbirinden bağımsız oynar ve toplanan şey, standart sapmanın karesi olan varyanstır. Bu yüzden farkın payı iki katına değil, √2 katına çıkar: ±4 oynayan iki puanın farkı ±5,7 oynar. Aynı soruları gördülerse soru başına **fark** hesaplanabilir ve soruların zorluğundan gelen ortak gürültü düşer. Buna **eşleştirilmiş karşılaştırma** (paired comparison) deniyor.

Girişteki iki modele soru soru bakalım; sayılar bizim, açıklama amaçlı. 325 soruyu ikisi de doğru, 125 soruyu ikisi de yanlış cevaplıyor; 33 soruyu yalnızca A, 17 soruyu yalnızca B çözüyor. A'nın doğruluğu yüzde 71,6, B'ninki yüzde 68,4; fark 3,2 puan.

Şimdi sıfır hipotezinin dünyasını kur: iki model aslında eşit. O dünyada ikisinin de doğru ya da ikisinin de yanlış cevapladığı 450 soru hiçbir şey söylemez, çünkü bu sorularda fark zaten sıfır. Bilgi yalnızca iki modelin ayrıştığı 50 soruda ve orada her ayrışma bir yazı tura: kazananın A ya da B olma olasılığı yarı yarıya. Hangisinin öne geçeceğini ölçümden önce bilmediğin için iki yönü de sayarsın. Soru şuna dönüşüyor: elli atışta en az 33 yazı (ya da en az 33 tura) gelme olasılığı nedir? Bu olasılık 0,033; p değeri budur ve 0,05'in altında kaldığı için fark anlamlı sayılır. Bölünme 32'ye 18 olsaydı 0,065 çıkacaktı; tek bir soru kararı değiştirebiliyor. Ayrışan örnekleri yazı tura gibi sayan bu testin adı McNemar testi; 1947'den beri eşleştirilmiş oranların klasik karşılaştırmasıdır. Hazır araçların bir kısmı onun yaklaşık sürümünü kullanır ve aynı veride 0,024 verir.

Hesap, elli ayrışmanın birbirinden bağımsız olduğunu varsayar. Sorular aynı metinlerden ikişer ikişer geliyor ve her ikilide aynı model kazanıyorsa elinde elli değil, yirmi beş atış vardır. Benzer bir bölünme, 17'ye 8, bu kez 0,11 verir ve anlamlı olmaz. 71\. makaledeki kümelenmiş standart hata bu durum içindi.

Aynı veriyi eşleştirmeden, iki bağımsız doğruluk oranı gibi (iki oranın z testiyle) karşılaştırırsan p değeri 0,27 çıkar ve fark kaybolur. Sebebi, eşleştirilmemiş testin 450 ortak soruyu da gürültü diye saymasıdır: bir sorunun kolay ya da zor olması iki modelin puanını birlikte oynatır, ama test bunu iki ayrı çekilişin oynaması sanır.

p değerinin söylemediği büyüklüğü, farkın **güven aralığı** (confidence interval) söyler ve o da aynı 50 sorudan çıkar. Soru başına fark 33 kez +1, 17 kez −1, 450 kez 0; ortalaması 0,032. Karesi yalnız ayrışan sorularda 1 olduğu için karelerin ortalaması ayrışma oranının kendisidir: 50 ÷ 500 = 0,10. Bundan ortalamanın karesini düşünce varyans 0,099 olur. Standart hata √(0,099 ÷ 500), yani 1,41 puan. Yüzde 95 aralığı 3,2 ± 1,96 × 1,41, yani 0,4 ile 6,0 puan arası. Böyle kurulan aralıklar, yüz deneyin yaklaşık doksan beşinde gerçek farkı içine alır.

Aralık iki şeyi birden gösteriyor. Sıfır dışarıda kaldığı için fark anlamlı; alt uç 0,4 olduğu için gerçek fark çok küçük de olabilir. Eşleştirmeden kurulan aralık ise −2,5 ile 8,9 arasında. Sıfır içeride, ama sekiz puanlık bir fark da içeride. Bu aralığa bakıp "fark yok" denemez, yalnız "bu hesap ayırt edemedi" denir.

Buraya kadarki soru elindeki farkla ilgiliydi. Deneyi kurmadan önce başka bir soru sorulur: aradığım büyüklükte bir farkı bu kadar soru gösterebilir mi? Beş yüz ortak soruda, 0,10 ayrışmayla, anlamlılık sınırı 1,96 × √(0,10 ÷ 500) ≈ 2,8 puandır. Gerçek fark tam 2,8 olsaydı ölçümlerin yarısı sınırın altına düşer, fark kaçardı. Ölçümlerin beşte dördünün sınırı geçmesi için gerçek farkın 0,84 standart hata daha uzakta olması gerekir. Gerçek bir farkı yakalama olasılığına 71\. makalede **güç** demiştik; burada yüzde 80 güç istiyoruz. Katsayı 1,96 + 0,84 = 2,80 olur, sınır da 2,80 × √(0,10 ÷ 500) ≈ 4,0 puana çıkar. Örnekteki 3,2 puan birinci sınırı geçti, ikincisinin altında kaldı: gerçek fark da 3,2 ise aynı deneyi on kez kursan yaklaşık altısında anlamlı çıkardı.

![Üç sütunlu, beş satırlık tablo. Başlık: yüzde 80 güçle yakalanabilen en küçük gerçek fark, puan. Sütunlar: soru sayısı, ayrı sorular, aynı sorular. 100 soru: 18,16 ve 8,76. 500 soru, vurgulu: 8,12 ve 3,95. 1.000 soru: 5,74 ve 2,80. 5.000 soru: 2,57 ve 1,25. 14.042 soru, 71. makaledeki MMLU sınavının boyu: 1,53 ve 0,75. Alttaki kutu: kazancı iki modelin ayrıştığı soruların payı belirler; pay 0,05 ise 2,9 kat, 0,10 ise 2,05 kat, 0,30 ise 1,2 kat, 0,42 ise kazanç yok. En altta: kendi hesabımız; doğruluk 0,70, ayrışma 0,10, eşik 0,05, iki yönlü.](assets/eslestirmenin-getirisi.svg "Şekil 1 — Aynı kümede, iki karşılaştırma biçimi")

Şekil 1 bu ikinci sınırı beş küme boyunda veriyor; sayıları bizim. Ayrı sorular gören modellerde her puan kendi başına oynar: yüzde 70 doğrulukta soru başına varyans 0,7 × 0,3 = 0,21, iki model için 0,42. Beş yüz soruda 2,80 × √(0,42 ÷ 500) = 8,12 puan eder. Aynı sorularda varyans 0,10'a indiği için sınır 3,96 puan; şekildeki 3,95, farkın karesini de varyanstan düşen tam hesaptan geliyor. Oran her satırda aynı: √(0,42 ÷ 0,10) ≈ 2,05. Ek soru yazmadan, yalnız doğru testi seçerek elde edilen kazanç bu.

Kazancı, iki modelin ne kadar sık ayrıştığı belirler ve bu oranı kendi verinden sayabilirsin. Aynı modelin iki sürümü yirmi soruda bir ayrışıyorsa kazanç 2,9 kata çıkar. On soruda üç ayrışan iki modelde 1,2 kata iner. Hataları birbirinden bağımsızsa ayrışma 0,42'ye varır ve eşleştirme bir şey kazandırmaz.

Aynı formül tersine çevrilince kaç soru gerektiğini verir: 2,80² × varyans ÷ fark². 3 puanlık bir farkı arıyorsan aynı soruları gören iki modele yaklaşık 870 soru, ayrı kümelerde her modele yaklaşık 3.660 soru gerekir. Aranan fark yarıya inince gereken soru dört katına çıkar, çünkü belirsizlik soru sayısının kareköküyle daralır.

Soru yerine koşu saydığında da hesap aynıdır. 99\. makalede GeLU'nun kazancı 0,003, bu farkın standart hatası 0,0026'ydı; fark, standart hatanın ancak 1,15 katı. Beşer koşudan p değeri yaklaşık 0,29, yüzde 95 aralığı −0,003 ile +0,009 çıkıyor. (Koşular arası sapma da beş koşudan tahmin edildiği için burada 1,96 yerine 2,4 kullanılır.) Bundan "GeLU işe yaramıyor" sonucu çıkmaz. Gerçek kazanç 0,003 ise onu yüzde 80 güçle görmek için taraf başına otuz kadar koşu gerekirdi.

Eşleştirme ancak iki sistem gerçekten aynı örnekleri gördüyse yapılabilir ve soru başına sonuç ister; yalnız ortalamayı yayımlayan bir rapordan yapılamaz. Farklı bölmelerde ölçülmüş iki sayı da eşleştirilemez. Sorular aynıysa, istem ya da tohum farklı olsa bile eşleştirme geçerlidir. Yalnız ölçtüğün şey değişir: A'yı bir istemle, B'yi başka bir istemle sınadıysan bulduğun, modellerin değil "model ve istem" çiftlerinin farkıdır.

## Gürültü nereden geliyor

Modeli kendin eğitiyorsan puanı oynatan yalnız sorular değildir. Eğitim rastgele sayılarla başlayan ağırlıklardan yola çıkar ve örnekleri rastgele bir sırayla görür. Tohumu değiştirince ikisi de değişir, aynı kod başka bir puan verir.

Xavier Bouthillier ve arkadaşlarının MLSys 2021'de sunduğu çalışma, bu kaynakları beş görevde tek tek ölçüyor: biri iki yüz kez değiştiriliyor (hiperparametre araması, yani en iyi eğitim ayarlarını arama işi, yirmi kez), ötekiler sabit tutuluyor. Verinin etkisini ölçerken eğitim örnekleri her seferinde yeniden, geri atarak çekiliyor ve model çekilişin dışında kalan örneklerde sınanıyor. Yani eğitim kümesiyle birlikte sınav da değişiyor.

![Yatay aralık grafiği. Başlık: her kaynak puanı ne kadar oynatıyor; veri bölünüşünün oynatması 1 sayıldı. Veri bölünüşü beş görevde 1,00, vurgulu. Ayar araması beş görevde 0,13 ile 0,93 arasında. Başlangıç ağırlıkları beş görevde 0,31–0,88. Verinin görülme sırası dört görevde 0,28–0,77. Seyreltme iki görevde 0,41–0,45. Veri artırma bir görevde 0,61. Sayısal gürültü bir görevde 0,13. Sağdaki sütun kaç görevde ölçüldüğünü yazar. En altta: standart sapmaların oranı; Bouthillier ve arkadaşlarının birinci şeklindeki çubuklardan okundu, yaklaşıktır.](assets/gurultu-kaynaklari.svg "Şekil 2 — Hangi kaynak ne kadar oynatıyor")

Şekil 2'deki adların üçü yeni. Seyreltme (dropout), eğitim sırasında nöronların bir kısmını rastgele kapatmaktır. Veri artırma, örneğin bir görüntüyü rastgele kırpıp çevirerek çoğaltmaktır. Sayısal gürültü ise tohum aynıyken bile hesabın yapılış sırasından kalan küçük farktır.

Beş görevin hepsinde en çok oynatan, verinin bölünüşü. Bunun önemli bir nedeni sınavın boyu: görevlerden birinde sınav 277 soru ve bu kadar soru, yüzde 66 doğrulukta, kendi çekilişiyle tek başına 2,8 puanlık bir standart hata üretiyor. 10.000 görüntülük sınavda aynı hesap 0,29 puan veriyor. Sınav büyüdükçe soru çekilişinin payı küçülür, eğitimin kendi oynaması öne çıkar. Başlangıç ağırlıklarının payı da görevden göreve üçte birden onda dokuza kadar değişiyor. Kendi kurulumundaki payı ölçmeden bilemezsin.

Alanın alışkanlığı yalnız başlangıç ağırlıklarının tohumunu değiştirmek. Yüz tohumla yüz koşu alıp ortalamak yüz bağımsız ölçüm gibi görünür. Ama her koşuda aynı kalan bir seçim, örneğin veri bölünüşü, bütün koşuları aynı yöne iter ve ortalama bu itmeyi söndüremez: sabitlenen her kaynak ölçümleri birbirine bağlar.

Tam bağımsız ölçüm pahalıdır. Her koşuda veriyi yeniden bölmek ve en iyi ayarları baştan aramak gerekir; yazarların kurulumunda böyle yüz ölçüm 1.070 saat sürüyor. Ayarı bir kez arayıp bulunanla yüz koşu almak ise 21 saat. 51 katlık ucuzluk, aramayı yinelememekten geliyor. Ucuz yolu seçtiysen neyi değiştirdiğin sonucu belirliyor. Yalnız başlangıç ağırlıkları değişince yüz koşu, en iyi çıktığı görevde bile iki bağımsız ölçüm kadar bilgi taşıyor. Arama dışındaki her şey değişince, aynı 21 saatte, göreve göre 2 ile 100 bağımsız ölçüme denk geliyor.

Aynı çalışma karar kurallarını da benzetimle sınıyor. Tek koşuya bakıp karar vermek yaklaşık yüzde 10 yanlış pozitif ve yüzde 75 **yanlış negatif** veriyor, yani gerçek iyileşmelerin dörtte üçünü kaçırıyor. Elli koşunun ortalamasını sabit bir eşikle karşılaştırmak yanlış pozitifi yüzde 5'in altına indiriyor ama kaçırılanları yüzde 90'a çıkarıyor. Kusur ortalama almakta değil, eşikte: ortalamanın belirsizliği koşu sayısıyla daralırken eşik yerinde duruyor ve ek koşular boşa gidiyor.

Yazarların önerdiği kural iki soruyu tek sayıda topluyor. Otuz kadar eşleştirilmiş koşuda A'nın kaç kez öne geçtiğini say ve bu payın yüzde 95 aralığını bul. Aralığın tamamı yarının üstündeyse fark var. Üst ucu dörtte üçü de aşıyorsa fark kayda değer. Benzetimde bu kural yüzde 5 dolayında yanlış pozitif, yüzde 30 dolayında yanlış negatif veriyor.

Bütün bu hesaplar, koşuların tek bir değerin çevresinde toplandığını varsayar. Koşuların bir kısmı başarıyor, bir kısmı hiç başaramıyorsa ortalama hiçbir koşuya benzemez ve standart sapma da özet olmaz. O zaman önce tek tek sonuçları göster.

Hazır iki modeli karşılaştırıyorsan eğitimden gelen kaynaklar senin elinde değildir. Sana sorular, üretimdeki çekiliş ve istem biçimi kalır. 22\. makalede aynı görevde yalnız biçimin değişmesi puanı onlarca puan oynatıyordu; tek biçimle ölçülmüş bir fark o biçime bağlıdır.

## Aynı iki sistem, yirmi bölme

Kyle Gorman ve Steven Bedrick'in ACL 2019'da sunduğu çalışma, bir cümledeki her kelimenin isim mi, fiil mi olduğunu işaretleyen altı programı, yani sözcük türü etiketleyicisini karşılaştırıyor. Altısı da 2000 ile 2018 arasında yayımlanmış ve kendi döneminde en iyi sonucu bildirmiş. Yazarlar onları iki metin derleminde önce alanın standart bölmesinde, sonra rastgele üretilmiş yirmi eğitim-doğrulama-test bölmesinde ölçüyor.

![Beş satırlık tablo. Başlık: ikinci etiketleyici anlamlı biçimde önde mi? Her derlem için iki sütun var: standart bölmede evet ya da hayır, yirmi rastgele bölmenin kaçında. TnT ile Collins: Penn Treebank evet, 20; OntoNotes evet, 20. Collins ile LAPOS: evet, 20; evet, 7. LAPOS ile Stanford, vurgulu: evet, 1; hayır, 0. Stanford ile NLP4J: evet, 19; evet, 20. NLP4J ile Flair: evet, 20; evet, 20. Alttaki kutu: LAPOS ile Stanford'da yön de dönüyor; Penn Treebank'ın 2, OntoNotes'un 14 bölmesinde Stanford geride. En altta: Gorman ve Bedrick; standart bölmede eşik 0,05, rastgele bölmelerde yirmi teste göre düzeltilmiş.](assets/yirmi-rastgele-bolme.svg "Şekil 3 — Standart bölme ne diyor, yirmi bölme ne diyor")

Şekil 3'te büyük farklar bölme değişse de duruyor; dağılan, sınırdaki küçük fark. LAPOS ile Stanford, Penn Treebank'ın standart bölmesinde 0,05 eşiğiyle ayrılıyordu. Yirmi rastgele bölmede, sertleştirilmiş bir eşikle, yalnız birinde ayrılıyor. Eşikten bağımsız işaret OntoNotes'ta: yirmi bölmenin on dördünde Stanford geride. Yalnız Penn Treebank'ın standart bölmesine bakan biri bu ikisinin sırasını kesinleşmiş sanırdı.

Eşik neden sertleştirildi? Gerçek fark yokken her test yirmide bir yanılmayı göze alıyor. Yirmi bağımsız testte en az birinin şansla "anlamlı" çıkma olasılığı 1 − 0,95²⁰, yani yüzde 64,2. Rastgele bölmeler aynı veriyi paylaştığı için bu deneydeki oran daha düşüktür, ama yüzde 5'te de kalmaz. Çare **çoklu karşılaştırma düzeltmesi**. En sade biçimi olan Bonferroni düzeltmesi eşiği test sayısına böler: yirmi test için 0,05 yerine 0,0025. Testler birbirine bağlı olsa da güvenlidir: en az birinin yanılma olasılığı, tek tek yanılma olasılıklarının toplamını, yani 20 × 0,0025 = 0,05'i aşamaz. Bedeli, gerçek farkların daha çok kaçmasıdır.

Aynı kural bir modele yirmi istem deneyip en iyisini bildirdiğinde de geçerli. Ya yirmi denemeyi yazıp eşiği bölersin ya da seçtiğin istemi yeni sorularda baştan ölçersin. Bunu yapan az: ACL 2018 incelemesi, bir yıl önceki konferansta birden çok veri kümesi kullanan 110 bildirinin yalnızca 3'ünde düzeltme bulmuş.

Birçok veri kümesinde birden karşılaştırıyorsan doğrulukları kümeler boyunca ortalamak yanıltabilir. Kümelerin zorluğu farklıysa puanlar aynı ölçekte değildir, tek bir aşırı sonuç da ortalamayı sürükler. Janez Demšar'ın JMLR'de 2006'da yayımladığı inceleme, farkların büyüklüğü yerine sırasına bakan testler öneriyor: iki yöntem için Wilcoxon işaretli sıra testi, daha çoğu için Friedman testi. Bunlar çok küme ister. Beş kümenin beşinde de önde olan bir yöntem bile işaretli sıra testinde en iyi 2 ÷ 2⁵ = 0,0625 alır. Kümen azsa her kümeyi ayrı sına, eşiği küme sayısına göre düzelt ve "kaç kümede gerçekten daha iyi" diye bildir. Dror ve arkadaşlarının TACL'de 2017'de yayımladığı yöntem bu soru için kuruldu.

## Bir tahminci olarak pass@k

Buraya kadarki hata çekilişten geliyordu ve daha çok ölçünce küçülüyordu. Bir hata türü daha var: ortalaması kaymış bir hesabın hatası, yani **yanlılık**. Aynı hesabı bin kez yineleyip ortalarsan gürültü söner, kayma kalır.

Tanıdık örneği 33\. makaledeki kapsama: `k` denemenin en az birinde çözülen soruların oranı, gösterimi `pass@k`. Tek bir soruda bir denemenin tutma olasılığı `p` ise kapsama 1 − (1 − p)ᵏ olur; küme için bu önce her soruda hesaplanır, sonra ortalanır. Pratikte `p` bilinmez. `n` deneme yapılır, `c` tanesi tutar ve `p` yerine `c/n` konur. 93\. makalede bu **yerine koyma** hesabının kapsamayı ortalamada düşük gösterdiğini görmüştük. Neden düşük gösterdiği, bütün olası çekilişleri yan yana koyunca ortaya çıkıyor.

![Dört sütunlu tablo. Başlık: on denemeden pass@5 kestirmek; her deneme 0,20 olasılıkla tutuyor. Sütunlar: tutan deneme, olasılığı, yerine koyma, yansız hesap. 0 deneme: 0,107; 0,000; 0,000. 1 deneme: 0,268; 0,410; 0,500. 2 deneme: 0,302; 0,672; 0,778. 3 deneme: 0,201; 0,832; 0,917. 4 deneme: 0,088; 0,922; 0,976. 5 ve üstü: 0,033; 0,97–1; 1,00. Ortalama satırı vurgulu: yerine koyma 0,594, yansız hesap 0,672. Alttaki kutu: gerçek değer 1 eksi 0,8 üzeri 5, yani 0,672; yerine koymanın ortalaması 7,87 puan aşağıda. En altta: kendi hesabımız; ortalama, olasılıklarla ağırlıklı.](assets/passk-tahminci-yanliligi.svg "Şekil 4 — Aynı ölçü, iki tahminci")

Şekil 4'te her denemenin 0,20 olasılıkla tuttuğu bir soru var; on deneme yapıp pass@5 kestiriyoruz. Gerçek değer 1 − 0,8⁵ = 0,67232. Yerine koymanın bütün çekilişler üzerinden ortalaması 0,59359, yaklaşık sekiz puan aşağıda.

Neden aşağı? Çünkü kapsama eğrisi bükük. `c/n` bazı çekilişlerde gerçek `p`'nin altına, bazılarında üstüne düşer; ama altına düştüğünde kapsama sert iner, üstüne çıktığında ise az yükselir, çünkü eğri bire yaklaştıkça yataylaşır. On denemenin hiçbirinin tutmadığı çekilişler, ki olasılıkları 0,8¹⁰ ≈ 0,11, kapsamayı sıfır gösteriyor, oysa gerçek değer 0,67; en şanslı çekiliş ise kapsamayı en fazla 1'e, yani 0,33 yukarı taşıyabiliyor.

Tek tek tahminler iki yana da düşer. Çekilişlerin yüzde 38'i gerçeğin altında, yüzde 32'si üstünde kalıyor; iki denemenin tuttuğu yüzde 30'unda ise yerine koyma tam isabet ediyor. Kayan yalnız ortalamadır, bu yüzden tek bir sonuca bakıp yanlılığı göremezsin.

Yansız hesap, Mark Chen ve arkadaşlarının kod modelleri üzerine 2021'de yayımladığı, hakemlikten geçmemiş çalışmada kullanılıyor. On denemeden seçilebilecek her beşli, gerçekten yapılmış beş denemelik bir deneydir. Kaç beşlide en az bir başarı olduğunu saymak, bu yüzden beş denemelik deneyin cevabını ortalamada doğru verir. İki deneme tuttuysa 252 beşlinin 56'sı boştur ve tahmin 1 − 56 ÷ 252 = 0,778 olur. Yerine koyma ise aynı denemenin beş hakta birden çok kez seçilmesine izin vermekle aynı şeydir; başarısızlar tekrar tekrar gelebildiği için boş beşlilerin payı büyür, tahmin 0,672'ye iner.

Zarar, iki rapor karşılaştırılırken doğar. Böyle sorulardan kurulu bir kümede aynı modeli soru başına on denemeyle ölçen 59, yüz denemeyle ölçen 66 bulur; model hiç değişmeden yedi puan "iyileşir". Kümeye soru eklemek bunu düzeltmez, çünkü ortalama her sorudaki kaymayı olduğu gibi taşır. Soru başına denemeyi artırmak düzeltir: kayma on denemede 7,9 puan, yüz denemede 0,8.

## Ölçümün disiplini

İki puan arasındaki bir farkı okurken sorular belli bir sırayla gelir. İki sistem aynı soruları gördüyse farkı soru soru al. Farkı aralığıyla yaz; aralık sıfırı içeriyorsa ölçümün aradığın büyüklükteki bir farkı görebilecek kadar büyük olup olmadığına bak. Sonra neyin sabit tutulduğunu sor, çünkü sonuç ona bağlıdır. Kaç karşılaştırma yapıldığını da say ve eşiği ona göre sertleştir.

Bu aygıtın bir sınırı var ve 71\. makalede adlandırılmıştı: bütün bunlar zincirin **son halkasını** sınar, yani farkın çekilişten gelip gelmediğini. Ölçütün doğru şeyi ölçüp ölçmediği, sorularının nereden geldiği, puanlama kuralının ne taşıdığı istatistikle çözülmez. Tutarlı biçimde yanlış şeyi ölçen bir cetvelin güven aralığı da dar olur.

### Sırada ne var

Bir farkın gürültüden büyük olduğunu söyleyebilmek, o farkın başka bir elde de çıkacağı anlamına gelmiyor. Bir sonraki makale bu ayrımın peşine düşüyor.

## Kaynakça

- Dror, R., Baumer, G., Shlomov, S. & Reichart, R. (2018). *The Hitchhiker's Guide to Testing Statistical Significance in Natural Language Processing*. ACL 2018, 1383–1392. [Bağlantı](https://doi.org/10.18653/v1/P18-1128)
- Koehn, P. (2004). *Statistical Significance Tests for Machine Translation Evaluation*. EMNLP 2004, 388–395. [Bağlantı](https://aclanthology.org/W04-3250/)
- McNemar, Q. (1947). *Note on the Sampling Error of the Difference Between Correlated Proportions or Percentages*. Psychometrika 12(2), 153–157. [Bağlantı](https://doi.org/10.1007/BF02295996)
- Bouthillier, X., Delaunay, P., Bronzi, M., Trofimov, A., Nichyporuk, B., Szeto, J., Sepah, N., Raff, E., Madan, K., Voleti, V., Ebrahimi Kahou, S., Michalski, V., Serdyuk, D., Arbel, T., Pal, C., Varoquaux, G. & Vincent, P. (2021). *Accounting for Variance in Machine Learning Benchmarks*. MLSys 2021. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2021/hash/0184b0cd3cfb185989f858a1d9f5c1eb-Abstract.html)
- Gorman, K. & Bedrick, S. (2019). *We Need to Talk about Standard Splits*. ACL 2019, 2786–2791. [Bağlantı](https://doi.org/10.18653/v1/P19-1267)
- Demšar, J. (2006). *Statistical Comparisons of Classifiers over Multiple Data Sets*. Journal of Machine Learning Research 7, 1–30. [Bağlantı](https://jmlr.org/papers/v7/demsar06a.html)
- Dror, R., Baumer, G., Bogomolov, M. & Reichart, R. (2017). *Replicability Analysis for Natural Language Processing: Testing Significance with Multiple Datasets*. Transactions of the Association for Computational Linguistics 5, 471–486. [Bağlantı](https://aclanthology.org/Q17-1033/)
- Chen, M., Tworek, J., Jun, H., Yuan, Q., Pinto, H. P. de O., Kaplan, J. ve ark. (2021). *Evaluating Large Language Models Trained on Code*. Hakemli olmayan ön çalışma (arXiv:2107.03374). [Bağlantı](https://arxiv.org/abs/2107.03374)
