---
article_id: article_5778a2e7-d37a-4668-ac74-5c47d9c9c944
title: "Mikro-GPT: Bir Transformer'ı Elle Kurmak"
slug: mikro-gpt-bir-transformeri-elle-kurmak
category: models-and-training
level: advanced
reading_order: 103
summary: "364 parametrelik bir Transformer kuruyoruz. Sayılar modelin neresinde duruyor, bir token çıktıya varana kadar hangi adımlardan geçiyor, komşularına ne zaman bakıyor ve eğitilmemiş bir modelin ilk kaybı ne söylüyor?"
tags:
  - transformer
  - parametre-defteri
  - dikkat-matrisi
  - baglanmis-embedding
  - ileri-gecis
content_hash: sha256:930ade0d1793c5257ccc71c72e82a869e93c48261bd13e3daa2acea045767960
classification_version: 1
classification_batch: 25
revised_at: "2026-12-24"
revision_note: "Düzeldi: dikkat iki blokta iki kez çalışır; ilk kaybın düz tahminden kötü çıkması ağırlıkların geniş çekilmesindendir; ileri beslemenin payını modelin boyu değil ara boyut belirler."
---
## Kâğıda sığan bir model

Bir dil modeline `başla kedi bugün` yazıp sıradaki kelimeyi sorduğunda `bugün` token'ı bir sayı listesine dönüşür, bu liste birkaç kez değişir ve sonunda sözlükteki her kelime için bir olasılık çıkar. GPT-3'te liste 12.288 sayı uzunluğunda ve 175 milyar parametrenin içinden geçiyor; hiçbir adımı gözle izleyemezsin. Aynı mimariyi dört sayılık bir liste ve 364 parametreyle kurunca izleyebilirsin: hangi parça kaç sayı tutuyor, token komşularına ne zaman bakıyor, olasılık nereden çıkıyor.

Bu küçük model eğitilmedi, ağırlıkları rastgele çekildi. Tahminleri bu yüzden doğru olmayacak ve tek bir sayıya bakıp "model şuna önem veriyor" diyemeyeceksin. Başka modellere taşınan şey, boyutlar ve adımların sırası. Bir sayıyı baştan sona elle hesaplayacağız; ötekileri sondaki kısa program hesaplıyor.

## Şartname: her sayı neden bu kadar küçük

Önce bir dil lazım. Yedi token'lık bir dil kuruyoruz: `başla`, `kedi`, `köpek`, `bugün`, `dün`, `uyudu`, `havladı`. Geçerli cümleler dört token uzunluğunda ve tek bir kuralı var: `kedi` geçen cümle `uyudu` ile, `köpek` geçen cümle `havladı` ile biter.

| Dizi | Konum 0 | Konum 1 | Konum 2 | Konum 3 |
|---|---|---|---|---|
| 1 | başla | kedi | bugün | uyudu |
| 2 | başla | kedi | dün | uyudu |
| 3 | başla | köpek | bugün | havladı |
| 4 | başla | köpek | dün | havladı |

Tasarımın tek amacı şu: konum 2'deki zarf fiil hakkında hiçbir bilgi taşımıyor. `bugün` bir cümlede `uyudu`ya, öbüründe `havladı`ya bağlanıyor. Fiili tahmin etmek isteyen bir modelin **bir önceki token'a bakması yetmez**, konum 1'deki özneye ulaşması gerekir. Yalnız bir önceki token'a bakan bir tablo fiilde yazı tura atardı. Dikkat, bu uzak token'a ulaşmanın yolu.

Mimari, Alec Radford ve arkadaşlarının 2018'de tanıttığı GPT'nin düzeni: her konumun yalnız kendisine ve öncesine bakabildiği bloklar ve öğrenilen konum embedding'leri. Bağlam dört token, sözlük yedi token, blok sayısı iki, baş sayısı iki.

Vektör boyu dört. Sekiz olsaydı sayılar satıra sığmazdı. İki olsaydı katman normalleştirme vektörü neredeyse silerdi: iki sayının ortalaması çıkarılıp yayılımına bölününce (0,3 ; −0,7) de (5,0 ; 4,9) da (1 ; −1) olur, geriye yalnız hangisinin büyük olduğu kalır. Dört sayı iki başa bölününce her baş 4 ÷ 2 = 2 sayıyla çalışıyor.

