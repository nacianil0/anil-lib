---
article_id: "article_5720977d-9343-4f86-bee7-b4d9bfc0a034"
slug: "dogruluk-dongu-degismezleriyle-ispat"
source_hash: sha256:3268f705114597cfba0ffa7792d4d2b5ed2b42beb5fa70ad152a7ed4e8001927
approved_at: 2026-12-24
explains: ["döngü değişmezi", "kısmi doğruluk", "sonlanma", "azalan ölçü"]
relies_on: ["ikili arama", "tümevarım", "dizi"]
---

Bir döngünün doğru çalıştığını, kaç kez dönerse dönsün doğru kalan bir cümle bularak gösterirsin. Girdileri denemek yetmez, çünkü döngünün bütün çalışmalarını izleyemezsin. Tek bir dönüşünü ise inceleyebilirsin.

2, 5, 8, 12, 16, 23, 38, 56, 72, 91 dizisinde ikili aramayla 40'ı arayalım. Program 40'ın bulunabileceği bir aralık tutar, ortadaki elemana (iki orta varsa soldakine) bakar ve 40'ın olamayacağı yarıyı ortadakiyle birlikte atar. Cümlemiz şu olsun: "40 dizideyse bu aralıktadır." Başta aralık bütün dizi olduğu için cümle doğrudur. Hiçbir dönüş de onu bozmaz. Ortadaki 40 ise aranan bulunmuştur. 40'tan küçükse, dizi sıralı olduğu için solundakiler de küçüktür; büyükse sağındakiler de büyüktür. İki durumda da atılan yerde 40 olamaz. Öyleyse cümle birinci dönüşten sonra da, ikinciden sonra da, tümevarımla yüzüncüden sonra da doğrudur. Böyle bir cümleye **döngü değişmezi** denir.

40 bulunmazsa döngü, aralık boşalınca biter. 40 dizide olsaydı bu aralıkta olurdu; aralık boş, demek ki 40 dizide yok. Sonucu, cümle ile çıkış koşulu birlikte verir. Döngüyü yanlışlıkla aralıkta bir eleman kalmışken bitirdiğini düşün. 38 ararken son kalan eleman 38'in kendisidir; ona bakmadan "yok" dersin. Cümle hâlâ doğrudur, ama aralık boş olmadığı için ondan "yok" sonucu çıkmaz.

Bu cümleyi bulmak için istediğin sonucu yaz, sonra iş yarımken de doğru olacak biçimde gevşet: "40 dizide yok" yerine "varsa kalan aralıkta". Çok gevşetirsen işe yaramaz. Bir sıralama programı için "dizinin baştaki bölümü sıralı" demek, her hücreye sıfır yazan programı da onaylar, çünkü sıfırlar da sıralıdır. "Baştaki bölüm, başlangıçta orada duran elemanların sıralı hâlidir" demek gerekir.

Buraya kadar gösterdiğin, **kısmi doğruluk**tur: döngü durursa cevabı doğrudur. Durduğunu, yani **sonlanma**yı ayrıca ispatlarsın. Aralığı daraltırken ortadaki elemanı atmayı unuttuğunu düşün. Değişmez yine bozulmaz, çünkü aralık gereğinden geniş kalır. Ama 91 aranırken geriye 72 ile 91 kalınca ortadaki hep 72 çıkar, aralık bir daha değişmez ve program durmaz.

Durmayı bir **azalan ölçü** gösterir: her dönüşte kesin küçülen bir doğal sayı. Aramada bu, kalan eleman sayısıdır: 40 için 10, 5, 2, 1, 0. Doğal sayı her seferinde en az 1 azaldığı için bu sonsuza kadar süremez; kesirli bir ölçü 1, 1/2, 1/4 diye hiç bitmeden küçülebilir.

İspat, dayandığı varsayımlar kadar geçer; burada varsayım dizinin sıralı olmasıydı. Sırasız 5, 1, 9 dizisinde 5'i ararsan program ortadaki 1'i görür, sol yarıyı atar ve dizide duran 5 için "yok" der.
