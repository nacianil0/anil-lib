---
article_id: "article_fe85b2e3-b957-4b0f-9e9e-86e6d71a6fe1"
slug: "kendi-egitim-kosun-tokenizer-veri-ve-dongu"
source_hash: sha256:15490de2dec7ee96b89105957dabbd73026352e6a226304d2c2d1c3f2773249f
approved_at: 2026-12-24
explains: ["kaybın alt sınırı", "basit tahminci"]
relies_on: ["model", "eğitim", "kayıp", "dil modeli", "entropi"]
---

Eğitim sırasında kaybın düşmeyi bırakması, modelin işi bitirdiğini göstermez; yolda takılmış bir modelin eğrisi de aynı biçimde düzleşir. İkisini ayırmak için düzleşen sayının yanına, eğitimden önce hesaplanmış iki sayı koyarsın: kaybın inebileceği en düşük yer ve basit bir tahmincinin kaybı.

Dört cümlelik bir dil düşün: "başla kedi bugün uyudu", "başla kedi dün uyudu", "başla köpek bugün havladı", "başla köpek dün havladı". Küçük bir dil modeli her kelimeden sonra geleni tahmin ediyor. Kaybı, doğru kelimeye verdiği olasılığın eksi logaritması (−ln p): olasılık küçüldükçe büyüyor.

**Kaybın alt sınırı** dilin kendisinden çıkar. "Başla"dan sonra cümlelerin yarısında kedi, yarısında köpek geliyor; özneden sonra da yarı yarıya bugün ve dün. Bu iki yerde yapılabilecek en iyi tahmin olasılığı ikiye bölmektir; kaybı −ln 0,5 = 0,693'tür. Fiili ise özne belirler, orada kayıp sıfıra inebilir. Üçünün ortalaması 0,462 eder: dilin entropisi, yani hiçbir modelin gideremeyeceği belirsizlik. Dört cümleyi ezberlemek de bunun altına indirmez, çünkü aynı başlangıcın verinin içinde iki ayrı devamı var. Birine fazla olasılık veren model, kazandığından çoğunu öbüründe kaybeder.

İkinci sayı, yalnız bir önceki kelimeye bakan bir tablodan gelir. Fiilden önceki kelime zarftır ve zarf öznenin kim olduğunu ele vermez. Tablo fiilde de yazı tura atar, ortalama kaybı 0,693'te kalır. Artık elinde bir cetvel var. 0,693 dolayında duran model kuralı bilmiyor; 0,462'ye inen, özneyi iki adım geriden taşımayı öğrenmiş.

Modelin ağırlıkları, yani eğitimin ayarladığı sayılar, rastgele değerlerden yola çıkar. Aynı modeli yalnız bu başlangıcı değiştirerek beş kez eğitince üçü 0,463'e indi, ikisi 0,695'te kaldı. Çünkü kural iki parçalı: model hem özneyi fiilin tahmin edildiği yere taşımalı hem de iki fiili temsil eden sayıları birbirinden uzaklaştırmalı. Fiiller içeride aynı görünüyorsa taşınan özne aralarında seçim yaptıramaz; özne taşınmamışsa fiillerin farkı işe yaramaz. İkisi de zayıfken birini biraz güçlendirmek kaybı neredeyse değiştirmez; model düz bir zemindedir ve eğim ona çok az yol gösterir. Kimi başlangıç bu düzlüğün kenarına düşer, kimi ortasına. Takılan iki başlangıç, eğitim iki katına uzatılınca alt sınıra indi.

Bu yüzden tek koşu bir sonuç sayılmaz. Ortalama da her zaman yardım etmez: beş kaybın ortalaması 0,556, ama hiçbir koşu orada durmadı. Sonuçlar iki yerde toplanıyorsa kaç koşunun nerede bittiğini sayarsın. Oran çıkarmaya ise beş koşu yetmez: burada yüzde 40'ı takıldı, bin ayrı başlangıçla eğitilince yüzde 8'i.

Aynı cetveli yağmur tahmininde de kurabilirsin. Basit tahminci yalnız bugüne baksın: geçmişte yağmurlu günlerin ertesinde yüzde kaç yağdıysa, bugün yağmurluyken yarın için o olasılığı söylesin. Modelin eğrisi onun kaybının yanında düzleştiyse, bugüne bakmaktan daha işe yarar bir şey öğrendiğini söyleyemezsin.

Gerçek metinde cetvelin alt ucu eksiktir, çünkü dilin gerçek olasılıklarını kimse bilmez. Eğitim kaybı da yanıltır: uzun bağlamların çoğu veride bir kez geçer ve tek devamı vardır. Model o devamı ezberleyip eğitim kaybını dilin belirsizliğinin bile altına indirebilir. Orada düşük kaybın öğrenmeyi gösterip göstermediği ancak modelin görmediği metinde anlaşılır.
