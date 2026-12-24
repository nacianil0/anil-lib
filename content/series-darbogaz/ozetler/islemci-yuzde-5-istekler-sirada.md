---
article_id: "article_8b2ff31e-92cf-4c36-b4b0-ff9359c6ad2f"
slug: "islemci-yuzde-5-istekler-sirada"
source_hash: sha256:045d71615e5a40878c7bf77a13a67888f99b69422d5a7815057997856b4e7ae3
approved_at: 2026-12-24
explains: ["little yasası", "eşzamanlılık ve paralellik", "havuz"]
relies_on: []
---

İşlemcisi boş duran bir sunucu yine de dolu olabilir, çünkü beklemekte olan her iş de içeride bir yer tutar; saniyede en çok kaç iş biteceğini, yer sayısını bir işin yerini tuttuğu süreye bölerek bulursun.

Bir sipariş sunucusunda 200 iş parçacığı var. Her istek birini alıyor, 2 saniye süren bir kargo çağrısının yanıtını bekliyor ve ancak ondan sonra bırakıyor. Kargo servisi gelen bütün çağrıları kabul ediyor. İsteğin işlemciden istediği yalnız 4 ms, çekirdek sayısı sekiz. Ekranda işlemci %5 görünüyor, bekleyen istekler ise çoğalıyor. Bu sunucu saniyede en çok kaç istek bitirir?

En çok 100 istek. Tek bir iş parçacığı 2 saniyede bir istek çıkarır, 200'ü saniyede 100. Çekirdekler kendi başına 2.000 isteğe yeterdi, ama onlara saniyede yalnız 100 istek ulaşıyor; bu da 0,4 çekirdeklik iş, yani ekrandaki %5. Başlamış ve bitmemiş işlerin sayısına eşzamanlılık denir, burada 200. O anda gerçekten çalışanların sayısı paralelliktir, burada 0,4. Sayısı sınırlı olan, bir iş için alınıp sonra geri verilen kaynaklara havuz denir; bu sunucuda dolan, iş parçacığı havuzu.

Hesabın dayanağı Little yasasıdır: içerideki ortalama iş, saniyede biten iş ile bir işin içeride geçirdiği ortalama sürenin çarpımına eşittir. Rastgele bir anda içeridekiler, son 2 saniyede girmiş olanlardır; saniyede 100 istek giriyorsa 200 istek sayarsın. Aynı çarpım gereken yeri de söyler, saniyede 120 istek için 240.

Yolda birden çok havuz varsa her birinin tavanını ayrı hesapla, en küçüğü geçerlidir. İş parçacığını 400'e çıkarırsan tavan 200 olur; beklerken iş parçacığını bırakan eşzamansız kod ise bu sınırı kaldırır. Hangisini seçersen seç çağrı yine 2 saniye sürer, yalnız sırada geçen zaman kısalır. Kargo servisi aynı anda 50 çağrı işleseydi iki yol da 50 / 2 = 25'te kalırdı ve çağrıyı azaltman, örneğin yanıtların bir kısmını önbellekten vermen gerekirdi.

Sınır işlemciye de geçebilir. İstek 4 ms yerine 400 ms işlemci işi isteseydi sekiz çekirdek saniyede 20 istekten fazlasını bitiremezdi; o zaman işi azaltır ya da çekirdek eklersin.

Arkasındaki kaynak yetişemiyorsa havuzu büyütmek sırayı yalnız taşır. Veritabanı zaten bitirebileceği kadar iş bitiriyorken bağlantı havuzunu on kat büyütürsen sorgular bu kez veritabanının içinde bekler. Yeni bağlantılar da dolduğu için içerideki iş on kat artar, hız artmaz, sorgunun orada geçirdiği süre on kat dolayında uzar; eski süreyle hesapladığın tavan artık tutmaz. 500 istemcili bir denemede havuz 50'den 500'e çıkınca bu süre 55 ms'den 569 ms'ye çıktı. İşler ortak bir noktada birbirini bekletiyorsa hız düşebilir de. Havuzu, hızın artmayı bıraktığı boya getir.

Kendi sisteminde, en yoğun dakikada saniyede kaç istek bittiğini o dakikanın ortalama süresiyle çarp ve havuzun boyuyla karşılaştır. Yakınsa havuz doludur; içeridekileri yolun ilerisindeki dolu bir havuz bekletmiyorsa sınır da odur. Ortancayı kullanma, seyrek ama çok uzun süren istekler onda görünmez.

Tavan hesabı sürekli akan iş içindir, gece başlayıp biten bir hesabın ne kadar süreceğini vermez. Bir iş elindeki bağlantıyı bırakmadan aynı havuzdan ikincisini istiyorsa da geçmez: 10 bağlantılı havuzda aynı anda başlayan 10 iş birer bağlantı alır, hepsi ikinciyi bekler ve hiçbiri bitmez.
