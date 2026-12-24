---
article_id: "article_94eba351-9920-4578-86f0-c44467c56b11"
slug: "islem-sayisi-ayni-sure-ayni-mi"
source_hash: sha256:9233201b6ea7497cd88adaafe2f47a26cb4551eec9d048e09e8469dacf2c0e0a
approved_at: 2026-12-24
explains: ["önbellek satırı", "uzamsal yerellik", "ön getirme"]
relies_on: []
---

Büyük bir veriyi baştan sona gezip her öğeyle kısa bir iş yapan döngünün süresini, işlem sayısından çok, ana bellekten gelecek veriyi kaç kez art arda beklediği belirler.

On milyon sayının iki kopyası var. Dizi 40 MB, bağlı liste 480 MB yer kaplıyor. Liste haftalarca eklene çıkarıla büyüdüğü için art arda gelen düğümleri belleğin ilgisiz yerlerinde duruyor. İki döngü de on milyon toplama yapıyor, iki veri de önbelleğe, işlemcinin içindeki 24 MB'lık hızlı belleğe sığmıyor. Bir toplama yarım nanosaniye, ana belleğe gidip gelmek 100 nanosaniye sürüyor. Her sayı aynı bellekten geldiğine göre iki süre birbirine yakın mı çıkar?

Kâğıtta liste dizinin 200 katı sürer. Ana bellek sayıları tek tek göndermez. Bugünkü x86 işlemcilerinde veri 64 baytlık parçalar hâlinde gelir ve bu parçaya önbellek satırı denir. Dizide sayılar yan yana durduğundan bir satırla on altısı birden gelir ve döngü hepsini kullanır. Bir yeri okuyan döngünün az sonra yanını da okuması, yani uzamsal yerellik, sayı başına düşen beklemeyi 100'den 6 nanosaniyeye indirir. Döngü düzenli ilerlediği için işlemci sıradaki satırların birçoğunu istenmeden, birlikte yola çıkarır. Ön getirme denen bu işle bekleme, önceki sayılar toplanırken geçer ve geriye toplamanın yarım nanosaniyesi kalır. Dağınık listede ise gelen satırda işe yarayan tek sayı vardır. Sıradaki düğümün adresi de o satırın içinde yazılı olduğundan satır gelmeden sonraki istenemez. On milyon bekleme uç uca dizilip 1 saniye eder, dizi 5 milisaniyede biter; 200 kat buradan çıkar.

Denemede dizi sayı başına 0,48, bütünüyle karıştırdığımız liste 140 nanosaniye sürdü; fark hesaptakini de aştı. Düğümleri yan yana duran bir listeyi aynı komutlarla gezince 4,6 nanosaniye ölçtük. Yalnız düğümlerin yeri değişti. Adresler düzenli ilerleyince işlemci sıradaki satırı, döngünün adresi okumasını beklemeden getirebildi ve süre otuzda birine indi. Listeyi baştan kurup ölçen biri, dağılmış listenin yavaşlığını göremez.

Aynı karışık düğümleri, adreslerini önceden bir diziye yazarak gez. Her düğüm yine ayrı bir satırda, ama süre 12 nanosaniyeye iniyor. Sonraki adresler hazır olduğundan işlemci bir düğümü beklerken ötekileri de istiyor, beklemeler üst üste biniyor. C#'ta sınıf nesnelerini tutan bir `List<Siparis>` de böyledir, yan yana duran yalnız adreslerdir. Milyonlarca dağınık siparişin tek bir alanını topluyorsan ve bu gerçekten vakit alıyorsa o alanı ayrı bir dizide tutarsın.

Sayıların sırası korunacaksa dizinin zayıf yanı ortaya eklemektir, arkadakilerin hepsi bir yer kayar. On milyon sayıda bir ekleme 0,9 ms sürdü. Bütünüyle dağılmış liste yerine dizi kullanmak her toplamda 10 milyon × 140 ns, yani 1,4 saniye kazandırır; 1.500 dolayında ekleme bunu sıfırlar. Liste daha az dağılmışsa bu sayı da küçülür. İki toplam arasında listenin ortasına bundan çok sayı girip çıkıyorsa, ekleyeceğin yerin düğümü elindeyse ve toplamı 1,4 saniye beklemek sorun değilse liste kalır. Düğümü baştan yürüyerek arıyorsan yürüyüş kaydırmadan uzun sürer, dizi eklemede de öne geçer.

Bin düğüm, işlemci çekirdeğine en yakın önbelleğe (bizim makinede 48 KB) sığar ve 100 nanosaniyelik beklemeler kalkar. Liste yine dört kat yavaştır, ama fark toplam başına bir mikrosaniyedir ve okunaklı olanı seçersin. Yalnız 24 MB'lık önbelleğe sığmak yetmez, orada bekleme kısalır ama bitmez; yirmi bin düğümlük dağınık liste dizinin yirmi katı dolayında sürdü (bunu yalnız dolu bir makinede ölçtük). Her sayıyla 10 mikrosaniyelik bir hesap yapılıyorsa da bekleme, sürenin %1'inde kalır; orada hesabı kısaltırsın.
