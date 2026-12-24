---
article_id: "article_2a577589-f315-4b03-99c4-a2016cd99753"
slug: "bu-veriyi-bellekte-tutmaya-deger-mi"
source_hash: sha256:4796d4ec2f2eecb21182de44ea155f7872a2ecbbfa952ed8313e0725d903e4f4
approved_at: 2026-12-24
explains: ["başabaş noktası", "yer kirası", "erişim ücreti", "son GiB'ın getirisi"]
relies_on: []
---

Bir veriyi bellekte tutmak, önlediği okumaların parası kapladığı yerin kirasını geçtiği sürece ucuza gelir; en seyrek hangi aralıkla okunması gerektiğini de bu iki fiyatın oranı belirler.

Bir veritabanı sunucusuna 64 GiB bellek eklemek ayda 184 dolar. Şimdiki bellek dolu, veri bulutta bir SSD'de duruyor; sunucu 8 KB'lık dağınık sayfaları tek tek okuyor. Disk faturası okuma sayısına değil hıza yazılıyor: ücretsiz payı aştığın için saniyede bir okuma daha yapabilme hakkı ayda 0,005 dolar. Kullanıcılar hızdan memnun. Bir sayfanın bellekteki yerini hak etmesi için saniyede bir mi, beş dakikada bir mi, dört saatte bir mi okunması yeter?

184 doları 64 GiB'ın sayfalarına bölünce sayfa başına ayda 0,0000219 dolar düşer. Bu yer kirası, sayfa hiç okunmasa da işler. Diskteki erişim ücreti ise sayfa ne kadar sık okunuyorsa o kadar büyür. Saniyede bir okunan sayfayı bellekte tutmak ayda 0,005 dolar kazandırır, yani kirasının 228 katını. 228 saniyede bir okunanda kazanç da 228'de birine iner ve kiraya eşitlenir. İki seçeneğin aynı paraya geldiği bu yere başabaş noktası denir ve burada beş dakikaya yakındır. Belleğin yıllardır ucuzladığına bakıp dört saat diyen, okumanın da ucuzladığını hesaba katmıyor.

Teklifi de aynı oranla tartarsın. Bir GiB'ın 2,875 dolarlık kirası saniyede 575 okumanın hakkına eşit; her GiB o kadar okuma önlemeli, 64 GiB 36.800 okuma. Sunucu sürekli yükte diske en çok 20.000 okuma gönderebiliyorsa bellek bundan fazlasını önleyemez ve teklif parasını çıkaramaz. Daha küçük bir artış çıkarabilir, çünkü bellek sık okunan sayfaları içeride tutabildiği sürece her yeni GiB daha seyrek okunanları alır. Bu yüzden son GiB'ın getirisine, yani onun önlediği okumalara bakar, 575'in altına indiği yerde durursun. Oradan sonra da daha çok okuma bellekten döner, ama eklediğin yer kazandırdığından pahalıdır. Kazancın faturada görünmesi için diskteki hız hakkını da azaltman gerekir.

Aynı sayfa, hız hakkı satmak yerine her okumaya 0,0000004 dolar yazan, S3 gibi bir nesne deposunda dursaydı aralık kısalır mıydı? Depodan sunucuya aktarım ücretsizse 13,3 saate uzar. Ay boyunca saniyede bir okuma 2.628.000 okuma eder ve depoda 1,05 dolar tutar, diskteki hakkın 210 katı. Kira aynı kaldığından okuma pahalandıkça sayfayı daha uzun tutmaya değer. Fiyatlar AWS'nin Aralık 2026 listesinden.

Erişim ücretini istek başına, kirayı kapladığın yer kadar ödersin. Tabloyu baştan sona okuyan rapor tek istekle 32 sayfa getiriyorsa tek okuma ücreti 32 sayfanın kirasını karşılamak zorunda kalır ve diskteki aralık 228'in 32'de birine, 7 saniyeye iner; diskin saniyede taşıdığı veriye ayrıca ödüyorsan 21 saniyeye. Sayfadan yalnız 1 KB'lık bir kaydı kullanıyor ve onu tek başına tutuyorsan aralık sekiz katına, yarım saate çıkar. Bellekteki kopya iki okumanın arasında eskiyip atılıyorsa hiçbir okumayı önlemez, hesap da geçmez.

Aralık, sayfanın art arda iki okumasının arasıdır. Diskteki hız hakkını en yoğun saate göre aldığın için aralığa o saatte bakarsın. O saatin ortalaması da yanıltabilir: on okumanın hepsi aynı dakikaya düşüyorsa ortalama altı dakika çıkar, ama sayfayı o dakika boyunca tutup sonra bırakmak yine kârlıdır.

Hesap yalnız parayı görür. Saatte bir açılan bir ekran 200 sayfayı art arda okuyor ve her biri 1 ms sürüyorsa okumalar 200 ms eder. Ekranın 100 ms'de açılması gerekiyorsa sayfaların en az yarısını bellekte tutarsın, başabaş noktası "tutma" dese de. Okumalar diskin tavanına dayanıp bekliyor ve yeni hız hakkı almak da diski hızlandırmıyorsa yine böyledir. Önce istediğin süreyi veren en küçük belleği bulur, üstüne ekleyeceğin için bu hesaba dönersin.
