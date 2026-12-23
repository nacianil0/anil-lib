---
article_id: article_12592572-a4cf-41d1-af7c-23aa380652c6
title: "Mekanistik Yorumlanabilirlik: Devreleri Okumak"
slug: mekanistik-yorumlanabilirlik-devreleri-okumak
category: safety-and-evaluation
level: intermediate
reading_order: 74
summary: "Bir dil modelinin içinde hangi parçaların bir davranışı ürettiği nasıl bulunur ve nasıl kanıtlanır? GPT-2'nin küçük sürümünde çözülmüş tek bir cümleyi izleyerek devreyi, yamanın iki yönünü ve modelin içinden okunan bir bilginin neyi kanıtlamadığını gösterir."
tags:
  - mekanistik-yorumlanabilirlik
  - devre
  - aktivasyon-yamasi
  - induksiyon-basi
  - sonda
content_hash: sha256:36b094a7231d95585e1c27f4313e21fbefd7a8dc192a483a270439d0c5b954e0
classification_version: 1
classification_batch: 17
revised_at: "2026-12-24"
revision_note: "Düzeltildi: devre GPT-2'nin küçük sürümünde bulundu; geç genellemede devre kurulurken dışlanmış kayıp yükselir; uyuyan yolu silme sınavı yakalamaz, yönü parçalarına ayırıp yamalamak yakalar."
---
## Davranışın yetmediği yer

GPT-2'nin küçük sürümüne İngilizce bir cümle ver: "When Mary and John went to the store, John gave a drink to". Mary ile John dükkâna gittiğinde John bir içecek verdi; kime? Model "Mary" der. Bu cevabın arkasında birden çok kural olabilir. Model iki kez geçen adı elemiş, verenin kim olduğunu bulup ötekini seçmiş ya da cümlede ilk geçen adı yazmış olabilir. Üçü de bu cümlede aynı sonucu verir. Adların yerini değiştirip deneyerek bazılarını elersin, ama kalan kuralın modelin hangi parçalarında, hangi sırayla uygulandığını cevaplar göstermez.

İçeri bakmak da kendiliğinden yetmez. 6\. makalede dikkat ağırlığının bir gerekçe sayılamayacağını, 18\. makalede bir olgunun geçtiği yeri bulmanın onu nereden düzelteceğini söylemediğini görmüştük. İçeride okuduğun bir bilgiyi model hiç kullanmıyor olabilir, bu yüzden parçalara dokunman gerekir. Zor olan, hangi dokunuşun neyi kanıtladığını bilmektir.

## Artık akış, baş ve devre

Bir ağın öğrendiği hesabı, insanın izleyebileceği parçalara ve aralarındaki nedensel bağlara ayırma işine **mekanistik yorumlanabilirlik** (mechanistic interpretability) denir. Tanımın yükünü "nedensel" sözcüğü taşır: parçanın davranışla birlikte görünmesi yetmez, davranışa katkısı ölçülmüş olmalıdır (Saphra ve Wiegreffe, 2024).

Parçaların nasıl haberleştiği 7'deki artık bağlantıdan çıkar. Her blok girdisini silip yerine yenisini koymaz, kendi çıktısını onun üstüne ekler. Bu toplamayı baştan sona izlersen her token konumunda, ilk katmandan sonuncuya taşınan tek bir vektör görürsün: **artık akış** (residual stream). Her dikkat başı ve her ileri beslemeli katman bu vektörden okur, sonucunu yine ona ekler. Artık akış böylece bir iletişim kanalı olur. Erken katmandaki bir başın yazdığını çok sonraki bir baş doğrudan okuyabilir, aradaki katmanların onu aktarması gerekmez. Vektör yüzlerce boyutlu olduğu için parçalar farklı yönlere, yani farklı **alt uzaylara** yazıp birbirinin notunu büyük ölçüde bozmadan durabilir.

Şimdi modeli bir bağlantı haritası, yani bir çizge olarak düşün. Düğümler başlar ve ileri beslemeli katmanlardır; birinin yazdığını ötekinin okuması iki düğüm arasında bir **kenar** kurar. **Devre** (circuit), bu çizgenin belirli bir davranışı taşıyan küçük parçası, yani alt çizgesidir. Sözcüğü yaygınlaştıran Chris Olah ve arkadaşları 2020'de görüntü ağlarına bakıyordu. Eğri dedektörü gibi anlamlı **özelliklerin** var olduğunu, bunların ağırlıklarla bağlanıp devre kurduğunu ve benzer devrelerin farklı ağlarda yeniden çıkacağını öne sürdüler. Son iddianın adı **evrensellik** (universality). Üçünü de kanıtlanmış sonuç olarak değil, sınanacak öneri olarak yazmışlardı. Biz burada başlar ve katmanlarla yetineceğiz; "özellik" sözcüğünün kesin tanımı ayrı bir iş.

Böyle bir devrenin en küçük örneği iki baştan oluşuyor. Nelson Elhage ve arkadaşları (2021, hakemsiz) yalnız dikkatten oluşan oyuncak modellerde, katman eklendikçe neyin mümkün olduğunu izledi. Katmansız model bir bigram tablosudur: şimdiki sözcüğe bakıp sonrakini söyler. Tek katman buna atlamalı üçlükleri ekler. İngilizcede daha önce "keep" geçmişse ve şimdiki sözcük "in" ise "mind" olasılığı artar ("keep … in mind"); aradaki uzaklık önemsizdir, ama üçlü eğitimden ezberlenmiştir. İki katmanda yeni bir şey belirir: **indüksiyon başı** (induction head). Metinde daha önce "A B" geçmişse, A yeniden gelince B'yi öngörür. A ile B'nin eğitimde yan yana görülmüş olması gerekmez.

Bu iş neden iki katman ister? İkinci A'nın bulması gereken yer B'nin konumudur, ama orada başlangıçta yalnız "ben B'yim" yazar. A'yla ilgisini gösteren bir iz yoktur. Birinci katmandaki bir baş, B'nin konumuna "benden önce A vardı" notunu ekler. İkinci katmandaki baş yeni A'dan bakarken bu notu arar, konumu bulur ve B'yi kopyalar. Not yazılmadan aranamayacağı için iki baş aynı katmanda duramaz.