İleri beslemeli katmanın ara boyutu sekiz, yani vektör boyunun iki katı. Ashish Vaswani ve arkadaşlarının 2017 tarihli taban modelinde bu oran dörttü (512 ve 2.048). Biz satırlar okunsun diye ikide bıraktık; bunun parametre paylarını değiştirdiğini birazdan göreceksin.

İki tercih daha var. Birincisi, Jimmy Lei Ba ve arkadaşlarının 2016'da tanımladığı katman normalleştirmeyi alt-katmanın **girdisine** koyuyoruz. Ruibin Xiong ve arkadaşları 2020'de, eğitimin başında gradyanların bu yerleşimde ölçülü kaldığını gösterdi. Böylece bloktan bloğa taşınan toplamın üstünde hiçbir işlem kalmıyor. Bedeli, en sonda bir normalleştirme daha gerekmesi.

İkincisi, ileri beslemeli katmanın aktivasyonu GELU; izlediğimiz GPT düzeni onu kullanıyor. GELU büyük artı sayıları neredeyse olduğu gibi geçirir (3 → 2,996), küçükleri kısar (0,654 → 0,486), eksileri sıfıra yaklaştırır (−0,263 → −0,104). Arada böyle bir eğrilik olmasaydı dörtten sekize ve sekizden dörde giden iki çarpım tek bir 4 × 4 matrise inerdi, sekize açmanın anlamı kalmazdı.

## Parametre defteri

Şimdi sayalım. Her satır bir matrisin ya da vektörün boyutlarının çarpımıdır; toplam, modelin tamamıdır.

| Parça | Hesap | Parametre |
|---|---|---|
| Token embedding tablosu | 7 × 4 | 28 |
| Konum embedding tablosu | 4 × 4 | 16 |
| Blok başına: katman normalleştirme ×2 | 2 × 2 × 4 | 16 |
| Blok başına: dikkat | 4 × 4 × 4 | 64 |
| Blok başına: ileri beslemeli katman | 4×8 + 8 + 8×4 + 4 | 76 |
| İki blok | 2 × 156 | 312 |
| Son katman normalleştirme | 2 × 4 | 8 |
| Çıktı tablosu | token embedding tablosuyla paylaşılır | 0 |
| **Toplam** | | **364** |

Katman normalleştirme bir vektörü ortalaması sıfır, yayılımı bir olacak biçimde yeniden ölçekler, sonra her boyutu öğrenilen bir katsayıyla çarpıp öğrenilen bir kaymayla öteler. Vektör boyu 4 olduğu için bu 4 + 4 = 8 sayı, blokta iki normalleştirme olduğu için 16. Dikkat satırındaki dört matris sorgu, anahtar, değer ve başların çıktısını birleştiren matristir; her biri dört sayıyı dört sayıya çevirdiği için 4 × 4. Bu matrislere sapma eklemiyoruz. İleri beslemeli satırdaki dört terim, dördü sekize açan matris ile onun sapması, sekizi dörde indiren matris ile onun sapmasıdır.

Sıfır yazan satır tuhaf duruyor. Modelin sonunda dört sayılık vektörden yedi token için birer skor çıkacak ve böyle bir işlem 7 × 4 = 28 sayı ister. O 28 sayı zaten sayıldı: girişteki token embedding tablosunun ta kendisi. Aynı sayılar iki işte kullanılıyor: girerken hangi token'ın hangi vektöre açıldığını, çıkarken hangi vektörün hangi token'a ne kadar benzediğini söylüyorlar. Buna bağlanmış embedding (tied embedding) denir. Ayrı bir çıktı tablosu tutsaydık toplam 392 olurdu, yüzde 7,7 fazla.

Kazancın büyüklüğü, sözlüğün bloklara göre ne kadar yer tuttuğuna bağlı. GPT-2'nin küçük sürümünde tablo 50.257 × 768 ≈ 38,6 milyon parametre; ikinci bir kopya 124 milyonluk modeli yüzde 31 büyütürdü. Aynı sözlüğü kullanan GPT-3'te ikinci kopya yüzde 0,35 eklerdi, çünkü tablo vektör boyuyla, blokların matrisleri ise vektör boyunun karesiyle büyür. Bağlamak yalnız yer kazandırmıyor: Ofir Press ve Lior Wolf 2017'de, Transformer öncesinin yinelemeli ağlarından (LSTM) kurulu bir dil modelinde 66 milyon parametrenin 51 milyona, test perplexity'sinin 78,4'ten 74,3'e indiğini ölçtü.

