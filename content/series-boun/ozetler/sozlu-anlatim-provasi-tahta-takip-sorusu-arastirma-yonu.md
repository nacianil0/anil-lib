---
article_id: "article_e8a46a1f-b783-48d8-a8e9-59137ba6084f"
slug: "sozlu-anlatim-provasi-tahta-takip-sorusu-arastirma-yonu"
source_hash: sha256:d7cc8f2183e795a08dd3c31b8e2a713f701b4cd07073385f98cc264450dd75f9
approved_at: 2026-12-24
explains: ["bozulma noktası"]
relies_on: ["ikili arama ağacı", "denge", "en kötü durum"]
---

Koşulu yazılmamış bir teknik cümle, yanlış olduğu durumu da kapsar. "n düğümlü bir arama ağacında arama log n adım sürer" dediğinde bunu bütün arama ağaçları için söylemiş olursun; tek bir kötü ağaç cümleyi düşürür.

Arama ağacında her düğümün solundaki bütün anahtarlar ondan küçük, sağındakiler büyüktür; arama her düğümden tek yöne iner. Boş ağaca sırayla 3, 9, 1, 7, 2, 8, 4 eklersen 8'i bulmak için 3, 9, 7 ve 8'e, yani dört düğüme bakarsın. Oysa her kat öncekinin iki katı düğüm alabilir; yedi düğüm 1, 2 ve 4'lük üç kata sığardı ve üç bakış hep yeterdi. Aynı sayıları küçükten büyüğe eklersen her yenisi öncekinin sağına asılır, ağaç zincire döner ve 9 için yedi düğümün hepsine bakarsın.

Demek ki cümlede bir koşul eksik. Arama her kattan en çok bir düğüm görür, bu yüzden baktığı düğüm sayısını ağacın kat sayısı sınırlar. Kat sayısı ancak ağaç dengeliyse, yani hiçbir dal ötekilerden çok uzamıyorsa log n mertebesinde kalır. Tam cevabın dört parçası var. İddia sonucu söyler: arama log n mertebesinde sürer. Koşul nerede doğru olduğunu söyler: ağaç dengeliyse. Mekanizma nedenini verir: her kattan bir düğüm. **Bozulma noktası** koşul kalkınca ne olduğunu söyler: sıralı eklenen anahtarlar zincir kurar, arama n düğüme çıkar.

Bozulma noktasını ayrıca araman gerekmez. Yazdığın koşulu kaldırır, onu hangi girdinin bozduğuna, maliyetin ya da sonucun nereye vardığına bakarsın. Koşulun kendisini ararken üç şey sorarsın: Söz en kötü girdi için mi, ortalama için mi? Hangi tür yöntemler için geçerli? Girdi ya da ortam hakkında neyi doğru sayıyorum?

Kalıp bilmediğini doldurmaz, gösterir. Koşul satırı boş kaldıysa ya iddia her durumda doğrudur ya da çalışman gereken yeri buldun. O satırı uydurma bir cümleyle doldurma; yanındaki doğrularla aynı kesinlikte durur ve okuyan hangisine güveneceğini bilemez. Nereye kadar bildiğini, ona en yakın bildiğin şeyi ve kalanı nasıl bulacağını yaz. "Ağacı dengeli tutan kuralı hatırlamıyorum; dengesiz ağacın neden yavaşladığını gösterebilirim; kuralı, bir ekleme hangi yolun boyunu değiştirir diye sorarak arardım" cümlesinde doğru kısım ayakta kalır.

Her soru bu dört parçayı istemez. "Neden", "ne kadar sürer", "hangisini seçersin" diyen sorularda kalıp işler. "İspatla" diyen soru varsayımları ve gerekçeli adımları ister. İspat, varsayımlarını sağlayan her durumu kapsar; √2'nin irrasyonel olduğunu gösterdikten sonra bozulma noktası aranmaz. "Yaz" diyen soruda cevabın gövdesi çalışan koddur; yanına neden doğru olduğunu, maliyetini ve onu şaşırtabilecek girdileri eklersin.
