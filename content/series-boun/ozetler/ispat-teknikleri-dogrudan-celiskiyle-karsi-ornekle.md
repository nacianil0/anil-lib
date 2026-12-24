---
article_id: "article_402c5768-db61-4d1a-a76c-17cc4aeaa531"
slug: "ispat-teknikleri-dogrudan-celiskiyle-karsi-ornekle"
source_hash: sha256:f2bd0327a65dc5610f9a341c883d3f3c7db1bceb20dc6b4b7e330ddb522d5544
approved_at: 2026-12-24
explains: ["çelişkiyle ispat", "karşıt tersiyle ispat", "doğrudan ispat"]
relies_on: ["karşıt ters", "karşı örnek"]
---

Sonsuz sayıda eleman için "her" diyen bir iddiayı örnek sayarak ispatlayamazsın, çünkü geride hep denenmemiş bir eleman kalır. Onun yerine hangisi olduğunu söylemediğin bir eleman alır, yalnız iddianın ona verdiği özelliği kullanırsın. Başka hiçbir şeye dayanmadıysan söylediklerin o özelliği taşıyan her eleman için geçerlidir.

"n tekse n² de tektir" iddiasını al. Tek olan her n, k tam sayı olmak üzere n = 2k + 1 diye yazılır. Karesi 4k² + 4k + 1, yani 2(2k² + 2k) + 1'dir; bir tam sayının iki katından bir fazla olduğu için o da tektir. k'nin kaç olduğunu hiç sormadın, bu yüzden bütün tek sayılar için iş bitti. Çift sayılara bakman da gerekmedi: iddia onlar için bir şey söylemiyor, onu ancak karesi çift çıkan bir tek sayı bozabilirdi. Koşuldan başlayıp sonuca yürüyen bu yolun adı doğrudan ispattır.

Şimdi "n² çiftse n de çifttir" iddiasına bak. Koşuldan başlarsan n² = 2m yazar, n'ye dönmek için kök alır ve tıkanırsın. Öbür uçtan başla: n çift olmasın, yani tek olsun. Az önceki hesaba göre n² de tektir. Demek ki n² çiftken n tek olamaz ve iddia ispatlanmıştır. **Karşıt tersiyle ispat** budur: "p ise q" yerine "q değilse p de değil" cümlesini ispatlarsın. İkisini de aynı tek durum, p doğruyken q'nun yanlış olması bozar; bu yüzden biri doğruysa öbürü de doğrudur. "q ise p" ise başka bir iddiadır, ispatı burada işine yaramaz.

Nereden başlayacağını tanımlar gösterir. İki ucu da aç; hangisi eline, işleyip öbür uca varabileceğin bir eşitlik veriyorsa oradan yürü. "n tek" sana n'nin kendisini verir, karesini alman yeter; "n² çift" yalnız karesini verir. İkisi de yetmiyorsa durumlara böl. n² + n'nin hep çift olduğunu göstermek için n'yi bir kez çift, bir kez tek alıp hesaplarsın; durumların birlikte bütün sayıları kapsaması yeter.

İddia bir şeyin olmadığını söylüyorsa üstünde çalışacağın bir nesne yoktur. "√2 hiçbir kesre eşit değildir" böyledir. Tersini varsayarsan elinde bir kesir olur: √2 = a/b. Her kesir sadeleştiği için a ile b'yi, 1'den büyük ortak bölenleri kalmamış hâlde seçebilirsin. Kare alınca a² = 2b² çıkar; a² çifttir, demin ispatladığın iddiaya göre a da çifttir. a = 2k koyunca b² = 2k² olur ve b de çift çıkar. Oysa 2'nin ikisini birden bölmemesi gerekirdi. Adımlar geçerli, her kesrin sadeleştiği de önceden biliniyor. Zincirde dayanağı olmayan tek cümle √2'nin bir kesir olduğuydu, düşen odur. **Çelişkiyle ispat** böyle çalışır: iddia yanlış olsaydı imkânsız bir şey doğru olurdu. Araya ispatsız bir adım daha karışsaydı, çelişki hangisinin yanlış olduğunu söylemezdi.

İddiadan kuşkuluysan ispattan önce bir karşı örnek, yani onu bozan tek bir eleman ara. "Her doğal sayı için n² + n + 41 asaldır" iddiası 0'dan 39'a kadar tutar, 40'ta ise 41 · 41 çıkar ve iddia düşer. Aynı kırk hesap, yalnız 0 ile 39 arasından söz eden bir iddiayı ispatlardı, çünkü denenmemiş eleman kalmazdı.

Bir ispatın çökmesi iddiayı çürütmez. √2'nin ispatında 2'nin yerine 8 yazarsan "a² 8'e bölünüyorsa a da bölünür" demen gerekir. a = 4 bunu bozar: 16 bölünür, 4 bölünmez. Yine de √8 bir kesir değildir: √8 = 2√2'dir, kesir olsaydı yarısı olan √2 de kesir olurdu.