Parçaları toplayınca ileri beslemeli katmanlara 152, dikkate 128, embedding tablolarına 44, normalleştirmelere 40 parametre düşüyor. Dikkat, modelin en çok konuşulan parçası ama parametrelerin üçte birinden biraz fazlasını tutuyor (%35,2); ileri beslemeli katmanlar ondan fazlasını (%41,8).

Bu payı modelin boyu değil, ara boyutun vektör boyunun kaç katı olduğu belirliyor. Dikkat ile ileri beslemeyi kendi aralarında oranlarsak ileri besleme burada 152 ÷ 280 = %54,3 alıyor. Ara boyutu sekiz yerine on altı yapsaydık ileri besleme 296'ya çıkar, pay %69,8 olurdu. Dört kat kullanan GPT-3'te de üçte iki. 7\. makaledeki taban modelde %57 çıkması ise kod çözücünün her bloğunda iki dikkat bulunmasından. Şekil 1 ilk iki durumu aynı ölçekte gösteriyor.

![İki yatay çubuk, aynı ölçekte. Üst çubuk modelin kendisi: ara boyut 8, toplam 364 parametre; ileri besleme 152, dikkat 128, embedding tabloları 44, normalleştirme 40. Alt çubuk, ara boyut 16 olsaydı: toplam 508 parametre; ileri besleme 296, dikkat yine 128, embedding tabloları yine 44, normalleştirme yine 40. Büyüyen tek parça vurgulu ileri besleme. Çubukların altında, ileri beslemenin dikkatle ikisinin toplamı içindeki payı yazar: üstte yüzde 54,3, altta yüzde 69,8.](assets/parametre-defteri.svg "Şekil 1 — Ara boyut iki katına çıkınca yalnız ileri besleme büyür")

## Bir token'ın yolculuğu

Şimdi birinci diziyi, `başla kedi bugün uyudu`yu modelden geçirelim ve tek bir token'ı baştan sona izleyelim: dizinin üçüncü token'ı olan `bugün`. Konumları sıfırdan saydığımız için tabloda konum 2'de duruyor; bu konumun işi, kendisinden sonra gelecek fiili tahmin etmek.

364 sayının 300'ü rastgele çekildi ve iki ondalığa yuvarlandı. Kalan 64'ü sabit başlıyor: normalleştirmelerin ölçekleri 1, kaymaları ve ileri beslemenin sapmaları 0. Birle çarpmak ve sıfır eklemek bir şey değiştirmediği için bu 64 sayının ilk geçişte etkisi yok; onlara değerini eğitim verir.

![Dokuz basamaklı dikey bir akış. bugün token'ının vektörü sırasıyla şuralardan geçer: token ve konum embedding'lerinin toplanması, katman normalleştirme, sorgu-anahtar-değer, maskelenmiş dikkat, başları birleştiren matris ve artık toplama, katman normalleştirme, ileri besleme ve artık toplama, ikinci blok ile son normalleştirme, çıktı tablosu ve softmax. Sağda vektör boyu yazar: çoğu basamakta 4, ileri beslemede 4'ten 8'e ve 4'e, sonda 7 olasılık. Dördüncü ve sekizinci basamak vurguludur; soldaki başla ve kedi konumlarından ikisine de ok gider. Son basamakta uyudu'ya 0,061 düşer. Altta, komşuların anahtar ve değerlerinin yalnız dikkatte, toplam iki kez okunduğu yazar.](assets/token-yolculugu.svg "Şekil 2 — Komşulara iki kez bakılıyor: dördüncü basamakta ve sekizincinin içinde")

İlk adım toplama. `bugün` token'ının embedding satırı (−0,58 ; 0,30 ; 0,18 ; 0,17), konum 2'nin embedding satırı (−0,16 ; −0,33 ; −0,18 ; 0,43). İkisini topluyoruz: (−0,74 ; −0,03 ; 0,00 ; 0,60). Toplayınca hangi payın token'dan, hangisinin konumdan geldiği kaybolmuş gibi görünür. Kaybolmaz, çünkü yedi token ile dört konumdan çıkan 28 toplamın hepsi birbirinden farklı. Sonraki matrisler, bu vektörün "konum 2'deki `bugün`" demek olduğunu o farktan öğrenebilir.