Örnek, tek bir başın iki ayrı hesap yaptığını da gösteriyor. Bakma hesabı (QK, sorgu ile anahtar) nereden okuyacağını seçer; yazma hesabı (OV, değer ile çıktı) okuduğundan akışa ne ekleyeceğini belirler. İkisi ayrı ağırlıklarla yapılır, bu yüzden aynı yere bakan iki baş birbirine ters şeyler yazabilir.

Catherine Olsson ve arkadaşları (2022, hakemsiz) indüksiyon başlarının ne zaman oluştuğunu ölçtü. Birden çok katmanlı modellerde, eğitimin erken ve dar bir penceresinde, büyüklerde kabaca 2,5 ile 5 milyar token arasında beliriyorlar. Aynı pencerede yazarların örnekle öğrenme skoru da 0,15 nat'ın altından yaklaşık 0,4'e sıçrıyor. Skor, modelin bir metnin 500. token'ında 50. token'ına göre ne kadar az yanıldığıdır: metni okudukça iyileşmeyi ölçer, 23'teki gibi istemdeki çözülmüş örneklerden iş öğrenmeyi ölçmez. Birlikte sıçramaları da neden sonuç demek değildir. Küçük modellerde başlar silinerek nedensel kanıt bulundu, büyüklerde kanıt ilişkisel kaldı. 23'teki anlamıyla örnekle öğrenmede ise 2025'te on iki modelde yapılan silmeler, özellikle büyük modellerde, asıl yükü başka başlarda buldu (Yin ve Steinhardt); onlara işlev vektörleriyle birlikte döneceğiz.

Girişteki Mary ve John davranışının devresi Şekil 1'de.

![Üstte cümle: When Mary and John went to the store, John gave a drink to, ardından çıktı Mary. Mary IO, ilk John S1, ikinci John S2, sondaki to END diye işaretli. Katman sırasıyla üç baş sınıfı: erken katmanda tekrarlanan token başları S2'de, S1'e bakar, "John ikinci kez" yazar; orta katmanda özne bastırma başları END'de, S2'yi okur, "John'a bakma" yazar; geç katmanda ad taşıyıcı başlar END'de, IO'ya bakar ve Mary'yi çıktıya kopyalar. Altta yardımcı sınıflar: önceki token ve indüksiyon başları, olumsuz ad taşıyıcılar, yedek ad taşıyıcılar. Sayılar: GPT-2 small, 144 baştan 26 baş, 7 sınıf; ortalama logit farkı 3,56; devre dışındaki başlar ortalama çıktıyla değiştirilince devre bunun yüzde 87'sini korur.](assets/dolayli-nesne-devresi.svg "Şekil 1 — Dolaylı nesne devresi: üç baş sınıfı, üç konum, bir bastırma sinyali")

Kevin Wang ve arkadaşları (ICLR 2023) bu davranışı girdiden çıktıya kadar izledi. GPT-2'nin küçük sürümünde 12 katman, her katmanda 12 baş, toplam 144 baş var. Görevin adı dolaylı nesneyi bulmak; dolaylı nesne, işin kime yapıldığını söyleyen öğedir, burada Mary. Model, aynı kalıpta yüz bin cümlenin %99,3'ünde doğru adı öne koyuyor. İki adın logit'leri, yani softmax'tan önceki puanları arasındaki fark ortalama 3,56. Bu büyüklükte bir fark, Mary'ye John'un yaklaşık 35 katı olasılık vermek demektir (e üzeri 3,56).

Algoritma üç adımlı ve Şekil 1 onu konum konum çiziyor. Önce, erken katmanlarda, ikinci John'un konumundaki başlar birinci John'a bakıp "bu ad ikinci kez geçiyor" bilgisini o konumun artık akışına yazıyor. Sonra, orta katmanlarda, cümlenin son konumundaki başlar o bilgiyi okuyup son konuma "John'a bakma" sinyali yazıyor. En sonda, geç katmanlarda, son konumdaki ad taşıyıcı başlar geçmişteki adlara bakıyor; John bastırıldığı için dikkatleri Mary'ye gidiyor ve Mary'yi çıktıya kopyalıyorlar. Artık akışın bir iletişim kanalı olması burada somut: her adım bir sonrakine yalnızca akışa yazdığı şeyle ulaşıyor.

Devrede yedi sınıftan 26 baş var ve bu sınıflardan ikisi beklenmedikti. Olumsuz ad taşıyıcılar Mary'ye bakıyor ama puanını düşürüyor. **Yedek** başlar ise normalde Mary'yi çıktıya taşımıyor. Asıl üç ad taşıyıcı birlikte silindiğinde logit farkının yalnız %5 düşmesi onları ortaya çıkardı: işi üstlenmişlerdi. Silme deneyi bu yüzden dikkat ister; ölçtüğü, modelin o parça olmadan ne yaptığıdır ve bu, parçanın olağan çalışmadaki payından çok küçük çıkabilir. Çözüm eksiksiz de değil. Özne bastırma başlarının neden oraya baktığı ve ileri beslemeli katmanların bu görevdeki payı açıklanmadı.

## Bir devre nasıl bulunur ve kanıtlanır

Temel araç, 18'deki düzeneğin genel hâli: **aktivasyon yaması** (activation patching), bir çalıştırmadaki bir ara hesabı başka bir çalıştırmadan alınan değerle değiştirip çıktının nasıl oynadığını ölçmek. Bunun için yalnız bir ayrıntısı farklı iki cümle gerekir. Temiz cümlede cevap Mary'dir. Bozulmuş cümlede ikinci John'un yerine Mary yazar ve cevap John olur.

