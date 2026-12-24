---
article_id: "article_c7710554-6339-4421-93a4-575e15abc1bb"
slug: "veritabanlari-iliskisel-model-indeks-ve-transaction"
source_hash: sha256:eb8953d65d28c64ed90ae5ba9527865f77b126840492c70ee37ba1ee12872ac0
approved_at: 2026-12-24
explains: ["indeks", "transaction", "sıralanabilirlik"]
relies_on: ["dağılım", "kilit"]
---

Veritabanında ne istediğini sen söylersin, nasıl yapılacağını sistem üstlenir; sonuç, sistemin dayandığı varsayımlar tuttuğu sürece iyidir.

Bir milyon siparişlik bir tablodan 4217 numaralı müşterinin siparişlerini istiyorsun. Sorguda satırların diskte nerede durduğu yazmaz. Sistem ya tabloyu baştan sona okur ya da bir **indeks** kullanır. İndeks, tablonun yanında sıralı tutulan ikinci bir yapıdır ve bir değerden, o değeri taşıyan satırların yerine götürür. Bedeli yazarken ödenir, çünkü her yeni sipariş indekse de eklenir.

Disk veriyi bloklar hâlinde verir ve seni bekleten, okunan blok sayısıdır. Bir bloğa 40 sipariş sığıyorsa tablo 25.000 blok tutar. 4217'nin 10 siparişi için indeks üç blokta doğru yere iner, sonra her sipariş için en çok bir blok daha okur: 13 okuma. Şimdi siparişlerin 300.000'i bir toptancının olsun. Bu satırlar bütün bloklara dağılmıştır; indeks tablonun tamamını okutur, üstüne kendi bloklarını da ekler. Ölçü buradan çıkar. Tam tarama her okumada 40 satır getirir, dağınık satırlara tek tek giden indeks bir satır. Öyleyse indeks ancak 40 satırda birden azı, yani yüzde 2,5'ten azı aranıyorsa kazanır.

Yüzde 2,5 genel bir kural değildir. Satırlar büyüdükçe bloğa daha az satır sığar ve eşik yükselir. Dağınık okuma art arda okumadan dört kat pahalıysa eşik yüzde 0,6'ya iner. Aranan satırlar diskte yan yana duruyorsa ya da istediğin her şey indeksteyse indeks de her okumada çok satır getirir ve eşik neredeyse kalkar.

Sistem kaç satır geleceğini sorguyu çalıştırmadan bilemez, kestirir. Elinde yalnız 100.000 farklı müşteri bulunduğu bilgisi varsa herkese 10 sipariş biçer ve toptancı için de indeksi seçer. Sayımı yenilemek bunu düzeltmez. Müşteri sayısı doğrudur; yanlış olan, siparişlerin eşit dağıldığını varsaymaktır. Toptancı gibi sık geçen değerlerin payını ayrıca tutmak gerekir.

Sistemin üstlendiği ikinci iş, birlikte olması gereken adımları korumaktır. **Transaction**, adımlarının ya hepsi olan ya hiçbiri olmayan bir iş birimidir: havalede para bir hesaptan düşer, ötekine eklenmeden makine kapanırsa ilk adım geri alınır. Birçok transaction aynı anda çalışırken de sonuç doğru kalmalıdır. Sistem senin kuralını bilmez, ama şuna dayanır: her biri tek başına kuralı koruyorsa, art arda çalıştıklarında da kural korunur. O hâlde birlikte çalışmanın sonucu, okudukları değerler de içinde, onları herhangi bir sırayla teker teker çalıştırınca da çıkabiliyorsa doğrudur. Buna sıralanabilirlik denir.

Bir müşterinin iki hesabında 50'şer lira var ve toplam sıfırın üstünde kalmalı. İki transaction aynı anda toplamı 100 görür, "90 çekersem 10 kalır" der ve her biri ayrı hesaptan çeker. Toplam −80 olur. Teker teker çalışsalardı ikincisi 10 görür, çekmezdi; −80 hiçbir sıradan çıkmaz. İkisi de okuduğu bakiyeleri sonuna kadar kilitleyip değişime kapatsaydı, para çekerken her biri ötekinin kilidini beklerdi. Sistem birini geri alırdı; o da yeniden denendiğinde 10 görür, çekmezdi.

İki ölçünün de geçmediği yerler var. Tablonun tamamı bellekteyse disk beklenmez ve blok sayarak bulduğun eşik anlamını yitirir. Toplama bakmadan para çeken bir transaction ise tek başına çalışırken de kuralı bozar; onu ötekilerle sıraya dizmek sonucu doğru yapmaz.
