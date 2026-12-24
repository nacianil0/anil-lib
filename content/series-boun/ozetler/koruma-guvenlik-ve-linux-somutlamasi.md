---
article_id: "article_bddae659-cf24-4e95-8ee4-bb58bd68f65c"
slug: "koruma-guvenlik-ve-linux-somutlamasi"
source_hash: sha256:8b94ff9a3f0852e880a1962a4e7af1d5f540fbc4a68eac24c70c61e29c863d0a
approved_at: 2026-12-24
explains: ["erişim denetim listesi", "yetenek"]
relies_on: ["çekirdek", "süreç", "inode", "dizin"]
---

Kimin hangi dosyaya ne yapabileceği tek bir tabloya yazılabilir: satırlarda kullanıcılar, sütunlarda dosyalar, hücrelerde izinler. Bütün tutulursa aranan izin dosyanın uzağında kalır ve her yeni kullanıcı, her dosya için bir hücre daha ekler. Sistemler bu yüzden tabloyu parçalar; hangi kenarını sakladıkları, hangi işin kolay hangisinin zor olacağını belirler.

Sütunu dosyanın yanında saklarsan **erişim denetim listesi** elde edersin. Dosyaya kimin eriştiği tek yerde görünür, izin de tek yerden silinir. Bir kişinin nelere eriştiğini bulmak içinse bütün dosyaları taramak gerekir. Satırı kişiye verirsen her izin bir anahtara döner; buna **yetenek** denir. Kapıda kimlik sorulmaz, anahtarın olması yeter. "Bağlantıyı bilen açabilir" diye paylaşılan bir belge böyledir. Kişinin nelere eriştiği hemen görünür, ama yalnız birinin iznini geri almak zordur: ya ondaki anahtarın bütün kopyalarını bulursun ya da kilidi değiştirip herkesin anahtarını birden geçersiz kılarsın.

Unix dosyanın listesini dokuz bite indirir: sahip, dosyanın tek grubu ve geri kalan herkes için ayrı ayrı oku, yaz, çalıştır. Grup, birçok dosyada kullanılabilen bir kişi listesidir. Dokuz bitin boyu değişmez, bu yüzden inode'a, yani dosyanın diskteki künyesine sığar. Künye açılışta zaten okunduğundan izne bakmak ek okuma istemez.

Linux iki parçayı da kullanır. Ayşe'nin `rapor` dosyasını kendisi okuyup yazabilsin, Barış'ın bulunduğu grup yalnız okuyabilsin, başkaları hiç erişemesin. Barış dosyayı açmak isteyince çekirdek bu üç izin takımından yalnız birine bakar: sahipse sahibinkine, sahip değil ama gruptaysa grubunkine, ikisi de değilse sonuncusuna. Barış yazmak için açmak isterse reddedilir, okumak için isterse izin çıkar. Çekirdek kendi belleğinde "bu dosya okumak için açıldı" diyen bir kayıt kurar ve programa kaydın numarasını verir, diyelim 3. Bu kayıt bir yetenektir. Başka bir sürecin 3 yazması işe yaramaz, çünkü her sürecin numarası yalnız kendi tablosunda aranır ve tablo çekirdektedir.

Sonraki okumalar izin bitlerine dönmez, kayda bakar: böyle bir kayıt var mı, bu iş için mi açılmış? Böylece dosyayı dizinlerde arama ve izni denetleme işi bir kez yapılır. Ama Ayşe, Barış okurken grubun iznini kaldırırsa liste değişir, verilmiş anahtar durur. Barış okumayı sürdürür; ancak dosyayı kapatıp yeniden açmak isterse reddedilir. İzni hemen kesmek için kaydı kapattırmak gerekir, örneğin süreci sonlandırarak.

Dokuz bit, sahip dışındakiler ikiden çok farklı izin takımı istediğinde yetmez. Barış okuyup yazsın, Cem yalnız okusun, Deniz hiç erişmesin dersen üç ayrı takım iki sınıfa sığmaz ve ad ad yazılan bir liste gerekir. Açılıştaki tek denetim her yerde geçerli değildir: ağ üzerindeki dosya sisteminde okuma isteklerini de sunucu denetler ve kalkan izin açık dosyadan okumayı durdurabilir. Barış'ın parolası çalınmışsa hiçbir saklama biçimi yardım etmez; denetimler doğru çalışır ve yanlış kişiye izin verir.
