---
article_id: "article_9eddc8ae-eab4-485e-b9d9-e4b2e73635f4"
slug: "sanal-bellek-talep-sayfalama-ve-degistirme"
source_hash: sha256:dbac0069ee6fc68f2a5bac36841568aaf6a61bd05cad80a077dd93cfb31ee88a
approved_at: 2026-12-24
explains: ["sanal bellek", "sayfa hatası", "fifo", "lru", "saat algoritması", "çırpınma"]
relies_on: ["süreç", "adres uzayı", "sayfa tablosu"]
---

Bir programın bütün belleğinin aynı anda fiziksel bellekte durması gerekmez, çünkü program kısa sürede ayırdığı sayfaların küçük bir bölümüne dokunur. Sayfa, adres uzayının sabit boylu parçalarından biridir; bellekte oturduğu yere çerçeve denir. Dokunulmayan sayfalar diskte bekleyebilir ve bellek bütün sayfaların önbelleği gibi çalışır. Bu düzene **sanal bellek** denir.

Sayfa tablosunda her sayfanın bellekte olup olmadığını söyleyen bir bit vardır. Bit 0 ise donanım komutu tamamlayamaz ve denetimi işletim sistemine bırakır; bu olay **sayfa hatasıdır**. İşletim sistemi önce adresin sürece ait olup olmadığına bakar, değilse süreci sonlandırır. Aitse sayfayı getirir ve aynı komutu baştan çalıştırır; program hiçbir şey fark etmez.

Getirmek pahalıdır. Bellek 100 nanosaniyede, dönen disk 10 milisaniyede cevap veriyorsa bin erişimden yalnız birinin diske gitmesi bile erişim başına 10 mikrosaniye ekler, ortalamayı 101 katına çıkarır. Bu yüzden bellek dolunca hangi sayfanın atılacağı önemlidir. En iyisi, en geç istenecek sayfayı atmaktır: daha erken isteneni atan bedelini daha erken öder ve karşılığında bir şey kazanmaz. Gelecek bilinmediği için bu kural uygulanamaz, öteki kuralları ölçmeye yarar.

Uygulanabilen kurallar geçmişe bakar. Üç çerçeve olsun ve sayfalar 0, 1, 2, 0, 1, 3, 0, 3, 1, 2, 1 sırasıyla istensin. 3 geldiğinde bellekte 0, 1 ve 2 vardır. FIFO en eski geleni, yani 0'ı atar; hemen sonraki istek 0'dır. LRU en uzun süredir dokunulmayanı, yani 2'yi atar; geleceği bilen kural da onu seçerdi. Dizinin sonunda FIFO 4, LRU 6 kez aradığını bellekte bulur. LRU'nun dayanağı, az önce kullanılan sayfanın büyük olasılıkla yakında yine kullanılmasıdır.

Belleği büyütmek de iki kuralda farklı sonuç verir. LRU'da N çerçeve hep en son dokunulan N sayfayı tutar; bir çerçeve eklersen aynı sayfalar ve bir fazlası durur, sayfa hatası artamaz. FIFO'da ise sayfayı yalnız yeniden yüklenmek gençleştirir. Küçük bellekte atılıp geri gelen sayfa genç sayılırken, büyük bellekte hiç atılmayan aynı sayfa yaşlı kalır ve daha önce atılabilir. Bir dizide FIFO üç çerçeveyle 9, dört çerçeveyle 10 sayfa hatası verir.

LRU'nun bedeli, sırayı her bellek erişiminde güncellemektir. Donanım bunun yerine sayfa başına tek bit tutar ve sayfaya dokunulunca onu 1 yapar. Saat algoritması yer gerektiğinde sayfaları sırayla dolaşır: biti 1 olanın bitini silip geçer, 0 olanı atar, çünkü ona son bakıştan beri dokunulmamıştır. Çoğu zaman LRU'ya yakın sonuç verir. Bütün sayfalara dokunulmuşsa bit kimseyi ayırt edemez ve saat FIFO gibi davranır.

LRU, geçmişin geleceğe benzediğine oynar. 50 sayfa hep aynı sırayla isteniyor ve 49 çerçeve varsa her seferinde tam sıradaki sayfayı atar, bir kez bile isabet etmez. Süreçlerin aynı dönemde dokunduğu sayfalar toplamda belleğe sığmıyorsa hiçbir kural yetmez: biri için getirilen sayfa ötekininkini attırır, hepsi diski bekler, işlemci boş kalır. Bu duruma çırpınma denir ve çaresi bir süreci bekletmek ya da bellek eklemektir.
