---
article_id: "article_ccb3df5e-6de7-499a-a508-804b9719a1f4"
slug: "kurali-platforma-yazmak-ruleset-dal-korumasi-bypass"
source_hash: sha256:e36bf4c758b47a2d93e942d7aefac20c4c5925169f9116c0fc49376eee7c9ff3
approved_at: 2026-12-24
explains: ["ruleset", "bypass"]
relies_on: ["dal", "commit", "sürüm etiketi"]
---

Bir dala push etmek, o dalı ilerletmesini uzak depodan istemektir; isteği kabul edip etmeyeceğine depoyu tutan platform karar verir. "Ana dala incelemeden kod girmez" kararı bu yüzden ekibin notunda durdukça kimseyi durdurmaz. Platforma yazıldığında da yalnızca platformun o push'a gerçekten uyguladığı kadar işe yarar.

GitHub'da böyle bir kararı **ruleset** taşır. Ruleset üç şeyi birlikte söyler: hangi dallar ya da etiketler için geçerli olduğunu, orada neyin yasak olduğunu ve yasağın dışına kimin çıkabildiğini. Bu çıkış iznine **bypass** denir. Ayar ekranında "Active" yazması, üçünün de doğru kurulduğunu göstermez.

Bir ekip sürüm dallarını korumak istiyor. Hedefe `release*` yazıyor ve bir değişikliğin ancak PR ile, yani başkalarının inceleyebileceği bir öneri olarak girmesini şart koşuyor. Bypass listesi boş, durum Active. Bir geliştirici `release/1.4` dalına doğrudan push ediyor ve push geçiyor. Kural doğru, istisna yok; ama hedefteki `*`, `/` karakterinde durur. `release*`, `release-1.4` adını yakalar, `release/1.4` adını yakalamaz. Platform bu dal için uygulanacak kural bulamayınca isteği kabul eder. Hedef `release/*` olunca aynı push reddedilir. Bu yüzden önce kapsama bakılır: GitHub'a gerçek dal adını verip hangi kuralların uygulandığını sorarsın. Sürüm etiketleri dal sayılmaz; taşınmalarını önlemek için hedefi etiket olan ayrı bir ruleset gerekir.

Aynı dala birkaç ruleset denk gelirse aralarında öncelik yoktur, push hepsinden geçmek zorundadır. Biri iki, öteki üç onay istiyorsa üç onay gerekir. Böylece bir deponun yöneticisi, organizasyonun kuralını daha gevşeğini yazarak delemez. Bypass ise tek bir yasağa değil, ruleset'in tamamına verilir. "Acil durumda bir hesap PR'sız push edebilsin, ama dalın geçmişi hiçbir zaman geri sarılmasın" diyorsan bunları iki ayrı ruleset'e yazarsın. Aynı yerde dursalar, PR şartını aşabilen hesap geçmişi de geri sarabilirdi.

Bypass'ın modu, hesabın neyi yapabildiğini ve geride ne kaldığını belirler. PR modundaki hesap onay beklemeden birleştirebilir ama yine PR açmak zorundadır; yanlış dalda kalmış bir terminalden giden push bu yüzden reddedilir. `always` modu doğrudan push'u da geçirir ve kaydını tutar. `exempt` modunda kurallar o hesap için hiç çalışmaz, dolayısıyla bypass kaydı da oluşmaz. Sıfır bypass kaydı, kimsenin kuralın dışından yazmadığını kanıtlamaz; dalın push geçmişine de bakılır.

Bir yasağın adı engellediğinden fazlasını düşündürür. PR şartı tek başına onay istemez: hesap kendi PR'ını açıp kendisi birleştirebilir. Zorla push yasağı, dalı silip aynı adla yeniden göndermeyi durdurmaz; silme de ayrıca yasaklanır. Kapattığını sandığın yolu bu yüzden bir test deposunda, bypass listesinde olmayan bir yönetici hesabıyla denersin. Dalda GitHub'ın eski dal koruması da duruyorsa sıradan hesabı reddeden o olabilir. O koruma yöneticilere varsayılan olarak uygulanmaz, ruleset uygulanır; bu ayar değiştirilmediyse yöneticinin PR'sız push'ta aldığı ret ruleset'in çalıştığını gösterir.

Kuralı değiştirebilen hesap ele geçirilirse kural onu durdurmaz. Saldırgan ruleset'i kapatır, push eder ve yeniden açar; ertesi gün ekranda yine "Active" yazar. Kuralın arada kapalı kaldığını yalnızca kural değişikliklerinin kaydı gösterir. Kuralı organizasyon düzeyine yazmak depo yöneticisinin elini bağlar, organizasyonun sahibininkini bağlamaz. Kural ayrıca commit'in dala hangi yoldan girdiğini denetler, incelemenin iyi yapıldığını denetlemez. Push edeni de elindeki sırdan tanır: bir botun anahtarını çalan kişi, platform için o botun kendisidir.
