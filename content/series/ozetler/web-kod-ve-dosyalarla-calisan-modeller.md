---
article_id: "article_904dc391-074d-4c2c-b903-acd81ae7cbd6"
slug: "web-kod-ve-dosyalarla-calisan-modeller"
source_hash: sha256:c377c65262bc027bd515d40b8b3fc7aa7f1e67f902224ed03be6208f48c09588
approved_at: 2026-12-24
explains: ["yorumlayıcı", "ajan–bilgisayar arayüzü"]
relies_on: ["dil modeli", "token", "bağlam penceresi", "düşünce zinciri"]
---

Aynı işi yapan iki araçtan biri, bir dil modeline ötekinden daha çok görev bitirtebilir. Farkı, modele ne kadar ve nasıl düzenlenmiş bir metin döndürdükleri yaratır. Sen uzun bir dökümde ilgisiz satırları gözünle atlarsın; model ise her satırı işler. Her satır, modelin bir seferde görebildiği metnin sınırı olan bağlam penceresinde yer tutar, hesapta para yakar ve dikkati dağıtabilir.

Büyük bir yazılım projesinde bir işlevin geçtiği yerleri aradığını düşün; diyelim kırk eşleşme var. Editördeki "sonraki" düğmesiyle gezerken aradığını üçüncüde bulunca durursun. Aynı düğme modele verilince model çoğu zaman kırkına da bakıyor, metin birikiyor, para ya da pencere iş bitmeden tükenebiliyor. Eşleşmelerin hangi dosyalarda olduğunu tek listede yazan araçta ise model listeden seçip doğru dosyaya gidebiliyor. 2023 sonunun bir modeli, aynı 300 hata onarma görevinin düğmeyle 36'sını, listeyle 54'ünü çözdü. Modelin kullanabildiği komutlara ve bilgisayarın ona döndürdüğü metnin biçimine **ajan–bilgisayar arayüzü** deniyor (ajan burada araç kullanan model demek).

Hedef en kısa metin değil, sıradaki adıma karar verdirecek kadarı. Aynı ölçümde dosyayı yüz satırlık pencereyle gösteren düzen 54 görev çözüyor. Dosyanın tamamını göstermek bunu 38'e indiriyor; otuz satır göstermek de, belki bir işlevin bütünü oraya sığmadığı için, 43'e. Web'de önce başlık ve kısa özetlerden bir liste verip yalnız seçilen sayfayı açmak bu yüzden işe yarar; ham bir sayfa yüz bin token'ı (metin parçasını) aşabilir. Bedeli, listede yanlış seçilince doğru sayfanın hiç okunmamasıdır.

Bazen işin kendisi pencerenin dışında yapılabilir. **Yorumlayıcı**, bir programı satır satır çalıştıran yazılımdır. "128 koli var, her birinde 24 şişe, 317 şişe kırık; kaç sağlam şişe kaldı?" sorusunda model hesabı yapmaz; çarpıp çıkaran programı yazar, yorumlayıcı onu çalıştırır, modele yalnız 2.755 döner. Model ara adımları yazıp hesabı da kendisi yaparsa (düşünce zinciri) milyonluk sayılarda bir basamağı kaçırması kolaydır. Yazılmış program için sayının büyüklüğü fark etmez. Sayıları büyütülmüş okul sorularında düşünce zinciri yüzde 23,1, program yüzde 61,2 doğru çıkıyor.

Yanlış kurulmuş bir formülü yorumlayıcı göremez. Eksi yerine artı yazılmış program da hata vermeden çalışır ve 3.389 basar. Yorumlayıcı programın çalıştığını söyler; cevabın doğru olduğunu ancak beklenen sonucu önceden bilen bir test söyler, o da yalnız denediği durum için.

Metnin biçimi her zaman bu kadar fark ettirmez. Araç zaten tek satır döndürüyorsa, örneğin bir hava durumu sorgusunda, düzenlenecek bir şey yoktur. Güçlü modellerde özel araçların kazancı da küçük kalabiliyor. 2025'te daha yeni bir model, 500 görevlik başka bir kümenin yalnız sıradan komut satırıyla yüzde 64,93'ünü, özel bir düzenleme aracı da bulunan başka bir sistemde 66,6'sını çözdü. Olası neden, modelin uzun çıktıyı daraltan komutları kendisi yazabilmesi. Yüz satır da belli bir model için seçilmiş bir sayı; kendi modelinde yeniden ölçmen gerekir. Yalnız komut satırı kullanan sistem bile çıktıyı bir üst sınırda kesip modele daha dar bir komut denemesini söylüyor.
