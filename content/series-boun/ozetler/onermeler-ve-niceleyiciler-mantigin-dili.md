---
article_id: "article_8aee91f6-deeb-4218-a4fd-09f6f31c60b0"
slug: "onermeler-ve-niceleyiciler-mantigin-dili"
source_hash: sha256:5ac90220f51bf8a11fa67f1cb8240440e011c682d5ecf2540038b5ae5d8e8e3e
approved_at: 2026-12-23
explains: ["önerme", "boş doğruluk", "karşıt ters", "karşı örnek", "tanık"]
relies_on: []
---

Birçok nesneden birden söz eden bir cümleye doğru ya da yanlış diyebilmen için, hangi nesneleri kastettiği, hangi koşulda konuştuğu ve "her" mi yoksa "en az bir" mi dediği belli olmalıdır. "2 + 2 = 5" açıkta bir şey bırakmaz, yanlış olduğunu hemen söylersin. "Bu algoritma hızlıdır" ise asıl gerekeni söylemez: hangi girdilerde, neye göre hızlı? Boşluklar dolunca o da **önerme** olur, yani ya doğrudur ya yanlış. Hangisi olduğunu henüz kimse bilmese de bu değişmez.

"4'e bölünen her sayı çifttir" cümlesini al. Her sayı için aynı şeyi söyler: 4'e bölünüyorsa çifttir. 8 koşulu da sonucu da sağlar. 6 yalnız sonucu sağlar, 3 ikisini de sağlamaz. Cümlenin doğru olduğunu bildiğimize göre 6 da 3 de onu bozmamalı. Bu yüzden mantık "p ise q" cümlesini, koşul olan p yanlışken doğru sayar. Cümleyi yalnız p'nin doğru, q'nun yanlış olduğu durum bozar. Boş bir liste için "bütün elemanları çifttir" demek de aynı nedenle doğrudur: cümle "bu listedeyse çifttir" der, listede ise hiçbir şey yoktur. Buna **boş doğruluk** denir.

Yönü çevirirsen başka bir iddia kurarsın. "Çift olan her sayı 4'e bölünür" yanlıştır ve onu 6 yıkar. 3 yıkmaz, çünkü çift değildir ve cümle ondan söz etmez. "Her" diyen bir cümleyi yıkan, koşulu sağlayıp sonucu bozan böyle tek bir elemandır; adı karşı örnektir. Buna karşılık iki parçayı da olumsuz yapıp yerlerini değiştirirsen iddia aynı kalır: "çift olmayan sayı 4'e bölünmez". Karşıt ters denen bu cümleyi bozacak sayı çift olmamalı ama 4'e bölünmelidir; baştaki cümleyi bozacak sayı da budur. İkisini aynı durum yıktığı için ikisi aynı şeyi söyler.

Yön hatası hata ayıklarken de çıkar. Bellek sızıntısının belleği hep artırdığını kabul et. Bellek arttı diye sızıntı olduğunu söyleyemezsin, çünkü dolan bir önbellek de belleği artırır. Bellek artmadıysa sızıntı olmadığını söyleyebilirsin; bu, karşıt terstir.

"En az bir" diyen cümle için tek bir eleman yeter ve ona tanık denir: 6, "4'e bölünmeyen bir çift sayı vardır" cümlesinin tanığıdır. "Her" ile "en az bir", yalanlandıklarında birbirine döner: "hepsi sağlıyor" sözü yanlışsa sağlamayan en az biri vardır, "en az biri sağlıyor" sözü yanlışsa hiçbiri sağlamıyordur.

İki söz aynı cümlede geçince sıraları önem kazanır. "Her tam sayıdan büyük bir tam sayı vardır" doğrudur; sayı verilince bir eklersin. "Bütün tam sayılardan büyük bir tam sayı vardır" yanlıştır, çünkü o sayının kendisinden de büyük olması gerekirdi. İlkinde aranan sayı her seferinde yeniden seçilir, ikincisinde bir kez seçilir ve hepsine yetmek zorundadır. Hepsine yeten tek bir sayı olsaydı her seferinde onu verebilirdin; bu yüzden ikinci türden bir cümle doğruysa ilk türden olanı da doğrudur. Tersine, her seferinde başka bir sayı bulabilmen hepsine yeten bir sayı olduğunu göstermez.

Hangi nesnelerden söz ettiğin de sonucu değiştirir. "Bir sayının karesi kendisinden küçük olamaz" cümlesi tam sayılar için doğrudur. Kesirleri de katarsan yanlış olur: 0,5'in karesi 0,25'tir.

Mantık cümlelerin nasıl bağlandığını denetler, başlangıçta doğru saydığın bilgiyi denetlemez. "Kod derlenmiyorsa test çalışmaz; test çalışıyor; öyleyse kod derleniyor" kusursuz bir çıkarımdır. Klasörde dünden kalan bir derleme varsa sonuç yine de yanlış çıkabilir, çünkü ilk cümle o klasörde doğru değildir. "Genelde çalışır" gibi bir söz ise ne "her" ne "en az bir" demektir. Onu sınamak için hangi girdilerin yüzde kaçında çalıştığını söylemek gerekir.
