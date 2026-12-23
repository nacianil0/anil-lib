---
article_id: "article_301158b1-5b41-4304-a4f7-182c1171eb37"
slug: "ragin-otesi-getirerek-akil-yuruten-sistemler"
source_hash: sha256:d3047ecb32d2ba0a088d8c17d4373ca2916a91fd28a539aa6a157880b826ff17
approved_at: 2026-12-24
explains: ["çok adımlı soru", "düşün-eyle-gözle döngüsü"]
relies_on: ["dil modeli", "parametre", "getirme"]
---

Bazı sorularda ikinci aramaya ne yazacağını, ilk aramanın cevabını okumadan bilemezsin. "Justin Bieber'ın doğduğu yıl Masters golf turnuvasını kim kazandı?" böyle bir **çok adımlı soru**. Soruyu olduğu gibi ararsan Bieber'ın yaşamı ve turnuvanın tarihi gelir. 1994'ün şampiyonu Olazábal'ı anlatan parçada ise Bieber'ın adı geçmez. Onu bulmak için "1994" yazman gerekir, o sayı da ilk aramanın sonucunda durur. Daha iyi bir arama aracı buna güvenilir bir çare olmaz, çünkü eksik olan ikinci sorgunun kendisidir.

Dil modeli iki olguyu da ezbere bilse bile takılabilir. 2022'nin GPT-3 modellerinden cevap hemen istendiğinde, iki alt sorusu da ayrı ayrı bilinen soruların yaklaşık yüzde 40'ında bileşik cevap yanlış çıktı. Modeli 175 milyar parametreye kadar büyütmek oranı düşürmedi. Olası neden, 1994'ün hiçbir yere yazılmamasıdır: model onu hem kendi içinde bulmak hem aynı anda kullanmak zorunda kalır. Önce "Bieber ne zaman doğdu?" sorusunu ve cevabını yazdırırsan geriye "1994 Masters'ını kim kazandı?" kalır; bu, tek olguluk bir sorudur.

Yazılan bu ara soru aynı zamanda hazır bir sorgudur. Getirmeyi, yani belge arayıp modelin önüne koymayı, akıl yürütmenin içine almak buradan çıkar. Model ne eksik olduğunu yazar, bir arama ister, gelen metni okur ve sıradaki adımı ona göre seçer; cevaba varınca durur. Buna **düşün-eyle-gözle** döngüsü denir. Her ara soruda yeniden aramanın kazandırdığı ölçülebiliyor. Çok adımlı bir soru kümesinde, aynı model ve arama aracıyla, yalnız başta aramak soruların yüzde 39'unu, her ara soruda aramak yüzde 48'ini çözdü.

Dışarı bakabilen model daha az uydurur. Yanlış cevapların elle incelendiği bir çalışmada, yalnızca düşünerek cevaplayan modelin hatalarının yarıdan fazlası uydurma olgulardan geliyordu, döngününkilerde uydurma çıkmadı. Onun yerini başka hatalar aldı: arama boş dönüyor ya da model aynı adımı yineleyip ilerleyemiyordu.

Her ek arama yeni bir yanılma payı getirir. İlk arama gereken parçayı yüzde 90, ilki doğruysa ikincisi yüzde 80 olasılıkla bulsun; ikisinin birden tutma olasılığı 0,9 × 0,8, yani yüzde 72'dir. Üstelik hata taşınır: Bieber'ın doğum yılı 1993 diye gelirse ikinci arama kusursuz çalışır ve yanlış yılın şampiyonunu getirir.

Hangi soruda döngü gerektiğini ikinci sorguya bakarak anlarsın. "Olazábal mı daha yaşlı, Tiger Woods mu?" sorusu da iki belge ister, ama iki ad baştan bellidir. İkisini aynı anda ararsın, sırayla gitmek yalnızca bekletir. Cevabı tek belgede duran soruda ise tek arama yeter; ikincisi masraf ve yanılma payı ekler.
