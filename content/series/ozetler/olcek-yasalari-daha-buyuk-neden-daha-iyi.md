---
article_id: "article_adf92e93-e5fe-4f69-8b2f-f621b3d8c083"
slug: "olcek-yasalari-daha-buyuk-neden-daha-iyi"
source_hash: sha256:9fc57772f29e087886f3c9ecb240a52bf40e690a3d5c395712934cc40966fbd5
approved_at: 2026-12-24
explains: ["ölçek yasası", "hesap-optimal eğitim"]
relies_on: ["model", "eğitim", "parametre", "kayıp", "token", "dil modeli"]
---

Bir dil modelini eğitmeye ayırdığın hesap sabitse, modeli büyüttüğün her adımda okuyacağı metni kısaltırsın; bu yüzden o hesapla kurabileceğin en büyük model en iyisi olmaz. Eğitimde yapılan işlem sayısı, modelin ayarlanabilir sayılarının, yani parametrelerinin, eğitim metnindeki token sayısıyla çarpımı kadar artar (token, metnin bölündüğü kelime ya da kelime parçasıdır). Çarpım değişmeyecekse parametreleri ikiye katlamak token'ları yarıya indirir.

Kayıp, modelin sıradaki token'ı tahmin ederken ne kadar yanıldığını gösterir ve üç parça hâlinde düşünülebilir. Birincisi bir tabandır: dil tam öngörülemez, ne kurarsan kur bir miktar şaşkınlık kalır. İkincisi modelin küçüklüğünün cezasıdır, çünkü az parametre metindeki düzenlerin hepsini taşıyamaz. Üçüncüsü verinin azlığının cezasıdır; az metin gören model o düzenlerin çoğunu öğrenecek kadar örnekle karşılaşmaz. İki ceza da kendi kalemi büyüdükçe küçülür, ama her katlama bir öncekinden az kazandırır. Küçük bir modelin bol verisi varsa modeli katlamak çok kazandırır, veriyi yarılamak az kaybettirir. Model büyüyüp veri azaldıkça bu tersine döner. En düşük kayıp, bir adım daha büyümenin kazancı ile bedelinin eşitlendiği yerdedir. Bütçeyi oraya göre bölmeye **hesap-optimal eğitim** denir.

DeepMind'ın Gopher modeli 280 milyar parametreliydi ve 300 milyar token görmüştü. Eğitilmiş yüzlerce modele uydurulan bir formül, aynı bütçe başka türlü bölünseydi kaybın ne olacağını hesaplar: 35 milyar parametrede 1,980, 70 milyarda 1,974, 140 milyarda 1,979, 280 milyarda 1,993. Dip 70 milyar dolayındadır ve yassıdır, iki kat şaşmak az kaybettirir. DeepMind'ın kendi ölçümleri de küçük modelden yanaydı; ekip bunu sınadı ve aynı hesapla 70 milyar parametreli Chinchilla'yı 1,4 trilyon token üzerinde eğitti. Kayıptaki fark ufak kaldı, ama elli yedi konuluk bir sınavda Chinchilla %67,6, Gopher %60,0 aldı.

Hesap büyüdüğünde iki cezayı birden küçültebilirsin. Ölçümlerde ikisi de kendi kalemi büyürken yaklaşık aynı hızda küçülür. Modeli ve veriyi aynı oranda büyütürsen denge bozulmaz; hesap ikisinin çarpımı olduğu için on kat hesap her birini üç kat kadar büyütür. "Daha büyük daha iyi" sözü, bütçesiyle birlikte büyüyen model için doğrudur. Kazanç düzenlidir ama azalır: 2020'deki ölçümlerde her on kat hesap kaybı yaklaşık %11 düşürüyordu. Kaybı hesaba, model boyuna ya da veriye bağlayan, ölçümlere uydurulmuş formüle **ölçek yasası** denir. Pahalı bir modeli eğitmeden önce, aynı yöntemle eğitilmiş çok daha küçük modellere bakıp kaybını kestirmeye yarar.

Adı yasa olsa da bu, belirli bir mimarinin, verinin ve eğitim yönteminin eğrisidir. Chinchilla'nın dibi parametre başına yaklaşık 20 token'daydı, Meta kendi verisinde yaklaşık 41 buldu. Yöntem değiştiğinde ya da yeterli yeni metin kalmadığında eski eğriyi uzatmak yanıltır.

Denge noktası yalnız eğitim hesabını gözetir. Model milyarlarca kez çalıştırılacaksa her cevabın maliyeti parametre sayısıyla arttığı için, daha küçük bir modeli daha uzun eğitmek aynı kaliteye toplamda daha ucuza ulaştırır. Llama 3'ün 8 milyar parametreli sürümü bu yüzden parametre başına yaklaşık 1.900 token gördü.

Eğri kaybı öngörür, bir işteki başarıyı öngörmez. Yirmi token'lık bir cevap ancak tamamı doğruysa puan alıyorsa yirmi olasılık çarpılır: doğru token'ın olasılığı 0,90'dan 0,95'e çıktığında cevabın doğru olma olasılığı 0,12'den 0,36'ya sıçrar. Kayıptaki küçük ve düzgün bir iniş, sınavda ani bir yetenek gibi görünebilir.
