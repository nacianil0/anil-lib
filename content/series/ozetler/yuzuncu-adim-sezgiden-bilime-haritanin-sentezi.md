---
article_id: "article_16f62c83-18b8-47c7-8ea4-8dd458511c53"
slug: "yuzuncu-adim-sezgiden-bilime-haritanin-sentezi"
source_hash: sha256:7c31e5e0e249eb0e8fad373e11213e6d080795cae079a7724125c2734341fae7
approved_at: 2026-12-24
explains: ["ölçüm koşulu"]
relies_on: ["model", "dil modeli", "eğitim", "parametre", "token", "ajan"]
---

Bir modelin aldığı puan yalnız modeli anlatmaz, hangi koşulda alındığını da içinde taşır; koşul değişince aynı modelin puanı da değişebilir.

Bir dil modeli çoktan seçmeli bir sınavda 53,1 alıyor. Sorular ve seçenekler aynı kalıp bütün doğru cevaplar A şıkkına taşınınca puanı 68,2'ye çıkıyor, D şıkkına taşınınca 41,2'ye iniyor. Model bu arada bir şey öğrenmedi, bir şey de unutmadı; 27 puanlık oynama şıkların yerinden geliyor. 53,1 bu yüzden modelin bilgisini tek başına göstermiyor.

Bunun nedeni, bir ölçümün hiçbir zaman yalnız ölçülen şeyden gelmemesi. Sayıyı model, sorular, soruların sorulma biçimi ve başarı saydığın çıta birlikte üretir; tek rakamda hepsi karışmış durur. Hangisinin ne kadar pay taşıdığını görmek için, şıklarda yapıldığı gibi, ötekileri sabit tutup birini değiştirirsin. Çıtayı değiştirmek de sayıyı oynatır. Her denemede yüzde 90 olasılıkla başaran bir sistem, birbirinden bağımsız on denemenin en az birini neredeyse kesin tutturur; onunu birden tutturma olasılığı ise yaklaşık yüzde 35'tir. Bir sayı gördüğünde bu yüzden neyin ölçüsü olduğunu ve hangi koşulda geçerli olduğunu sorarsın.

Bu soru maliyette de işe yarar, çünkü bir iş işlemden, bellekten, süreden ve paradan ayrı ayrı harcar. Bir modelin 671 milyar parametresi, yani eğitimde ayarlanmış sayısı var. Yazdığı her token, yani her metin parçası için bunların yalnız 37 milyarını çalıştırıyor, ama hangilerinin gerekeceği önceden bilinmediğinden hepsini bellekte tutuyor. "Verimli" sözü işlem için doğru, bellek için yanlış.

Yöntemler de sormadan kabul edilmiş koşullarla çalışır ve yapay zekânın konularının çoğu, öncekinin böyle bir kabulünü soruya çevirerek doğar. Modeli uzun uzun düşündürmek, gereken bilgiyi eğitimde edindiğini varsayar; edinmediyse bilgiyi dışarıdan getirmek gerekir. Bir ajanın, yani adımlarını kendi seçen bir sistemin, işi kaç kez bitirdiğini saymak da işin ne olduğunu doğru yazdığımızı varsayar. Ajan işi yapmadan sınamayı geçerse sıra, istediğimizi nasıl yazdığımızı sormaya gelir.

Yeni bir sonuç duyduğunda, diyelim "yarı maliyetle rakibiyle aynı puan", puanın hangi sınavdan ve kaç denemeyle geldiğini, soruların eğitim verisinde bulunup bulunmadığını sorarsın. Aynı sınavda kurayla cevap verenin kaç alacağına ve yarıya inenin hangi kaynak olduğuna da bakarsın. Yeni modelin ayarları haftalarca denenip seçilmiş, rakip hazır ayarlarla çalıştırılmışsa eşit puan yeni modelin geride olduğunu saklıyor olabilir. Bu bilgiler hiç yayımlanmadıysa soru cevapsız kalır; söyleyebileceğin tek şey koşulun bildirilmediğidir. İki model aynı sınavı aynı koşulda alıp 71,2 ve 70,8 yaptığında ise koşulları sormak yetmez: hepsi eşittir, ama farkın gerçek mi şans mı olduğu hâlâ belli değildir.
