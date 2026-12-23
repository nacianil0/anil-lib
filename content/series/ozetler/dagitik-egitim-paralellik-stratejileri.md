---
article_id: "article_51248140-9e07-4248-b881-712d00715fe4"
slug: "dagitik-egitim-paralellik-stratejileri"
source_hash: sha256:c938040f41f7585f54a505fc15a6b6c24f5c03ae129fd5b59f7eb17c0587431c
approved_at: 2026-12-24
explains: ["veri paralelliği", "tensör paralelliği", "boru hattı paralelliği", "dizi paralelliği"]
relies_on: ["model", "eğitim", "parametre", "katman", "token", "gradyan", "eniyileyici", "matris", "dikkat"]
---

Bir modelin eğitim adımını kartlara bölmenin her yolu yükün yalnız bir kısmını küçültür ve karşılığında kartları ya konuşturur ya bekletir; büyük koşular bu yüzden birkaç bölmeyi birlikte kullanır. Bölmeler yapılan hesabı değiştirmez: bütün örnekler aynı ağırlıklarla işlenir, gradyanlar toplanır, ağırlıklar adımda bir kez güncellenir.

GPT-3 boyunda, 175 milyar parametreli bir model al. Kartın belleği 80 GB. Ağırlıklar, gradyanlar ve eniyileyicinin tuttuğu sayılar, yani eğitim durumu 2.800 GB eder. Tek bir örneğin geri geçişte kullanılmak üzere bekletilen ara değerleri de 275 GB tutar.

**Veri paralelliği** örnekleri bölüştürür. Her kart aynı ağırlıklarla başka örnekleri işler, gradyanlar adımın sonunda bir kez toplanır. Eğitim durumunun her kartta tekrarlanması önlenebilir: kart yalnız bir payı saklar, ağırlıkların gerisini gerektiğinde ötekilerden toplar. Ama tek bir örnek bölünmez, o 275 GB küçülmez. Toplam örnek sayısı sabitken kart eklemek de verimi düşürür, çünkü kart başına hesap azalır, taşınan sayı azalmaz.

**Tensör paralelliği** tek bir örneğin hesabını böler. Her ağırlık matrisi kartlara paylaştırılır, kartlar kendi parçalarıyla çarpar, parça sonuçlar toplanınca gerçek çıktı bulunur. Eğitim durumu da ara değerlerin çoğu da küçülür. Bedeli, her katmanda yinelenen ve ertelenemeyen toplamalardır: sıradaki çarpım sonucu bekler. Bazı ara değerlerin kopyası yine de her kartta kalır. Bunların çoğu, matrislerin arasındaki normalleştirme gibi, her token'ı tek başına işleyen adımlara aittir. O adımlarda token'lar kartlara dağıtılır, geri kalan kopyaların da her kart yalnız kendi payını saklar; buna dizi paralelliği denir.

**Boru hattı paralelliği** katmanları sıraya dizer: bir kart ilk katmanları, komşusu sonrakileri alır ve yalnız komşular konuşur. Ama p aşamalı bir hatta son kart, ilk örnek öndeki p − 1 aşamadan geçerken boş durur; geri geçişte bu bekleme ters yönde yinelenir. Adımda m örnek geçiyorsa boş sürenin çalışılan süreye oranı (p − 1)/m olur. Ağırlıklar bölünür, ara değerler küçülmez: ilk örneğin gradyanı dönene kadar ilk kart p örneği birden bekletir. Her biri için katmanların p'de birini tuttuğundan toplam değişmez.

Her matrisi 8 parçaya, katmanları 8 aşamaya ayırıp modeli 8 × 8 = 64 karta bölelim. Her karta eğitim durumunun 64'te biri düşer, 43,8 GB. Ara değerlerde aşamaların yararı olmaz: 275 GB tensör bölmesiyle, kalan kopyalar yüzünden, ancak 55,5'e, dizi bölmesiyle tam sekizde birine, 34,4'e iner. Toplam 78,2 GB, kartı neredeyse doldurur. En çok yer tutan ara değerleri, her token çifti için hesaplanan dikkat skorlarını, saklamayıp geri geçişte yeniden hesaplayınca 54 GB ile sığar. Adımda 64 örnek geçiyorsa boş süre çalışılanın 7 ÷ 64'ü, yaklaşık yüzde 11'idir.

Kaç karta bölüneceğini modelin boyu belirler: sığana kadar bölersin, artan kartları veri paralelliğine verirsin. Hangi bölmenin nereye konacağını kartlar arasındaki bağların hızı belirler. Her katmanda konuşan tensör bölmesi en hızlı bağın içinde kalır, yalnız komşusuna gönderen boru hattı sunucuların arasına, adımda bir kez konuşan veri bölmesi en dışa konur. Bağların hepsi aynı hızda olsaydı bu sıranın bir gerekçesi kalmazdı.

Model ara değerleriyle birlikte tek karta sığıyor ve yeterince hızlı eğitiliyorsa bölmek yalnız iletişim yükü getirir. (p − 1)/m oranı da her zaman geçerli değildir. Geri geçişte komşu kart ağırlıkların gradyanını beklemez; o hesabı ayırıp boş dilimlere erteleyen düzenlerde boşluk çok daha küçüktür.
