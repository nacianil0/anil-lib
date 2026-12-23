---
article_id: "article_e97ef8ba-1ea2-4ffd-9c0d-53c0df68ba95"
slug: "sinir-aglari-katmanlarin-icinde-ne-oluyor"
source_hash: sha256:029599f85489993f2a3a691aaa7eaf8efbb900f862334af4e881a57f7122fe1b
approved_at: 2026-12-23
explains: ["sinir ağı", "nöron", "ağırlık", "sapma", "aktivasyon", "katman", "temsil", "geriye yayılım", "relu"]
relies_on: ["model", "eğitim", "kayıp", "gradyan inişi"]
---

Tek bir düz çizginin ayıramadığı şeyleri ayırmanın yolu, girdiyi önce işi kolaylaştıran başka sayılarla yeniden yazmaktır. Sinir ağı bunu üst üste dizilmiş, nöron denen küçük hesap birimleriyle yapar ve nasıl yazacağını kendi hatasından öğrenir.

Nöron girdilerini ağırlık denen ayarlanabilir sayılarla çarpıp toplar, sapma denen bir sayı ekler, sonra sonucu büker. Bükmeye aktivasyon denir; en basiti eşiktir: toplam sıfırı aşarsa 1, aşmazsa 0. Tek nörondan şu kuralı iste: iki girdiden yalnız biri açıksa 1, ikisi de kapalı ya da açıksa 0. Dört durumu bir karenin köşelerine koyunca 1'ler bir köşegenin, 0'lar öbürünün uçlarına düşer. Nöron, toplamın tam sıfır olduğu yerde karar değiştirir ve bu yer düz bir çizgidir. 1'ler çizginin bir yanında kalsaydı aralarındaki orta nokta da o yanda kalırdı, 0'larınki de öbür yanda. Oysa iki köşegenin orta noktası aynıdır; böyle bir çizgi yok.

Araya iki nöron koy. İkisi de girdileri toplar; birinin sapması −0,5, öbürününki −1,5'tir, yani biri toplam 0,5'i, öbürü 1,5'i aşınca 1 der. Birincisi "en az biri açık mı?", ikincisi "ikisi birden açık mı?" sorusunu cevaplar. Yalnız biri açık olan iki köşe aynı cevap çiftini verir: evet, hayır. Çıkıştaki nöron birinci cevaptan ikinciyi çıkarır, fark 0,5'i aşarsa 1 der ve kural tutar. Aynı girdiye birlikte bakan nöronlar bir katman kurar; katmanın girdinin yerine koyduğu yeni sayılara da girdinin **temsili** denir.

Bunu mümkün kılan bükmedir. Aradaki iki eşiği kaldırırsan iki nöronun farkında girdiler birbirini götürür, geriye sapmaların farkı kalır: dört köşede de 1. Çıkış nöronu köşeleri ayırt edemez. Tartılı toplamların tartılı toplamı yine tek bir tartılı toplam olduğu için, bükmesiz yüz katman da tek katmandan fazlasını yapamaz. Bükme varsa her nöron, sonucun gidişini sapmasının belirlediği yerde değiştirebilir; yeterince nöron kıvrılan bir ilişkiyi de izler.

O iki soruyu biz seçtik. Ağ kendi sorularını bulacaksa aradaki ağırlıkların hangi yöne oynayacağını bilmek gerekir, oysa doğru cevap yalnız çıkışta bellidir. Aradaki nörona doğru cevap gerekmez; onu birazcık oynatınca kaybın, yani yanlışlığı ölçen sayının ne kadar değiştiğini bilmek yeter. Nöron sonraki sayıyı 3 kat, o sayı da kaybı 2 kat oynatıyorsa etkisi 6 kattır. Yol boyunca çarparsın, kayba giden yollar birden çoksa sonuçlarını toplarsın. Bu hesabı sondan başa doğru yapmaya **geriye yayılım** denir. Sondan başlanır, çünkü kayba yakın çarpanlar bir kez bulunup önceki bütün ağırlıklar için yeniden kullanılır. Yoksa her ağırlık için ağı baştan çalıştırmak gerekirdi. Ardından her ağırlığı, kaybı büyüten yönün tersine ve etkisiyle orantılı biraz oynatırsın; bu adımın adı gradyan inişidir.

Çarpanlardan biri sıfırsa o yoldan öğrenme geçmez. Sert eşik küçük bir oynamaya ya hiç cevap vermez ya da birden atlar. Bu yüzden öğrenen ağlarda yerine eğimi olan, küçük oynamayı ölçülü geçiren bir bükme konur. Sık kullanılan ReLU eksi toplamı 0 yapar, artı toplamı olduğu gibi geçirir; toplamı her örnekte eksi kalan bir ReLU nöronu ise öğrenemez. Eğim hep 1'in epey altındaysa ve ağırlıklar bunu telafi edecek kadar büyük değilse uzun çarpım söner, ilk katmanlara neredeyse hiçbir şey ulaşmaz.

Uygun ağırlıkların var olması, eğitimin onları bulacağını göstermez. Yukarıdaki kuralı iki ara nöronlu bir ReLU ağı tam olarak verebilir; ama denememizde 1.000 rastgele başlangıçtan yalnız 215'i onu öğrendi. Görüntü ağlarında katmanların kenardan şekle, şekilden nesneye ilerlediği de gözlendi, ama bu her ağ için kural değildir.
