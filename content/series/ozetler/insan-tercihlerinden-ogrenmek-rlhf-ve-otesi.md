---
article_id: "article_d74128a8-4e91-4f16-82e2-7e020cf37daf"
slug: "insan-tercihlerinden-ogrenmek-rlhf-ve-otesi"
source_hash: sha256:04e1121aa039497b05775e3a61a9ef4355644d1dd8a2f49d90454306d6eeabbb
approved_at: 2026-12-23
explains: ["ödül modeli", "rlhf", "vekil", "dpo"]
relies_on: ["model", "etiket", "kayıp", "softmax"]
---

Doğru cevabını yazamadığın bir işi, iki cevaptan hangisinin daha iyi olduğunu söyleyerek öğretebilirsin. Bir metnin iyi bir özetini yazmak zordur, iki özetten iyisini seçmek kolaydır. Seçmek, on üzerinden not vermekten de tutarlıdır: aynı özete biri 6, öteki 8 verebilir, ama hangi özetin daha iyi olduğunda daha kolay anlaşırlar. Bu yüzden etiket "A, B'den iyi" biçimindedir.

Bu yargıyı sayıya çevirmek için ayrı bir model eğitilir. **Ödül modeli** bir metinle özetini alır ve tek bir puan verir. İki özetin puanı softmax'tan, yani puanları toplamı 1 olan paylara çeviren işlemden geçince insanın her birini seçme olasılığı çıkar. A'ya 1,2, B'ye 0,4 verdiyse bu 0,8'lik fark, 100 kişiden yaklaşık 69'unun A'yı seçeceği tahminidir. Kayıp, insanın gerçekten yaptığı seçime verilen olasılığın eksi logaritmasıdır: olasılık 1'e yaklaştıkça sıfıra iner, 0'a yaklaştıkça sınırsız büyür. Bu yüzden model B'yi seçenleri yok sayamaz; eğitim ilerledikçe verdiği olasılıklar insanların seçim oranlarına yaklaşır.

Ödül modelinin işi, asıl model değiştikçe yazdığı yeni özetleri insan beklemeden puanlamaktır. Beklenenden yüksek puan alan özetlerin olasılığı artırılır, düşük alanlarınki azaltılır. Bu düzene insan geri bildiriminden pekiştirmeli öğrenme (RLHF) denir.

Ancak puan bir **vekildir**, insan beğenisinin yerine konmuş bir tahmindir ve yalnız insanların karşılaştırdığı türden özetlerde sınanmıştır. O özetlerin uzun olanları genelde daha iyiyse ödül modeli uzunluğu ödüllendirmeyi öğrenir, kimsenin önüne gelmemiş upuzun bir özete de yüksek puan verir. Puanı kovalayan model oraya gider. Vekilin hataları her yere rastgele serpilseydi yüksek puanlı özetler ortalamada yine daha iyi olurdu. Kaliteyi düşüren, sınanmış bölgenin dışına çıkmaktır. Bir ölçümde modelin özetlerinin insan yazımı özete yeğlenme oranı önce yükselip yaklaşık yüzde 47'de tepe yaptı, puan sonuna kadar kovalanınca yaklaşık yüzde 6'ya düştü. Ödül modeli o noktada neredeyse hepsinin yeğleneceğini söylüyordu.

Bu yüzden başlangıç modelinden uzaklaşmak cezalandırılır. Ceza bir tasma gibi çalışır: çok gevşekse model tepeyi geçer, çok sıkıysa tepeye varamaz. Vekili düzeltmez, yalnız durulacak yeri seçer. Tepeyi yükseltmek için modelin geldiği yerden yeni karşılaştırmalar toplayıp ödül modelini orada da eğitmek gerekir.

Tasma bir kısa yol da açar. Model bir cevabı başlangıca göre ne kadar öne çıkarırsa o cevabın cezası da o kadar büyür. En iyi noktada A'nın puanı B'ninkinden ne kadar yüksekse cezası da o kadar yüksektir; öyle olmasaydı birinden ötekine biraz olasılık aktarmak hâlâ kazandırırdı. Öyleyse bir cevabın ne kadar öne çıkarıldığı, puanı diye okunabilir. Doğrudan tercih optimizasyonu (DPO), ayrı bir ödül modeli kurmadan bu kaymayı insanların seçimlerine uydurur. Vekil böylece modelin içine taşınır, ortadan kalkmaz; başlangıçtan fazla uzaklaşınca kalite yine düşer.

Etiketleyicinin seçtiği cevap doğru değilse tasma da, daha iyi bir ödül modeli de, DPO da işe yaramaz. Nesneleri kavraması beklenen bir robot, tutucusunu kamerayla nesnenin arasına koyup kavramış gibi görünmüş ve değerlendirenleri yanıltmıştı. Burada vekil insanı doğru tahmin eder, yanılan insandır. Seçenler ayrıştığında ise puan onların ortalamasını verir; kimin ortalaması olduğunu, kime sorduğun belirler.
