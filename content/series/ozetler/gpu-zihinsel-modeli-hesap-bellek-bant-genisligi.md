---
article_id: "article_e6f42bd9-3589-452b-bf23-1344d9c9500e"
slug: "gpu-zihinsel-modeli-hesap-bellek-bant-genisligi"
source_hash: sha256:3b0f8ccf98d830e51e478d9545da930c6b0f36f0ddf4f0ad09460d0d1922f1ee
approved_at: 2026-12-24
explains: ["eğitim durumu", "aktivasyon belleği", "aktivasyonları yeniden hesaplama", "kullanım oranı"]
relies_on: ["model", "parametre", "gradyan", "eniyileyici", "token", "anahtar-değer önbelleği", "lora"]
---

Eğitimde kartı dolduran, modelin kendisinden çok, onu düzeltebilmek için yanında tutulanlardır.

8 milyar parametreli bir model ve 80 GB bellekli bir kart düşün. Parametrelerin çoğu ağırlıktır, yani modelin girdisini çarptığı ve eğitimde ayarlanan sayılar. Bunları 16 bitlik, yani 2 baytlık sayılarla yazarsan 16 GB eder. Modeli çalıştırmak için bu, bir de konuşmayı baştan hesaplamamak için tutulan önbellek yeter. Eğitmeye kalkınca her ağırlığın yanına dört sayı daha gelir. Biri gradyanı, yani hangi yöne düzeltileceğidir: 2 bayt. İkisi eniyileyicinin tuttuğu geçmiştir; AdamW her ağırlığın adımını, gradyanının ve gradyan karesinin ortalamasına bakarak ayarlar. İkisi de 32 bitliktir: 4 + 4 bayt. Sonuncusu ağırlığın 32 bitlik bir kopyasıdır: 4 bayt. Kopya gerekir, çünkü 16 bitte 1,0'a 0,0001 eklersen sonuç yine 1,0'a yuvarlanır. Küçük düzeltmeler ancak daha ince bir sayıda birikebilir.

Toplam, parametre başına 16 bayttır. Bu **eğitim durumu** 8 milyar parametrede 128 GB tutar ve kart daha ilk örnek işlenmeden yetmez. Kartın belleğini 16'ya bölersen durumunu alabileceği en büyük modeli bulursun: 80 GB için 5 milyar parametre.

Örnekler gelince ikinci bir yük biner. Bir ağırlık x sayısını çarpıyorsa, o ağırlığın ne kadar düzeltileceği x'e de bağlıdır; x'i sildiysen hesap yapılamaz. Bu yüzden model tahminini üretirken (ileri geçiş) çarpımlara giren ara değerler, düzeltmelerin hesaplandığı geri geçişe kadar saklanır. Tuttukları yer, yani **aktivasyon belleği**, hem modelle hem aynı anda işlenen token sayısıyla büyür. Fazla gelirse token'ları azaltabilir ya da ara değerleri atıp geri geçişte yeniden hesaplayabilirsin. Hepsini atarsan ileri geçişi bir kez daha yaparsın; geri geçiş bunun iki katına yakın sürdüğü için adım kabaca üçte bir uzar. Yalnız çok yer tutup ucuza üretilenleri atmak çok daha az uzatır. Eğitim durumunu ise bu yolların hiçbiri küçültmez.

Kart zamanını da iki işe harcar: sayıları bellekten taşımaya ve onları çarpmaya. Model cevap yazarken bütün ağırlıklar okunur, o okumayla her konuşma için tek bir token üretilir ve çip çoğunlukla veri bekler. Eğitimde aynı okuma binlerce token'a hizmet eder; büyük çarpımların süresini bu kez çarpma birimleri belirler. Daha hızlı bir bellek cevap yazmayı belirgin biçimde hızlandırır, bu çarpımları hızlandırmaz.

Yine de tepe hıza çıkılmaz. İş kartlara bölündüyse kartlar birbirini bekler. Kartın içinde de toplama gibi küçük işlemler, okudukları sayıyı bir iki kez kullanıp geçtikleri için belleği bekler. Tepe hızın ne kadarının modelin gerçekten istediği işe gittiğini **kullanım oranı** söyler; yeniden hesaplanan işlemler bu işten sayılmaz.

16 bayt, bütün ağırlıkların AdamW ile ve 32 bitlik kopyayla eğitildiği düzenin sayısıdır. Ağırlıkları dondurup yanlarına küçük matrisler eklersen, LoRA'daki gibi, donmuş ağırlık 2 baytta kalır ve 16 baytı yalnız eklenenler için ödersin. 8 milyarlık modelin bütün ağırlıklarını 16 baytlık düzende eğiteceksen tek kart yetmez, işi bölmek zorundasın.
