---
article_id: "article_25f56e17-b2eb-4c46-8d58-488c0f1eb3a8"
slug: "araya-kuyruk-koyduk-sorun-cozuldu-mu-ertelendi-mi"
source_hash: sha256:23dc4774d7f92b04639d661156f02104562dc66d3124d07ad35913b0cad61ea6
approved_at: 2026-12-24
explains: ["geri basınç", "sınırlı kuyruk", "geçici dalga ile kalıcı fazlalık"]
relies_on: []
---

Kuyruk, tüketicinin şu an yetişemediği işi onun sonraki boş zamanına taşır; o boş zaman hiç gelmiyorsa işi yalnız bekletir, dolunca da fazlasını reddeder.

Bir bildirim servisinin önüne bir milyonluk bir kuyruk konuyor. Kuyruk boş başlıyor, bildirimler geliş sırasıyla işleniyor. Saniyede 1.100 bildirim geliyor, tüketiciler hiç boş kalmadan 1.000'ini bitiriyor ve iki hız da gün boyu değişmiyor. Yer yoksa yeni gelen reddediliyor, yeniden gönderilmiyor. Bir milyon, saniyelik sayıların yanında çok büyük duruyor. Peki her saniye kuyrukta kaç bildirim kalıyor, en son girenin önünde kaç bildirim var?

Saniyede 100 kaldığı için bir milyonluk yer 10.000 saniyede, 2 saat 47 dakikada dolar. Son girenin önündeki bir milyon bildirim saniyede 1.000 erir, yani o yaklaşık 17 dakika bekler. Bekleme kuyruk dolmadan çok önce uzamaya başlar: on dakikada biriken 60.000 bildirim ona bir dakika ekler. Kuyruk dolana kadar ret olmadığından hata sayacı bunu göstermez. Sonrasında saniyede 100 bildirim reddedilir. Kapasiteyi iki milyona çıkarırsan dolma süresi de bekleme de iki katına çıkar, ret saniyede 100 kalır: ret, giriş eksi çıkıştır ve bu hesapta kapasite yoktur. Zaten hiç boş kalmayan tüketiciye kuyruk fazladan iş de bitirtemez. Bitmeyen böyle bir fazlalığa kalıcı fazlalık denir.

Aynı kuyruğa beş dakika saniyede 1.500, sonra 800 bildirim gelsin. 150.000 bildirim birikir, en uzun bekleyen 150 saniye bekler. Giriş 800'e inince tüketicinin saniyede 200'lük boş zamanı birikimi 12,5 dakikada eritir ve kimse reddedilmez. Bu bir geçici dalgadır. Fazlasını kapıda geri çeviren bir servis o boş zamanı kullanamazdı.

Kendi kuyruğunda önce fazlalık sürerken birikecek işi, girişle çıkışın farkını süreyle çarparak bul. Sonra üç şeye bak. Birikim kuyruğa sığıyor mu? Çıkış hızına bölünce bulduğun bekleme, çıkış yavaşlamadığı sürece, işin süre sınırının altında mı? Birikim sonunda eriyor mu? Bir dalga erimeden öteki geliyorsa ilk iki soruyu ulaşılan en yüksek birikimle sorarsın. Üçüne de evet diyebiliyorsan kuyruk işini görür. Tek eksik yerse kapasiteyi büyüt. Gündüz sekiz saat boyunca çıkıştan saniyede 300 fazla iş gelen bir akışta 8,64 milyon iş birikir; saniyede 1.000 çıkarken en çok 2 saat 24 dakika bekler, gece giriş 400'e inince de dört saatte erir. İş on iki saat bekleyebiliyorsa bu büyüklükte bir kuyruk doğru seçimdir.

Bekleme sınırı aşıyorsa ya da birikim hiç erimiyorsa daha büyük kuyruk çare olmaz. Ya çıkışı artırırsın ya da göndereni yavaşlatır, işini reddedip bunu ona bildirirsin; buna geri basınç denir. Reddedeceksen sınırlı kuyruk kullan, yani en çok kaç iş alacağını baştan belirle. Çıkış hızı düşmedikçe süre sınırı çarpı çıkış hızı en büyük boyu verir: en çok bir dakika bekleyebilen iş için 60 × 1.000 = 60.000. Dolunca kimin dışarıda kalacağını da sen seç; bazı ürünlerde varsayılan, en eskiyi atmaktır. Ekrandaki anlık fiyatta her ürünün yalnız son fiyatını tutmak yeter, bir siparişi ise atamazsın.
