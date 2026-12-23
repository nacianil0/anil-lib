---
article_id: "article_a0ac8483-2105-495b-baa4-0663cf3f8333"
slug: "yonetisim-politika-standartlar-ve-regulasyon"
source_hash: sha256:43e77425f73c5dc8846c73c30a0b37c231dd4a72befb1880237064b0756818aa
approved_at: 2026-12-24
explains: ["hesap eşiği", "genel amaçlı model", "sistemik risk"]
relies_on: ["model", "eğitim", "parametre", "token", "ince ayar"]
---

Bir modelin neler yapabildiği eğitim bitip sınanınca, bir bölümü de ancak kullanımda görülür; yasa ise kimi bağladığını önceden söylemek zorundadır. Bu yüzden modeli kaba ama erken görülen bir işaretle, eğitiminde harcanan hesapla tanır.

İşe yarayacak işaret hem riskle ilgili olmalı hem vaktinde bilinmeli. Eğitimdeki işlem sayısı ikisini de bir ölçüde sağlar. Çipler ve bütçe önceden ayrıldığı için baştan kestirilebilir; öteki koşullar aynıyken daha çok hesap çoğu zaman daha yetenekli model verir. Avrupa Birliği yasasındaki **hesap eşiği** 10²⁵ işlemdir. Bunu aşan model, sağlayıcısı aksini gösterene kadar en gelişmişlerin düzeyinde sayılır.

İki model işaretin kabalığını gösterir. Llama 3'ün 405 milyar parametreli sürümü yaklaşık 3,8×10²⁵ işlemle eşiğin üstünde. DeepSeek-V3 yaklaşık 3,3×10²⁴ işlemle, eşiğin üçte biriyle eğitildi, ama sağlayıcısının kendi raporundaki sınavların neredeyse hepsinde ötekini geçiyor. Yalnız sayıya bakan bir kural böyle modelleri kaçırabilir. Yasa bu yüzden uygulayıcısı Avrupa Komisyonuna, eşiğin altındaki bir modeli de yeteneğine bakıp bu gruba katma yetkisi verir.

İstenenler iki basamaklıdır. Çok farklı işler yapan ve başka ürünlerin içine konan her genel amaçlı modelden teknik belge, onu kullanacak geliştiriciye bilgi, telif politikası ve eğitim verisinin özeti istenir. Eşiği aşan ya da Komisyonun kattığı modelden ayrıca sınama, risk azaltma, ciddi olayı bildirme ve siber güvenlik beklenir, çünkü en güçlülerin kusuru üstlerine kurulan bütün ürünlere yayılabilir. Yasa buna sistemik risk der.

Ağırlıkları, yani eğitimde öğrenilmiş sayıları, mimariyi ve kullanım bilgisini serbest lisansla ve bedelsiz yayımlayan sağlayıcı teknik belgeden ve geliştiriciye bilgiden muaftır, çünkü bunların çoğunu zaten herkese vermiştir. Ağırlıklar modelin neyle eğitildiğini göstermediği için telif politikası ile veri özeti kalır. Sistemik riskte ise açıklık hiçbir şeyi kaldırmaz: yayımlanmış ağırlık geri çağrılamaz, önlem almak zorlaşır.

Kurala uyulduğunu denetçi doğrular ve ne öğrenebileceğini erişimi belirler. Yalnız soru sorup cevap alan denetçi, modelin zararlı bir isteği reddettiğini görür, ama denemediği istemde ne olacağını bilmez. Ağırlıklara erişen, bu reddin kısa bir ince ayarla silinip silinmeyeceğini de sınayabilir. Her soru bu kadar erişim istemez: bir işe alım ürününün başvuranlara eşit davranıp davranmadığını çoğu zaman soru ve cevap gösterir. "Bağımsız denetimden geçti" sözü bu yüzden hangi erişimle geçildiği yazılmadan az şey anlatır.

Eşik, hesap ile yetenek birlikte yürüdüğü sürece iş görür. Güçlü bir modelin cevaplarıyla eğitilen küçük model yeteneğin bir bölümünü alır, güçlü modelin eğitim hesabı ise ona yazılmaz. Cevap verirken daha uzun düşündürülen model de eğitim toplamı değişmeden güçlenir. Böyle durumlarda eşiğin altında kalmak düşük risk göstermez; üstünde olmak da tek başına tehlike kanıtı değildir.
