---
article_id: "article_70332652-9902-4d4d-81e2-5e294088cf60"
slug: "dusunce-zinciri-ara-adimlarin-gucu-ve-siniri"
source_hash: sha256:0a8bb73f219bf13a506a19d1d2badcda376cb1b5c176de68bbf0f390f595400a
approved_at: 2026-12-24
explains: ["düşünce zinciri"]
relies_on: ["dil modeli", "token", "katman", "bağlam penceresi"]
---

Bir dil modeli cevaptan önce ara adımları yazarsa çok adımlı soruları daha iyi çözer, çünkü yazdığı ara sonucu yeniden hesaplamaz, önündeki metinden okur.

Model her token'ı, yani her metin parçasını, sayısı sabit katmanlardan bir kez geçerek üretir. Cevabı hemen istersen bütün işi o tek geçişe sığdırmak zorundadır. Soru büyüdükçe art arda yapılacak iş artar, katman sayısı artmaz.

Şu soruyu al: 3 kutunun her birinde 12 kalem var, kalemler 9 kişiye eşit dağıtılıyor. Model önce "3 × 12 = 36" yazarsa 36 artık bağlamda, yani modelin cevap verirken gördüğü metinde durur. Sonraki geçiş işe hazır bir sayıyla, yeniden birinci katmandan başlar; geriye yalnız 36'yı 9'a bölmek kalır. Cevaptan önce yazılan bu ara adımlara **düşünce zinciri** denir.

Kazandıran, çok yazmak değildir. Bir deneyde 2022'nin büyük bir modeli, okul matematiği sorularında doğrudan cevapla %17,9, zincirle %56,5 doğru yaptı. Adımların yerine nokta yazdırılınca %17,7'de, çözüm cevaptan sonra yazdırılınca %18,0'da kaldı. Noktalarda okunacak bir sonuç yoktur. Cevaptan sonra yazılan 36 ise geç kalmıştır, çünkü model yalnız kendinden önceki metne bakar. Demek ki yazılan şey hem cevaptan önce gelmeli hem de sonraki adımın kullanacağı bir sonuç taşımalı.

Uzun hesap olmayan yerde de aynı yol işe yarayabilir; bu kez neden, modelin eğitimde ne gördüğüdür. Model Fransa'nın başkentini bir metinde, Paris'in iklimini başka bir metinde görmüştür; ikisini birleştiren cümleye az rastlamıştır. "Fransa'nın başkentinin iklimi nasıl?" sorusunda önce "Paris" yazarsa, bilmediği uzun bir sıçrama yerine bildiği iki kısa adım atar.

Zincirin bedeli, hatayı da taşımasıdır. Her adımı aynı model yazar ve sonraki adım onu çoğunlukla doğru sayar; 36 yerine 38 yazılırsa bölme de büyük olasılıkla 38'le yapılır. Adımlar birbirinden bağımsızsa isabetleri çarpılır: her adımda %95 isabetli bir model dört adımı %81 olasılıkla hatasız bitirir, %45 isabetli bir model %4 olasılıkla. Bu %4, zayıf bir modelin adım yazmadan tutturduğundan fazla olmayabilir. 2022'nin küçük modelleri zincirden bu yüzden kazanmamış görünüyor. Adımları güvenilir yazmayı eğitimde öğrenen yeni küçük modeller ise çok kazanıyor.

Kendi sorunda şuna bak: çözerken kenara not edeceğin bir ara sonuç var mı? Üç zam üst üste binen bir fiyatta vardır, adımları yazdır (yeni sohbet modelleri çoğu zaman kendiliğinden yazar). Bir kitabın yazarını sorarken yoktur; orada zincir yalnız fazladan metin üretir. Model tek tek adımlarda sık yanılıyorsa da zincir kurtarmaz, uzadıkça yanlış bitme olasılığı artar.
