---
article_id: "article_fe3deee8-df80-4e54-be55-cc8ad74ac9b2"
slug: "cpu-zamanlama-olcutler-kurallar-ve-geri-besleme"
source_hash: sha256:6d84792e88430bf438b090240a66ae29ee68db8b31792e93476b4fb5d9dc380e
approved_at: 2026-12-24
explains: ["dönüş süresi", "tepki süresi", "ilk gelen önce", "en kısa iş önce", "önkesme", "açlık", "round-robin", "zaman dilimi", "geri besleme kuyruğu"]
relies_on: ["çekirdek", "bağlam anahtarı"]
---

Birkaç iş aynı işlemciyi beklerken sırayı kime vereceğin, neyi kısaltmak istediğine bağlıdır. İşin gelişinden bitişine kadar geçen zaman **dönüş süresi**, gelişinden ilk kez çalışmasına kadar geçen zaman **tepki süresidir**; birini kısaltan kural ötekini uzatabilir.

Önce dönüşe bak. A 100 birim, B ile C 10'ar birim sürsün, üçü birlikte gelsin. İlk geleni önce çalıştırırsan işler 100, 110 ve 120'de biter, ortalama 110 olur. En kısa işi öne alırsan bitişler 10, 20 ve 120, ortalama 50'dir. Kısayı öne almak kazandırır, çünkü önde duran uzun işle hemen ardındaki kısanın yerini değiştirince kısa iş uzunun bütün süresi kadar erken, uzun iş yalnız kısanın süresi kadar geç biter; toplam küçülür.

Bir kez doğru seçmek yetmez. B ile C onuncu birimde gelirse A çoktan başlamıştır; sonuna kadar beklenirse ortalama 103,33'e çıkar. Çalışan işi yarıda kesebilmeye **önkesme** denir. A onuncu birimde durur, B ile C biter, A kalanını tamamlar ve ortalama yine 50 olur. Bedelini uzun iş öder: kısalar gelmeyi sürdürürse ona hiç sıra gelmez; buna açlık denir.

Kimse ilk cevabını uzun beklemesin istiyorsan işlemciyi kısa dilimlerle sırayla dolaştırırsın. **Round-robin** budur: N iş varsa kimse ilk çalışması için N − 1 dilimden çok beklemez. Dönüşte en kısa iş önceye yetişemez, çünkü kısa iş bitene kadar işlemciyi uzunla paylaşır. Üç iş birlikte gelip küçük dilimlerle dönerse B ile C 10 ve 20 yerine 30'a doğru, A yine 120'de biter. Ortalama yaklaşık 60 olur: 50'den kötü, 110'dan iyi.

Dilimi istediğin kadar küçültemezsin. İşten işe her geçiş, yani bağlam anahtarı, sabit bir zaman yer. Geçiş 6 mikrosaniyeyse 10 milisaniyelik dilimde kayıp on binde altıdır, 100 mikrosaniyelik dilimde yüzde altıya yaklaşır.

Gerçekte çekirdek işlerin ne kadar süreceğini bilmez; elinde yalnız ne kadar çalıştıkları vardır. Geri besleme kuyruğu bununla yetinir. Her yeni işi kısa sayıp en üst sıraya koyar, payını harcayanı bir alt sıraya indirir. İlk pay 10 birimse geç gelen B ile C inmeden biter, A iner ve ortalama, hiçbir süre bilinmeden 50 çıkar. Belirli aralıklarla herkes yeniden yukarı alınır ve harcamalar sıfırlanır: uzun iş aç kalmaz, arada payını doldurmayacak kadar az çalışan etkileşimli iş de hiç inmez.

Geçmişe bakmak her zaman işe yaramaz. B ile C 30'ar birim sürseydi ilk paylarını aşıp A gibi inerlerdi ve çekirdek onları uzun işten ayıramazdı. Süreler bilinse bile en kısa iş önce yalnız ortalama dönüş için en iyidir; işler farklı anlarda geliyorsa kesebilmen ve kesmenin neredeyse bedelsiz olması da gerekir. Tuşa basıp cevap bekleyen biri varsa ortalaması daha kötü olan round-robin ona daha iyi gelir.
