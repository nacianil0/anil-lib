---
article_id: "article_73ae407e-ea05-4c1d-972c-eafe35d2493e"
slug: "binlerce-cekirdek-tek-islemciye-nasil-yenilir"
source_hash: sha256:a06e352fe47cf00c3e60802b7631223cc68b2f4289268d01916e159ff0324f94
approved_at: 2026-12-24
explains: ["gecikme odaklı ve iş hacmi odaklı işlemci", "boşaltma başabaşı", "dallanma ayrışması"]
relies_on: ["başabaş noktası", "sabit ve değişken bedel"]
---

Bir hesabı ekran kartına vermek, kart her satıra işlemciden az süre harcıyorsa ve satırlar gönderimin sabit bedelini ödeyecek kadar çoksa kazandırır.

Bir teklif servisi her istekte 1.000 satırın yeni fiyatını hesaplıyor. Tek bir işlemci çekirdeği satır başına 2 nanosaniye harcıyor ve işi 2 mikrosaniyede bitiriyor. Binlerce çekirdekli kart ise 53 mikrosaniyede. Bunun 50'si her gönderimde ödenen sabit bedel; kalanı, satır başına 3 nanosaniyelik taşıma ve hesap. Ekip istekleri birleştirip karta topluca göndermek istiyor. Kaç satırdan sonra kart öne geçer?

Bu sayılarla hiçbir zaman. Toplu gönderim 50 mikrosaniyeyi satırlara yayıp küçültür, ama her yeni satır işlemcinin süresine 2, kartınkine 3 nanosaniye ekler. Gönderim büyüdükçe kart daha da geride kalır. O 3 nanosaniyenin 2,9'u satırın karta gidip sonucun dönmesine harcanır; çekirdekler yalnız kalanı kısaltabilir. İki "çekirdek" de aynı şey değil. İşlemci gecikme odaklıdır, az sayıda işin her birini kısa sürede bitirmek için tasarlanır. Kart iş hacmi odaklıdır, çok sayıda satırı birlikte yürütüp toplamda çok iş çıkarır.

Hesap ağırlaşınca sonuç değişir. Her satır için on iki aylık ödeme planı çıkarmak işlemcide 12 nanosaniye sürsün. Karta giden ve dönen baytlar değişmez, eklenen turlar da binlerce satırda yan yana yürür; kartın satır süresi yine 3'te kalır. Artık karta geçen her satır 9 nanosaniye kazandırır ve 50 mikrosaniyelik bedel 50.000 / 9 = 5.556 satırda ödenir. Boşaltma başabaşı denen bu sayıyı başka bir işte de aynı bölmeyle bulursun: kartın sabit bedelini iki satır süresinin farkına böl. İşlemcinin satır süresi kartınkinden büyük değilse başabaş yoktur.

Başabaşı geçmek de tek başına yetmez. Servise saniyede 200 istek geliyorsa 5.556 satır için altı istek biriktirirsin ve ilki 25 milisaniye bekler; işlemci onu 12 mikrosaniyede bitirirdi. Beklerken kart da boş durur, bu da sabit bedeli büyütebilir. Dizüstümüzdeki gerçek bir kartta 1.000 satırın süresi, her gönderimden önce 20 milisaniye boş bırakılınca 46'dan 266 mikrosaniyeye çıktı; nedenini ölçmedik. Kart, satırların zaten hazır durduğu büyük işlere uyar.

Bölmedeki satır süreleri de değişebilir. On iki aylık hesap, tek komutla sekiz sayı işleyen vektör komutlarıyla yazılırsa işlemcinin satır süresi 12 / 8 = 1,5 nanosaniyeye inebilir; kartın 3'ünün altında kaldığı için başabaş ortadan kalkar. Tersine, satırlar karta bir kez gidip orada birçok tur işlenirse taşıma tek sefer ödenir. Kolay hesap, her turu kartta ayrı başlatılarak on kez yinelendiğinde sade döngü satır başına 20, kart 2,9 + 10 × 0,1 = 3,9 nanosaniye harcar; satır yeterince çoksa kart öne geçer.

Kartın satır süresini satırların birbirine benzemesi de belirler. NVIDIA kartları satırları otuz ikilik gruplarla yürütür, bir grup aynı anda tek komut işler. İçlerinden biri uzun bir yola girerse ötekiler onu bekler; buna dallanma ayrışması denir. Satırlar böyle ayrışıyorsa onları türüne göre sıralayıp kartın satır süresini yeniden ölç, bölmeyi o sayıyla yap.
