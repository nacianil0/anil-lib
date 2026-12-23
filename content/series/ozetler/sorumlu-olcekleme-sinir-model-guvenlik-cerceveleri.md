---
article_id: "article_df4bb03b-0dc1-4782-a7e0-cdfb530d59f4"
slug: "sorumlu-olcekleme-sinir-model-guvenlik-cerceveleri"
source_hash: sha256:ee8391cacf8e9aa080955bee690c25fe2e36c201f9f506dbf08446dc9efa8961
approved_at: 2026-12-24
explains: ["yetenek eşiği", "güvenlik savunması", "ağırlık"]
relies_on: ["model", "eğitim", "istem", "ince ayar"]
---

Tehlikeli bir yeteneğin hangi modelde ortaya çıkacağı önceden bilinemediği için yapay zekâ şirketleri güvenlik sözünü tarihe değil koşula bağlıyor: şu yetenek ölçülürse şu koruma yerinde olacak, koruma yetişmediyse eğitim ya da yayım bekleyecek. Böyle bir yeteneğin iki yıl sonra mı yirmi yıl sonra mı geleceğinde anlaşamayan iki kişi, gelirse ne yapılacağında anlaşabilir. Bekleme yazılmamışsa koruma gecikince model yine yayımlanır ve koşul hiçbir şeyi değiştirmemiş olur.

Korumanın devreye gireceği çizgiye **yetenek eşiği** denir. Eşik, modelin kime ne kadar yardım ettiğiyle ve bir karşılaştırma noktasına göre yazılır: örneğin temel teknik bilgisi olan birine silah yapımında, 2023'ün internetiyle yapabileceğine kıyasla anlamlı yardım. Neyin bekletileceği, zararın yayımdan önce de doğup doğamayacağına bağlı. Zarar, modeli çok kişi kullandıkça büyüyorsa öncelikle yayım bekler. Tek bir kötü kullanım bile ağır sonuç verebilecekse zarar, model çalınınca, içeriden kullanılınca ya da kendi başına davranınca da doğar; önlem eğitim sürerken gerekir, hazır değilse eğitim de bekler.

Zorluk, ölçümün her zaman net cevap vermemesi. Anthropic 2025'te iki modelini aynı denemeden geçirdi; katılımcılar biyolojik silah edinme planı yazdı. Yalnız internet kullananlar ortalama 25 puan aldı, daha zayıf modeli de kullananlar 42, güçlü modeli kullananlar 63. Şirket, internet grubunun puanının 2,8 katına kadarını kabul edilebilir sayıyordu. Zayıf model, şirketin hesabıyla 1,70 katta kaldı ve daha hafif korumayla yayımlandı. Güçlü model 2,53 katla bu sınırın altındaydı, ama yetenek eşiğini aşmadığı söylenemeyecek kadar yakındı. Öbür testler de eşiğin aşılmış olabileceğini eleyemeyince daha sıkı korumayla yayımlandı.

Aşıldığı kanıtlanmamış bir eşiğe aşılmış gibi davranmanın iki nedeni var. Test, modelin en az ne yapabildiğini gösterir; model bugün başaramadığını daha iyi bir istemle ya da ince ayarla başarabilir. İki yanılmanın bedeli de eşit değil: fazla koruma bazı kullanıcıları boşuna engeller, eksik korumanın yol açtığı zarar geri alınmaz.

Koruma iki ayrı yere kurulur. Tehlikeli cevapları süzen sınıflandırıcı modelin önünde durur; ağırlıkları, yani modelin öğrendiği her şeyi taşıyan sayıları çalan biri modeli onsuz çalıştırır. Ağırlıkların korunması bu yüzden ayrı bir koşuldur.

Korumanın yettiğini göstermek için **güvenlik savunması** yazılır. Bu belgede sistem, aksi kanıtla gösterilene kadar güvensiz sayılır. Zayıf bir modelde "bunu yapamaz" demek yeter, ama düşük puan ancak model araçla, ince ayarla ve uzman istemiyle zorlandıysa buna kanıt olur. Daha güçlü model bunu yapabiliyorsa önlemin onu tuttuğunu, önlemi aşabilecek kadar güçlüyse fırsat bulduğunda da yapmadığını göstermek gerekir.

Düzenek, tehlikenin önceden adlandırılıp ölçülebilmesine dayanır. Her biri önemsiz görünen binlerce dolandırıcılıktan biriken zararda hiçbir test eşiği aşmaz. Yeteneğini testte saklayan bir modelde eşik aşılır, kimse görmez. Sözü tutacak olan da onu yazandır: eşiği koyan, ölçen ve korumayı yeterli bulan büyük ölçüde aynı şirkettir ve rakibi korumasız ilerlerse korumayı gevşetebileceğini baştan yazabilir. Anthropic politikasını 2026'da yeniden yazarken iki güçlüğü anlattı: testler ne "aşıldı" ne "aşılmadı" diyebiliyordu, en üst düzey korumalar da tek şirketin kurabileceğini aşabilirdi.
