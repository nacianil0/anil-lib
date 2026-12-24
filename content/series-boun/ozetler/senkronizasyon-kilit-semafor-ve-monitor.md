---
article_id: "article_1bc01092-4bf4-45a1-b988-21c19516d4d1"
slug: "senkronizasyon-kilit-semafor-ve-monitor"
source_hash: sha256:63334e9f964d30f9785ded7657fc0677407e367f904c35912a0eda0da8eb122a
approved_at: 2026-12-24
explains: ["kilit", "semafor", "koşul değişkeni"]
relies_on: ["iş parçacığı", "bağlam anahtarı", "çekirdek"]
---

Bir yerin boş olduğuna bakmakla orayı almak iki ayrı adımsa, iki iş parçacığı da boş görüp içeri girebilir. Ortak bir sayacı değiştiren kod gibi, aynı anda yalnız birinin çalıştırması gereken parçaya kritik kesim denir. **Kilit** onun kapısındaki ortak değişkendir: alan girer, ötekiler bekler, çıkan bırakır.

Kilidi sıradan bir bayrakla kurmayı dene; 0 boş, 1 dolu olsun. Birinci iş parçacığı 0 okur ama 1 yazamadan durdurulur. İkincisi de 0 okur, 1 yazar ve girer. Birincisi sıra ona gelince bayrağa yeniden bakmaz; elindeki eski 0'a güvenip 1 yazar ve o da girer. Okuduğu değer, o davranana kadar eskimiştir.

Donanımın test-and-set komutu bu boşluğu kapatır: eski değeri okuyup yerine 1 yazmayı tek bir bölünmez işlem yapar. İlk gelen 0 alır ve bayrak o anda 1 olur; ikinci gelen 1 alır ve bekler. Kaç kişi denerse denesin içeride en çok bir kişi olur, çünkü bayrak 1'i geçmez ve hep içeridekilerin sayısına eşittir: 0 alan girerken onu 1 yapar, 1 alan hiçbir şeyi değiştirmez, çıkan 0'a indirir.

Bu, iki kişinin aynı anda girmesini önler, ama senin bir gün gireceğini söylemez. Çıkan kişi senden önce davranıp sınırsız kez yeniden girebilir. Sıra numarası dağıtan bir kilitte ise N iş parçacığı varsa numaranı aldıktan sonra önüne en çok N − 1 kişi girer.

Bekleyen ya bayrağa bakarak döner ya da uyur. Dönen işlemciyi boşa harcar. Uyuyan iki bağlam anahtarı öder: işlemci bir kez ondan başkasına, bir kez de geri ona geçer. Bu yüzden kilidin bırakılmasına bu bedelden az kaldıysa ve kilidi tutan başka bir işlemcide çalışıyorsa dönmek kazanır. Tek işlemcide kazanmaz, çünkü sen dönerken o çalışamaz.

Uyumak baştaki boşluğu yeniden açar. Bayrağı 1 gördün ve uyumaya karar verdin; tam uyumadan önce kilit bırakıldı. Uyandırma, uyuyan kimse bulamadığı için kaybolur, sen de sonra uyur ve kalkmayabilirsin. Çare yine bakmakla davranmayı birleştirmektir: çekirdek, bayrağın hâlâ 1 olduğuna bakmakla seni uyutmayı tek adımda yapar.

Kilidin boşalması dışında bir olayı beklemek için iki araç var. **Semafor** ortak bir sayaçtır: geçmek isteyen onu bölünmez biçimde bir azaltır, sıfırsa bekler; bir başkası artırınca biri geçer. 1 ile başlarsa kilit gibi çalışır, 0 ile başlarsa bir işin bittiğini haber verir. Haber önce gelirse sayaçta 1 olarak durur. **Koşul değişkeni** ise "listeye bir öğe gelsin" gibi bir koşul için uyuyanların kuyruğudur ve bildirimi saklamaz. Bu yüzden bekleyen, koşula kilidi tutarken bakar ve kilidi bırakmakla uyumayı tek adımda yapar. Koşulu değiştirip bildirecek olan da aynı kilidi almak zorundadır; kilit ancak bekleyen kuyruğa girince boşaldığından onu orada bulur. Uyanan, kilidi geri alıp koşula yeniden bakar, çünkü arada başkası durumu değiştirmiş olabilir.

Kilit veriyi kilitlemez, yalnız aynı kilidi isteyenleri bekletir. Sayacı kilit almadan artıran tek bir satır korumayı bozar: kilidi tutan 50 okumuşken o satır 51 yazar, tutan da üstüne 51 yazar ve bir artırma kaybolur. İçeri giren, hata verip kilidi bırakmadan çıkarsa bekleyenlerin hiçbiri giremez.
