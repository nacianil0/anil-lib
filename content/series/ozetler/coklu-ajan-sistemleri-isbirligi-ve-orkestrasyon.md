---
article_id: "article_46b72919-9dfb-4783-b17d-da0468febeb1"
slug: "coklu-ajan-sistemleri-isbirligi-ve-orkestrasyon"
source_hash: sha256:e96b45a1535d2f57b8ef093e99f1eac3d3485bfd46d43c9863d7493f11618782
approved_at: 2026-12-24
explains: ["çoklu ajan sistemi", "tartışma"]
relies_on: ["model", "ajan", "token", "bağlam penceresi", "öz-tutarlılık"]
---

İkinci bir ajan, birincide olmayan bir şey getiriyorsa işe yarar. Aynı modeli aynı bilgiyle iki kez çalıştırıp konuşturmak bunu kendiliğinden sağlamaz; aynı bilgi daha çok token harcayarak dolaşır.

Kararı birden çok ajana dağıtan düzene **çoklu ajan sistemi** deniyor. Yeni şey üç yerden gelebilir. Metin, modelin bir seferde okuyabildiği pencereye sığmıyorsa ajanlar ayrı parçaları okur. Soru zorsa biri başka bir çözüm yolu dener. Sonuç sınanabiliyorsa biri onu bir testle ya da kaynakla denetler. Bir ajana "sen mühendissin" demek bunların yerini tutmaz; neye bakacağını yazmak gerekir.

Çözüm yolunun ne kattığını küçük bir hesapta izle: 10 + 20 × 23 + 3 − 11 × 18. İki ajandan biri 269, öbürü 369 diyor. İkisi de yanlış, bu yüzden oy saymak doğruyu bulamaz. Birbirinin çözümünü okuyup yeniden yazınca ikisi de doğru cevaba, 275'e geliyor. **Tartışma** denen bu düzende iş gören, öbürünün gerekçesini okumaktır; ayrıldıkları adım ancak orada görünür. Genel bilgi sorularında ajanlar yalnız son cevabı görünce 63,0, çözümü de görünce 71,1 aldı. Yanlış ama inandırıcı bir gerekçe ise doğru başlayan ajanı cevabından döndürebilir.

Kazancı görmek için karşı tarafa aynı bütçeyi vermek gerekir. Üç ajanın iki turu altı çağrı eder; karşısına altı bağımsız cevabın çoğunluğu konur. Yüz işlemde tek cevap 67,0, altı cevabın oyu 75,0, tartışma 81,8 aldı. Kazancın yarısından çoğu yalnız çok denemekten geliyor: model doğru yolu çoğu zaman bulup arada bir şaşırıyorsa çoğunluk doğruyu seçer. Kalan üstünlük de genel değil: 2025'te yedi soru kümesinin ortalamasında, ajanların konuşmadan önceki ilk cevaplarını oylamak daha az çağrıyla tartışmayı geçti.

Üstelik altı çağrı iki düzende aynı parayı tutmaz. Soru 100, cevap 200 token ise altı bağımsız cevap toplam 600 token okur. Tartışan ajan ilk turda 100, soruyla üç cevabı okuduğu ikinci turda 700 okur; üç ajanda 2.400 eder.

İşi parçalara bölmek, parçalar birbirini beklemeden incelenebiliyorsa kazandırır. Bir şirkete biri haberlerden, biri resmî belgelerden, biri işleyişinden bakınca puan 0,349'dan 0,631'e çıktı. Böyle parçalarda ajanlar yeni bilgi getirmese de aynı anda çalışarak bekleme süresini kısaltabilir. Cevabın yarısı başka parçadaysa, birbirini görmeyen ajanlardan biri elindekinin önemli olduğunu anlamayıp bildirmeyebilir. O zaman parçaları sırayla okuyup özeti devretmek gerekir; bedeli beklemektir.

Her adımın öncekine bağlı olduğu kısa bir işte ise bölmek zarar verir. Bir oyunda tarife bakıp malzemeyi yerleştirip eşyayı üretme işini bir şef üç ajana dağıttı. Biri tarifi araştırdı, biri herkesin gördüğü envanteri denetledi, işi yalnız üçüncüsü yaptı. Toplam bütçe sabit olduğu için ilk ikisinin mesajları üçüncünün payından yedi; tek ajanda 0,568 olan puan 0,282'ye indi.