![İki panel. Solda gürültü giderme: temiz girdinin aktivasyonları kaydedilir, bozulmuş girdi işlenirken tek bir temiz hesap geri konur ve cevabın ne kadar geri geldiği ölçülür; sorusu bu bileşen yeter mi; 18'deki nedensel izleme bu yön; ancak birlikte işleyen parçaları bulamaz. Sağda gürültüleme: temiz girdi işlenirken tek bir bozuk hesap konur ve cevabın ne kadar bozulduğu ölçülür; sorusu bu bileşen gerekli mi; yedeği olan parçayı bulamaz. Altta: ölçü doğru ile yanlış cevabın logit farkı, olasılık ters yönde çalışan bileşenleri kaçırabilir; Gauss gürültüsü ile yakın token'la değiştirme farklı bileşenler bulur. Otomatik keşif: ölçüyü bozmayan kenarları budamak, yamayı gradyanla doğrusal yaklaşıklamak.](assets/aktivasyon-yamasi-iki-yon.svg "Şekil 2 — Aktivasyon yamasının iki yönü: gürültü giderme 'yeter mi' sorar, gürültüleme 'gerekli mi'")

Şekil 2'de soldaki yön **gürültü giderme** (denoising): bozulmuş koşuya tek bir temiz hesap konur, cevap geri geliyor mu diye bakılır. Neyin yettiğini sorar; 18'in nedensel izlemesi buydu. Sağdaki yön **gürültüleme** (noising): temiz koşuya tek bir bozuk hesap konur, cevap çöküyor mu diye bakılır. Neyin gerekli olduğunu sorar. İki yön aynı parçaları bulmak zorunda değildir. Bunu iki parçalı iki küçük düzenekte görebilirsin:

| Düzenek | Bozuk koşuya tek temiz parça | Temiz koşuya tek bozuk parça |
|---|---|---|
| İki parça birlikte gerekli (VE) | cevap gelmez, ikisi de görünmez | cevap çöker, ikisi de bulunur |
| Parçalardan biri yetiyor (VEYA) | cevap gelir, ikisi de bulunur | cevap yerinde kalır, ikisi de görünmez |

Yedek başlar ikinci satıra benzer: asıl taşıyıcıyı bozmak küçük bir etki bırakır, çünkü iş başka yerden görülür. Bir yönde hiçbir şey görmemek, parçanın önemsiz olduğunu göstermez. Olumlu sonucu da dar okumak gerekir. Geç katmandaki bir başın temiz değeri, kendisinden önceki bütün temiz hesabın ürünüdür. Onu geri koyunca cevap dönüyorsa yeten, o başa kadar yapılmış işin tamamıdır.

Tek tek ölçümlerden bir zincire varmak için sondan geriye gidilir. Wang ve arkadaşları önce hangi başların çıktısı değişince Mary ile John arasındaki farkın düştüğünü sordu; geç katmandaki ad taşıyıcılar çıktı. Sonra soruyu bir adım geri aldılar: bu başların Mary'ye bakmasını kim sağlıyor? Orta katmandaki özne bastırma başları. Peki onlar ikinci John'un konumunda neyi okuyor? Erken başların yazdığı tekrar notunu. Şekil 1'deki üç adım bu sırayla, sondan başa bulundu.

Yamanın sonucu üç seçime bağlıdır:

- **Cümle çifti.** Yama yalnız iki koşu arasında değişeni görür. Boşluğa bir ad gelmesi gerektiğini bilen parçalar iki cümlede de aynı işi yaptığı için görünmez kalır.
- **Bozma biçimi.** 18'de orta katmanları öne çıkaran harita, ismin vektörüne gürültü eklenerek çizilmişti. Fred Zhang ve Neel Nanda (ICLR 2024) ismi başka bir isimle değiştirerek bozduğunda orta katmanlardaki tepe belirginliğini yitirdi.
- **Ölçü.** Aynı çalışmanın Mary ve John deneyinde, token değiştirilerek bozulan koşuda doğru adın olasılığı ortalama 0,03'tü. Olasılık sıfırın altına inemediği için ters yönde çalışan bir baş onu en çok 0,03 düşürebilir ve gözden kaçabilir. Logit farkının böyle bir tabanı yoktur, bu yüzden çoğunlukla o kullanılır.

Yamayı bir adım ileri götüren yöntem, **nedensel soyutlama** (causal abstraction), işe insanın yazdığı küçük bir nedensel modelle başlar: "önce tekrar eden adı bul, sonra ötekini seç" gibi. Sonra bu modeldeki her değişkenin ağda bir karşılığı var mı diye, değerini koşular arasında taşıyarak sınar (Geiger ve arkadaşları, 2021). 2024'teki devamı karşılığı tek tek nöronlarda değil, döndürülmüş bir alt uzayda, yani birçok nöronun ortak kurduğu yönlerde arıyor. 3'te gördüğümüz gibi bir nöron birden çok şeye tepki verebilir; kavramın tek bir nörona oturması beklenemez.

Aday devre bulunduktan sonra onu sınamak gerekir. Akla ilk gelen sınav **sadakat** (faithfulness): devre dışında kalanı silince modelin puanı ne kadar korunuyor? 31'de bu sözcük bir gerekçenin gerçek süreci ne kadar temsil ettiğini anlatıyordu; burada aynı soru bir alt çizgeye soruluyor. Bu sınav yalnız başına yetmez. Modelde aynı işi yapabilen iki parça varsa ve sen birini bulduysan, adayın puanı modelinkiyle aynı çıkar. Eksiği görmek için bulduğun parçayı hem adaydan hem modelden çıkar: model öteki parçayla sürdürür, aday çöker. **Tamlık** (completeness) bunu ister; aynı parçalar ikisinden birden çıkarıldığında da devre ile model benzer davranmalıdır.

Üçüncü ölçüt fazlalığı arar. **Enazlık** (minimality), her başın önem kazandığı bir durum gösterilmesini ister: ötekilerin bir kısmı çıkarılmışken bu başın yokluğu puanı değiştirmelidir. Yedek başlar devrede bu yüzden yer alır. Asıl taşıyıcılar yerindeyken gereksizdirler, onlar çıkınca gerekli olurlar.

Dolaylı nesne devresinin karnesi karışık:

