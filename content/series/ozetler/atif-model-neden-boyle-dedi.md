---
article_id: "article_59ad4e2b-9b86-4303-90b2-1b3d3724312d"
slug: "atif-model-neden-boyle-dedi"
source_hash: sha256:39610887c1844193ac550e735262cb9978d27624820691331fc51cfacbcbb7de
approved_at: 2026-12-24
explains: ["neden atfı"]
relies_on: ["model", "eğitim", "istem", "ince ayar"]
---

Bir modelin cevabına neden gösteren her açıklama aynı şeyi iddia eder: o neden farklı olsaydı cevap da farklı olurdu. Bu iddia, neden denen şey gerçekten değiştirilip cevaba bakılarak sınanır.

Bir mağazanın destek asistanı "iade süresi 30 gün" diyor, doğrusu 14. İstemine, yani modele verilen metne beş belge parçası konmuş; biri eski politikadan kalma. Eski parçayı çıkarıp soruyu birkaç kez yeniden sorarsın. Cevap 14'e dönüyor, başka bir parça çıkarılınca dönmüyorsa neden de düzeltilecek şey de o belgedir. İkinci deneme şart: herhangi bir parçayı çıkarmak cevabı oynatıyorsa eski belgeyi suçlayamazsın.

Belgelerin hepsi gidince de cevap 30 kalıyorsa nedeni eğitim verisinde ararsın: ince ayarda, yani modeli bu işe uyarlayan ek eğitimde eski politikayı anlatan örnekler olmasaydı yine 30 der miydi? Üçüncü soru ağın içine sorulur: bu cevabı hangi bileşen, örneğin hangi katman taşıyor, onu değiştirsem cevap değişir mi? Bir çıktının nedenini girdiye, eğitim örneğine ya da bileşene yüklemeye **neden atfı** denir. Üç cevap birbirinin yerine geçmez, çünkü ayrı onarımlara götürürler: belgeyi düzeltmek, veriyi düzeltmek, bileşeni izlemek ya da bastırmak.

Binlerce sözcüğü ya da milyonlarca eğitim örneğini tek tek çıkaramadığın için atıf yöntemleri denemeyi ucuza tahmin eder. O zaman hangi denemenin tahmin edildiğini bilmek gerekir. Girdi 1'e varana kadar çıktısı girdiye eşit olan, sonra 1'de duran bir model düşün; girdi 2 olsun. "Girdiyi azıcık oynatsam ne değişir?" sorusunun cevabı 0, "girdi 0 olsaydı ne kadar düşerdi?" sorusununki 1'dir. İki yöntem bu iki sayıyı verir; hangisinin gerektiğini sorduğun soru belirler.

Tahminin inandırıcı görünmesi bir şey kanıtlamaz. Bir görüntüde modelin nereye baktığını boyayan bazı haritalar, modelin çıktıya yakın katmanları rastgele sayılarla doldurulup model gördüğünü tanıyamaz olunca da neredeyse aynı kalıyor. Demek ki modelin kararını değil, daha çok görüntüyü anlatıyorlar.

Modelin kendi yazdığı gerekçe de bir çıktıdır. Soruya "bence cevap B" diye bir ipucu ekle. Cevap B'ye kayıyor ama gerekçe ipucundan söz etmiyorsa gerçek bir sebep saklanmıştır. İpucunu yazması ise gerekçenin geri kalanını doğrulamaz. Asistanın "şirket politikası böyle" demesi de belgeyi çıkarıp yeniden sormanın yerini tutmaz.

Deneme de iki durumda yanıltır. Model 30 günü hem eski belgeden hem eğitimden biliyorsa, belge kullanılmış olsa bile çıkarınca cevap yine 30 kalabilir. Geriye modelin hiç görmediği türden bozuk bir girdi kalıyorsa cevap bu yabancılık yüzünden değişebilir. Bir görüntü modelinde piksellerin %90'ı rastgele silinince doğruluk %76,68'den %0,5'e indi; aynı model silinmiş görüntülerle baştan eğitilip onlara alışınca %63,53'te kaldı. Düşüşün çoğu yabancılıktan geliyordu. Eğitim verisinde asıl deneme yeniden eğitmektir; büyük modelde çoğu zaman yapılamaz ve elinde zayıf bir tahmin kalır.
