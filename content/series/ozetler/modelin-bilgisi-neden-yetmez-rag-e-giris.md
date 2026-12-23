---
article_id: "article_39c655d4-ade1-4cfc-ba06-2ca83b09109a"
slug: "modelin-bilgisi-neden-yetmez-rag-e-giris"
source_hash: sha256:63aa4fe69ff305e7f3c06f91698069e6e0267cb110efc3a06074df48778533ee
approved_at: 2026-12-24
explains: ["rag", "uzun kuyruk", "dizin"]
relies_on: ["dil modeli", "eğitim", "parametre", "vektör", "istem"]
---

Dil modeli bir olguyu, eğitim metinlerinde ne kadar çok belgede geçtiyse o kadar doğru söyler. 176 milyar parametreli bir modelde ilgili belge sayısı 10'dan 10.000'e çıkınca doğruluk yüzde 25'ten 55'e yükseldi: bin kat belge, iki katın biraz üstünde doğruluk. Kazanç ancak belge sayısı katlandıkça geliyor. Her biri birkaç belgede geçen, toplamda çok yer tutan olgularda, yani uzun kuyrukta, daha çok metin toplamak bu yüzden yavaş yardım eder. Modeli büyütmek de öyle: 2023'teki bir ölçümde on kat büyük model böyle sorularda yalnız 5 puan kadar kazandırdı.

İki boşluğu ise büyütmek hiç kapatmaz. Modelin öğrendiklerini tutan sayılar, yani ağırlıklar, eğitim bitince o günkü hâliyle donar. Şirketinin fiyat listesi eğitim metinlerinde yoksa model onu bilemez. Listeyi görmüş ama fiyat geçen ay değişmişse eskisini kendinden emin söyler.

Çözüm, bilgiyi modelin dışında tutup soru anında önüne koymaktır. Metinler kısa parçalara bölünür ve her parça, anlamını sayılarla gösteren vektörüyle birlikte bir dizinde, yani en yakın olanları hızla bulan bir depoda saklanır. "Standart paket ne kadar?" diye sorulunca sorunun vektörüne en yakın birkaç parça bulunur, soruyla aynı isteme konur, model okuyup cevabı yazar. Buna getirmeyle güçlendirilmiş üretim, kısaca **RAG** denir. İşe yarar, çünkü modelin fiyatı ağırlıklarından çıkarması gerekmez; önündeki satırda bulması yeter. Onu eğitimde hiç görmemiş olabilir.

Fiyat değişince de modele dokunulmaz, dizindeki parça yenilenir. Bir deneyde aynı model önce 2016, sonra 2018 Wikipedia'sından kurulmuş bir dizine bağlandı ve ona arada görevi değişmiş 82 dünya lideri soruldu. Dizin sorulan yıldan kalmaysa soruların yaklaşık yüzde 70'ini bildi, öbür yıldan kalmaysa en çok yüzde 12'sini. Doğru dizinle bile on liderden üçü yanlış çıktı: parçanın bulunacağı da okunacağı da kesin değildir.

Aramayı yapan bölüm benzerliğe bakar, doğruluğa bakmaz. Napolyon'un atının rengini sorarsan eşinin atını anlatan parça soruya çok benzer, ama cevabı taşımaz. Model, önüne konan metni sorudan ayrı tutmaz, ikisini birlikte okur; böyle bir parça bu yüzden bildiği cevabı da bozabilir. 14 bin soruluk bir ölçümde getirme, doğru cevapları yüzde 34'ten 41'e çıkardı. Modelin zaten bildiği sorularda ise gelen parça cevabı taşımıyorsa doğruların yaklaşık üçte ikisi bozuldu. Model ters yönde de yanılabilir: doğru parça önündeyken, iyi ezberlediği eski cevaba dönebilir.

Bu yüzden her soruda aramak en iyi yol değildir. Fransa'nın başkentini modelin kendisi bilir; gereksiz bir parça orada yalnız risk ekler. Az tanınan, sonradan değişen ya da yalnız senin dosyalarında bulunan bilgide dizine gidilir. Cevap yine de yanlışsa önce cevabı taşıyan parçanın gelip gelmediğine, sonra modelin onu okuyup okumadığına bakarsın. Yalnız ağırlıklardan gelen cevapta böyle bir denetim yapılamaz.
