---
article_id: "article_494762df-8293-487d-863a-ba2be95c1913"
slug: "parcalama-yeniden-siralama-ve-rag-hattinin-incelikleri"
source_hash: sha256:ef13a49edf7e44f1061104172ce00fe4548a95d3e7ae42a5596b5198a525942a
approved_at: 2026-12-24
explains: ["parçalama", "yeniden sıralama", "ortada kaybolma"]
relies_on: ["model", "eğitim", "vektör", "istem", "rag", "getirme"]
---

Belge getirip ondan cevap yazan bir hatta, metni vektöre çeviren model hiç değişmese bile metni nereden kestiğin, soruyu nasıl arattığın ve bulunanların hangisini modele okuttuğun cevabı değiştirir; en pahalı seçim en çok kazandıran olmayabilir.

Soru şu olsun: Pisa Kulesi bugün kaç derece eğik? Cevabı taşıyan paragraf iki sayı veriyor: onarımdan önce 5,5 derece, bugün 3,99 derece.

İlk karar **parçalama**, yani metni aranacak birimlere bölmek. Her parça tek bir vektöre çevrilir ve bu vektör, içindeki konuların ortasına düşer. Uzun parçada konular birbirine karışır, tek bir şeyi soran soruya benzerlik azalır. "Kule 3,99 derece eğik" cümlesini tek başına saklarsan keskin bir hedef olur, ama hangi kule olduğu kaybolur. Bu yüzden kısa cümleyle aranır, içinde durduğu paragraf okutulur; parçanın başına belgenin adını yazmak da ucuz bir çaredir. Bir ölçümde okutulan parçaların boyu aynı kaldı, yalnız arama cümle cümle yapıldı ve doğru cevap oranı %24,9'dan %27,6'ya çıktı.

Soru cümlesi de cevaba benzemez. Modele önce uydurma bir cevap yazdırıp onunla arayabilirsin. "Pisa Kulesi 5,5 derece eğiktir" diye yanlış yazsa bile bu cümle doğru paragrafa sorudan daha yakındır; uydurma atılır, 3,99 gerçek paragraftan okunur. Vektör modeli soruları cevaplarıyla eşleştirmeyi eğitimde öğrenmişse bu hamle daha az kazandırır; uydurma ayrıntılar aramayı saptırabilir de.

Ucuz arama çok sayıda aday toplar. **Yeniden sıralama** adımında, soruyla metni birlikte okuyan daha dikkatli bir model bunları dizer ve yalnız en üsttekiler okutulur. Süresi aday sayısıyla artar, listeye hiç girmemiş paragrafı da geri getiremez. Yine de elemeye değer, çünkü fazladan metin modeli yanıltabilir. Başka bir eğik kulenin derecesini veren paragraf ilgili görünür ama cevabı taşımaz. Bir deneyde yalnız doğru metin okutulunca doğruluk 0,564'tü. Böyle sekiz metin eklenip doğrusu ortada bırakılınca 0,227'ye indi. Modele verilen uzun istemin ortasındaki bilginin zor kullanılmasına ortada kaybolma denir. Doğru metni istemin sonundaki sorunun yanına almak doğruluğu ancak 0,375'e çıkardı; bu yüzden önce yanıltıcı metni çıkarmak gerekir.

Hangi seçimin bedeline değdiği ölçülmeden bilinmiyor. Kararları birer birer değiştiren bir taramada, vektör aramasının yanına sorudaki kelimeleri arayan eski yöntemi eklemek cevapların beş görevdeki ortalama puanını 0,383'ten 0,429'a çıkardı ve süreyi neredeyse değiştirmedi; iki yöntem farklı sorularda yanıldığı için birbirini tamamlıyor. Bunun üstüne uydurma cevap yazdırmak ise soru başına on saniye ekledi; kazancı belirsiz kaldı, çalışmanın bir sürümünde 0,001, ötekinde 0,014 çıktı. Kendi hattında da her şeyi sabit tutup tek bir seçimi değiştirir, puanı süreyle birlikte yazarsın.

Bu sayıların çoğu küçük ya da birkaç yıllık modellerle, kısa cevaplı İngilizce sorularda alındı. Model değişince en iyi ayar da değişir: kimi model istemin sonunu, kimi başını daha iyi okur. Belgelerin hepsi güçlü bir modelin bir kerede okuyabileceği kadarsa tamamını okutmak daha doğru sonuç verebilir. Bir romanı özetlemek ya da bir sözün kaç kez geçtiğini saymak gibi işlerde ise parça seçilmez, metnin bütünü okunur, çünkü cevap hiçbir parçada durmaz.
