---
article_id: article_7846ed23-12b4-4966-8f47-d78e0670e3fd
title: "Uzun Bağlam: Pencereyi Büyütmenin Bedeli"
slug: uzun-baglam-pencereyi-buyutmenin-bedeli
category: reasoning-and-memory
level: intermediate
reading_order: 25
summary: "Bir modelin penceresi, eğitildiği uzunluğun ötesine sonradan nasıl büyütülür, bunun bedeli nerede ödenir ve kazanılan uzunluk işe yarar mı? Konumları sıkıştırmayı, dikkatin karesel hesabını ve sonu gelmeyen akışı ölçümlerle ele alır."
tags:
  - uzun-baglam
  - pozisyon-enterpolasyonu
  - dikkat-cukuru
  - flashattention
  - etkin-uzunluk
content_hash: sha256:be08fd07f04e1d996fd636299436b191b9cf563b3188c4cf27dde76a756223ed
classification_version: 1
classification_batch: 5
revised_at: "2026-12-24"
revision_note: "Esnetmenin bedelini modelin yeniliği değil, oran ile ek eğitimin uzunluğu belirliyor. Akışta çöküşü getiren de metni kısaltmak değil, baştaki önbellek kayıtlarını silmek."
---
## Sınırı satın almak

Chen ve arkadaşlarının 2023 tarihli ölçümünde, 7 milyar parametreli LLaMA 2.048 token'lık metinlerde 7,20 perplexity alıyor (düşük olan iyidir). Bu uzunluk, modelin eğitildiği uzunluk. Aynı modele 4.096 token verildiğinde perplexity 1.000'i aşıyor; hiç eğitilmemiş bir model de o düzeydedir. Metin iki katına çıkınca model onu okuyamaz hâle geliyor.

21\. makalede pencerenin ilk sınırının bu eğitim uzunluğu olduğunu ve uzun pencerenin satın alınabildiğini görmüştük. Satın almanın yolu, modeli baştan eğitmeden penceresini **esnetmek**. Esnetilen model uzun diziyi **çalıştırabilir**; o diziyi iyi kullanıp kullanmadığı ayrı bir sorudur ve ayrıca ölçülür.

## Eğitim uzunluğunun ötesi neden bozuluyor

7\. makalede dikkatin sırayı görmediğini, sıranın modele pozisyon kodlamasıyla verildiğini kurmuştuk. Aralık 2026 itibarıyla yaygın olan döndürmeli kodlamada her token'ın sorgu ve anahtarı, konumuyla orantılı bir açı kadar döndürülür ve dikkat skoruna yalnız iki token arasındaki mesafe girer. Döndürme tek bir hızla yapılmaz. Vektör sayı çiftlerine bölünür, her çift kendi hızında döner ve skor bu parçaların toplamıdır. Aynı makaledeki saat kolları burada da işe yarar: hızlı kollar yakındaki token'ları birbirinden ayırır, yavaş kollar uzaktakileri.

4.096 token'la eğitilmiş Llama 2'nin ayarlarıyla iki uçtaki kolu hesapladım. En hızlı kol, komşu iki token arasında 57 derece döner ve 4.096 token boyunca 652 tur atar. Bütün açıları eğitimde defalarca görmüştür; dizi uzayınca karşısına yeni bir açı çıkmaz. En yavaş kol ise birbirinden 4.095 token uzaktaki iki token arasında ancak 27 derece ilerler. Modele 32.768 token verirsen dizinin iki ucu arasındaki mesafe 32.767 olur ve bu kol 217 dereceye varır. 27 ile 217 derece arasında ne yapması gerektiğini modele hiçbir örnek öğretmemiştir.

Uzak mesafelerde bozulan skor yakını da bozar. Model eğitimde bu parçaları, yalnız gördüğü mesafelerde birbirini dengeleyecek biçimde ayarlar. Daha uzakta dengenin sürmesi için bir neden yoktur ve toplam çok büyüyebilir. Softmax payları ortak bir bütünden dağıttığı için, uzaktaki ilgisiz bir token'ın aldığı dev skor yakındaki doğru token'ın payını da yer. Shouyuan Chen, Sherman Wong, Liangjian Chen ve Yuandong Tian çöküşü böyle anlatıyor: 2.048 token'la eğitilmiş bir model, 3.000. konumdaki soruyu, kanıtı yalnız 100 token geride dururken bile cevaplayamıyor.