- **Sadakat.** Devre, 3,56'lık farkın 3,10'unu, yani %87'sini koruyor. Silinen yalnız devre dışındaki dikkat başlarıydı; yerlerine, rastgele adlar taşıyan cümlelerden alınan ortalama çıktıları kondu. İleri beslemeli katmanlara dokunulmadı, yani 26 baş bu işi tek başına yapmıyor. Aynı devrede başlar yerine kenarlar silinince puanın ortancası %100'ün epey üstüne çıktı; yani devre, denenen cümlelerin en az yarısında iki adın arasını modelin kendisinden daha çok açtı (Miller ve arkadaşları, 2024). Puan, devre kadar araştırmacının seçimlerini de yansıtıyor.
- **Tamlık.** Asıl açık burada. Bazı baş kümeleri ikisinden birden çıkarılınca devre modelden 3,09 logit ayrıldı; bu, başlangıçtaki farkın tamamına yakın.
- **Enazlık.** Devre, yazarların başlara bakan sınavını geçti. Kenarlara bakan sonraki bir çalışma ise kenarların yaklaşık beşte birini, devrenin modele yakınlığı pek değişmeden atabildi (Shi ve arkadaşları, 2024).

Devreyi elle aramak yavaş olduğu için keşif otomatikleşti. Arthur Conmy ve arkadaşlarının (NeurIPS 2023) algoritması çizgenin kenarlarını tek tek yamalayıp ölçüyü bozmayanları buduyor. Büyüklük karşılaştırma görevinde 32 bin kenardan 68'ini bıraktı ve daha önce elle bulunmuş beş bileşen türünün beşini de yakaladı. Her kenar için ayrı koşu pahalıdır. **Atıf yaması** (attribution patching) yamanın etkisini çalıştırmak yerine gradyanla kestirir: ara değer şu kadar değişirse ölçü, o noktadaki eğimle orantılı olarak bu kadar oynar. Böylece bütün kenarlar iki ileri ve bir geri geçişle puanlanır (Syed ve arkadaşları, 2024). Bulunan devrenin elle bulunana benzemesi ise sadakatin yerine geçmez, çünkü zincirde tek halka eksikse bilgi sona ulaşmayabilir. Elle bulunan dolaylı nesne düğümlerinin en az %90'ını içeren bir otomatik devre, sadakat sınavında %0 aldı (Hanna, Pezzelle ve Belinkov, 2024).

## Bulunan devreler

GPT-2'nin küçük sürümü "The war lasted from the year 1732 to the year 17" diye başlayan cümleyi 32'den büyük iki haneli sayılarla tamamlamayı yeğliyor. Devresinde taşıyan ile işleyen ayrı. Dikkat başları son konumdan başlangıç yılına bakıp onu getiriyor. İleri beslemeli katmanlar başka bir konuma bakamaz; son katmanlardakiler önlerine gelen "32"den büyük sayıların puanını yükseltiyor (Hanna, Liu ve Variengien, 2023). Devre başka büyüklük karşılaştırma görevlerinde de çalıştı.

18'in sorusu, bir olgunun nasıl geri çağrıldığı, benzer bir iş bölümü gösteriyor. Erken ileri beslemeli katmanlar öznenin son token'ının konumuna özneyle ilgili pek çok nitelik yazıyor. Sorulan ilişki son konuma taşınıyor. Son konumdaki dikkat başları da özne konumundan aranan niteliği çekip alıyor (Geva ve arkadaşları, 2023).

23'ün örnekle öğrenmesinde taşınan, görevin kendisi. Az sayıda baş, istemdeki örneklerin gösterdiği işi tek bir vektörde özetliyor: **işlev vektörü** (function vector). Bir sözcüğün zıddını söyleten örneklerden çıkarılan vektör, hiç örnek içermeyen bir istemin akışına eklenince model yine zıt anlamlıyı üretiyor (Todd ve arkadaşları, 2024). 2025'teki silme deneylerinin asıl yükü bulduğu başlar bunlardı.

Bütünüyle çözülen örnek ise bir oyuncak: 113 modunda toplamayı öğrenmiş tek katmanlı bir model (Nanda ve arkadaşları, ICLR 2023). Modüler toplamanın gündelik hâli saattir: saat 9'dan 5 saat sonrası 2'dir, çünkü 12'de başa dönülür. Saatin üstünde toplama bir dönmedir: her sayı çember üstünde bir açıya karşılık gelir ve iki sayıyı toplamak iki açıyı art arda uygulamaktır. Model de bunu öğreniyor. Her girdiyi bir açının kosinüs ve sinüsüne çeviriyor, cos(a + b) = cos a · cos b − sin a · sin b gibi özdeşliklerle iki açıyı birleştiriyor ve en büyük puanı, açısı a + b'ye denk gelen cevaba veriyor.

Tek saat ilkece yeter, ama doğru cevap en yakın rakibini kıl payı geçer. 113 bölmeli bir kadranda tam yerinde duran cevap 1 puan alır; bir bölme kayan cevap cos(360° / 113) = 0,9985 puan alır. Modelde farklı hızlarda dönen beş saat bulundu. Doğru cevap beşinde de tam yerinde durur ve 5 puan toplar. Yanlış bir cevap birinde doğru yere yakın düşse bile hepsinde birden düşemez; modelin beş hızıyla yaptığımız hesapta en yakın rakip 2,59'da kalıyor. Bir sayıyı farklı hızlarda dönen kolların konumlarıyla yazmanın matematikteki adı **ayrık Fourier dönüşümü**, her hızın adı da frekanstır. Yazarlar bu okumayı ağırlıklarda, aktivasyonlarda ve frekansları silerek doğruladı.

Devreyi bilmek, dışarıdan görünmeyen bir süreci ölçmeye de yaradı. Küçük algoritmik görevlerde tuhaf bir olay biliniyordu: **geç genelleme** (grokking). Model eğitim örneklerini çoktan ezberlemişken görmediği örneklerde uzun süre başarısız kalır, sonra başarısı birden kusursuza yaklaşır (Power ve arkadaşları, 2022). Nanda ve arkadaşları arada olanı iki kayıpla izledi ve bunlara **ilerleme ölçüleri** (progress measures) dedi. Kısıtlı kayıpta yalnız devrenin beş kilit frekansı bırakılır, gerisi silinir. Dışlanmış kayıpta yalnız bu beş frekans silinir ve eğitim örneklerindeki kayba bakılır. Eğitim üç evreye ayrılıyor:

