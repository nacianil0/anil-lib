---
article_id: "article_ba683048-54c4-464e-b109-a2d6c419f256"
slug: "kotuye-kullanim-siber-biyolojik-ve-bilgi-operasyonlari"
source_hash: sha256:e3627da2dd195a2e9ec4463048737cbba2500d1ca337bba95732bf46d52ccd32
approved_at: 2026-12-24
explains: ["marjinal risk", "unutturma", "taban"]
relies_on: ["dil modeli", "istem", "ajan", "açık ağırlıklı model"]
---

Modelin zararlı bir şey üretebilmesi, kötüye kullanım riskini ne kadar artırdığını söylemez; bunun için o model olmasaydı saldırganın nerede olacağını bilmek gerekir. İnandırıcı bir dolandırıcılık e-postası dün de yazılabiliyordu. Modelin payı, modelli ve modelsiz durum arasındaki farktır ve bu farka **marjinal risk** denir. Modelsiz durumu temsil eden karşılaştırma noktası, yani taban yoksa eldeki sayının ne kadarının modelden geldiği ayrılamaz.

Taban bir seçimdir ve cevabı değiştirir. Bir deneyde insanlara propaganda okutuldu. Hiçbir şey okumayanların %24,4'ü savunulan teze katılıyordu. Eski bir dil modeli olan GPT-3'ün yazdığını okuyanlarda bu oran %43,5, insanların yazdığı gerçek propagandayı okuyanlarda %47,4 oldu. Hiç yazı olmamasına göre model 19,1 puan ekliyor. Oysa propagandacının elinde insan yazısı zaten vardı; ona göre model 3,9 puan geride. Marjinal riske yakın olan ikincisi, çünkü saldırganın modelsiz hâlini o temsil ediyor. İstemi bir insan düzeltince ise oran %46,4'e çıktı; arada kalan fark şansla açıklanabilecek kadar küçüktü. Bu yüzden modelli durumda da modeli düzelterek kullanan insanı ölçmek gerekir.

Fark gerçek olsa bile toplam riske aynı oranda geçmeyebilir. Propagandayı yazmak ucuzladı, ama yazının gerçek insanlara ulaşması hâlâ zor. Biyolojik bir saldırıda bilgi, malzemenin ve laboratuvar becerisinin yerini tutmuyor. Kolaylaşan adım darboğaz değilse kazanç küçük kalır; darboğaz ortadan kalkarsa aynı kolaylık önem kazanır.

Karşılaştırma gibi görünen her şey de marjinal riski ölçmez. Bir ajan, beş deneme hakkıyla, on beş gerçek yazılım açığının tarif verilince %87'sini, tarif gizlenince %7'sini sömürdü. İki koşulda da model vardı; fark tarifin katkısıdır.

Bazen de ölçüm cevap vermeye yetmez. Biyolojik saldırı planı yazdırılan bir denemede modelli gruplar ile yalnız internet kullananlar arasında şansla açıklanamayacak bir fark çıkmadı. Ama bütün planlar uygulanamaz ile sorunlu arasında kalmıştı ve grup sayısı azdı. Herkesin kaldığı bir sınavda fark görülmemesi, farkın olmadığını göstermez. Marjinal risk böyle bir denemeyle ne kanıtlanır ne dışlanır; karar belirsizlik altında verilir. Bir sağlayıcı kendi ölçümünde tehlike eşiğinin aşıldığını göstermedi, aşılmadığını da kesin söyleyemedi; modelini bu yüzden daha sıkı korumayla dağıttı.

Ağırlıkları indirilebilen modelde böyle bir ihtiyat sonradan eklenemez, çünkü yayımlanan dosya geri çağrılamaz. Bu yüzden tehlikeli bilgiyi yayımdan önce ağırlıklardan, yani modelin öğrendiğini taşıyan sayılardan çıkarmak çekici görünür; buna **unutturma** denir. Model sınavda tehlikeli konulardaki sorulara neredeyse rastgele cevap verir, genel bilgisi yerinde kalır. Ama konuyla ilgisiz on örnekle yapılan kısa bir ek eğitim yeteneğin çoğunu geri getirir. O örneklerde silinen bilgi olmadığına göre bilgi ağırlıklarda duruyordu, bozulan ona giden yoldu. Sınanan yöntemler kararlı saldırganı durdurmaz, fazladan adım attırır; modeli indiren de istediği kadar deneyebilir.
