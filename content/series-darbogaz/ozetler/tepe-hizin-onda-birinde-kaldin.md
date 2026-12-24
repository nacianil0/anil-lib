---
article_id: "article_32adf69f-a765-4f32-894f-a7a4ff8ea4c3"
slug: "tepe-hizin-onda-birinde-kaldin"
source_hash: sha256:9ecf68ca1d38a59c5de3131d1a9b0f387872d3536b0c9549709af36c443f8abe
approved_at: 2026-12-24
explains: ["işlem yoğunluğu", "çatı çizgisi", "bellekle ve hesapla sınırlı iş"]
relies_on: []
---

Bellekten gelen her baytla az işlem yapan bir programı daha hızlı işlemci hızlandırmaz, çünkü eldeki verinin hesabı, sıradaki veri gelmeden bitiyor.

Bir talep tahmini programı 40 GB satış geçmişini 30 senaryonun her biri için baştan sona okuyor. Geçmişte 4 baytlık 10 milyar sayı var; program her sayıyla bir çarpma, bir toplama yapıyor ve 60 saniye sürüyor. Sunucunun belgesinde saniyede 100 milyar işlem yazıyor, program bunun onda birinde kalmış. Bellekten işlemciye uzanan yol saniyede 20 GB taşıyor. Satıcı, belleği ve önbelleği değiştirmeden belgedeki hızı 200 milyara çıkaran bir işlemci öneriyor. Süre yarıya iner mi?

60 saniyede kalır. Bir geçişte gelecek 40 GB 2 saniye tutar, yapılacak 20 milyar işlem bugünkü işlemcide 0,2 saniye. İşlemci eldeki parçayı hesaplarken sıradaki parça yolda olduğundan iki süre toplanmaz, geçişi uzun olanı bitirir. Yeni işlemci 0,2'yi 0,1'e indirir, 2 saniye yerinde durur. "Onda bir" bu iki sürenin oranıydı; yeni işlemcide yirmide bire düşer.

Aynı sonuca tek bir oranla da varırsın. 600 milyar işlem için bellekten 1.200 GB geliyor, bayt başına yarım işlem. Buna işlem yoğunluğu denir. Yolun hızıyla çarpınca 20 × 0,5 = 10 milyar çıkar ve program bunun üstüne çıkamaz. Ulaşılabilecek en yüksek hız, bu çarpım ile işlemcinin tepe hızından küçük olanıdır. Yoğunluk arttıkça önce yükselen, sonra düzleşen bu sınırın adı çatı çizgisi. Düzleştiği yer 100 / 20 = 5; daha az yoğun iş bellekle, daha yoğunu hesapla sınırlıdır. Yeni işlemci yalnız düz kısmı yükseltir ve dirseği 10'a iter. Yoğunluğu 8 olan bir iş 1,6 kat, 10 ve üstündeki iki kat kazanır.

Programı dirseğin sağına taşımak için gelen baytı azaltırsın. Sayılar 1 bayta sığıyorsa süre en iyi durumda 15 saniyeye iner, ama yoğunluk 0,5'ten ancak 2'ye çıkar. 5'teki dirseğe varmadığı için yeni işlemci yine bir şey katmaz. Senaryolar birbirinin sonucunu beklemiyorsa geçmişi önbelleğe sığan parçalara bölüp her parçada otuzunu birden hesaplayabilirsin. 40 GB o zaman yoldan bir kez geçer ve yoğunluk 15 olur. Süre en iyi durumda 6 saniyeye iner; onu artık hesap belirlediğinden iki kat hızlı işlemci 3 saniyeye indirir. Bir dizüstünde sekiz hesabı böyle birleştirmek 287 ms'yi 38'e indirdi.

Kendi programında bellekten saniyede kaç bayt geldiğine bak. İki kat hızlanan program saniyede iki kat veri çeker, bu yüzden kazanç yeni makinedeki yolun bugünkü akışa oranını geçemez. Yeni işlemci 1,5 kat hızlı bellekle gelseydi yol 30 GB'a çıkar, baştaki 60 saniyelik program 40 saniyede biterdi.

Yolun boş olması tek başına hızlı işlemci aldırmaz. Dizüstünde, tek iş parçacığıyla, sayıları birer birer toplayan düz bir döngü yolun %8'ini kullandı. Düğümleri belleğe dağılmış bir bağlı liste gibi ilerleyen zincir ise yaklaşık %1'inde kaldı, çünkü sıradaki adresi ancak bir önceki okuma bitince öğreniyordu. Önbelleğe sığan küçük bir veriyle koşunca döngü hızlanmadı; onu kendi komutları tutuyordu. Hızlı işlemci ona yarar, ama önce kodu hızlandırır, işi çekirdeklere bölersin. Zincir otuz kat kadar hızlandı, çünkü artık belleği beklemiyordu. Onda bağımsız zincirleri çekirdeklere dağıtır ya da veriyi sırayla okunacak biçimde dizersin.
