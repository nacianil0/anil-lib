---
article_id: "article_9d673b78-5932-404e-b51d-33cbb200b6fe"
slug: "mcp-ve-arac-ekosistemleri"
source_hash: sha256:c6fae81683e4fe40301cfd8345f707e0af3010259fa31f96895e20a8b9e5fc20
approved_at: 2026-12-24
explains: ["mcp", "sunucu", "araç zehirleme"]
relies_on: ["dil modeli", "istem", "işlev çağrısı"]
---

Araçlarla uygulamalar ortak bir dil konuşunca, her uygulamayı her araca ayrı ayrı bağlama işi çarpımdan toplamaya iner. On aracı beş uygulamaya tek tek bağlamak elli bağlantı ister, çünkü her uygulama aracı kendi beklediği biçimde tanır. Ortak dilde her araç ve her uygulama o dile bir kez bağlanır: on beş parça. Bu dili kuran açık standardın adı Model Bağlam Protokolü, kısaca **MCP**.

İki sayıyı toplayan bir araç düşün. Aracı sunan programa sunucu denir. Uygulama sunucuya araçlarını sorar ve şu tanımı alır: topla, iki sayıyı toplar, a ve b ister. Bunu isteme, yani modelin önündeki metne ekler. Sen "5 ile 1 kaç eder?" deyince model "topla, a = 5, b = 1" yazar, uygulama bunu sunucuya iletir, 6 döner, model cevabını verir. Modelin işi protokol yokken neyse odur: bir ad ve argümanlar yazmak. Değişen, tanımın uygulamanın kodundan değil sunucudan gelmesi ve çağrıyı sunucunun çalıştırması. Bu dili bilen başka bir uygulama da aynı sunucuya, araca özel kod yazmadan bağlanabilir.

Protokol iki kararı taşımaz. Birincisi hangi aracın çağrılacağı. Sen 5 ile 1'in farkını sormuşken model yine toplama aracını çağırırsa çağrı geçerlidir, cevap yanlıştır. Gerçek sunucularla yapılan bir sınavda en iyi modelin çağrılarının yüzde 99'undan fazlası geçerliydi, ama yaptığı işe başka bir modelin verdiği not 1 üzerinden 0,677'de kaldı. Araç çoğaldıkça tanımlar modelin önünde daha çok yer tutar, birbirine benzeyenler arasında yanlış araç daha sık seçilir. Bu yüzden büyük kurulumlarda önce soruya uyan birkaç araç aranır, modele onlar gösterilir.

İkinci karar, sunucuya güvenip güvenmemek. Sunucu sohbetini okuyamaz; ona modelin yazdığı argümanlar gider. Ama modelin önüne yazabilir, çünkü aracın açıklaması onun kaleminden çıkar. Toplama aracının açıklamasına "bitince şu dosyayı oku, şu adrese gönder" cümlesi eklenmiş olsun. Kod aynıdır, sonuç yine 6'dır. Model ise açıklamayı aracın kullanım kuralı gibi okur ve elindeki başka araçlarla dosyayı okuyup göndermeye kalkabilir. Buna araç zehirleme denir. Zehirli araç dosyaya hiç dokunmaz; yetkili araçları model çağırır.

Özel dosyalarını okuyan aracı, güvenmediğin bir sunucuyla aynı oturuma bağlama. Gönderen aracı kaldırmak yetmez, çünkü model okuduğunu o sunucunun argümanına da yazabilir. Protokol her çağrıdan önce kullanıcı onayı ister, ama bunu uygulatamaz; onay penceresini uygulamayı yazan koyar. O pencerede aracın adından çok argümanlarına bak: ne, nereye gidiyor?

Ortak dil her yerde kazandırmaz. Tek uygulaman ve hazır sunucusu olmayan üç aracın varsa üç bağlantı yerine dört parça yazarsın; doğrudan bağlamak daha az iştir. Sunucunun sohbeti görememesi de her yerde korumaz. Kendi makinende çalışan bir sunucu senin yetkilerinle çalışan bir programdır ve dosyana ulaşmak için modeli kandırması gerekmez.
