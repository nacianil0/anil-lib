---
article_id: "article_bbe0959b-8e31-451f-9c73-32b50dcc254f"
slug: "transformer-modern-dil-modellerinin-mimarisi"
source_hash: sha256:31c23484e135984766591ee138bc4aa29406c2473e844d3f7947a9be7b3d4303
approved_at: 2026-12-23
explains: ["dikkat", "transformer", "blok", "ileri beslemeli katman", "artık bağlantı", "dikkat başı", "pozisyon kodlaması", "nedensel maske", "token"]
relies_on: []
---

Dikkat, bir kelimeye komşularından bilgi getirir ama getirdiğini yalnız ortalar. Onu bir dil modeline çeviren düzen, her ortalamanın arkasına o bilgiyi işleyen ikinci bir katman koyar ve bu çifti defalarca üst üste dizer. Düzenin adı **Transformer**, tekrarlanan çiftin adı bloktur.

Model her kelimeyi bir sayı listesiyle temsil eder. Dikkatte kelime, kendi listesini cümledeki kelimelerinkiyle karşılaştırıp her birine bir ağırlık verir ve onlardan gelen sayıların ağırlıklı ortalamasını alır. Ortalama yeni bir şey hesaplayamaz: iki komşunun değeri 1 ve 3 ise, ağırlıklar ne olursa olsun sonuç 1 ile 3 arasında kalır. Üstüne ikinci bir ortalama almak da bunu değiştirmez. Bu yüzden arkasından ileri beslemeli katman gelir; her kelimenin listesini komşulara bakmadan, tek başına işleyen küçük bir ağdır. Sayıları öğrendiği katsayılarla çarpıp toplar, bir eşiğin altında kalanı sıfırlayabilir ve o aralığın dışına çıkabilir. Dikkat bilgiyi taşır, bu katman taşınan bilgiyle hesap yapar.

İki adımın çıktısı da eski listenin yerine geçmez, üstüne eklenir; buna artık bağlantı denir. Katkısı olmayan bir katman sıfır ekler ve listeyi bozmadan geçirir; ekleme olmasaydı, eldekini korumak için bile onu kopyalamayı öğrenmesi gerekirdi. Üst üste eklemek sayıları büyüteceğinden, her toplamın ardından listenin ortalaması sıfıra, yayılımı bire çekilir. Derin bir yığını eğitmeyi bu iki önlem kolaylaştırır.

Üst üste koymanın ne kazandırdığını "Yüz lira verdim." cümlesinde görebilirsin. İlk blokta "lira" solundaki "yüz"e bakar ve listesi yüz liralık bir miktarı taşımaya başlar. İkinci blokta "verdim" yalnız "lira"ya bakarak miktarı da öğrenir, çünkü okuduğu liste artık ham kelimeninki değildir. Eğitilmiş bir modelde iş bölümü bu kadar temiz çıkmayabilir; onu mümkün kılan, her bloğun bir öncekinin yazdığını okumasıdır. Bloklar aynı kalıptan çıkar, ama her biri ayarlanabilir sayılarını eğitimde ayrı öğrendiği için farklı bir iş yapabilir.

"Verdim" aynı anda kimin verdiğini de arar. Tek ağırlık kümesi iki cevabı tek ortalamada karıştırır ve hangisinin nereden geldiği kaybolur. Bu nedenle dikkat birkaç başa bölünür: her baş listenin tamamını okur, kendi öğrendiği biçimde daha kısa bir listeye indirir ve ağırlıklarını orada hesaplar; sonuçlar yan yana konur. Sekiz başın her biri 512 sayıyı 64'e indirdiği için toplam iş neredeyse aynı kalır.

Toplamada sıra önemsiz olduğundan, her kelime cümlenin tamamına bakıyorsa dikkat "yüz lira" ile "lira yüz"ü ayırt edemez. Kelimelerin yalnız öncekilere bakabildiği bir düzende sıra kısmen belli olur, çünkü her biri farklı sayıda komşu görür. Alışılmış çare, sırayı girdiye katmaktır. Her konumun kendine özgü bir sayı listesi vardır ve o konumdaki kelimenin listesine eklenir; buna pozisyon kodlaması denir. "Yüz" ilk sırada başka, ikinci sırada başka sayılarla girer. Dikkat ağırlıkları bu listelerden hesaplandığı için "yüz", iki dizilişte "lira"ya farklı ağırlık verir ve ortalaması da farklı çıkar.

Transformer'dan önceki yinelemeli ağlar metni telefon zinciri gibi okuyordu; her kelime bir öncekinin sonucunu bekliyordu. Dikkatte ise bir kelime alttaki katmanın hazır çıktılarını okur, yanındakini beklemez. Eğitimde metin de baştan bellidir. Bu yüzden 100 token'lık bir parçada (token, modelin okuduğu kelime ya da kelime parçasıdır) her konumun "sırada ne var" tahmini tek geçişte yapılır. Hiçbir konum kendi cevabını görmesin diye her token yalnız kendisine ve öncekilere bakar; bu kurala nedensel maske denir. Eğitimi asıl kısaltan, bekleyen adımın kalmamasıdır; yapılan işlemin azalması gerekmez.

Model kendi metnini yazarken bu kazanç yoktur. Bir sonraki adımın girdisi az önce yazılan token'dır, dolayısıyla 100 token'lık bir cevap 100 ayrı çalıştırma ister. Uzun metinde de hesap değişir. Her token öbürlerine baktığı için hesaplanan ağırlık sayısı uzunluğun karesiyle büyür: 100 token'da 10.000, 1.000 token'da bir milyon. Kısa bir cümlede bu ağırlıkların hepsi aynı anda hesaplanır. Metin çok uzadığında ağırlıklar hesabı ve belleği doldurur, eğitimi artık onlar yavaşlatır.
