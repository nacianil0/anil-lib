---
article_id: "article_62b07642-f73f-403f-bf5e-c24609bac6e1"
slug: "hashing-sabit-zamanin-bedeli"
source_hash: sha256:a72af7b510ad989d6e541f545390a2d43b49c3d72a9dec4cdd48fde56daa11de
approved_at: 2026-12-24
explains: ["hash tablosu", "çakışma"]
relies_on: ["dizi", "en kötü durum", "denge"]
---

Aradığın anahtarı ötekilerle kıyaslamak yerine, anahtarın kendisinden bir hücre numarası hesaplayıp doğrudan oraya gidersen arama süresi ortalamada kayıt sayısıyla büyümez.

Kıyaslamanın sınırı, her sorunun evet ya da hayır diye cevaplanmasından gelir: kötü cevap geldiğinde kalan adayların en az yarısı elde kalır. Bir milyon kayıtta en kötü durumda en az 20 soru gerekir; kayıtlar eşit sıklıkta aranıyorsa ortalama da 20'ye çok yakındır. Bir dizide ise numarasını bildiğin hücreye tek adımda varırsın. O adım, hücre sayısı kadar yöne ayrılır.

Anahtarı olduğu gibi numara yapmak çok yer ister: olası on harfli isimlerin her birine tek bit ayırsan 17,6 terabayt eder. Çalışan numaraları gibi küçük ve sık sayılarda bu yol yeter. Öteki durumlarda bir hash fonksiyonu, yani aynı anahtara hep aynı sayıyı veren bir kural, onu küçük bir dizinin hücre numarasına indirir. Bu yapıya **hash tablosu** denir.

İndirmenin bedeli **çakışmadır**. Olası anahtarlar hücrelerden çok olduğu için bazı farklı anahtarlar aynı numarayı alır ve hangilerinin geleceğini önceden bilmezsin. Yedi hücren olsun, numara anahtarın 7'ye bölümünden kalan olsun ve sırayla 10, 22, 31, 4 gelsin. 10 da 31 de 3 numaralı hücreye gider. Zincirlemede aynı hücreye düşenleri bir listede tutarsın; hücreye varınca listedekileri aradığınla karşılaştırırsın, çünkü aynı numara aynı anahtar demek değildir. Doğrusal denemede sıradaki boş hücreye geçersin: 31, 4'e yerleşir; sonra gelen 4 de kimseyle aynı numarayı almadığı hâlde 5'e kayar. Orada 10'u silip hücresini boşaltırsan, 31'i arayan daha ilk adımda boşluk görür ve "yok" der. Bu yüzden silinen yere işaret koyar ya da arkasındaki anahtarları yeniden yerleştirirsin.

Maliyeti doluluk belirler. Zincirler, hücre başına düşen kayıtla orantılı uzar. Doğrusal denemede dolu hücreler yan yana birikir; uzun birikintiye yeni anahtar daha sık düşer ve onu uzatır. Yarı dolu tabloda yeni anahtara yer bulmak ortalama 2,5 deneme sürer, büyük tabloda yüzde 90 dolulukta yaklaşık 50. Onun için tablo dolmadan büyütülür, örneğin iki katına çıkarılır. Hücre numarası tablonun boyuna bağlı olduğundan her anahtarın yeri yeniden hesaplanır; iş pahalıdır ama seyrek yapılır, bedeli aradaki eklemelere yayılır.

Bu ortalamalar, anahtarların hücrelere rastgele gibi dağıldığını varsayar. Kuralı bilen biri 3, 10, 17, 24, 31 gönderirse hepsi aynı hücreye düşer. Savunma, tabloyu kurarken kuralı bu iş için kurulmuş bir aileden rastgele seçmektir. Böyle bir kural 1.000 hücrede iki farklı anahtarı en çok binde bir olasılıkla çakıştırır; 1.000 kayıt varken bir anahtarın zincirine ötekilerden ortalama en çok bir tanesi katılır. Anahtarları gönderen, seçtiğin kuralı bilmedikçe bu değişmez. Doğrusal denemede bu kadarı yetmez, çünkü orada yolu komşu hücrelere düşenler de uzatır.

Söz verilen yine de ortalamadır: şanssız bir seçimde tek bir arama bütün kayıtları gezebilir. Her aramanın süresine güvence gerekiyorsa dengeli ağaç daha doğru seçimdir. Hash tablosu sırayı da dağıtır. "Fiyatı tam 150 lira olanlar" sorusu tek hücreye gider, "100 ile 200 lira arasındakiler" sorusu ise bütün tabloyu taratır.