Önerdikleri çözümün adı **pozisyon enterpolasyonu** (position interpolation). Modelden görmediği mesafeleri anlamasını istemek yerine, uzun diziyi onun bildiği aralığa **sıkıştırıyorlar**. 4.096 token'a alışmış bir modele 32.768 token verilecekse bütün konum numaraları sekize bölünüyor.

![Üç satırın her birinde solda bir şerit, sağda iki kadran var. Birinci satır eğitim: tek bölmelik şerit, en uzak mesafe 4.095; yavaş kol iki uç arasında 27 derece, hızlı kol iki komşu arasında 57 derece açılmış. İkinci satır olduğu gibi uzatma: sekiz bölmelik şeridin yedisi kesikli ve "modelin hiç görmediği mesafeler" diye etiketli, en uzak mesafe 32.767; yavaş kol 217 derecede, hızlı kol 57'de. Üçüncü satır konumları sekize bölme: aynı sekiz bölme tek bölmenin içine sıkışmış; yavaş kol yeniden 27 derecede, hızlı kol 7 dereceye inmiş.](assets/pozisyonlari-sikistirmak.svg "Şekil 1 — Uzatmak yerine sıkıştırmak")

Şekil 1'deki şeritleri bir cetvel gibi okuyabilirsin: cetvelin sonu geldiğinde ya cetveli uzatırsın ya da çentikleri sıklaştırıp aynı cetvele daha çok şey sığdırırsın. Gerçek bir cetvelde çentikleri sıklaştırmak ölçümü bozmaz. Burada bozar, çünkü model komşu token'ları aralarındaki açıdan tanır ve o açı küçülür.

Sayılarla: en uzak mesafe 32.767 ÷ 8 = 4.095,875 olur ve yavaş kol 217 dereceden yeniden 27'ye döner. Aradaki bir mesafe, örneğin 20.001, artık 2.500,125 gibi davranır. Modelin bildiği 2.500 ile 2.501'in arasına düştüğü için skoru da o ikisininkinden çok uzaklaşamaz; doğrudan uzatmada böyle bir güvence yoktu. Komşu iki token arasındaki mesafe ise 1 yerine 0,125'e, hızlı kolun farkı 57 dereceden 7'ye iner. Kazanç ile bedel aynı işlemden çıkıyor.

Mesafeler bilinen aralığa sığsa da model hemen düzelmez, çünkü 7 derecelik farkı "hemen yanımdaki token" diye okumayı öğrenmemiştir. 2.048'den 16.384 token'a sıkıştırılan LLaMA'nın perplexity'si ek eğitimden önce 112, yalnız 200 adımlık ek eğitimden sonra 7. Chen ve arkadaşları bin adımın altında ek eğitimle 32.768 token'a çıkıyor. Sıkıştırmadan, yalnız uzun metin göstererek eğitmek ise on bin adımda pencereyi 2.048'den ancak 2.560'a taşıyabildi.

Model baştan uzun dizilerle de eğitilebilirdi. Llama 3 ekibi bunu neden yapmadığını raporunda yazıyor: dikkatin hesabı uzunluğun karesiyle büyüdüğü için uzun dizilere ancak ön eğitimin son aşamasında geçmişler.

## Ölçülen bedel

Bölme oranı sabittir, girdinin uzunluğuna bakmaz. Penceresi sekiz kat esnetilmiş model, üç cümlelik bir soruyu okurken de komşu token'ları 0,125 arayla görür. Kazandığın uzunluk o soruda işine yaramaz, ama sıkışmanın bedelini yine ödersin.

Bedel oranla büyür ve göreve göre değişir. Kısa bir paragrafı okuyup evet ya da hayır demeyi isteyen BoolQ sınavında 7 milyar parametreli LLaMA 76,1 alıyor. Penceresi 4, 8 ve 16 kat büyütülünce 2,9, 6,3 ve 11,4 puan kaybediyor. Gündelik fizik bilgisini soran PIQA'da 16 katın bedeli yalnız 1,7 puan. Yazarlar farkı, BoolQ'da kısa paragraftaki söz sırasına yakından bakmak gerekebileceğine bağlıyor. Komşu konumlar birbirine yaklaşınca ilk zorlaşması beklenen iş de budur.

Saat kollarına dönersen kaybı azaltmanın yolu görünür. Uzağı görebilmek için sıkışması gereken yavaş koldu; hızlı kol bütün açıları zaten biliyordu ve boşuna sıkıştı. Bowen Peng, Jeffrey Quesnelle, Honglu Fan ve Enrico Shippole'un ICLR 2024'te sunduğu **YaRN** bu ayrımı kullanır: yavaş bileşenleri tam sıkıştırır, hızlılara dokunmaz, aradakileri kademeli olarak sıkıştırır. İkinci ve daha küçük bir ayarla dikkat skorlarını biraz büyütüp softmax'ı keskinleştirir.

![İki sınav için dörder yatay çubuk. MMLU'da esnetilmemiş model 35,7, bütün bileşenleri eşit sıkıştırılmış model 25,9, yalnız yavaş bileşenleri sıkıştırılmış model 32,7, YaRN 30,0 puan alıyor; 25'teki kesikli çizgi dört şıklı sınavda rastgele tahmini gösteriyor. HellaSwag'de aynı sırayla puanlar 77,8, 70,2, 76,6 ve 77,2. Alttaki not: LLaMA 7B, 2.000 token'dan 32.000'e, her yöntemde 400 adım ek eğitim; ölçen YaRN'ı geliştiren ekip.](assets/esnetmenin-kisa-baglam-bedeli.svg "Şekil 2 — Kaybın büyüklüğü yönteme ve göreve bağlı")

Şekil 2'de 2.000 token'la eğitilip 16 kat esnetilmiş LLaMA'nın iki kısa sınavdaki puanı var: 16\. makalede tanıştığımız MMLU ve günlük sağduyu soruları soran HellaSwag. Bütün bileşenler aynı oranda sıkıştırılınca MMLU 35,7'den 25,9'a düşüyor. Dört şıklı bir sınavda rastgele tahmin 25 getirir; model o sınavda bildiklerinin neredeyse hepsini kullanamaz olmuş. Yalnız yavaş bileşenler sıkıştırılınca puan 32,7'de kalıyor, yani kaybın üçte ikisi hızlı bileşenlere dokunmamakla önleniyor. Skorları da büyüten tam YaRN'ın MMLU puanı 30,0; HellaSwag'de ise 77,2 ile esnetilmemiş modelin yalnız 0,6 puan gerisinde.

Aynı ekip Llama 2'yi de ölçtü. 7 milyar parametreli sürümde MMLU 43,8'den 64.000 token'lık pencerede 42,5'e, 128.000'likte 41,7'ye iniyor; 13 milyarlıkta 55,8 → 52,8 → 51,9. HellaSwag ise 7 milyarlıkta 77,8'den 78,8'e çıkıp 78,4'te duruyor. Demek ki her görev kaybetmiyor. MMLU'daki düşüşün bir bölümü de sıkıştırmadan değil, ek eğitimin yalnız kitaplarla yapılmasından gelebilir; yazarlar veri değiştiği için bir miktar oynama beklediklerini yazıyor.

Ek eğitim kısa. Llama 2, 400 adımda 64.000 token'a, 200 adım daha sonra 128.000'e çıkıyor; kullanılan metin ön eğitimdekinin yaklaşık binde biri. 7 milyarlık LLaMA'yı 32.000 token'a çıkarmak YaRN ile 128 kart-saati tutuyor (bir kart-saati, A100 model tek bir hızlandırıcı kartın bir saatlik çalışmasıdır). Pozisyon enterpolasyonunun ilk hâli 16.000 token için 640 kart-saati harcamıştı; farkın bir bölümü, daha az adımda durulmasından geliyor.

Kaybın ne kadar kapanacağını modelin yeniliği belirlemiyor. 8 milyar parametreli LLaMA 3, YaRN ile 16 kat esnetildiğinde MMLU'da 66,6'dan 62,3'e, ilkokul düzeyinde matematik problemleri olan GSM8K'da 54,1'den 42,5'e iniyor; kaybı Llama 2'ninkinden büyük. Etkili olan, oranın yanında şu ikisi:

- **Kısa girdiye dokunmamak.** Aynı LLaMA 3'te kısa girdi için özgün konumları koruyan LongRoPE2 yöntemi, beş kısa sınavın ortalamasını 56,5'ten 55,7'ye indiriyor; YaRN 52,1'e. Ölçen, LongRoPE2'nin ekibi.
- **Çok daha uzun eğitmek.** Llama 3'ün 405 milyar parametreli sürümünde pencere altı aşamada 8.000'den 128.000 token'a büyütülüyor ve kısa görev başarısı tamamen geri gelmeden bir aşama bitmiş sayılmıyor. Bu iş yaklaşık 800 milyar token'lık eğitim istemiş. YaRN'ın Llama 2 için kullandığı 2,5 milyar token'dı. Modellerin boyu farklı olduğundan iki sayı birebir karşılaştırılamaz, ama bedelin yer değiştirdiği görülüyor: kısa görevlerde ödenmeyen, eğitim faturasına yazılıyor.

Pratik sonucu şu: girdilerin esnetilmemiş pencereye sığıyorsa, sabit oranla esnetilmiş sürüm sana bir şey kazandırmaz ve her çağrıda küçük bir kayıp riski getirir. Girdilerin gerçekten uzunsa iki sürümü de kendi görevlerinde, kısa ve uzun örneklerle ölç.

## Karesel hesap kaybolmuyor

Esnetme modelin uzun diziyi okuyabilmesini sağlar, o diziyi ucuzlatmaz. 21\. makaledeki ikinci sınır, dikkatin karesel maliyeti, bu tekniklerin hiçbiriyle ortadan kalkmıyor. Pencereyi sekiz kat büyütmek, karşılaştırılacak token ikilisi sayısını altmış dört kat artırır; dizi uzadıkça dikkatin işinin çoğunu bu karşılaştırmalar oluşturur.

Değişebilen, bu işin nasıl yapıldığı. Tri Dao, Daniel Fu, Stefano Ermon, Atri Rudra ve Christopher Ré'nin NeurIPS 2022'de sunduğu FlashAttention, dikkat hesabını **yaklaşıklamadan** hızlandırıyor. O tarihe kadarki hızlandırmaların çoğu karşılaştırmaların bir kısmını atlıyor, yani sonucu değiştiriyordu. Kısa dizilerde bunların çoğu gerçek sürede bir şey de kazandırmıyordu; dizi uzadıkça durum değişir.

Fikir donanım tarafında. Bir çipin hesap yaptığı küçük ve hızlı belleğiyle, verinin durduğu büyük ve yavaş belleği arasında ciddi bir hız farkı var. Dikkat hesabı, dizi uzunluğunun karesi büyüklüğünde bir ara matris üretir. Hücre başına 2 bayttan hesaplarsan bu matris tek bir dikkat başı için 1.024 token'da 2 MiB, 65.536 token'da 8 GiB tutar. Standart uygulama onu yavaş belleğe yazar, sonra geri okur.

FlashAttention diziyi bloklara bölüyor, her bloğun katkısını hızlı bellekte hesaplayıp toplama ekliyor ve o dev ara matrisi **hiç yazmıyor**. Softmax bir satırın tamamının toplamını istediği için bu ilk bakışta olanaksız görünür. Yöntem, satırın o ana kadarki toplamını ve en büyük değerini biriktirir, her yeni blokta önceki sonucu buna göre yeniden ölçekler; son bloğa gelindiğinde sonuç, satırı bir kerede hesaplamakla aynıdır.

GPT-2'de 1.024 token'la yapılan ölçüm, pahalı olanın çarpma sayısı değil bu gidiş gelişler olduğunu gösteriyor. Matris saklanmadığı için eğitimin geriye yayılım adımında gereken parçaları yeniden hesaplanıyor ve işlem sayısı 66,6 milyardan 75,2 milyara çıkıyor. Yavaş bellekle alışveriş ise 40,3 GB'tan 4,4 GB'a iniyor ve süre 41,7 milisaniyeden 7,3'e düşüyor. İkinci kazanç bellekte: karesel büyüyen matris hiç var olmadığı için dikkatin bellek ihtiyacı dizi uzunluğuyla doğrusal kalıyor ve aynı karta çok daha uzun diziler sığıyor.

FlashAttention işlem sayısını azaltmıyor, bellek trafiğini azaltıyor. Kare hâlâ kare: dizi iki katına çıktığında karşılaştırılacak ikili sayısı dört katına çıkmaya devam ediyor. Kareden gerçekten kurtulmak için her token'ın bütün öncekilere bakmasından vazgeçmek gerekir; bunu deneyen mimariler 86\. makalenin konusu. Uzun dizinin model cevap yazarken çıkardığı ayrı bedeli ise 26\. makale hesaplıyor.

## Sonsuz akış, sonsuz bağlam değildir

Bir modelin saatlerce, hiç durmadan konuşmasını istiyorsun ve yalnız son 1.024 token'ı tutacak yerin var. Model okuduğu token'ların ara sonuçlarını 21\. makalede adını koyduğumuz anahtar-değer önbelleğinde saklıyor. Pencere dolunca iki yolun var.

Birincisi, her adımda son 1.024 token'ı baştan hesaplamak; sağlam ama yavaş. İkincisi, yeniden hesap yapmadan önbellekteki en eski kayıtları silmek; buna **pencere dikkati** (window attention) denir ve çok daha ucuzdur. Guangxuan Xiao ve arkadaşlarının ICLR 2024'te sunduğu çalışma ikisini 13 milyar parametreli Llama 2 ile, 65.000 token'lık bir kitapta karşılaştırıyor. Baştan hesaplanan pencerede perplexity 5,43. Kayıtları silinen pencerede **5.158,07**. İki düzen de aynı son 1.024 token'ı görüyor; demek ki modeli çökerten, metnin başını atmak değil, baştaki kayıtları önbellekten silmek.

Silinen kayıtların önemi içeriklerinden gelmiyor. Dizinin ilk birkaç token'ı, anlamları ne olursa olsun, dikkatin büyük bir kısmını üstüne çeker. Yazarlar buna **dikkat çukuru** (attention sink) diyor. Açıklamaları softmax'a dayanıyor: 6\. makalede kurduğumuz gibi softmax, skorları toplamı bir olan ağırlıklara çevirir. Sorgu hiçbir önceki token'la güçlü eşleşme bulamadığında bile bu bir birimlik dikkatin bir yere dökülmesi gerekir. İlk token'lar bu iş için uygundur, çünkü nedensel maske yüzünden kendilerinden sonraki **bütün** token'lar tarafından görülürler; model onları boşaltma yeri olarak kullanmayı öğrenir. Kayıtları silinince o dikkat, ilgisiz token'lara dağılır ve sonucu bozar. Baştan hesaplanan pencerede yer boş kalmaz: kalan metnin ilk token'ları dizinin yeni başı olarak işlenir ve bu görevi onlar üstlenir.

![Dört önbellek düzeni alt alta şeritlerle gösteriliyor; şerit 65.000 token'lık bir kitabı, dolu yerler modelin kullandığı kısmı temsil ediyor. Son 1.024 token her adımda baştan hesaplanınca perplexity 5,43. Yalnız son 1.024 kayıt durunca 5.158,07. İlk 4 kayıt ile son 1.020 kayıt birlikte durunca 5,40. İlk 4 token'ın yerine 4 satır sonu konup son 1.020 kayıtla tutulunca 5,60. Ölçüm 13 milyar parametreli Llama 2 ile yapılmış; düşük perplexity iyidir.](assets/dikkat-cukuru-olcumu.svg "Şekil 3 — Dört token'ın farkı")

Şekil 3'ün son iki satırı bunu sınıyor. Yalnız ilk dört token'ın kaydı tutulunca perplexity 5,40'a dönüyor. Bu dört token'ın yerine dört satır sonu karakteri konduğunda da 5,60. Kurtaran, o token'ların taşıdığı bilgi değil, baştaki yerin dolu olması.

Softmax açıklaması için ayrı bir deney gerekiyordu. Xiangming Gu ve arkadaşları (ICLR 2025) 1 milyar parametreli bir modeli, ağırlıkların toplamını bire zorlamayan bir dikkatle eğitti. İlk token'da dikkat toplanmasını ölçen gösterge %45'ten %2,5'e indi. Yazarlar çukurun en azından bir bölümünü bu zorunluluğa bağlıyor.

Kaç kaydın gerektiği de ölçülmüş. 7 milyar parametreli Llama 2'de, toplamı hep 4.096 kayıt olan önbellekte yalnız son kayıtlar durunca perplexity 3.359,95. İlk token'ın kaydı tutulunca 11,88'e, ilk iki kayıtla 10,51'e, dördüyle 9,59'a iniyor; sekiz kayıt 9,54 veriyor, yani dörtten sonrası pek bir şey katmıyor. Yazarların açıklaması eğitim düzeninde: ön eğitimde bütün örneklerin başında duran sabit bir token olmadığı için model bu işi ilk birkaç konuma paylaştırıyor. Çöküş her modelde bu kadar sert değil: 2.048 kayıtlık önbellekle Falcon 7B'nin perplexity'si yalnız son kayıtlar durunca 17,90, ilk kayıt da tutulunca 12,12.

StreamingLLM adı verilen yöntem bu bilgiyle kuruluyor: ilk dört kayıt sabit durur, geri kalanı kayar. Model dört milyon token'lık akışı kararlı biçimde işliyor; pencereyi her adımda baştan hesaplayan yola göre 22,2 kata varan hızla. Eğitim uzunluğunun bin katı bir akışta modelin bozulmamasının nedeni, konumların metne göre değil önbellekteki sıraya göre yeniden sayılmasıdır. Model hiçbir zaman pencerenin boyundan uzun bir mesafe görmez.

Aynı nedenle pencereden çıkanı da hatırlamaz. Çalışma üç hedefi birbirinden ayırıyor: eğitilenden uzun bir akışta bozulmamak, pencereyi büyütmek ve uzun metni iyi kullanmak. İlk ikisini başarmak üçüncüsünü getirmez.

## İlan edilen sayı, bir kez daha

21\. makaledeki RULER ölçümünde on yedi modelin yalnız onu 32.000 token'da eşiğin üstünde kalabiliyordu, oysa hepsinin ilan ettiği sayı 32.000 ya da daha büyüktü. Esnetme, ilan edilen bu sayıyı büyütmenin yollarından biridir. Kullanılabilen uzunluğu ne kadar büyüttüğü, iki ayrı çalışmanın aynı modelden aldığı sayılarla görülebilir: YaRN ile 128K'ya, yani 131.072 token'a çıkarılmış 7 milyar parametreli Llama 2.

| Metin uzunluğu | Perplexity (düşük iyi) | RULER görev puanı (100 üzerinden, yüksek iyi) |
|---|---|---|
| 8K | 3,56 | 67,5 |
| 32K | 2,70 | 47,3 |
| 128K | 2,37 | 13,9 |

Metin uzadıkça model sıradaki token'ı daha iyi tahmin ediyor, görevi ise daha kötü yapıyor. RULER'ın bu tür temel modeller için eşiği 79,4; model 4K'da bile 77,3 aldığı için etkin uzunluğu 4K'nın altında sayılıyor. İlan edilen sayı bunun otuz katından fazla.

İki ölçünün ayrılması şaşırtıcı değil. Perplexity bütün token'ların ortalamasıdır ve bir token'ı tahmin etmeye çoğu zaman yakındaki cümleler yeter. Görev ise belirli bir bilgiyi bulmayı ister: model 60.000 token gerideki tek bir sayıyı kaçırırsa ortalama kıpırdamaz, cevap yanlış çıkar. 21\. makaledeki üç ölçüm, yani ortadaki bilginin kaybı, gereken bilgiyi ilgisiz metin yığınında aramanın zorluğu ve etkin uzunluğun ilan edilenin altında kalması, esnetme ile ortadan kalkmaz. Pozisyon enterpolasyonu ile YaRN'ın makaleleri uzun metindeki başarıyı perplexity'yle ve uzun metne saklanmış bir parolayı bulmayla gösteriyordu; ikincisi 21'deki samanlıkta iğne sınavının bir türüdür ve yalnız geri çağırmayı ölçer.

Kısa dizilerle eğitilmiş bir modeli uzun bir pencereye taşımak için esnetme ya da uzun dizilerle ek eğitim gerekir. Gerekli, ama yeterli değil.

Hazır bir hizmet kullanıyorsan bu takası sağlayıcı senin yerine yapmıştır; sana düşen, modeli kendi görevinde kısa ve uzun girdilerle ölçmek ve pencereyi ne kadar dolduracağına karar vermektir. Ağırlıkları kendin çalıştırıyorsan esnetmeyi açan sensin. Örneğin Aralık 2026'da baktığım Qwen3.8-27B kartı, modelin 262.144 token'ı esnetilmeden desteklediğini, ayar dosyasında YaRN açılınca 1.000.000 token'a çıkabildiğini yazıyor. Aynı kart, yaygın araçlarda oranın girdinin boyuna bakmadan sabit kaldığını ve kısa metinlerde başarıyı etkileyebileceğini söyleyip esnetmeyi yalnız gerektiğinde açmayı öneriyor. Girdin 500.000 token'sa oranı 4 değil 2 seçersin; 200.000 token'sa hiç açmazsın.

## Uzun bağlam disiplini

**Esnetilmiş modele geçerken kısa görevleri yeniden ölç.** Kayıp en açık orada görünüyor ve uzun bağlam sınavları onu göstermez. Söz sırasına bakmayı gerektiren görevleri kümene mutlaka kat.

**Akışı bellek sanma.** Sonsuz akış sağlayan yöntemler pencereyi büyütmez, modelin kaydırma sırasında çökmesini önler. Pencereden çıkan bilgi gitmiştir.

**Uzunluk, seçmenin yerini tutmaz.** Her şeyi pencereye koymak, 21\. makalede gördüğümüz gibi doğruluğu düşürebiliyor. Doğru parçayı seçip getirmenin mekanizması 41\. makalenin konusu ve uzun pencere onu gereksiz kılmıyor.

## Kaynakça

- Chen, S., Wong, S., Chen, L. & Tian, Y. (2023). *Extending Context Window of Large Language Models via Positional Interpolation*. Hakemli olmayan ön çalışma (arXiv:2306.15595). [Bağlantı](https://arxiv.org/abs/2306.15595)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Peng, B., Quesnelle, J., Fan, H. & Shippole, E. (2024). *YaRN: Efficient Context Window Extension of Large Language Models*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=wHBfxhZu1u)
- Shang, N., Zhang, L. L., Wang, S., Zhang, G., Lopez, G., Yang, F., Chen, W. & Yang, M. (2025). *LongRoPE2: Near-Lossless LLM Context Window Scaling*. ICML 2025. [Bağlantı](https://arxiv.org/abs/2502.20082)
- Dao, T., Fu, D. Y., Ermon, S., Rudra, A. & Ré, C. (2022). *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/67d57c32e20fd0a7a302cb81d36e40d5-Abstract-Conference.html)
- Xiao, G., Tian, Y., Chen, B., Han, S. & Lewis, M. (2024). *Efficient Streaming Language Models with Attention Sinks*. ICLR 2024. [Bağlantı](https://arxiv.org/abs/2309.17453)
- Gu, X., Pang, T., Du, C., Liu, Q., Zhang, F., Du, C., Wang, Y. & Lin, M. (2025). *When Attention Sink Emerges in Language Models: An Empirical View*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2410.10781)
- Hsieh, C.-P., Sun, S., Kriman, S., Acharya, S., Rekesh, D., Jia, F., Zhang, Y. & Ginsburg, B. (2024). *RULER: What's the Real Context Size of Your Long-Context Language Models?*. COLM 2024. [Bağlantı](https://arxiv.org/abs/2404.06654)
- Qwen Team (2026). *Qwen3.8-27B* model kartı (23 Aralık 2026'da bakıldı). [Bağlantı](https://huggingface.co/Qwen/Qwen3.8-27B)
