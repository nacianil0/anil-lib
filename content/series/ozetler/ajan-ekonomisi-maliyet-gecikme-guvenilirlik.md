---
article_id: "article_3c251131-c57f-4e9c-980e-9d881af62653"
slug: "ajan-ekonomisi-maliyet-gecikme-guvenilirlik"
source_hash: sha256:cd525b72adb9323dc7fa8b1f295ba0408a31b4e9e04bd1151ba9c3d9e4e76ac8
approved_at: 2026-12-24
explains: ["istem önbelleği", "geçiş başına bedel"]
relies_on: ["ajan", "token", "bağlam penceresi", "sistem istemi"]
---

Bir ajanın işi kaça bitirdiği tek çağrının fiyatından okunamaz: ajan her turda geçmişini modele baştan okutur ve her koşusu işi çözmez.

Yirmi turluk bir görevde sistem istemi ile araç tanımları 4.000 token tutsun, her tur da 1.000 token eklesin. Model önceki çağrıyı hatırlamadığı için her turda bütün pencere yeniden gönderilir. İlk tur 5.000, yirminci tur 24.000 token okur, toplam 290.000 eder. Kırk turda toplam 980.000 olur. Eski turlar her yeni turda bir kez daha ödendiği için toplamın onlara düşen kısmı tur sayısının karesiyle büyür.

Bunu yavaşlatan şey **istem önbelleği**dir. Sağlayıcı, istemin baştan itibaren birebir aynı kalan kısmı için yaptığı hesabı kısa bir süre, genellikle beş ya da otuz dakika saklar. Bir token ilk yazılışında normal fiyatın 1,25 katına, sonraki okunuşlarında onda birine ya da daha azına gelir. Yirmi turda 24.000 token bir kez yazılır, kalan 266.000 token onda bir fiyata okunur. 290.000 yerine 24.000 × 1,25 + 266.000 × 0,1 = 56.600 ödenir.

Saklanan hesap, önündeki metin değişince ya da süresi dolunca geçersiz olur. Bu yüzden az token okutmak her zaman ucuz değildir. Aynı görevde her seferinde en eski turu atıp son beş turu tutarsan okunan token 170.000'e iner, fatura ise 56.600'den 113.600'e çıkar; çünkü kalan beş tur her seferinde 1,25 kat fiyatla yeniden yazılır. Geçmişi ara sıra, topluca kesmek bu bedeli seyrek öder.

Koşunun ucuz olması da yetmez. Karşılaştırılacak sayı **geçiş başına bedel**, yani bir denemenin maliyetinin başarı oranına bölümüdür, çünkü çözülen iş başarısız denemelerin parasını da taşır. Yazılım hatalarını onartan bir sınavda görev başına 13 sent harcayan düzen görevlerin yüzde 2,7'sini çözüyor; bir çözüm 4,81 dolar. 70 sent harcayıp yüzde 32'sini çözen düzende 2,19 dolar. Önce ucuz modeli denemek de aynı hesapla tartılır: ucuzun her başarısı pahalı bir çözümü gereksiz kılar, bir çözümü pahalınınkinden ucuzsa denemeye değer.

Yeniden denemenin getirisi giderek azalır. Başarı oranı bir ortalamadır: kolay görevler ilk denemede biter, geriye zorlar kalır ve her ek deneme daha az yeni çözüm getirir. Sıradaki çözüm, işi güçlü bir modele ya da insana vermekten pahalıysa durursun.

Süre de görevin tamamında ölçülür: her çağrı kuyruğa yeniden girer, sunucu doluyken zamanın çoğu beklemeye gidebilir.

İstemin başındaki araç listesi her çağrıda başka sırayla geliyorsa önbellekten hiçbir şey okunmaz ve yazma ücreti yüzünden fatura önbelleksizden yüzde 25 pahalı olur. Yanlış cevabı fark edemediğin bir işte ise yeniden deneme hiç başlamaz: yanlış teslim edilir ve onun bedelini geçiş başına bedel göstermez.
