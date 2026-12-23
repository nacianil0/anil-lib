---
article_id: "article_4a385bc9-4619-4aef-a664-7b1d9c1957f2"
slug: "cikarim-aninda-hesap-dusunme-suresi-satin-almak"
source_hash: sha256:7d6fd27140dd2e2a65b02389bf5094b37e00cbaff3ddfe3d411b037f12190219
approved_at: 2026-12-24
explains: ["çıkarım anında hesap", "doğrulayıcı"]
relies_on: ["model", "eğitim", "token"]
---

Eğitimi bitmiş bir modelden, onu büyütmeden daha doğru cevap alabilirsin: aynı soruya daha çok hesap harcatırsın. Harcama eğitimde değil soru sorulurken yapıldığı için buna **çıkarım anında hesap** denir. İki yolu var. Aynı soruyu birbirinden habersiz birçok kez çözdürürsün ya da modelin cevabını önüne koyup üst üste düzelttirirsin. Çok denemenin ne kazandıracağını iki şey belirler: modelin o soruyu tek denemede çözme olasılığı ve çıkan cevapların doğrusunu tanıyabilmen.

Model bir soruyu tek denemede 0,1 olasılıkla çözüyorsa her deneme, sorunun hâlâ çözülmemiş olma olasılığını 0,9 ile çarpar. Doğru cevabın en az bir kez çıkma olasılığı on denemede yüzde 65'tir, yüz denemede neredeyse kesindir. Olasılığın 0,001 olduğu bir soruda ise yüz deneme yüzde 10'a varmaz, bin deneme yüzde 63'e çıkarır. Çözme olasılığı on kat küçülünce aynı şans için on kat deneme gerekir. Bu yüzden fazladan bütçe birinci soruda çabucak gereksizleşir, ikincisinde kolay kolay yetmez.

Doğru cevabın çıkmış olması, onu bulduğun anlamına gelmez. Model birinci soruya yüzde 10 doğru cevabı, yüzde 30 da hep aynı yanlış cevabı versin. Yüz cevabın içinde doğru olan yaklaşık on kez, o yanlış yaklaşık otuz kez geçer. En çok tekrarlananı seçersen yanlışı alırsın. Deneme arttıkça bu kesinleşir, çünkü oylama modelin en sık verdiği cevabı bulur. Bu sınırı, doğruyu tanıyan bir ölçü kaldırır: kodda testler, başka işlerde her adaya puan veren ayrı bir model, yani **doğrulayıcı**. Doğruyu yanlıştan iyi ayırıyorsa, doğru cevabın yüz aday içinde bir kez geçmesi yeter.

Düzeltme yolunun koşulu başka. Hazır modele yalnız "bir daha bak" demek, matematik sorularında doğruluğu düşürdü; model hangi cevabının yanlış olduğunu iyi ayırt edemediği için doğruları da bozuyor. Yöntem, model kendi yanlışlarını düzeltmeye ayrıca eğitildiğinde işe yarıyor. O zaman kolay soruda bütçenin hepsini düzeltmeye, zor soruda bir bölümünü sıfırdan yeni denemelere vermek en iyi sonucu verdi. Düzeltme eldeki yaklaşımı iyileştirir, yeni deneme başka bir yaklaşım bulabilir.

Aynı hesap daha büyük bir modele de yatırılabilir. O zaman eğitimde bir kez, sonra da üretilen her token'da fazladan ödersin. Küçük modelde kalırsan bu parayı düşünmeye harcayabilirsin. Eğitimden artan bölüm az soruya dağılırsa her birine büyük bir bütçe düşer; model çok kullanılacaksa bu pay erir. Matematik sorularındaki bir ölçümde 14 kat büyük model, tek cevapla, orta zorluktaki yüz sorudan yaklaşık 36'sını çözdü. Soruların zorluğu önceden bilindiğinde, düzeltmeye eğitilmiş küçük model aynı toplam faturayla az kullanımda 46, çok kullanımda 27 soru çözdü. Kolay sorularda hep küçük, en zorlarda hep büyük model öndeydi: büyütmek, bütçenin yetmediği o küçük çözme olasılığının kendisini yükseltir.

Elinde doğruyu tanıyan bir ölçü yoksa ve model en sık yanlış cevabı veriyorsa, daha çok hesap zarar bile verir: yukarıdaki soruda tek deneme onda bir doğru çıkarken yüz denemenin oyu neredeyse hiç doğru çıkmaz. Mektup gibi iki cevabın hiç aynı olmadığı işlerde ise sayacak oy da yoktur; yüz taslağın içinden iyisini yine birinin seçmesi gerekir.
