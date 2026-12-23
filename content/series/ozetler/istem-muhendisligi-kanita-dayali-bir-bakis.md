---
article_id: "article_51d77c35-dfb2-4404-8243-e24d2d3666a4"
slug: "istem-muhendisligi-kanita-dayali-bir-bakis"
source_hash: sha256:e8cd9427c9706bf60df22d5828fa5df98f45a7b4c9e467b0598f0c43ff514442
approved_at: 2026-12-24
explains: ["biçim duyarlılığı"]
relies_on: ["model", "istem", "token"]
---

Modele verdiğin metne, yani isteme, eklediğin bir cümlenin işe yaradığını tek bir iyi cevaptan anlayamazsın. Cevabı bilinen aynı soruları cümle varken ve yokken sorup sonuçları yan yana okuman gerekir, çünkü puan, istemin anlamı hiç değişmediğinde de oynar.

Bunun bir nedeni, modelin anlamı değil token dizisini, yani metnin bölündüğü parçaları işlemesidir. İki nokta yerine tire koyduğunda ya da örneklerin sırasını değiştirdiğinde senin için aynı kalan istem, model için başka bir girdidir; cevapların olasılıkları kayar. Buna **biçim duyarlılığı** denir. Bir çalışmada her görev, anlamı aynı on yazılışla denendi; en iyi yazılışla en kötüsünün arası tipik olarak 7,5 puandı. Puanı iki şey daha oynatır: hangi soruları seçtiğin ve modelin aynı soruya her seferinde aynı cevabı vermemesi. Üçünün çaresi ayrıdır: iki istemi ortak birkaç yazılışla denemek, daha çok soru sormak, her soruyu birkaç kez sormak. Yeni istem bu yazılışların kiminde önde, kiminde gerideyse ya da fark birkaç soruya dayanıyorsa hüküm vermezsin.

2025'te 50 soruluk bir ölçümde çok kaba istemler, çok kibarları 4 puan, yani iki soru farkla geçti. Tonun etkisi olmasa, cevabı değişen bir soru yazı tura gibi iki yana da dönebilirdi; iki atışın aynı yüze gelme olasılığı ise yarı yarıyadır. Şansın bu kadar kolay ürettiği bir farktan kural çıkmaz. Araştırmacılar aynı modeli ertesi yıl 570 soruyla ölçtüğünde fark 0,2 puanda kaldı.

Kibarlık, unvan, bahşiş, tehdit gibi tavsiyeler büyük olasılıkla böyle doğuyor. İnsanda işe yarayan bir şeyi modelde deniyor, bir iyi cevap görüyor, onu kural sayıyoruz. Çoktan seçmeli sorularla ölçülünce uzman rolü, bahşiş ya da tehdit tutarlı bir kazanç getirmedi. Tonun etkisi ise modelden modele değişti.

İşe yarayanlar başka türden. İlki, belirsiz bıraktığın kararları yazmak. "Bu yorumları özetle" dersen uzunluğu, dili ve eksik bilgide ne yapılacağını model seçer. "Her birini tek cümleyle, Türkçe özetle; fiyat geçmiyorsa 'fiyat yok' yaz" dersen sen seçersin. İkincisi, isteme birkaç çözülmüş örnek koymak; örnek, tarifte açık kalanı gösterir. Üçüncüsü, içinde hesap olan işlerde, ara adımları kendiliğinden yazmayan bir modele onları yazdırmak: model yazdığı ara sonucu sonraki adımda okuyabilir. Bu yüzden kazanç matematikte ortalama 12,3 puan; hesap, mantık ya da kural işletme istemeyen görevlerde sıfıra yakın.

Ölçülmüş kazanç da yalnız ölçüldüğü modelde geçerlidir. Aday cümleler arasından puanlanarak seçilen biri, ünlü "adım adım düşünelim" cümlesini bir modelde birkaç puan geçti, başkasında 13 puan geride kaldı. Model değişince ölçümü yinelersin. Bir kez kullanacağın ve sonucunun doğruluğunu okuyunca görebildiğin bir istemde ölçüm gerekmez. İstem yüzlerce kez, sen bakmadan çalışacaksa gerekir; yanlış cevapları yakalayamazsın.