Sonra blok başlıyor. Vektör önce katman normalleştirmeden geçip (−1,469 ; 0,026 ; 0,090 ; 1,354) oluyor, sonra üç matrisle çarpılıp sorgu, anahtar ve değer üretiyor. Sorgunun ilk sayısını elle bulalım. Sorgu matrisinin ilk sütunu (0,02 ; −0,04 ; −0,51 ; 0,50); normalleştirilmiş vektörle çarpıp topluyoruz: −1,469×0,02 + 0,026×(−0,04) + 0,090×(−0,51) + 1,354×0,50 = 0,601.

Öteki sayılar da aynı yolla çıkıyor. Sorgu (0,601 ; −0,482 ; 1,122 ; −0,418), anahtar (−1,271 ; −0,880 ; 0,469 ; 0,294), değer (1,038 ; −0,221 ; −1,541 ; −0,340). Dörder sayı; ilk ikisi birinci başın, son ikisi ikinci başın. Çok başlı dikkatte "başa bölmek" dediğimiz şey fiziksel bir bölme değil, bu dört sayının ikişerli okunmasıdır.

Dikkat, bu sorguyu `başla`, `kedi` ve `bugün`ün kendi anahtarlarıyla karşılaştırıp her birine bir pay veriyor. Birinci başta paylar 0,441 · 0,243 · 0,316; nasıl çıktıkları bir sonraki bölümde. Üç token'ın birinci baştaki değerlerinin ilk sayıları ise −0,421 · 0,860 · 1,038. Paylarla çarpıp topluyoruz: 0,441×(−0,421) + 0,243×0,860 + 0,316×1,038 = 0,351. Komşulardan gelen bilgi `bugün`ün vektörüne bu toplamayla giriyor.

İki başın çıktısı yan yana yazılınca (0,351 ; −0,125 ; −0,315 ; 0,075) oluyor. Bunu olduğu gibi ekleseydik birinci baş vektörün yalnız ilk iki sayısını, ikinci baş yalnız son ikisini değiştirebilirdi. Dördüncü matris her başın bulduğunu dört sayıya birden dağıtıyor: (0,107 ; −0,375 ; −0,030 ; 0,008). Bu sonuç, bloğa giren vektörün **üstüne** ekleniyor ve (−0,74 ; −0,03 ; 0,00 ; 0,60) vektörü (−0,633 ; −0,405 ; −0,030 ; 0,608) oluyor.

Aynı sıra ileri beslemeli katman için tekrarlanıyor: normalleştir, dört sayıyı sekize aç, GELU'dan geçir, dörde indir, üstüne ekle. Birinci bloğun çıkışı (−0,436 ; −0,195 ; −0,033 ; −0,058).

İkinci blok aynı adımları kendi matrisleriyle yapıyor ve (−0,478 ; −0,150 ; −0,043 ; 0,211) veriyor. İçinde ikinci bir dikkat var, yani `bugün` komşularına bir kez daha bakıyor. Bu kez okuduğu `kedi`, birinci blokta `başla`ya bakıp güncellenmiş `kedi`. Üst üste konan her blok, daha önce kendi komşularına bakmış vektörleri okur.

Normalleştirmeyi alt-katmanların girdisine koyduğumuz için blokların çıkışı normalleştirilmeden birikti. Son katman normalleştirme bunu toparlıyor ve elimizde (−1,468 ; −0,140 ; 0,290 ; 1,319) kalıyor.

Şekil 2'de yolun tamamına bakınca iki şey görünüyor: vektörün boyu her blok çıkışında dört kalıyor ve komşulara yalnız dikkat bakıyor. Normalleştirme ve ileri beslemeli katman yalnız o konumun kendi sayılarını işliyor. Dikkat her blokta bir kez çalıştığı için iki bloklu bir modelde token'lar arasındaki bütün alışveriş iki seferde olup bitiyor.

## Maskelenmiş dikkat matrisinin sayısal hâli

Her token'ın dağıttığı payları alt alta yazınca bir kare çıkıyor. Şekil 3 birinci bloğun birinci başını gösteriyor; satırlar sorgu, sütunlar anahtar konumu.

