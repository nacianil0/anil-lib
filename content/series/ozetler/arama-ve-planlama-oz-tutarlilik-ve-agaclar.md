---
article_id: "article_8733b936-e571-41fa-bead-9f8d1274d9eb"
slug: "arama-ve-planlama-oz-tutarlilik-ve-agaclar"
source_hash: sha256:2e9271e1b7fa43177fe54a20056118a5015421a044327459c89d90cf24942b42
approved_at: 2026-12-24
explains: ["öz-tutarlılık", "ağaç araması"]
relies_on: ["dil modeli", "örnekleme", "düşünce zinciri"]
---

Bir dil modeline aynı soruyu kırk kez sorup en sık gelen cevabı almak, modelin en olası cevabını bulur. En olası cevabın doğru olması için doğru cevap her bir yanlıştan daha sık gelmelidir. Yönteme **öz-tutarlılık** denir. Model kelimelerini çekilişle seçtiği için her seferinde başka bir düşünce zinciri, yani cevaba başka ara adımlarla giden bir metin yazar. Zincirler bir kenara bırakılır, vardıkları cevaplar sayılır.

Sayım bir cevaba giden bütün yolların olasılığını toplar. Model 18 cevabına üç ayrı yoldan 0,15, 0,15 ve 0,10 olasılıkla, 22'ye tek yoldan 0,25 olasılıkla varsın. En olası tek yol 22'ye gider, ama yüz denemenin kırk kadarı 18 der. Çok adımlı hesapta doğru yollar aynı sayıda buluşur, yanlışlar çoğu zaman farklı sayılara dağılır. Bu yüzden doğru cevap yarının altında kalsa da öne geçebilir. Bir modelde kırk zincirin oyu, ilkokul matematiğindeki başarıyı 56,5'ten 74,4'e çıkardı. Kazancın çoğu ilk on zincirde gelir, çünkü en sık cevap çoğu soruda birkaç denemede belli olur.

En sık cevap yanlışsa her yeni deneme yanlışı biraz daha kesinleştirir. Dört sayıdan 24 elde etme oyununda 1, 11, 11 ve 13 gelsin. GPT-4'ün yüz zincirinden 42'si "(13 − 11) × (11 − 1) = 24" cevabında buluştu. Oysa bu 2 × 10, yani 20 eder. Doğru cevap (13 − 11) × (11 + 1) yalnız 2 zincirdeydi. Doğru cevap bir kez bile gelmişse onu tanıyan bir denetim, burada ifadeyi hesaplayan bir program, sayımın kaçırdığını bulur.

Bu oyunda asıl kayıp baştadır: zincirlerin yaklaşık yüzde 60'ı ilk işlemle çıkmaza girer, çünkü model bir açılışı sonunu yoklamadan yazar. **Ağaç araması** hesabı ara adımlara böler. Model her adımda birkaç işlem önerir, her biri için "kalan sayılarla hedefe hâlâ varılır mı" sorusunu cevaplar ve yalnız umut veren dallar sürdürülür. Aynı oyunda 13 − 11 = 2 yazıldıktan sonra 11 + 1 = 12 denenince elde 2 ve 12 kaldı; model buna "kesin" dedi ve 24'e vardı.

Puanı yine aynı model verir. İşe yaraması, sorunun her adımda küçülmesindendir: iki sayıyla 24 çıkıp çıkmayacağını görmek, dört sayılık oyunu yargılamaktan çok daha kolaydır. İlk adımlarda model yanılıp iyi bir açılışı da "imkânsız" sayabilir. Birkaç dalı yan yana tutmak buna karşı sigortadır. Yüz oyunda sayım 9'unu çözdü, ama yüz zincirin içinde doğru cevap 49 oyunda vardı. Ağaçtan çıkan beş adaydan en az biri 74 oyunda doğruydu; bedeli yüz zincirinkinin yaklaşık 1,6 katı para ve birbirini bekleyen adımlardı.

Sayım, özet ya da mektup gibi karşılaştırılamayan cevaplarda kurulamaz; model soruyu zaten hep çözüyorsa ekleyeceği bir şey de yoktur. Ağaç ise erken bir seçimin sonucu belirlediği ve ara durumun umut verip vermediğinin anlaşıldığı yerde karşılığını verir. İlkokul matematiğinde başarıyı ancak 86'dan 90'a taşıdı. Matematik ve veritabanı sorgularında puanlayıcı yaklaşık yüzde 90 isabetli değilse ağaç, ona birkaç bitmiş cevaptan birini seçtirmekten belirgin biçimde iyi çıkmadı.
