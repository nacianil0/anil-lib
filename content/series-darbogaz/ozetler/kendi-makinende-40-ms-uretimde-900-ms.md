---
article_id: "article_72d864f2-e54d-4d1b-90af-2b97ef837e5b"
slug: "kendi-makinende-40-ms-uretimde-900-ms"
source_hash: sha256:c5837a1a1e1b73d04f53b7701a3f4bc959694ef7c16a5641b109f44f5866d82a
approved_at: 2026-12-24
explains: ["iş ve bekleme", "gidiş dönüş", "kartezyen çoğalma"]
relies_on: ["pay"]
---

İşleri art arda yapan bir programın süresi, çalıştığı süre ile beklediği sürenin toplamıdır; süreyi bekleme dolduruyorsa daha hızlı bir işlemci neredeyse hiçbir şey kazandırmaz.

Bir sipariş sayfası veritabanına art arda 430 küçük sorgu gönderiyor. Veritabanı uygulamanın yanındayken 40 ms'de hazır oluyor. Üretimde sunucu daha güçlü, veritabanı ise başka bir makinede ve aynı sayfa 900 ms sürüyor. Diskten okuma yok, işlemci göstergeleri %3'ü geçmiyor, uygulama ile veritabanının harcadığı işlemci süresi iki yerde de 40 ms dolayında. Aradaki 860 ms'yi 430'a bölersen sorgu başına 2 ms düşer. Küçücük bir sorgu 2 ms'yi nerede geçirir?

Yolda geçirir. Uygulama bir soruyu gönderir, yanıtı almadan sonrakini soramaz. Sorunun gidip yanıtın gelmesine gidiş dönüş denir; iki program yan yanayken bunun yolu yok denecek kadar kısadır, üretimde ortalama 2 ms ekler. 430 × 2 + 40 = 900. O 860 ms içinde uygulama yanıtı, veritabanı da bir sonraki soruyu bekler, bu yüzden işlemciler boş görünür. Tek tek bakınca hiçbir sorgu göze batmaz. Uzaklığı yapay kurduğumuz bir denemede benzer bir sayfa 28 ms'den 885 ms'ye çıktı; hesap bunu %1 içinde tutturmuştu.

Beklemeyi, kaç kez gidip geldiğin ile yolun her seferinde ne kadar sürdüğü belirler; bu yüzden önerileri uygulamadan tartabilirsin. İşlemciler iki makinede de iki kat hızlansa yalnız iş kısalır; işin toplamdaki payı %4,4 olduğundan sayfa 880 ms'ye iner. Gidiş dönüşü 1 ms'ye düşürmek 470 ms verir. Aynı listeyi 3 sorguyla istersen, iş aynı kalsa bile 3 × 2 + 40 = 46 ms. Belirleyici olan sorgu sayısından çok, kaç kez gidip geldiğindir: başka bir denemede aynı 430 sorguyu iki gidiş dönüşe sığdırınca sayfa 922 ms'den 11 ms'ye indi. Kendi sayfanda gidiş dönüşleri say, birinin uzakta ortalama kaç ms uzadığını ölç, çarpıp yerel süreye ekle.

Gidiş dönüşü bire indirmek her zaman en hızlısı olmaz. 100 siparişi ve 100 notu olan bir müşteri kartını tek sorguyla istersen her sipariş her notla eşleşir ve 10.000 satır gelir; kartı, siparişleri ve notları ayrı ayrı istersen 201. Kartezyen çoğalma denen bu eşleşmede bekleme kısalır ama iş büyür: denemede tek sorgu 83, üç ayrı sorgu 8 ms sürdü. 10'ar kayıtta ise tek sorgu 3, üç ayrı sorgu 6 ms. Küçük koleksiyonları birleştirip büyüyenleri ayrı istemek iyi bir başlangıçtır; veritabanı tek sorguyu pahalı bir yoldan da çalıştırabildiği için kararı ikisini ölçerek ver.

Veritabanı uygulamayla aynı süreçte çalışıyorsa, SQLite'ta olduğu gibi, yol ortadan kalkar ve yüzlerce küçük sorgu kalabilir. İndeksi olmayan ağır sorgularda ise asıl süre veritabanının işindedir, önce o düzeltilir. Çarpım, küçük sorguların art arda gittiği sayfalarda geçerli. Boş görünen bir işlemci neyin beklendiğini söylemez: disk, başka bir oturumun kilidi ya da hattı dolduran büyük bir yanıt da aynı görüntüyü verir ve bunlarda gidiş dönüşleri azaltmak sayfayı hızlandırmaz.
