---
article_id: "article_c1788472-a396-467d-81bf-3ddcbaf52d50"
slug: "butun-istekler-bir-anda-durdu"
source_hash: sha256:e04697ced583b1d1a3c0dfc47b6d20514ccc44f39dd35f794e3a122023684fb1
approved_at: 2026-12-24
explains: ["canlı küme", "duraklama", "kuşak varsayımı"]
relies_on: ["çalışma kümesi"]
---

Çöp toplayıcı ölü nesneleri aramaz, yaşayanları gezer; uygulamayı durdurduğu süreyi bu yüzden hemen ölen geçici nesneler değil, bellekte tutmayı sürdürdüğün nesneler uzatır.

Bir fiyat servisi beş milyon kaydı, 1 GB veriyi kendi belleğinde tutuyor. Fiyatlar değiştikçe saniyede 5 MB yeni kayıt giriyor, eskileri çöpe dönüyor. Toplayıcının sınırı 2 GB; bellek oraya varınca bütün istekler yarım saniye duruyor, çöp toplanıyor. Bu saatte 18 kez oluyor. Biri isteklerin ürettiği, hemen ölen geçici nesneleri yarıya indirmeyi öneriyor, öteki kayıt sayısını artırmadan sınırı 4 GB'a çıkarmayı. Tek bir duruşu hangisi kısaltır?

İkisi de kısaltmaz. Toplayıcı, kodun elinde tuttuğu başvurulardan yola çıkar, ulaştığı her nesneyi işaretler. Ulaşabildiği nesnelerin tümüne canlı küme denir, ulaşamadıkları çöptür. Beş milyon kaydın hepsi canlıdır. İsteklerin çalışma kümesi, yani son dakikalarda gerçekten okunan kayıtlar ne kadar küçük olursa olsun, toplayıcı hepsine uğrar. Bu sırada bütün iş parçacıklarının beklemesine duraklama denir. Bir .NET 10 denemesinde, bellekte hiç çöp yokken, canlı nesne 1 milyondan 5 milyona çıkınca duraklama 16 ms'den 77 ms'ye uzadı.

Geçici nesneler bu geziye katılmaz. Nesnelerin çoğunun yaratıldıktan az sonra ölmesine kuşak varsayımı denir; .NET buna dayanıp yeni nesneleri ayrı bir alanda, kendi başına toplar. Geçicileri azaltmak o ayrı toplamaları seyrekleştirir, beş milyon kaydı gezen toplamaya dokunmaz.

Sınırı büyütmek duraklamaların sayısını değiştirir. 2 GB'ın 1 GB'ı kayıtlarla dolu olduğundan boş yer 1 GB'tır, saniyede 5 MB'la 205 saniyede dolar. Sınır 4 GB olunca boş yer 3 GB'a, üç katına çıkar ve duraklama saatte 18 yerine 6 kez gelir. Hesap, sınırın dolmasını bekleyen bir toplayıcı içindir; .NET daha sık toplayabilir. Yeni yeri, hiç değişmeyen kayıtlarla bile doldursan kazanç kaybolur: canlı küme 3 GB olunca boş yer yine 1 GB'tır, duraklama saatte yine 18 kez gelir ve üç kat kayıt gezildiği için uzar.

Süreyi uzatan ikinci şey, önbellekte ölen eski kayıtlardır. Uzun yaşayan bir kayıt, yenisi gelince canlıların arasında ölür. Toplayıcı işaretlemeyi bitirince yer açmak için ölülerden kalan yerleri bulur, gerekirse canlıları bir araya iter. Beş milyon canlının arasına beş milyon eski nesne serpince toplama 0,62 saniyeye çıktı; farkın çoğunu canlıların bu kez taşınmasına bağlıyoruz. Eski nesne 15 milyona çıkınca süre 0,87 saniye oldu. 4 GB'ta iki toplama arasında üç kat eski kayıt birikir, her duraklama bu yüzden uzar. Duraklamalar üçte bire seyreldiğinden, her biri üç katına çıkmadıkça saatlik toplam yine azalır. Geciken istekleri azaltmak istiyorsan sınırı büyütürsün. Hiçbir istek yarım saniye bekleyemiyorsa süreyi kısaltman gerekir.

Bunun için, durdurarak toplayan bir serviste gezilecek nesneyi azaltırsın. Denemedeki beş milyon nesnenin verisi, içinde başvuru olmayan tek bir düz dizide durunca 77 ms'lik duraklama 0,2 ms'ye indi, çünkü toplayıcı orada tek nesne görür. Yeni fiyatı dizideki yerin üstüne yazınca eski kayıt da birikmez, ama kilit koymazsan o sırada okuyan istek yarısı eski bir fiyat görebilir. Kayıtta metin gibi başka nesnelere başvuru varsa toplayıcı onları yine tek tek izler.

.NET bu geziyi varsayılan olarak arka planda, istekler çalışırken yapar; örnekteki servis bunu kapatmıştı. Beş milyon canlı nesneyle ve hiç eski kayıt yokken, çalışan bir iş parçacığının en uzun beklemesi durdurarak toplarken 90 ms, arka planda 15 ms'ydi. Gezilen nesne azalmaz, gezi işlemciyi isteklerle paylaşır; kimsenin yanıt beklemediği bir gece işinde durdurarak toplamayı seçersin. Hesap, belleği gezerek toplayan çalışma zamanları içindir; CPython ise çoğu nesneyi, onu gösteren başvuru sayısı sıfıra inince hemen bırakır.