![Dört satırlı dört sütunlu bir matris: birinci bloğun birinci başı, satır sorgu, sütun anahtar konumu. başla satırı 1,000 ve üç boş hücre. kedi satırı 0,356, 0,644 ve iki boş hücre. Vurgulu bugün satırı 0,441, 0,243, 0,316 ve bir boş hücre. uyudu satırı 0,070, 0,375, 0,459, 0,095. Alttaki birinci kutu üçüncü satırın hesabını ham skorlardan karekök 2'ye bölmeye, üstellere ve paylara kadar gösterir. İkinci kutu boş hücreleri açıklar: skor eksi sonsuz, ağırlık 0; kalan paylar gelecekteki token'dan etkilenmeden 1'e tamamlanır.](assets/maskelenmis-dikkat-matrisi.svg "Şekil 3 — Ağırlıkların kare hâli")

Üçüncü satırın, yani `bugün` sorgusunun nasıl doğduğunu açalım. Sorgunun ilk iki sayısı her anahtarın ilk iki sayısıyla çarpılıp toplanıyor. `bugün`ün kendi anahtarı için yukarıdaki sayılar yetiyor: 0,601×(−1,271) + (−0,482)×(−0,880) ≈ −0,340. Yuvarlanmamış değerlerle üç skor, sırasıyla `başla`, `kedi` ve `bugün` için 0,1307 · −0,7146 · −0,3395. Baş boyutu 2 olduğu için hepsi √2'ye bölünüyor ve 0,0925 · −0,5053 · −0,2401 kalıyor. Üstelleri 1,0969 · 0,6033 · 0,7865, toplamları 2,4867; her birini toplama bölünce 0,441 · 0,243 · 0,316 çıkıyor.

Dördüncü sütun bu satırda kapalı. `uyudu` modele verildi, matrisin son satırı onun; ama `bugün`ün konumunun tahmin edeceği token o. Onu görebilseydi eğitimde özneye bakmayı öğrenmez, cevabı kopyalardı.

Kapatma softmax'tan **önce** yapılıyor: yasak skor eksi sonsuz oluyor, üsteli sıfıra iniyor. Sıranın neden önemli olduğunu ters yoldan görelim. Dört skoru birden softmax'a sokup `uyudu`nun payını sonradan silseydik geriye 0,345 · 0,190 · 0,248 kalırdı. Toplam 0,783; üstelik üç payın da büyüklüğü, paydaya girmiş olan `uyudu` skoruna bağlı. Gelecekteki token'a bakmıyor görünen model onun izini yine taşırdı. Kalanları 0,783'e bölseydik iz silinir, 0,441 · 0,243 · 0,316 geri gelirdi; skoru önceden kapatmak bu ikinci bölmeye gerek bırakmıyor.

> **Kendini yokla:** Matrisin birinci satırında tek bir sayı var ve o sayı 1,000. Bu değer ağırlıklara mı bağlı, yoksa hangi ağırlıkları seçersek seçelim aynı mı çıkar?

Aynı çıkar. Birinci konumun bakabileceği tek konum kendisidir; softmax tek elemanlı bir liste üzerinde çalıştığında o elemanın payı toplamın tamamıdır. Bu yüzden ilk konumdan yapılan tahmin, yani `başla`dan sonra ne geleceği, yalnız o konumun kendi vektörüne dayanır.

### İleri okuma notu: iki baş neden bedava

Baş sayısını artırmak toplam hesabı büyütmez, çünkü her başın boyutu aynı oranda küçülür. Mikro modelde bunu doğrudan sayabiliyoruz. İki başlı kurulumda sorgu, anahtar ve değer matrislerinin toplam boyu 3 × 4 × 4 = 48 parametre; tek başlı kurulumda da 48, çünkü değişen şey matrislerin boyu değil, çıkan dört sayının nasıl gruplandığı. Skor hesabı da aynı: iki baş için 2 baş × 10 izinli çift × 2 boyut = 40 çarpma, tek baş için 1 × 10 × 4 = 40.

Karşılığında aynı token için iki ayrı pay dağılımı çıkıyor. İkinci blokta `bugün`ün birinci başı paylarını 0,382 · 0,263 · 0,355 diye dağıtırken ikinci başı 0,182 · 0,653 · 0,166 ile üçte ikisini `kedi`ye veriyor. Eğitilmemiş ağırlıklarda bu tercihin bir anlamı yok, ama iki başın aynı anda iki farklı yere bakabildiğini gösteriyor; tek başta bu konumun tek bir dağılımı olurdu. Bölmenin sınırı da var: 7\. makaledeki ölçümde sekiz başta 25,8 olan çeviri puanı otuz iki başta 25,4'e iniyor ve en olası neden, başa kalan boyutun küçülmesi.

## Logit'ten dağılıma, dağılımdan kayba

Son adım kaldı. `bugün`ün konumundaki son vektör (−1,468 ; −0,140 ; 0,290 ; 1,319) idi. Bunu embedding tablosunun yedi satırının her biriyle nokta çarpıma sokuyoruz. `uyudu` satırı (0,11 ; −0,02 ; 0,18 ; −0,22) olduğuna göre: −1,468×0,11 + (−0,140)×(−0,02) + 0,290×0,18 + 1,319×(−0,22) ≈ −0,397. Yedi satır için aynı işlem yedi skor, yani logit veriyor; softmax onları dağılıma çeviriyor:

| Token | Logit | Olasılık |
|---|---|---|
| başla | −0,061 | 0,085 |
| kedi | 0,805 | 0,201 |
| köpek | −0,422 | 0,059 |
| bugün | 1,086 | 0,267 |
| dün | 0,651 | 0,173 |
| uyudu | −0,397 | 0,061 |
| havladı | 0,543 | 0,155 |

En yüksek payı `bugün`ün kendisi alıyor. Artık bağlantı token'ın giriş vektörünü sona kadar taşıyor, çıkışta da aynı tablo kullanılıyor; vektör en çok kendi satırına benzemeye yatkın. Aynı modeli 3.000 ayrı çekilişle kurduğumuzda en yüksek pay %28,8 oranında girdinin kendisine gitti; rastlantı yedide bir, yani %14 verirdi.

Doğru token ise `uyudu` ve model ona 0,061 veriyor; yuvarlanmamış değerle kaybı −ln(0,0605) ≈ 2,80 nat. Dört token'lık dizide üç tahmin var, çünkü her konum kendisinden sonrakini tahmin eder ve son konumun hedefi yoktur. Kayıplar `kedi` için 1,879, `bugün` için 2,658, `uyudu` için 2,804; ortalaması 2,447. Dört dizinin ortalamaları 2,447 · 1,950 · 2,347 · 1,759, hepsinin ortalaması 2,126. Hiçbir şey bilmeyen, yedi token'a eşit olasılık veren bir tahminci ise ln 7 = 1,946 alırdı.

Rastgele ağırlıklı bu model, düz tahminden **daha kötü**. Neden, payların nasıl el değiştirdiğinde. Olasılıkların toplamı 1'dir, birine fazla verilen pay ötekilerden alınır. `bugün` düz tahminin 1/7 ≈ 0,143'ünden 0,267'ye çıkmış; doğru cevap o olsaydı bu 0,124'lük ek pay kaybı 0,62 nat düşürürdü. `uyudu` ise 0,061'e inmiş ve daha küçük olan bu 0,082'lik eksik kaybı 0,86 nat artırıyor. Logaritma sıfıra yaklaştıkça dikleştiği için eksilen pay, aynı miktardaki fazla paydan pahalıdır. Yedi token'ın her biri eşit ihtimalle doğru cevap olsaydı bu tablo ortalama 2,09 nat kaybederdi, düz tahmin 1,946. Bu koşulda düz tahminden her sapma ortalamada zarar yazar.

Zararın büyüklüğünü ağırlıkların ne genişlikte çekildiği belirliyor. Biz 0,35 standart sapma kullandık; logit'ler bu yüzden birbirinden epey açıldı. GPT'nin 2018'de kullandığı 0,02 ile çekseydik logit'ler neredeyse eşit kalır, ortalama kayıp 1,95 olurdu.

Bundan kullanışlı bir denetim çıkıyor. Yeni kurulmuş bir modelin ilk kaybı, ln(sözlük boyu)na yakın olmalı; 50.257 token'lık bir sözlükte bu 10,8 nat eder. Belirgin biçimde uzaksa eğitime başlamadan önce başlangıç ağırlıklarına ve koda bakılır. Andrej Karpathy'nin eğitim tarifinde de bu, ilk yapılacak kontrollerden biri.

## Kaba hesabın nereye kadar doğru olduğu

8\. makalede eğitim faturasının kaba kuralını kurmuştuk: ileri geçişte her parametre, her token için yaklaşık iki işlem yapar, bir çarpma ve bir toplama. Parametre sayısına N dersek token başına 2N. Mikro modelde bu kuralı sınayabiliriz. Yalnız matris çarpımlarını, dikkat skorlarını ve ağırlıklı toplamları sayacağız; büyük modelde işin neredeyse tamamı bunlardır.

Blok başına dikkatin dört matrisi 4 × 16 ağırlık × 2 işlem × 4 token = 512 işlem yapar. Dikkat skorları ve ağırlıklı toplamlar 160: dört token'ın izinli çifti 1 + 2 + 3 + 4 = 10, her çift 4 boyutta 2 işlem, bir kez skor bir kez toplam için. İleri beslemeli katman 64 ağırlık × 2 × 4 = 512. Blok toplamı 1.184, iki blok 2.368, sondaki çıktı tablosu 28 × 2 × 4 = 224. Dört token için 2.592, yani token başına 648 işlem.

Kaba kural ise 2 × 364 = 728 der, yüzde 12 fazla. Sapmanın iki kaynağı var ve ters yöne çekiyorlar. Birincisi, 364 parametrenin 80'i bir matris çarpımına girmiyor: on altı konum embedding'i tablodan okunuyor, kırk normalleştirme parametresi ile yirmi dört sapma sayıları tek tek çarpıyor ya da öteliyor. Geriye 284 parametre kalıyor, 2 × 284 = 568. İkincisi, dikkat skorları ile toplamlarının 80 işlemi hiçbir parametreye ait değil, kural onları görmüyor. 568 + 80 = 648.

Model büyüyünce birinci sapma erir. Konum, normalleştirme ve sapma sayıları vektör boyuyla, matrisler vektör boyunun karesiyle büyür; GPT-3'te çarpıma girmeyenlerin payı yaklaşık yüzde 0,02.

İkinci sapma ise modelin boyuna değil, bağlamın uzunluğuna bağlı. Vektör boyuna d, bağlama n diyelim. Ara boyut dört katsa bir blokta 12d² ağırlık durur, token başına 24d² işlem eder. Bir token ortalama bağlamın yarısına bakar ve her bakış d sayının her biri için dört işlemdir; bu da 2nd eder. Oranları n ÷ 12d. GPT-3'te 2.048 ÷ (12 × 12.288), en çok yüzde 1,4. Bağlam vektör boyunu geçmedikçe bu ek en çok on ikide birdir.

Llama 3.1 405B'de vektör 16.384 sayı, bağlam 128 bin token, yani vektör boyunun sekiz katı. Orada dikkat, kaba kuralın verdiği işin üstüne üçte ikisi kadar daha ekliyor (makaledeki boyutlarla bizim hesabımız) ve kural belirgin biçimde eksik sayıyor. "Parametre sayısını ikiyle çarp" kestirimini uzun bağlamda kullanmadan önce bağlamı vektör boyuna böl.

## Modelin tamamı, çalışır hâlde

`bugün`ün yolculuğundaki, dikkat matrisindeki ve olasılık tablosundaki sayıları şu program hesaplıyor; ara değerleri görmek için ilgili satırın altına bir `print` eklemen yeter. Yalnız Python'ın kendi kitaplığını kullanır; `S`, `A`, `D` sorgu, anahtar ve değer matrisleridir.

```python
import math, random

GENISLIK = 0.35                      # ağırlıkların standart sapması
r = random.Random(7)

def matris(n, m):
    return [[round(r.gauss(0, GENISLIK), 2) for _ in range(m)] for _ in range(n)]

token, konum = matris(7, 4), matris(4, 4)
bloklar = [{"S": matris(4, 4), "A": matris(4, 4), "D": matris(4, 4),
            "birlestir": matris(4, 4), "ac": matris(4, 8), "indir": matris(8, 4)}
           for _ in range(2)]

def carp(x, M):
    return [sum(a * satir[j] for a, satir in zip(x, M)) for j in range(len(M[0]))]

def topla(x, y):
    return [a + b for a, b in zip(x, y)]

def softmax(z):
    e = [math.exp(v) for v in z]
    return [v / sum(e) for v in e]

def gelu(v):
    return 0.5 * v * (1 + math.tanh(math.sqrt(2 / math.pi) * (v + 0.044715 * v**3)))

def normal(x):                       # ölçek 1, kayma 0
    ort = sum(x) / 4
    yayilim = math.sqrt(sum((v - ort)**2 for v in x) / 4 + 1e-5)
    return [(v - ort) / yayilim for v in x]

def dikkat(X, b):
    S, A, D = ([carp(normal(x), b[ad]) for x in X] for ad in "SAD")
    sonuc = []
    for t in range(len(X)):
        yan_yana = []
        for i, j in ((0, 1), (2, 3)):            # iki baş, ikişer sayı
            pay = softmax([(S[t][i] * A[u][i] + S[t][j] * A[u][j]) / math.sqrt(2)
                           for u in range(t + 1)])   # maske: yalnız u <= t
            yan_yana += [sum(p * D[u][k] for u, p in enumerate(pay)) for k in (i, j)]
        sonuc.append(carp(yan_yana, b["birlestir"]))
    return sonuc

def ileri_besleme(x, b):
    return carp([gelu(v) for v in carp(normal(x), b["ac"])], b["indir"])

def model(dizi):
    X = [topla(token[i], konum[t]) for t, i in enumerate(dizi)]
    for b in bloklar:
        X = [topla(x, d) for x, d in zip(X, dikkat(X, b))]
        X = [topla(x, ileri_besleme(x, b)) for x in X]
    return [softmax([sum(a * e for a, e in zip(normal(x), satir)) for satir in token])
            for x in X]

# 0 başla, 1 kedi, 2 köpek, 3 bugün, 4 dün, 5 uyudu, 6 havladı
print([round(p, 3) for p in model([0, 1, 3, 5])[2]])

kayip = 0
for dizi in ([0, 1, 3, 5], [0, 1, 4, 5], [0, 2, 3, 6], [0, 2, 4, 6]):
    p = model(dizi)
    kayip -= sum(math.log(p[t][dizi[t + 1]]) for t in range(3))
print(round(kayip / 12, 3))
```

Program önce `bugün`den sonrası için yedi olasılığı, sonra 2,126'yı yazar. `GENISLIK` satırını 0.02 yapıp yeniden çalıştırırsan ilk kaybın 1,95'e, yani düz tahminin yanına indiğini görürsün.

### Sırada ne var

Makine çalışıyor ama dilin kuralını bilmiyor: `kedi` geçen bir cümlede `uyudu`ya 0,061, `havladı`ya 0,155 veriyor. 2\. makaledeki döngü, yani tahmin et, kaybı ölç, gradyanı al, parametreleri oynat, bu sayıları değiştirebilir. Ondan önce metni token'lara bölen parçayı da hazır almayıp kendimiz kuracağız. Soru şu: 364 parametre, dört cümlelik bir dilin kuralını öğrenmeye yeter mi, ve öğrendiğini nereden bileceğiz?

## Kaynakça

- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020 (arXiv:2005.14165). [Bağlantı](https://arxiv.org/abs/2005.14165)
- Radford, A., Narasimhan, K., Salimans, T. & Sutskever, I. (2018). *Improving Language Understanding by Generative Pre-Training*. OpenAI teknik raporu (hakemli değildir). [Bağlantı](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł. & Polosukhin, I. (2017). *Attention Is All You Need*. NeurIPS 2017 (arXiv:1706.03762). [Bağlantı](https://arxiv.org/abs/1706.03762)
- Ba, J. L., Kiros, J. R. & Hinton, G. E. (2016). *Layer Normalization*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/1607.06450)
- Xiong, R., Yang, Y., He, D., Zheng, K., Zheng, S., Xing, C., Zhang, H., Lan, Y., Wang, L. & Liu, T.-Y. (2020). *On Layer Normalization in the Transformer Architecture*. ICML 2020, PMLR 119, s. 10524–10533. [Bağlantı](https://proceedings.mlr.press/v119/xiong20b.html)
- OpenAI (2019). *GPT-2 Model Card*. [Bağlantı](https://github.com/openai/gpt-2/blob/master/model_card.md)
- Press, O. & Wolf, L. (2017). *Using the Output Embedding to Improve Language Models*. EACL 2017, s. 157–163. [Bağlantı](https://aclanthology.org/E17-2025/)
- Karpathy, A. (2019). *A Recipe for Training Neural Networks*. Kişisel blog yazısı (hakemli değildir). [Bağlantı](https://karpathy.github.io/2019/04/25/recipe/)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
