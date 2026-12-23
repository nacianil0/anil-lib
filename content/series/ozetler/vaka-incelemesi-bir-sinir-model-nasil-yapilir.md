---
article_id: "article_9d3c7b18-5e40-4a2f-8c61-6b2f0e7a4c93"
slug: "vaka-incelemesi-bir-sinir-model-nasil-yapilir"
source_hash: sha256:1e555946008c4369fedcecf0b073cf83398873654caaec6a807a73fbd75f01e7
approved_at: 2026-12-24
explains: ["geri alma maliyeti", "sınır model"]
relies_on: ["model", "eğitim", "parametre", "token", "ön eğitim", "post-training", "tokenizer", "pekiştirmeli öğrenme"]
---

Bir kararı geri almanın bedeli, ona dayanarak yapılmış işi yeniden yapmaktır; bu yüzden sonraki işin çoğu bir karara dayanıyorsa o karar, verirken bedava görünse bile, pahalıya düzelir.

Bir sınır model, yani çıktığı günün en yetenekli modellerinden biri yapılırken önce modelin boyu, tokenizer (metni token denen parçalara bölen sözlük) ve okunacak veri seçilir. Seçmenin kendisi hesap istemez. Denemeleri saymazsak hesabı, hepsini birden uygulayan ön eğitim koşusu harcar; model orada çok büyük bir metinde sıradaki token'ı tahmin etmeyi öğrenir. Ardından post-training gelir ve ham modeli soruya cevap veren bir asistana çevirir. 2022 tarihli InstructGPT'de ön eğitimin hesabına 100 dersek, post-training'in iki koşusu 1,78 tutuyordu.

Şimdi iki hata düşün. Post-training kötü örneklerle yapılmışsa saklanan ham modele döner, aşamayı yinelersin: 1,78. Tokenizer kötüyse iş değişir. Model her şeyi o sözlüğün parçaları üzerinden öğrenmiştir; baştan eğitirsen ön eğitimi de post-training'i de yinelersin: 101,78, yani 57 katı. Model boyunun bedeli de aynıdır, çünkü bütün eğitim ona da dayanır. Ama boyu seçen ekip önünde büyük bir fatura görür ve uzun uzun tartışır. Tokenizer'ın faturası yoktur, bu yüzden gözden kolay kaçar.

Öyleyse bir kararın ne kadar dikkat hak ettiğini kendi maliyetine bakarak ölçme; **geri alma maliyetine**, yani yanlış çıkarsa yinelenecek işe bak. Bu bedel yüksekse kanıtı önceden, küçük ölçekte topla. Llama 3 ekibi model boyunu seçmeden önce küçük modeller eğitti; en büyük denemesinin bütçesi asıl koşunun on binde üçüydü. Bedel düşükse deneyip görmek yeter.

Ağırlıkları, yani modelin öğrendiği sayıları yayımlamak bu ölçüye sığmaz. Hiç koşu istemez, ama hangi işi yinelersen yinele geri alınmaz, çünkü kopyalar artık başkalarının elindedir. Bu yüzden ne kadar zarar doğurabileceği karardan önce araştırılmalıdır. Modeli önce bir arayüzden açmak, erişim kapatılabildiği için, geri dönüşü olan bir denemedir.

Tokenizer hatasının 57 kat pahalı çıkması ise iki koşula bağlı. Birincisi baştan eğitmek: sözlüğü genişletip ek eğitim vermek daha ucuza gelebiliyor. İkincisi post-training'in küçük kalması. 2026'da duyurulan Beam'de pekiştirmeli öğrenme, yani modelin kendi denemelerinden puanla öğrendiği aşama, şirketin bildirdiği kart sayısı ve sürelere göre ön eğitimin en az 1,7 katı tuttu. Ön eğitime bu kez 1 dersek bu aşamayı yinelemek 1,7, baştan başlamak 2,7 tutar: 57 kat yerine en çok 1,6 kat. Bedeller bu kadar yaklaşınca kararın erken ya da geç verilmiş olması dikkatin nereye gideceğini söylemez; hangisinin yanlış çıkma olasılığının yüksek olduğuna bakmak gerekir.
