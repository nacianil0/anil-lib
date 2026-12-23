---
article_id: "article_6c52dde2-0990-4801-b79f-3f4bdf66cdb8"
slug: "bilgi-kurami-entropi-capraz-entropi-ve-kl"
source_hash: sha256:91ae11cc1495ae54a56ba782f2e8fc9df6064e27b01c1f4df0af839215d55b3a
approved_at: 2026-12-24
explains: ["şaşkınlık", "entropi", "bit", "nat", "çapraz entropi", "kl ıraksaması"]
relies_on: ["dil modeli", "model", "kayıp", "token", "eğitim"]
---

Bir dil modelinin kaybı, metni onun olasılıklarına göre kurulmuş bir kodla yazmanın token başına ortalama uzunluğudur. Bu uzunluğun bir bölümü metnin kendi belirsizliğinden gelir; yalnız kalanı modelin kusurudur.

Bir arkadaşına her günün havasını 0 ve 1'lerle bildirdiğini düşün. Her hane bir **bit** tutar. Günlerin yarısı güzel, dörtte biri sıcak, dörtte biri soğuk geçiyor; bir günün havası ertesi güne ipucu vermiyor. "Güzel" için 0, "sıcak" için 10, "soğuk" için 11 yazarsan gün başına ortalama 1,5 bit gönderirsin. "Sıcak"a yalnız 1 veremezsin, çünkü 11 alan arkadaşın soğuk bir gün mü, iki sıcak gün mü geldiğini bilemez. Yazılabilecek bütün dizileri paylaşılacak bir yer gibi düşün. Bir kodla başlayan diziler o koda ayrılır: "güzel" yerin yarısını, öbür ikisi dörtte birer payını alır ve yer biter. Pay her yarıya indiğinde kod bir bit uzar; uzunluğu log₂(1 ÷ pay) bittir.

Olasılıklar da toplamı 1 olan bir paylaştırmadır, öyleyse her kelimeye olasılığı kadar yer verebilirsin. Seyrek haber uzun yazılır; kesin bildiğin haber yerin tamamını alır ve 0 bit tutar. Bir haberin bu koddaki uzunluğu onun şaşkınlığıdır; ortalamasına (burada 1,5 bit) havanın **entropisi** denir.

Hiçbir kod ortalamada bundan kısa yazamaz. "Soğuk"tan azıcık yer alıp "güzel"e verdiğini düşün. Kodun ne kadar değişeceğini payın oranca değişimi belirler; "soğuk"un payı yarı büyüklükte olduğundan kodu, "güzel"inki ne kadar kısalıyorsa onun iki katı uzar. "Güzel" iki kat sık geldiği için başta kazançla zarar denktir. Aktarmayı sürdürdükçe büyüyen payın kodu gittikçe az kısalır, küçülen payınki gittikçe çok uzar ve ortalama artar.

Dil modeli de sıradaki token'a olasılık dağıtırken böyle bir kod kurar. Havayı yanlış tanıyan bir model sırasıyla 0,8 · 0,19 · 0,01 versin. "Güzel" 0,32 bite iner, "sıcak" 2,40, "soğuk" 6,64 bite çıkar. (Kesirli uzunluk, bütün günler tek mesajda kodlanınca mümkün olur.) Günler eskisi gibi geldiği için ortalama 2,42 bit tutar. Sıklıkları gerçekten, uzunlukları modelden alan bu ortalamaya **çapraz entropi** denir. Modelin kaybı da budur, çünkü eğitim gelen her token'ın bu koddaki uzunluğunu ceza sayar.

2,42 bitin 1,5'i havanın belirsizliğidir. Kalan 0,92'si yeri yanlış paylaştırmanın bedeli, yani **KL ıraksamasıdır**. Bu bedel eksiye düşemez; modelin olasılıkları gerçek sıklıklara eşitlenince sıfır olur. Eğitim, yeni günlerdeki kaybı yalnız bu bedeli azaltarak düşürebilir. 1,5 bitlik taban ise modelin ne gördüğüne göredir: günler birbirini etkileseydi, dünkü havayı da gören bir model için daha alçak olurdu.

Modellerin kaybı çoğunlukla nat ile yazılır; 1 nat yaklaşık 1,44 bittir. 2 nat'lık bir kayıptan modelin ne kadar kusurlu olduğunu okuyamazsın, çünkü gerçek metnin entropisi bilinmiyor. Ama iki modeli aynı metinde, aynı bağlamlarla ve aynı token'lara bölerek ölçersen iki kaybın içinde aynı entropi bulunur; aradaki fark yalnız kusurlarından gelir.

Kaybı ikiye ayırabilmen için ölçüm metni yeterince uzun olmalı ve model onu önceden görmemiş olmalı. Kısa metinde birkaç güzel gün üst üste gelir ve kayıp rastlantıyla tabanın altına düşebilir. Eğitim metninde bir cümle başlangıcı tek kez geçmiş ve "soğuk" diye bitmişse model "soğuk"a 1 verip oradaki kaybını sıfırlayabilir. Bu sıfır, havanın belirsiz olmadığını göstermez; model o satırı ezberlemiştir. Eğitim kaybı gerçek sıklıklara göre değil, eğitim metnindekilere göre hesaplanır. Bu yüzden oradaki rastlantıları öğrenen modelin eğitim kaybı düşerken yeni günlerdeki kaybı yükselebilir.