1. **Ezber (ilk 1.400 tur).** Eğitim kaybı düşer, devrenin frekansları henüz kullanılmaz.
2. **Devrenin kurulması (1.400–9.400).** Eğitim ve sınama kaybı yerinde durur. Kısıtlı kayıp düşmeye başlar, çünkü devre kendi başına iş görmeye başlamıştır. Dışlanmış kayıp yükselir, çünkü model ezber yerine devreye yaslanmaktadır ve devreyi silmek giderek daha çok zarar verir.
3. **Temizlik (9.400–14.000).** Sınama kaybı birden düşer, geç genelleme görünür olur.

Devre kurulmuşken başarı neden hâlâ düşüktü? Ezber bileşenleri hâlâ duruyordu ve görülmemiş girdilerde gürültü ekliyordu. Eğitim sırasında büyük ağırlıkları cezalandıran ağırlık sönümü, devre varken gerekmeyen ezberi küçülttü ve hazır devre ortaya çıktı.

9'da ani sıçramaların bir bölümünün eşikli puanlamadan doğduğunu görmüştük. Buradaki öyle açıklanamaz, çünkü eşiği olmayan bir ölçü, sınama kaybı da birden düşüyor. Yine de sıçrama yoktan gelmiyor: devreyi ölçen iki kayıp binlerce tur öncesinden düzenli değişiyor. Olay davranış düzeyinde ani, mekanizma düzeyinde sürekli. Bunu görebilmek devreyi bilmeye bağlıydı; hangi frekansların bırakılıp hangilerinin silineceği bilinmeden bu iki kayıp tanımlanamazdı.

Bulunan çözüm başka bir modele taşınır mı? Modüler toplamayı öğrenen ağlarda iki farklı algoritma bulundu; yazarlar bunlara saat ve pizza diyor ve hangisinin çıktığı mimariye ve ayarlara bağlı (Zhong ve arkadaşları, 2023). Toplamayı da kapsayan daha geniş bir işlem ailesinde bir çalışma hep aynı algoritmayı, ama eğitimden eğitime değişen bileşenlerle buldu (Chughtai ve arkadaşları, 2023). Ertesi yıl aynı sorunun ağlarını çözen başka bir grup farklı bir algoritma bulup bu okumaya itiraz etti (Stander ve arkadaşları, 2024). Evrensellik tartışması açık. Pratik sonuç ise belli: bir modelde bulunan devre, aynı işi yapan başka bir modelde var sayılamaz, yeniden aranır.

Büyük modellerde araçlar çalışıyor, anlam daha zor geliyor. 70 milyar parametreli bir modelde çoktan seçmeli sorunun doğru harfini yazan devrenin son halkaları yamayla bulunabildi (Lieberum ve arkadaşları, 2023, hakemsiz). Harfi yazan başlar "kaçıncı şık" bilgisini taşıyor gibi görünüyordu. Şıklar A, B, C, D yerine rastgele harflerle adlandırılınca bu açıklama davranışın ancak bir kısmını karşıladı. Mart 2025'te Anthropic araştırmacıları kullanımdaki bir modelde tek tek istemlerin devre çizgesini çıkardı (hakemsiz). Kendi tahminleriyle, denedikleri istemlerin yaklaşık dörtte birinde doyurucu bir açıklama elde ettiler; yöntem, başların nereye bakacağını neyin belirlediğini de göstermiyor.

## Açıklamanın sınırı

Modelin içinden okunan ya da değiştirilen bir şey her zaman açıklama değildir. Şekil 3 beş aracı ve her birinin sustuğu yeri yan yana koyuyor.

