---
article_id: "article_79e70758-b62e-4114-938f-e27267d8b523"
slug: "veriyi-ona-boldun-neden-on-kat-hizlanmadin"
source_hash: sha256:340c5903cfe0794f49e82665e280d829c5bc36779301e9da7fa01e4129663e0d
approved_at: 2026-12-24
explains: ["bölümleme anahtarı", "yük çarpıklığı", "geride kalan görev"]
relies_on: ["yedek istek"]
---

Bir işi makinelere böldüğünde sonuç hepsi bitince hazır olur, bu yüzden süreyi en yüklü parça belirler; yeni makineler o parçayı küçültmüyorsa işi de kısaltmaz.

Gece çalışan bir maliyet hesabı tek makinede on saat sürüyor, müşteriler birer birer hesaplanıyor. Sürenin %40'ı tek bir müşterinin, kalanı binlerce küçük müşterinin. Veriyi müşteri numarasına göre on makineye böldün. Bir müşterinin hesabı bölünemiyor, küçükler bütün makinelere eşit dağılıyor. On makine kaç kat hız eder, yüz makine kaç kat?

Büyük müşteri 4 saat ister, küçükler toplam 6 saat. On makinenin her birine küçüklerden 0,6 saat düşer ve büyük müşterinin gittiği makinede 4,6 saat birikir. Öteki dokuzu 36 dakikada bitirip bekler; hesap 4,6 saat sürer, 2,17 kat hızlanır. Yüz makinede küçüklerin payı 0,06 saate iner, 4 saat yerinde kalır: 2,46 kat. Müşteri numarası burada bölümleme anahtarıdır, yani kaydın hangi makineye gideceğini belirleyen alan. Aynı numaranın bütün kayıtları aynı yere gittiği için parça sayısını artırmak büyük müşteriyi küçültmez. Yükün parçalara böyle eşitsiz düşmesine yük çarpıklığı denir. Satırları saymak bunu göstermeyebilir, çünkü bir müşterinin satırı ötekininkinden çok daha pahalı olabilir.

Hızlanma, 1 bölü en yüklü parçanın payıdır; on makinede 1 / 0,46. Hiçbir yerleşim makine sayısını da 1 bölü en büyük müşterinin payını da geçemez, burada bu tavan 2,5'tir. Ona varmak için üç makine yeter: büyük müşteri bir makinede yalnız kalır, küçükler öteki ikisine üçer saat bölünür, hesap 4 saatte biter. Kendi işinde de makine istemeden önce müşteri başına harcanan süreyi topla: en yüklü parçanın payı ne kadar hızlanacağını, en büyük müşterinin payı kaç makine alırsan al aşamayacağın hızı söyler. Yük binlerce küçük müşteriye yayılmışsa karma (hash) ile rastgele dağıtmak yeter; müşteri azsa ya da birkaçı çok büyükse yerlerini yüke göre sen seç.

Müşterileri kuyruğa koyup boşalan makineye sıradakini vermek de olur. O zaman büyük müşteri başta durmalı; sona kalırsa herkes boşalınca başlar ve yine 4,6 saat sürer.

4 saatin altına bu makinelerle ancak büyük müşterinin kendisini bölerek inersin. Kayıtları bağımsızsa anahtarına on farklı ek takıp onları on makineye yayarsın, hesap 1 saate iner. Her parçada baştan yapılan bir hazırlık varsa kazanç azalır. 4 saatin 2'si hazırlıksa ve küçükler yine hepsine eşit dağılıyorsa her makinede 2 saat hazırlık, 0,2 saat kayıt, 0,6 saat küçük müşteri olur; hesap 2,8 saat sürer. Kayıtlar tek transaction'da birlikte değişmek zorundaysa bölme, o müşteriye daha hızlı bir makine ver.

Bu hesap, bir kaydın işinin her makinede aynı sürdüğünü varsayar. Yükü tam eşit böldüğün on makineden biri yarı hızdaysa hesap 10 kat der, gerçekte 5 kat olur. Yavaş makinede kaldığı için bütün işi bekleten göreve geride kalan görev denir. İşi çok sayıda küçük göreve bölüp kuyruktan vermek yavaş makineye daha az iş düşürür. Yavaş makinede kalan süre işi baştan yapmaktan uzunsa görevin bir kopyasını boş bir makinede başlatmak da işe yarar, yavaş servise gönderilen yedek istek gibi. Bölünemeyen büyük müşteriye ikisi de çare olmaz; onun 4 saati yavaş bir makineden gelmiyor.
