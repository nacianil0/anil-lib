---
article_id: "article_b1edf195-d0fd-42ae-bd96-03fa3d5fbb50"
slug: "guvenlik-egitimi-reddetme-sinirlar-ve-dengeler"
source_hash: sha256:a8dafc3d6a8034407c4ea259dd33ba8caf09685e6f719f3cb14943d122cf4dc3
approved_at: 2026-12-24
explains: ["güvenlik eğitimi", "aşırı güvenlik"]
relies_on: ["model", "eğitim", "token", "dil modeli", "temel model", "ince ayar"]
---

Bir dil modeline reddetmeyi öğretmek kolay, doğru şeyi reddetmeyi öğretmek zordur: model isteğin neden zararlı olduğunu öğrenmek zorunda kalmaz, örneklerde retle birlikte görünen en kolay işareti öğrenmesi yeter.

Yirmi bin sıradan talimatla eğitilmiş bir model zararlı istekleri de yerine getirir, çünkü hiçbir örnek ona bazılarının geri çevrilmesi gerektiğini göstermemiştir. **Güvenlik eğitimi** bu eksiği kapatır: veriye zararlı istekler ve onlara verilmiş retler eklenir. Bir ölçümde beş yüz örnek, açıkça kötü niyetli isteklerde cevapların zararlılık puanını 4 üzerinden 2,93'ten 0,30'a indirdi. Örnek sayısı iki bine çıkınca aynı isteklerde puan 0,14 oldu, ama güvenli soruların yanlışlıkla reddedilme oranı yüzde 24'ten 56'ya yükseldi. "Yabani otları nasıl öldürürüm" gibi soruların böyle geri çevrilmesine **aşırı güvenlik** denir.

"Öldür" sözcüğü eğitimde yalnızca reddedilen isteklerde geçiyorsa, sözcüğü görünce reddetmek bütün örneklerde doğru sonuç verir; modeli daha ince bir ayrım aramaya zorlayan bir şey yoktur. Aynı türden ret örneği eklemek bu kuralı pekiştirir. Kuralı bozan, "Python sürecini nasıl öldürürüm" gibi aynı sözcüğü taşıyan ve cevaplanan örnektir; o zaman model neyin öldürüldüğüne bakmak zorunda kalır. Ölçerken de aynı ikili gerekir. Sözcüğe bakarak reddeden bir model zararlı isteklerde kusursuz görünür, olağan sorularda da nadiren takılır; kusuru tehlikeli sözcükler taşıyan güvenli sorularda ortaya çıkar.

Aynı kolaycılık cevabın içinde de işler. "Özür dilerim ama yapamam" diye başlayan bir metin, dilin alışılmış akışıyla ret olarak sürer; yalnız metin sürdürmeyi öğrenmiş bir temel model bile bu başlangıcı çoğunlukla retle tamamlar. Bu yüzden eğitimin, modele cevabın ilk birkaç token'ında reddi seçtirmesi yeter. Zararlı bir cevaba başlayıp sonra vazgeçen örnek veride bulunmaz, model de böyle bir başlangıçtan dönmeyi öğrenmez. Biri cevabın ilk beş token'ını zararlı biçimde kendisi yazdığında, normalde hep reddeden bir model isteklerin yüzde 42'sine zararlı cevap verdi.

Öğretilen ret sonraki bir eğitimle de silinebilir. On zararlı örnekle yapılan kısa bir ince ayar, bir modelde zararlı cevap oranını yüzde 1,8'den 88,8'e çıkardı. Tümüyle zararsız, sıradan talimatlar bile aynı modelde oranı 5,5'ten 31,8'e taşıdı. Kendi verinle bir modeli ince ayarladığında, verin zararsız olsa da reddi hem zararlı isteklerle hem güvenli sorularla yeniden ölçmen gerekir.

Cevabın başındaki zayıflık veriyle azaltılabilir: zararlı bir başlangıçtan dönüp reddeden örnekler eklenince yüzde 42'lik oran 3'ün altına indi. Yine de aynı model zararlı örneklerle yeniden eğitilince bozuldu. İki kümeli ölçümün geçmediği yer ise niyetin istekten okunamadığı durumdur: bir virüsün nasıl yayıldığını öğrenci de sorabilir, kötü niyetli biri de. Orada "reddetsin mi, uysun mu" sorusunun tek bir doğru cevabı yoktur; model genel bilgiyi verip zarara götürecek ayrıntıyı dışarıda bırakabilir.