![Beş satırlı tablo: araç, ne söyler, ne söylemez. Sonda: ara değerden bir bilgiyi okur, sözcük türünde yüzde 97,3; bilgiyi temsilden mi okuduğunu söylemez, rastgele etiketleri de yüzde 92,8 öğrenir; modelin kullandığını ancak müdahale gösterir. Dikkat ağırlığı: başın nereden okuduğunu söyler, cevabın nedenini söylemez. Nöron: en çok etkinleştiği onar cümlelik kümelerin yüzde 80'inden fazlasında ortak örüntü, rastgele kümede yüzde 14; o kavramı kodladığını söylemez. Alt uzay yaması: bir yönü değiştirmek çıktıyı değiştirir; olağan çalışmada susan, uyuyan bir yolu uyandırmış olabilir. Devre sadakati: puanın ne kadarının korunduğunu söyler, dolaylı nesnede yüzde 87; tek açıklamanın bu olduğunu söylemez, silme yöntemine göre değişir.](assets/okuma-araci-ne-soyler-ne-soylemez.svg "Şekil 3 — Beş okuma aracı: ne söyler, ne söylemez")

**Sonda**, 67'de gördüğümüz gibi, bir ara katmanın aktivasyonundan tek bir bilgiyi okuyan küçük bir sınıflandırıcıdır. Yüksek doğruluğu iki şüphe bırakır. Birincisi, bilgiyi temsilden mi okudu, kendisi mi öğrendi? John Hewitt ve Percy Liang (EMNLP 2019) bunu ayırmak için sözcüklere rastgele etiketler verdi. Böyle bir etiket temsilde bulunamaz; sonda bu **kontrol görevini** (control task) ancak ezberleyerek başarır. Sözcüğün türünü (isim, fiil, sıfat …) okuyan iki sondanın sonuçları şöyle:

| Sonda | Sözcük türü | Rastgele etiket | Fark |
|---|---|---|---|
| Tek gizli katmanlı | %97,3 | %92,8 | 4,5 |
| Doğrusal | %97,2 | %71,2 | 26,0 |

Sözcük türünde ikisi eşit. Büyük sonda ise rastgele etiketleri de neredeyse aynı başarıyla öğrendiği için, onun 97,3'ünün ne kadarının temsilden geldiği belirsiz kalır. Farkın adı **seçicilik** (selectivity); yüksek olduğunda sondanın başarısı temsile daha güvenle yazılabilir.

İkinci şüphe, modelin bu bilgiyi kullanıp kullanmadığıdır. Yanai Elazar ve arkadaşları (2021) kaba sözcük türü bilgisini temsilden silip modelin asıl işine baktı. Bilgi her katmandan %80'in üstünde doğrulukla okunabiliyordu, silmenin etkisi ise katmandan katmana değişti. Eğitildikleri görev için gerekmeyen bilgileri de modeller temsilde tutuyor (Ravichander ve arkadaşları, 2021). Okunabilen, kullanılıyor demek değildir.

Sonda ancak müdahaleyle birleşince kullanım hakkında bir şey söyler. Kenneth Li ve arkadaşlarının (ICLR 2023) modeli yalnızca Othello hamlelerinin dizisiyle eğitilmişti. Tahtanın durumu aktivasyonlardan doğrusal olmayan bir sondayla okunabiliyordu; sonda üzerinden temsil değiştirilince modelin hamleleri de yeni tahtaya uydu. Sonraki bir çalışma aynı tahtanın, kareler "benim taşım" ve "rakibin taşı" diye sorulunca, doğrusal bir sondayla en iyi katmanda %99,6 okunabildiğini buldu (Nanda, Lee ve Wattenberg, 2023). 62'nin ret yönünü güçlü kılan da buydu: okuma artı müdahale.

**Dikkat ağırlığının** neden yetmediği Mary ve John devresinde görülüyor. Özne bastırma başları ikinci John'un konumuna bakar, ama orada en etkili bulunan "John" sözcüğü değildir. Erken başların tekrar notu adın ilk geçtiği yeri de taşır ve etkinin büyüğü bu bilgiden gelir. Bakılan konum, orada yazan token demek değildir. Olumsuz ad taşıyıcılar da ad taşıyıcılar gibi Mary'ye bakar, ama ters yönde yazar. Bir başın nereye baktığı, ne yazdığını söylemez. Dikkatin hangi anlamda açıklama sayılabileceği 2019'da iki çalışma arasında tartışıldı (Jain ve Wallace; Wiegreffe ve Pinter); ikincisi cevabın, "açıklama"dan ne beklediğine bağlı olduğunu gösterdi. Ağırlık nereden okunduğunu söyler, neden için müdahale gerekir.

**Nöronun** ne kodladığını anlamanın kolay yolu, onu en çok etkinleştiren cümlelere bakmaktır. Tolga Bolukbasi ve arkadaşları (2021, hakemsiz) onar cümlelik bu kümelerin %80'inden fazlasında ortak bir örüntü buldu; rastgele seçilmiş on cümlede oran %14'tü. Ama aynı nöron başka bir veri kümesinde bambaşka bir örüntü verdi. Rastgele seçilmiş yönler de nöronlar kadar anlamlı göründü. Örüntünün bir bölümü, cümlelerin seçildiği kümeden geliyordu. Yazarlar buna **yorumlanabilirlik yanılsaması** (interpretability illusion) diyor.

**Yamanın** kendisi de yanıltabilir. Üç telli bir ağ düşün. Girdi x olsun; teller sırayla x, 0 ve x taşısın. Çıktı, ikinci telin iki katı artı üçüncü tel olsun; birinciyi kimse okumasın. Bu ağ girdiyi aynen verir ve işin hepsini üçüncü tel yapar. Şimdi girdi 2 iken, 5 girdisinin koşusundan yama al, ama bunu tek bir telde değil ilk iki telin eşit karışımı olan yönde yap. İki koşu arasındaki 3'lük fark iki tele eşit bölünür: (2, 0, 2) değerleri (3,5, 1,5, 2) olur. Çıktı 2 × 1,5 + 2 = 5 çıkar, yani öteki koşunun cevabı. Oysa ikinci tel olağan çalışmada hep sıfırdı. Farkı, kimsenin okumadığı birinci tel getirdi; çıktıyı, okunan ama hep susan ikinci tel oynattı. Bu ikinci tele **uyuyan yol** denir. Burada karışımı elle seçtik. Gerçek modelde ise alt uzay, yamalandığında çıktıyı istenen yöne çevirsin diye aranır ve bu ölçüt asıl yolu da böyle bir karışımı da ödüllendirir.

Aleksandar Makelov ve arkadaşları (ICLR 2024) aynı yanılsamayı dolaylı nesne ve olgu geri çağırma görevlerinde gösterdi. Silmek onu yakalamaz: girdi 5 iken bu karışım yönünü sıfırlarsan çıktı 5'ten 0'a iner ve yön vazgeçilmez görünür. Yakalayan, yönü parçalarına ayırmaktır. Üç teli tek tek yamalarsan çıktı sırayla 2, 2 ve 5 olur; işi üçüncünün yaptığı görünür. Gerçek modelde bunun karşılığı, yönün sonrasında okunmayan payını atıp kalanı yamalamak. Yanıltıcı yönün logit farkında yol açtığı düşüş böyle yapılınca %46,7'den %13,5'e indi. Modelin gerçekten kullandığı yönde ise %140,7'den %127,5'e, yani az değişti (100'ün üstü, modelin öteki adı yeğlemeye başladığını gösterir). İkinci uyarı işareti, dar yamanın çalışıp aynı katmanın bütün çıktısını yamalamanın çalışmamasıdır; yanıltıcı yönün bulunduğu katmanda bütün çıktı yamalanınca fark hiç düşmedi.

Uyuyan yol ile yedek başlar birlikte iki yönlü bir ders veriyor. Çıktının oynaması, modelin o yolu olağan hâlde kullandığını göstermez. Oynamaması da kullanmadığını göstermez.

Alanın 2025 tarihli açık sorunlar dökümü (Sharkey ve arkadaşları) bu yüzden bulguları doğrulayacak ölçütler ve ortak **model organizmaları** istiyor. Sözcük burada 67'deki bilerek kusurlu kurulmuş modelleri anlatmıyor; biyolojideki meyve sineği gibi, herkesin derinlemesine incelediği ortak bir nesneyi anlatıyor. Modüler toplama modeli böyle bir örnek.

## Devre okumanın disiplini

Bu sınavları yeni bir iddiada deneyelim. 73'te hakem modelin kendi yazdığı metni tanıyabildiğini görmüştük. Birinin "bunu şu üç baş yapıyor" dediğini düşün; iddia uydurma, sorular gerçek.

Kanıt, bir sondanın bu başların çıktısından metnin yazarını okuyabilmesiyse elde yalnız bir ilişki var. Başların o bilgiyi yazdığı biliniyor, modelin onu kullandığı bilinmiyor. Yalnız yazarı değişen iki metin kurulup başların çıktısı birinden ötekine taşındıysa iddia güçlenir, ama yönü sorulmalı: geri koymak kararı döndürdüyse başlar yetiyor, bozmak kararı düşürdüyse gerekliler. Biri ötekinin yerine geçmez. Devre dışındaki başlar silindiğinde karar korunuyorsa sıra eksik parçadadır; aynı üç baş modelden de çıkarılır. Model yazarı hâlâ tanıyorsa, bu işi görebilen ve listeye girmemiş bir parça daha vardır.

Hepsinden geçen iddia bile yalnız o model, o metin çiftleri, o ölçü ve o silme yöntemi için geçerlidir. İki metnin yazarıyla birlikte uzunluğu da değişmişse, bulunan başlar yazarı değil uzunluğu izliyor olabilir.

### Sırada ne var

Devreyi başlarla ve katmanlarla kurduk, ama düğümün ne olması gerektiği açık kaldı: 3'teki nöron kedi yüzüne ve araba önüne birlikte tepki veriyordu, Bolukbasi'nin nöronu iki kümede iki ayrı örüntü gösterdi. Bir aktivasyonu seyrek, tek anlamlı parçalara ayıran bir sözlük nasıl öğrenilir, o parçalar gerçekten "özellik" midir, ve 67'nin doğruluk yönü ile 62'nin ret yönü bu sözlükte nerede durur?

## Kaynakça

- Saphra, N. & Wiegreffe, S. (2024). *Mechanistic?*. BlackboxNLP 2024 çalıştayı, s. 480–498. [Bağlantı](https://doi.org/10.18653/v1/2024.blackboxnlp-1.30)
- Olah, C., Cammarata, N., Schubert, L., Goh, G., Petrov, M. & Carter, S. (2020). *Zoom In: An Introduction to Circuits*. Distill, Circuits dizisi (çağrılı deneme). [Bağlantı](https://distill.pub/2020/circuits/zoom-in/)
- Elhage, N., Nanda, N., Olsson, C., Henighan, T., Joseph, N., Mann, B., Askell, A., Bai, Y., Chen, A., Conerly, T., DasSarma, N., Drain, D., Ganguli, D., Hatfield-Dodds, Z., Hernandez, D., Jones, A., Kernion, J., Lovitt, L., Ndousse, K., Amodei, D., Brown, T., Clark, J., Kaplan, J., McCandlish, S. & Olah, C. (2021). *A Mathematical Framework for Transformer Circuits*. Transformer Circuits Thread (hakemli değildir). [Bağlantı](https://transformer-circuits.pub/2021/framework/index.html)
- Olsson, C., Elhage, N., Nanda, N., Joseph, N., DasSarma, N., Henighan, T., Mann, B., Askell, A., Bai, Y., Chen, A., Conerly, T., Drain, D., Ganguli, D., Hatfield-Dodds, Z., Hernandez, D., Johnston, S., Jones, A., Kernion, J., Lovitt, L., Ndousse, K., Amodei, D., Brown, T., Clark, J., Kaplan, J., McCandlish, S. & Olah, C. (2022). *In-context Learning and Induction Heads*. Transformer Circuits Thread (hakemli değildir). [Bağlantı](https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html)
- Yin, K. & Steinhardt, J. (2025). *Which Attention Heads Matter for In-Context Learning?*. ICML 2025, PMLR 267, s. 72428–72461. [Bağlantı](https://proceedings.mlr.press/v267/yin25e.html)
- Wang, K., Variengien, A., Conmy, A., Shlegeris, B. & Steinhardt, J. (2023). *Interpretability in the Wild: a Circuit for Indirect Object Identification in GPT-2 small*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=NpsVSN6o4ul)
- Heimersheim, S. & Nanda, N. (2024). *How to use and interpret activation patching*. Hakemli olmayan ön çalışma (arXiv:2404.15255). [Bağlantı](https://arxiv.org/abs/2404.15255)
- Zhang, F. & Nanda, N. (2024). *Towards Best Practices of Activation Patching in Language Models: Metrics and Methods*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=Hf17y6u9BC)
- Geiger, A., Lu, H., Icard, T. & Potts, C. (2021). *Causal Abstractions of Neural Networks*. NeurIPS 2021. [Bağlantı](https://proceedings.neurips.cc/paper/2021/hash/4f5c422f4d49a5a807eda27434231040-Abstract.html)
- Geiger, A., Wu, Z., Potts, C., Icard, T. & Goodman, N. D. (2024). *Finding Alignments Between Interpretable Causal Variables and Distributed Neural Representations*. CLeaR 2024, PMLR 236, s. 160–187. [Bağlantı](https://proceedings.mlr.press/v236/geiger24a.html)
- Miller, J., Chughtai, B. & Saunders, W. (2024). *Transformer Circuit Evaluation Metrics Are Not Robust*. COLM 2024 (ön çalışmadaki başlığı: Transformer Circuit Faithfulness Metrics Are Not Robust). [Bağlantı](https://arxiv.org/abs/2407.08734)
- Shi, C., Beltran-Velez, N., Nazaret, A., Zheng, C., Garriga-Alonso, A., Jesson, A., Makar, M. & Blei, D. M. (2024). *Hypothesis Testing the Circuit Hypothesis in LLMs*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/abccb8a90b30d45b948360ba41f5a20f-Abstract-Conference.html)
- Conmy, A., Mavor-Parker, A. N., Lynch, A., Heimersheim, S. & Garriga-Alonso, A. (2023). *Towards Automated Circuit Discovery for Mechanistic Interpretability*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/34e1dbe95d34d7ebaf99b9bcaeb5b2be-Abstract-Conference.html)
- Syed, A., Rager, C. & Conmy, A. (2024). *Attribution Patching Outperforms Automated Circuit Discovery*. BlackboxNLP 2024 çalıştayı, s. 407–416. [Bağlantı](https://doi.org/10.18653/v1/2024.blackboxnlp-1.25)
- Hanna, M., Pezzelle, S. & Belinkov, Y. (2024). *Have Faith in Faithfulness: Going Beyond Circuit Overlap When Finding Model Mechanisms*. COLM 2024. [Bağlantı](https://arxiv.org/abs/2403.17806)
- Hanna, M., Liu, O. & Variengien, A. (2023). *How does GPT-2 compute greater-than?: Interpreting mathematical abilities in a pre-trained language model*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/efbba7719cc5172d175240f24be11280-Abstract-Conference.html)
- Geva, M., Bastings, J., Filippova, K. & Globerson, A. (2023). *Dissecting Recall of Factual Associations in Auto-Regressive Language Models*. EMNLP 2023. [Bağlantı](https://doi.org/10.18653/v1/2023.emnlp-main.751)
- Todd, E., Li, M. L., Sharma, A. S., Mueller, A., Wallace, B. C. & Bau, D. (2024). *Function Vectors in Large Language Models*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=AwyxtyMwaG)
- Nanda, N., Chan, L., Lieberum, T., Smith, J. & Steinhardt, J. (2023). *Progress measures for grokking via mechanistic interpretability*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=9XFSbDPmdW)
- Power, A., Burda, Y., Edwards, H., Babuschkin, I. & Misra, V. (2022). *Grokking: Generalization Beyond Overfitting on Small Algorithmic Datasets*. ICLR 2021 MATH-AI çalıştayı; ana konferans bildirisi değildir (arXiv:2201.02177). [Bağlantı](https://arxiv.org/abs/2201.02177)
- Zhong, Z., Liu, Z., Tegmark, M. & Andreas, J. (2023). *The Clock and the Pizza: Two Stories in Mechanistic Explanation of Neural Networks*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/56cbfbf49937a0873d451343ddc8c57d-Abstract-Conference.html)
- Chughtai, B., Chan, L. & Nanda, N. (2023). *A Toy Model of Universality: Reverse Engineering How Networks Learn Group Operations*. ICML 2023, PMLR 202. [Bağlantı](https://proceedings.mlr.press/v202/chughtai23a.html)
- Stander, D., Yu, Q., Fan, H. & Biderman, S. (2024). *Grokking Group Multiplication with Cosets*. ICML 2024, PMLR 235, s. 46441–46467. [Bağlantı](https://proceedings.mlr.press/v235/stander24a.html)
- Lieberum, T., Rahtz, M., Kramár, J., Nanda, N., Irving, G., Shah, R. & Mikulik, V. (2023). *Does Circuit Analysis Interpretability Scale? Evidence from Multiple Choice Capabilities in Chinchilla*. Hakemli olmayan ön çalışma (arXiv:2307.09458). [Bağlantı](https://arxiv.org/abs/2307.09458)
- Lindsey, J., Gurnee, W., Ameisen, E., Chen, B., Pearce, A., Turner, N. L., Citro, C., ve ark. (2025). *On the Biology of a Large Language Model*. Transformer Circuits Thread (hakemli değildir). [Bağlantı](https://transformer-circuits.pub/2025/attribution-graphs/biology.html)
- Hewitt, J. & Liang, P. (2019). *Designing and Interpreting Probes with Control Tasks*. EMNLP 2019. [Bağlantı](https://doi.org/10.18653/v1/D19-1275)
- Elazar, Y., Ravfogel, S., Jacovi, A. & Goldberg, Y. (2021). *Amnesic Probing: Behavioral Explanation with Amnesic Counterfactuals*. Transactions of the Association for Computational Linguistics 9, s. 160–175. [Bağlantı](https://doi.org/10.1162/tacl_a_00359)
- Ravichander, A., Belinkov, Y. & Hovy, E. (2021). *Probing the Probing Paradigm: Does Probing Accuracy Entail Task Relevance?*. EACL 2021. [Bağlantı](https://doi.org/10.18653/v1/2021.eacl-main.295)
- Li, K., Hopkins, A. K., Bau, D., Viégas, F., Pfister, H. & Wattenberg, M. (2023). *Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=DeG07_TcZvT)
- Nanda, N., Lee, A. & Wattenberg, M. (2023). *Emergent Linear Representations in World Models of Self-Supervised Sequence Models*. BlackboxNLP 2023 çalıştayı. [Bağlantı](https://doi.org/10.18653/v1/2023.blackboxnlp-1.2)
- Jain, S. & Wallace, B. C. (2019). *Attention is not Explanation*. NAACL 2019. [Bağlantı](https://doi.org/10.18653/v1/N19-1357)
- Wiegreffe, S. & Pinter, Y. (2019). *Attention is not not Explanation*. EMNLP 2019. [Bağlantı](https://doi.org/10.18653/v1/D19-1002)
- Bolukbasi, T., Pearce, A., Yuan, A., Coenen, A., Reif, E., Viégas, F. & Wattenberg, M. (2021). *An Interpretability Illusion for BERT*. Hakemli olmayan ön çalışma (arXiv:2104.07143). [Bağlantı](https://arxiv.org/abs/2104.07143)
- Makelov, A., Lange, G., Geiger, A. & Nanda, N. (2024). *Is This the Subspace You Are Looking for? An Interpretability Illusion for Subspace Activation Patching*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/70b8505ac79e3e131756f793cd80eb8d-Abstract-Conference.html)
- Sharkey, L., Chughtai, B., Batson, J., Lindsey, J., Wu, J., Bushnaq, L., Goldowsky-Dill, N., Heimersheim, S., Ortega, A., Bloom, J., Biderman, S., ve ark. (2025). *Open Problems in Mechanistic Interpretability*. Transactions on Machine Learning Research (2025). [Bağlantı](https://openreview.net/forum?id=91H76m9Z94)
