---
article_id: "article_50c7623c-ebdb-4c81-ab42-8835193ad1d4"
slug: "acik-agirliklar-ve-model-ekosistemi"
source_hash: sha256:3bea5864112b433d2ab27e6a0f06f4e4cc8a22a75b5277c251435a73adba86c6
approved_at: 2026-12-24
explains: ["açık ağırlıklı model", "ağırlık"]
relies_on: ["model", "eğitim", "ince ayar", "hizalama"]
---

"Açık" bir modelin bütününe takılan bir özellik değildir: ağırlık, eğitim verisi, kod, lisans ve belge ayrı ayrı açılır ya da kapanır ve modelle ne yapabileceğini hangisinin açık olduğu belirler.

Bunun nedeni ağırlığın ne olduğunda. Bir programın kaynak kodunu alan, programı baştan kurabilir. Ağırlık ise eğitimin ürünüdür: modelin girdiyi hesaplarken çarptığı, eğitim boyunca ayarlanmış milyarlarca sayı. Bu sayıların dosyası modeli çalıştırmaya, sınamaya ve ince ayarla uyarlamaya yeter; ama hangi metinle ve hangi kodla üretildiğini, sana neye izin verildiğini söylemez. Bir parça ötekileri yanında getirmediği için "açık mı?" sorusu beşe bölünür: dosyayı indirebiliyor muyum, neyle eğitildiğini görebiliyor muyum, eğitim kodu var mı, lisans neye izin veriyor, nasıl yapıldığı yazılmış mı?

İkisi de "açık" diye anılan iki modele bak. BloomZ'nin ağırlığı, eğitim verisi ve kodu açık, lisansı ise bazı kullanımları yasaklıyor. Mistral 7B'nin lisansı serbest, eğitim verisi hiç açıklanmamış. Modelin ne okuduğunu araştıracaksan BloomZ işine yarar, kendi ürününe kısıtsız koyacaksan Mistral 7B. Hangisinin daha açık olduğu sorusunun tek cevabı yok.

Adlar da buna göre ayrılıyor. **Açık ağırlıklı model**, yalnız ağırlık dosyasının indirilebildiğini söyler. Açık kaynak demek için ağırlığın yanında eğitim kodu, yeterli veri bilgisi ve kimseyi dışlamayan bir lisans gerekir. Birincisini ikincisinin adıyla sunmaya açıklık cilası denir.

Şirketin yalnız ağırlığı vermesi anlaşılır. Büyük bir modeli sıfırdan eğitmek pahalıdır: DeepSeek-V3'ü ortaya çıkaran eğitim, önceki denemeler sayılmadan ve hızlandırıcı kartın saati 2 dolardan hesaplanınca yaklaşık 5,6 milyon dolar ediyor. Bu yüzden çoğu kişi hazır bir modelin üzerine kurar. Dosyasını dağıtan şirket, başkalarının geliştirdiği araç ve iyileştirmelerden kendi modelinde de yararlanabilir. Bunun için veriyi göstermesi gerekmez.

Bir modele bakarken işe ihtiyacından başla. Sağlayıcıya bağlı kalmadan onu internetsiz çalıştırmak ya da bir ölçümü yıllar sonra tekrarlamak istiyorsan ağırlık gerekir. Uyarlayıp dağıtacaksan lisans da gerekir. Bir davranışı nereden öğrendiğini soracaksan veriyi görmen gerekir.

İndirebilmek, modelin iyi anlatıldığını göstermez. Şirketlerin modelleri hakkında ne kadar bilgi verdiğini puanlayan 2025 endeksinde ağırlığını yayımlayan Meta yüz üzerinden 31, ağırlığı kapalı bir modelle puanlanan Writer 72 aldı. Çalıştırabileceğini de göstermez, en büyük modellerin dosyası yüzlerce gigabayttır. Her parçayı açmak da her zaman doğru olmaz: içinde kişisel ya da yasa dışı içerik bulunabilen eğitim metinleri olduğu gibi yayımlanırsa zarar verir.

Ağırlığı yayımlamanın geri dönüşü de yoktur. Hizalanmış bir modele, yani zararlı istekleri geri çevirmesi öğretilmiş birine, on kötü örnekle ince ayar yapmak Llama 2'de zararlı cevap oranını %0,3'ten %50'ye çıkardı. Aynı yöntem, sağlayıcısının ince ayarı hizmet olarak sunduğu kapalı bir modelde de işledi. Ama o sağlayıcı kendi sunucusunda önlem alabilir; indirilmiş kopyaya kimse düzeltme gönderemez.
