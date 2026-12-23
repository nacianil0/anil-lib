---
article_id: "article_59baffe4-3bdb-4336-857d-525fc54a65d5"
slug: "olcumun-disiplini-istatistiksel-test-ve-benchmark-bilimi"
source_hash: sha256:b0ea99896f74551e8a6ab2586d2ae8d4936d7a53a195753d9b5a5e9b379684ca
approved_at: 2026-12-24
explains: ["p değeri", "güven aralığı"]
relies_on: ["model", "eğitim", "istem"]
---

İki puan arasındaki farkın gerçek olup olmadığını anlamak için, iki sistem aslında eşit olsaydı şansın böyle bir farkı ne sıklıkta üreteceğine bakılır.

Beş yüz soruluk bir sınavda bir model yüzde 71,6, öteki yüzde 68,4 almış olsun. Bu sorular, sorulabilecek bütün sorulardan bir çekiliştir; başka beş yüz soruyla iki puan da değişirdi. Hesaba iki modelin eşit olduğunu varsayarak başlarsın, çünkü "eşitler" hesabı yapılabilen kesin bir durumdur; "biri daha iyi" ise ne kadar iyi olduğunu söylemez.

Modeller 450 soruda aynı sonucu vermiş; bunlar farka bir şey katmaz. Kalan 50 sorunun 33'ünü yalnız birincisi, 17'sini yalnız ikincisi çözmüş. Eşit olsalardı her ayrışma bir yazı tura olurdu ve elli atışta bir tarafın en az 33 kez gelme olasılığı, yani **p değeri**, yüzde 3,3'tür. Bu değer küçükse eşitlikten kuşkulanırsın. Alışılmış yüzde 5 eşiğini kullanan, ortada fark yokken yirmide bir yanılmayı baştan kabul eder. Buradaki fark "anlamlı" sayılır.

Bu, birinci modelin yüzde 96,7 olasılıkla daha iyi olduğunu göstermez, çünkü hesap eşitliği baştan doğru saydı. Farkın büyüklüğünü de söylemez. Onu **güven aralığı** söyler: gözlenen farkın iki yanına, yüz deneyin yaklaşık doksan beşinde gerçek farkı içerecek kadar pay eklenir. Burada aralık 0,4 ile 6,0 puan arasıdır. Sıfır dışarıda kaldığı için fark anlamlı, ama gerçekte çok küçük olabilir.

Aynı iki puanı, modeller ayrı sorular görmüş gibi karşılaştırırsan p değeri yüzde 27'ye çıkar. Kolay sorular denk gelince iki puan birlikte yükselir, fark yerinde kalır. Farkı soru soru aldığında bu ortak oynama silinir, ayrı ayrı alınan puanlarda gürültü diye hesaba girer. Aralık da −2,5 ile 8,9 puana genişler. İçinde sıfır da var, sekiz puan da; buradan "fark yok" değil, "bu ölçümle ayırt edemedim" sonucu çıkar. Belirsizlik soru sayısının kareköküyle daralır; aradığın fark yarıya inince gereken soru dört katına çıkar.

Hesap, atışların birbirinden bağımsız olmasına dayanır. Elli ayrışma aynı metinlerden ikişer ikişer geliyor ve her ikiliyi aynı model kazanıyorsa elinde yirmi beş atış vardır; benzer bir bölünme, 17'ye 8, şansla açıklanabilir. Eğitim ve sınav verisini aynı yerden bölen yüz eğitim de yüz bağımsız ölçüm vermez, çünkü o bölünüş hepsini aynı yöne iter. Kaç kez baktığın da hesaba girer. Ortada fark yokken yirmi bağımsız karşılaştırma yapan birinin en az bir kez "anlamlı" sonuç bulma olasılığı yüzde 64'tür. Yirmi istem deneyip en iyisini bildiren, ya eşiği yirmiye bölüp yanılma payını denemelere paylaştırmalı ya da seçtiği istemi yeni sorularda ölçmelidir.

Daha çok soru sormak yalnız çekilişten gelen hatayı küçültür. Tek denemesi yüzde 20 tutan bir soruda beş denemenin beşi de 0,8⁵, yani yüzde 33 olasılıkla boşa gider; en az biri yüzde 67 olasılıkla tutar. O yüzde 20'yi on denemeden tahmin edip aynı hesaba koyarsan sonuç ortalamada yüzde 59 çıkar. Çünkü sonuç yüzde 100'e yaklaştıkça yavaşlar: tahminin gerçeğin üstüne düştüğünde az kazanır, altına düştüğünde çok kaybeder. Bunu binlerce soruda yineleyip ortalamak kaymayı silmez, yalnız güven aralığını daraltır ve yanlış sayıyı daha kesin gösterir. Sorular yanlış şeyi ölçüyorsa da aynısı olur.
