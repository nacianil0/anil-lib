---
article_id: "article_4e7a5f67-ff81-4cdb-9395-e487916747ff"
slug: "kosunun-guvenilirligi-kontrol-noktasi-sicrama-ve-gozlem"
source_hash: sha256:c13a2dc42fc0d079e9a8f47e85af0ace85149e1b89cd105bf08cd32a1868ab41
approved_at: 2026-12-24
explains: ["kontrol noktası", "kayıp sıçraması"]
relies_on: ["model", "eğitim", "parametre", "eniyileyici", "kayıp"]
---

Binlerce kartta haftalar süren bir eğitim koşusunu tek kartın bozulması durdurur ve onca karttan biri mutlaka bozulur; koşuyu ayakta tutan, bilinen bir ana ucuza ve çabuk dönebilmektir. O an bir **kontrol noktasıdır**: modelin parametrelerinin ve eniyileyici durumunun, yani parametreleri güncellerken tutulan ortalamaların, kaydedilen kopyası.

Kayıt alınırken koşu durur. Sık kaydedersen kayda giden süre, seyrek kaydedersen arızanın sildiği iş büyür. Aralığı yüzde 1 uzatmak birinci bedeli kendi yüzde 1'i kadar azaltır, ikincisini kendi yüzde 1'i kadar artırır. Biri büyükken onu küçültmek hâlâ kazandırır; en iyi aralık bu yüzden ikisinin eşitlendiği yerdedir. Arıza aralığın rastgele bir yerine düştüğünden ortalama yarım aralıklık iş siler. Kayıtlara giden süre de buna eşit olunca her arıza ortalama bir aralık kadar süreye, üstüne arızayı fark edip koşuyu yeniden yürütme süresine mal olur.

Llama 3'ün eğitimi 54 günlük bir kesitte 419 kez habersiz kesildi, ortalama 186 dakikada bir. Ekip, eğitimin genelinde sürenin %90'ından çoğunun işe yaradığını bildiriyor. Kesitte de öyleyse, bizim hesabımızla, arıza başına en çok 186 dakikanın onda biri, 18,6 dakika harcanabilir. Kayıt koşuyu iki dakika durdursa bedeller 27 dakikalık aralıkta eşitlenir ve bütçe, dönüş başlamadan aşılır. On saniye durdursa aralık 7,9 dakikaya iner, fark edip dönmeye 10,7 dakika kalır. Aralığı ince ayarlamak az şey kazandırır: 27 yerine 40 dakikada bir kaydetmek iki bedelin toplamını sürenin %14,7'sinden ancak %15,8'ine çıkarır. Boşa giden süreyi asıl düşüren ucuz kayıt, seyrek arıza ve çabuk dönüştür. Kaydı ucuzlatmak için kopya önce makinenin belleğine alınır; koşu hemen sürer, dosya sistemine taşıma arkada yapılır.

Çabuk dönmek, bozulmayı çabuk fark etmeye bağlı. Duran makine kendini belli eder, yavaşlayan etmez. Her adımın sonunda bütün kartlar birbirini beklediği için adım süresi herkeste aynı görünür. Yavaş olanı, her kartın beklemeye geçmeden önce kendi hesabına harcadığı süre ele verir.

Bazen görünür bir arıza yokken modelin hatasını ölçen eğitim kaybı birkaç adımda fırlar. Buna **kayıp sıçraması** denir. 546 milyar parametreli bir koşuda çoğu on adım dolayında kendiliğinden indi; bu yüzden önce beklenir. İnmeyende sıçramadan önceki kayda dönülür ve o sırada işlenen veri yığınları atlanır. Bu, koşuyu sürdürür ama verinin bozuk olduğunu göstermez. PaLM ekibi aynı yığınları daha eski bir kayıttan geçirince sıçrama olmadı; veri tek başına yetmiyordu. Sıçramadan önceki kayda dönüp yığınları atlayınca da aynı noktada sıçrama gelmemişti; modelin durumu da tek başına yetmiyordu. Sıçrama ikisi buluşunca çıkıyordu. Bu sonuç, her denemede ya yalnız veri ya yalnız başlangıç kaydı değiştiği ve koşu aynı kayıttan aynı veriyle aynı sonucu verdiği için okunabiliyor.

Aralık hesabı, kayıt süresi arızalar arası sürenin yanında küçükken ve arızalar rastgele gelirken geçer. Kesintileri hep aynı bozuk makine çıkarıyorsa sık kaydetmek yalnız silinen işi azaltır, kesintiler sürer; o makineyi bulup çıkarmak gerekir. Sıçramada ise yığınları atladıktan sonra kayıp yeni noktalarda fırlamayı sürdürüyorsa sorun yalnız o yığınlarda değildir; parametrelerin her adımda ne kadar oynatılacağını belirleyen öğrenme oranı düşürülür, o da yetmezse modelin tasarımına bakılır.
