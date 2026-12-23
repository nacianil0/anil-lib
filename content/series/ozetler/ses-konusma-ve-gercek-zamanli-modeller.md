---
article_id: "article_26aa2b32-fed6-4268-b761-7bdb70a2349e"
slug: "ses-konusma-ve-gercek-zamanli-modeller"
source_hash: sha256:67f4becab5c3f9c99138457ddd3d20c5fe39119e9606581a37a638f1527d7e92
approved_at: 2026-12-24
explains: ["akustik token", "anlamsal token"]
relies_on: ["model", "eğitim", "token", "dil modeli", "bağlam penceresi"]
---

Sesle konuşan bir sistemi yavaşlatan şey parçalarının çokluğu değil, bir adımın öncekinin bitmesini beklemesidir. İki parçalı bir sistem cevabın yazısını bitirip öyle seslendirdiğinde ilk ses 5,3 saniyede çıktı. Aynı iki parça her kelimeyi yazıldığı anda seslendirince 0,23 saniyede çıktı. Yazıyı önce bitiren tek parçalı bir model ise 4,9 saniye bekletti.

Sohbet bu kadar beklemez. İnsanlar evet-hayır sorularına ortalama 208 milisaniyede cevap verir. Oysa tek bir sözcüğü söylemeye hazırlanmak bile 600 milisaniye dolayında sürer. Demek ki karşındaki, cevabını sen konuşurken hazırlıyor ve sözünün nerede biteceğini önceden kestiriyor.

Ses böyle bir sisteme önce token'a çevrilerek girer. Ham hâliyle saniyede on binlerce sayıdır ve bir milyon token'lık bağlam penceresini bile bir dakika dolmadan doldurur. Kısaltmanın iki yolu vardır. **Anlamsal token** ne söylendiğini taşır. Onu üreten model, kaydın gizlenmiş bir parçasını aynı kaydın başka parçaları arasından seçmeyi öğrenir; ses rengi hepsinde aynı olduğu için ipucu vermez, model söze bakmak zorunda kalır. **Akustik token** sesin nasıl duyulduğunu taşır, çünkü onu üreten model sesi geri kurmak için eğitilir. İkisini kullanan bir sistemde saniyeye 25 anlamsal, 600 akustik token düşüyordu. Yalnız akustik token'la çalışan model sesi taklit eder ama anlamsız heceler sıralar, çünkü bu kadar uzun dizide cümlenin başını sonuna bağlamak zordur. Bu yüzden önce kısa anlamsal dizi kurulur, akustik token'lar ona bakılarak üretilir.

Canlı sohbette bu sıra da beklemeye takılır, çünkü bütün cümlenin anlamsal dizisi hazır olana kadar ses çıkmaz. Çare, aynı sırayı saniyenin onda birinden kısa dilimlerin içinde kurmaktır: her dilimde önce anlamsal, sonra akustik token. Beklememenin bedeli, cümlenin devamını görmemektir: baştaki iki parçalı sistem kelime kelime konuşunca daha çok duraklıyor ve yanılıyordu.

Geriye sözün bittiğini anlama süresi kalır. Sen "Yarın üçte gelebilir misin?" deyip susarsın. Sistem sözünün bittiğinden emin olmak için 500 milisaniye sessizlik bekler, ilk sesini 236 milisaniye sonra üretir. Modeli sonsuz hızlandırsan bile 500'ün altına inemezsin. Bekleyişi 300'e indirirsen de "yarın" deyip düşündüğün anda sözünü keser. İki dertten kurtulmanın yolu, sözün biteceğini insan gibi sen konuşurken kestirmektir. Cevabın hızlı gelmesi bunun başarıldığını göstermez: sırayı 265 milisaniyede alan bir model, cümle ortasındaki durakların neredeyse hepsinde söze giriyordu.

Karşında cevap bekleyen biri yoksa bu hesap bağlamaz. Toplantı kaydını yazıya dökerken ya da sesli kitap hazırlarken bütün cümleyi beklemek daha iyi sonuç verir ve parçaları sırayla çalışan hat yeterlidir.
