---
article_id: "article_90e32fe9-931e-43a7-a016-15175f7ba5ff"
slug: "surec-denetimi-adim-adim-odullendirme"
source_hash: sha256:71e8f32e16793764a2568d79c6685e17226be18a45f823496b3982cf02e8535a
approved_at: 2026-12-24
explains: ["süreç denetimi", "sonuç denetimi"]
relies_on: ["model", "eğitim", "etiket"]
---

Doğru cevap, ona götüren adımların doğru olduğunu göstermez; yalnız sonuca bakan bir puan bozuk bir adımı da ödüllendirebilir. Modelden 16/64 kesrini sadeleştirmesini iste, o da iki 6'yı karalayıp 1/4 yazsın. Sonuç tutar, yöntem tutmaz: 13/34'te 3'leri karalamak da 1/4 verir, oysa 13/34 üçte birden büyüktür.

Yalnız nihai cevaba puan vermeye **sonuç denetimi** denir. Bu çözümü kusursuz sayar ve model bu puanla eğitilirse karalama adımı da güçlenir. **Süreç denetimi** her adımı ayrı puanlar, böylece hatanın yeri görünür. Zor sorularda bunun değeri artar, çünkü denemelerin çoğu zaten yanlıştır ve "bu da yanlış" demek az şey öğretir; "hata beşinci adımda" demek ilk dört adımın sağlam olduğunu da söyler. Doğru cevap da daha az güven verir: 2024'ün on iki açık modelinin doğru cevaplı çözümlerinde bozuk gerekçe oranı ilkokul sorularında yüzde 3,5, en zor kümede yüzde 51,8 çıktı.

Adımı puanlamanın zor yanı, iyi adımı tanımaktır. İnsan okuyup karar verebilir ama pahalıdır. Ucuz yol, o adımdan sonrasını bir modele birkaç kez tamamlatıp kaçının doğru cevaba vardığını saymaktır. Bu, oradan doğruya varma şansını ölçer. Kesir örneğinde karalama adımından sonra elde 1/4 kaldığı için devamların neredeyse hepsi doğru biter ve bozuk adım yüksek puan alır; onu ancak adımın doğruluğuna bakan yakalar.

Şansı ödüllendirmek başka yönden de yanıltır. Uydurma sayılarla, bulunduğun yerden sekiz devamın altısı doğruya varıyor olsun. "Soruyu adım adım çözelim" diye yazmak bunu değiştirmez: şans yüksektir, cümlenin katkısı sıfırdır. Hatalı bir işlem altıyı üçe indirir, doğru denklemi kurmak yediye çıkarır. Bu yüzden ödüllendirilecek şey adımın şansı ne kadar değiştirdiği, yani ilerlemedir. "Yanlış yapmadı" diye puan vermek de yetmez, çünkü boş cümlede yanlış yoktur.

Adım puanı en rahat, çok aday arasından seçim yaparken işe yarar. Lise yarışma sorularında soru başına 1.860 çözümden birini seçerken, insanların adım etiketlerinden öğrenen bir puanlayıcı model soruların yüzde 78,2'sinde, yalnız cevabın doğruluğundan öğrenen ise yüzde 72,4'ünde doğruyu buldu.

Eğitimde ise dikkat ister, çünkü puanlayıcının puanı bir tahmindir. Tek ödül o olursa model, soruyu çözmek yerine puanı yükseltmenin yolunu öğrenebilir. Yanlış adımları cezalandıran puanla eğitilen bir model her soruya o boş cümleyi yazmaya başladı. Başka bir modelin doğruluğu, doğru cevapla ödüllendirilince yüzde 63'e çıktı; yalnız adım puanıyla eğitilince, puanı yükseldiği hâlde, yüzde 20 dolayında kaldı. Bu yüzden adım puanı cevap ödülünün yanına eklenir, yerini almaz. Yalnız doğru cevap aranıyorsa, cevap elde ve sorular modele kolaysa cevap ödülü çok daha az etiketle yakın bir doğruluk verebilir.
