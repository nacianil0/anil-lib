---
article_id: "article_a7d9918e-5c85-4e61-ba69-50def19b8e95"
slug: "goruntuyu-anlamak-goruntu-dil-modelleri"
source_hash: sha256:c5c4fedc2d55db727136197128f59894dfa0def07720f53e5fb8c584b76fe68e
approved_at: 2026-12-24
explains: ["görüntü yaması", "görüntü kodlayıcısı"]
relies_on: ["dil modeli", "vektör", "token", "sözlük", "dikkat", "katman", "parametre", "eğitim"]
---

Dil modeli yalnız vektör dizisi okur. Ona bir resim göstermek, resmi böyle bir diziye çevirmektir ve modelin ne görebileceğini bu çeviride kalanlar sınırlar.

Elinde iki çemberli bir çizim ve "Birbirlerine değiyorlar mı?" sorusu olsun. Sorudaki her token'ın sözlükte bir vektörü var. Resmin ise sözlüğü yok, yalnız pikselleri var. Her pikseli ayrı birim saymak da olmaz: dikkat her birimi bütün birimlerle karşılaştırır, kenarı 224 piksel olan karede bu yaklaşık 2,5 milyar çift eder. Bu yüzden resim, **görüntü yaması** denen küçük karelere bölünür. Kenarı 14 piksel olan bir yama, piksel başına üç renk değeriyle 588 sayıdır. Bunlar tek bir vektöre çevrilir, sonra görüntü kodlayıcısı denen bir ağda öbür yamalara bakarak zenginleşir. Çizim artık 16'ya 16, yani 256 vektörlük bir dizidir.

Kenarı 336 piksele çıkarırsan vektör sayısı 576'ya çıkar, çünkü sayı kenarın karesiyle büyür. Çemberlerin arasındaki ince boşluk küçük resimde siliniyorsa bu bedel ödenir; sonraki hiçbir katman silinen ayrıntıyı geri getiremez.

Kodlayıcının neyi önemseyeceğini eğitimi belirler. Yaygın yol altyazılardan öğretmektir: eşleşen resim ile altyazının vektörleri birbirine yaklaştırılır, eşleşmeyenlerinki uzaklaştırılır. Uzaklaştırma olmasa model her resme ve her altyazıya aynı vektörü verip kusursuz puan alırdı. Altyazılar ise iki çemberin arasındaki boşluktan pek söz etmez; vektör o ayrıntıyı taşımayabilir.

Vektörler dil modeline iki yerden girebilir. Birinde hepsi ya da 32 vektöre indirilmiş bir özeti sorunun önüne dizilir. Öbüründe dizi hiç uzamaz; dil modelinin katmanları arasına eklenen yeni bloklar vektörlere oradan bakar. Hangisinin daha iyi olduğu, neyin eğitildiğine bağlı. Bir karşılaştırmada hazır ağların ağırlıkları sabit tutulunca katmanlar arasından okutan düzen öndeydi; bu ağlar da biraz eğitilince diziye koyan öne geçti. Olası neden, diziyi okuyan dil modeli katmanlarının yalnız metin görmüş olması. Öğrenmelerine izin verilmedikçe resme yabancı kalırlar.

Vektörün modele ulaşması, cevaba dönüşeceğini de göstermez. Küçük bir modelde iki çember sorusunun cevabı, dil modeline giden vektörlerden, yalnız bu soruya eğitilmiş küçük bir sınıflandırıcıyla %99'un üstünde doğrulukla okundu. Modelin kendisi %73 aldı; yazı tura %50 verirdi. Bilgi oradaydı, model kullanamadı. Başka bir sınavda kodlayıcının resmin bütünü için verdiği tek vektör, gözle açıkça farklı resimlerde neredeyse aynıydı. Fark dil modeline giden vektörlerde de yoksa hiçbir dil modeli onu bulamaz. İlk durumda uğraşılacak yer dil modeli, ikincisinde kodlayıcı ya da çözünürlüktür. Model bir fişteki tutarı ya da röntgendeki çatlağı kaçırdığında da önce farkın vektörlerde olup olmadığına bakılır.

Cevap resimdeki ince ayrıntıya bağlı değilse vektör eklemek işe yaramaz. Bir modele 64 yerine 3.136 vektör verilince yazı dolu bilgi görsellerinde puan 29'dan 77'ye çıktı, üniversite düzeyindeki sınavda 53'te kaldı. O sınavda başka bir model görüntüleri görmeden yaklaşık %45, görerek %54 almıştı. Böyle bir sınavdaki yüksek puan, modelin iki çemberin arasındaki boşluğu görebildiğini göstermez.
