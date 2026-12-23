---
article_id: "article_e32d0f7f-090d-4368-86d3-64bf6574e36f"
slug: "belirsizlik-ve-kalibrasyon-model-ne-kadar-emin"
source_hash: sha256:429043e13e4794eea67366e73ec00087e8f31713047a368aaa6b652b0693eaa5
approved_at: 2026-12-24
explains: ["kalibrasyon", "ayırt etme"]
relies_on: ["model", "eğitim", "ön eğitim", "kayıp", "sıcaklık"]
---

Bir modelin "yüzde 80 eminim" sözü, öyle dediği cevapların yaklaşık yüzde 80'i doğru çıkıyorsa anlam taşır ve bunu ancak sayarak öğrenirsin. Söylenen güvenin doğru çıkma oranıyla örtüşmesine **kalibrasyon** denir. Tek bir cevap ya doğrudur ya yanlış, bu yüzden sayım benzer güvenle verilmiş cevapların öbeğinde yapılır.

Yüz cevap düşün. Model bunları yirmişerlik beş öbekte 0,55, 0,65, 0,75, 0,85 ve 0,95 güvenle veriyor. Bu sayılara göre 75 cevap doğru olmalı, 66'sı doğru çıkıyor. En emin olduğu yirmide de 19 yerine 16 doğru var; gerçek oran 0,80. Bu yüz cevapta model aşırı güvenli.

Yüzdenin tutması yine de yetmez. Aynı yüz cevabın her birine 0,66 diyen bir model kalibrelidir, çünkü gerçekten 66'sı doğru; ama sana hangi cevaba güveneceğini söylemez. İyi bir güvenin ikinci niteliği **ayırt etme**dir: doğru cevaplara yanlışlardan daha yüksek değer vermek. İlk model bunu bir ölçüde yapıyor: yalnız en emin olduğu kırk soruyu cevaplarsa doğruluğu 0,66'dan 31/40'a, yani 0,775'e çıkar.

Hangi niteliğin gerektiği, güvenle ne yapacağına bağlıdır. En güvenilir cevapları alıp gerisinde susmak için sıra yeter: bütün güvenleri sırayı bozmadan aşağı çeksen yine aynı kırk soru seçilir. Eşik dışarıdan verilmişse sayının kendisi tutmalıdır. Bir sınav "yüzde 90'dan eminsen cevapla" desin ve doğruya 1 puan verip yanlıştan 9 puan silsin. Ceza 9'dur, çünkü yüzde 90 doğru çıkan cevaplar o cezayla ortalamada ne kazandırır ne kaybettirir: 0,9 × 1 = 0,1 × 9. Bizim model 0,95 dediği yirmi soruyu cevaplar ve 16 − 4 × 9 = −20 alır. Güvenleri gerçek oranlara indirilmiş olsa en fazla 0,80 diyebilir, susar ve 0 alırdı.

Aşırı güvenin bir kaynağı eğitimin neyi ödüllendirdiğidir. Ön eğitimde model metnin devamını tahmin eder; kaybı, yüzde 70 gerçekleşen bir şeye yüzde 70 dediğinde en düşüktür. Sonradan gelen, insan beğenisine dayalı eğitim ise puan dağıtır. On sorunun yedisinde A, üçünde B doğruysa hep A diyen 7 puan toplar, A'yı yüzde 70 olasılıkla seçen ortalama 5,8. Eğitim bu yüzden A'nın olasılığını, yani modelin güvenini, 0,70'in üstüne iter. Bozulma bütün cevaplarda benzerse sıcaklık, yani olasılıkların hepsini birden yumuşatan tek bir ayar, onu büyük ölçüde geri alabilir.

Cümle yazan bir modelden yüzdesini yazmasını isteyebilirsin, ama sayılar çoğunlukla 80 ile 100 arasına yığılır. Ya da aynı soruyu on kez sorar, cevapların anlamca uyuşmasına bakarsın; yanlışlar genellikle dağılır. Model her seferinde aynı yanlışı söylüyorsa bu yol da "emin" der. O cevabı ancak dışarıdan bir kaynak yakalar.

Ölçülen kalibrasyon yalnız ölçüldüğü soru türü için geçerlidir. Alıştığı sorularda yüzdesi tutan bir model, yanıltıcı seçeneklerle hazırlanmış sorularda aynı güvenle çok daha sık yanılabilir; orada ne eski sayıma ne eski sıcaklığa dayanabilirsin. Sayım azsa hüküm yine çıkmaz: yirmi cevaplık bir öbekte 0,05'lik fark tek bir cevaptır.
