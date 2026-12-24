---
article_id: "article_67f7d9a7-8875-4e16-be04-f811aff7a805"
slug: "veriyi-siraladin-dongu-hizlandi"
source_hash: sha256:b92b71c8f2b2b1898d4daa38d8e6b4c4911500fb6b73bbee0a9530d4acf78fb2
approved_at: 2026-12-24
explains: ["dallanma tahmini", "tahmini çalıştırma", "yanlış tahminin bedeli"]
relies_on: []
---

İşlemci bir `if`'in cevabını beklemez, önceki cevaplara bakıp bir yol seçer ve ilerler; kısa bir döngünün süresini bu yüzden yaptığı işten çok, o seçimin ne sıklıkla tuttuğu belirleyebilir.

Bir dizide 0 ile 255 arasında, gelişigüzel duran 32.768 puan var. Döngü, 128 ve üstündekileri topluyor. Diziyi 5.000 kez okumak .NET 10'daki denememizde 531 ms sürüyor. Aynı diziyi saat başlamadan sıralayınca toplama sayısı, okunan bayt ve sonuç aynı kalıyor, süre kısalıyor. Kaç milisaniyeye iner dersin?

70 ms'ye iniyor. Karışık dizide puan başına 3,24 nanosaniye geçiyordu, sıralı dizide 0,43; aradaki 2,8 nanosaniye toplamaya gitmiyor. İşlemci işleri üst üste bindirir: bir karşılaştırmanın cevabı gelmeden sonraki puanlara başlar. Bunun için `if`'in ne diyeceğini kestirmesi gerekir, buna dallanma tahmini denir. Seçtiği yolu doğruluğu belli olmadan yürütmesi tahmini çalıştırmadır. Tahmin tutarsa hiç beklememiş olur. Tutmazsa o yolda başladığı her şeyi atar, doğru yola baştan girer; yitirdiği süre yanlış tahminin bedelidir. Sıralı dizide `if` önce hep "hayır", sonra hep "evet" der ve işlemci birkaç kez yanılır. Karışık dizide yarıya yakınında yanılır. Puanların yarısında yanılmak puan başına 2,8 nanosaniye eklediyse bir yanılma 5,6 tutar. Yanılmaları sayaçla saymadık, bunu süreden çıkardık; işlemcimizin ailesinde ölçülmüş bedel, saat hızına göre 3,5 ile 8,7 nanosaniye arası.

Aynı puanlar bir küçük, bir büyük diye dizilince de süre 67 ms. Dizi sıralı değil, puanların yine yarısı eşiği geçiyor, ama "evet"ten sonra hep "hayır" geldiği için sıradaki cevap öncekilerden okunuyor. Hızı getiren bu okunabilirlik, sıralamak onu sağlamanın bir yolu. Sıralamanın kendisi puan başına 37 nanosaniye tutuyor, her geçişte 2,8 kazandırıyor ve ancak 14. geçişte ödeniyor. Her dizi bir kez okunuyorsa sıralamazsın.

Karışık diziyi tek geçişte hızlandırmak için `if`'i kaldırırsın. Puandan 128 çıkarırsın; sonucun eksi olup olmaması koşulun cevabıdır. Bu işaretten bir sayı kurarsın: koşul tutunca bütün bitleri 1, tutmayınca 0. Puanı bu sayıyla, yani maskeyle bit bit VE'lersen küçük puan sıfır olur, büyük olduğu gibi kalır; hepsini toplarsın, seçilecek yol kalmaz. Maske puan başına 0,63 nanosaniye sürdü, sıralı dizideki, hemen hiç yanılmayan `if`'ten 0,20 uzun. Bu fazlayı her puanda ödersin, 5,6'yı ise yalnız yanılınca. İçinde tek toplama olan bu döngüde, bizim makinede ikisi, puanların 0,20 / 5,6 = %3,6'sında yanılınca eşitlenir; bundan belirgin biçimde sık yanılan `if`'te maske kazanır, sınıra yakınsan ölçersin. Eşiği geçenlerin payına değil yanılmaların payına bakarsın: karışık dizide puanların %75'i geçiyorsa hep "evet" diyen işlemci %25 yanılır ve maske önde kalır; bin kayıttan birini reddeden bir doğrulamada `if` hemen hiç yanılmaz, ona dokunmazsın.

`if`'in içindeki iş pahalıysa hesap döner. Karışık dizide, toplamadan önce üs alan bir gövdeyle maske 30,2, `if` 18,4 nanosaniye sürdü, çünkü maske o hesabı eşiği geçmeyen puanlar için de yapıyor. Gövde kayıt yazıyor ya da ileti gönderiyorsa `if`'i kaldırmak sonucu bozar. Karışık dizinin fazlası bir milyon puanda 2,8 ms eder; puanlar her istekte veritabanından geliyorsa önce sorguya bakarsın. Derleyici de fark yaratır: .NET 10'da toplanacak sayıyı `?:` ile seçmek dallanmayı kaldırmadı, süre de kısalmadı; C derleyicisi gcc ise iyileştirme açıkken bunu dener, başarırsa iki dizi aynı sürer.

Listenin ikinci sayfasını önceden çekmek de cevabı beklemeden işe başlamaktır. Kazanmayı beklediğin süre boşa giden işin bedelinden büyükse önden başlarsın. Boşa çekilen sayfa veritabanına gerçek bir sorgu gönderir; veritabanı boşken bu bedel küçüktür. Kullanıcıların onda biri ikinci sayfaya geçiyorsa ve veritabanı kaldırabileceği yükün sınırındaysa on sorgunun dokuzu öteki istekleri bekletir.
