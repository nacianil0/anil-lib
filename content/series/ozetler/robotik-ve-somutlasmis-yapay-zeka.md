---
article_id: "article_2a73f0c5-9b41-4e8e-b6d2-5c1e4a8f7d20"
slug: "robotik-ve-somutlasmis-yapay-zeka"
source_hash: sha256:b5557a76f2352702f863be7d3821d0109ced55d103185b38e76084cee1487a9b
approved_at: 2026-12-24
explains: ["görme-dil-eylem modeli"]
relies_on: ["model", "dil modeli", "token", "ön eğitim"]
---

İnternetteki metin ve görüntüyle eğitilmiş bir model, bir robotu sürerken neye uzanacağını bilir, elini nasıl oynatacağını bilmez. Birincisi yazılarda ve fotoğraflarda zaten vardı, ikincisini kimse yazmamıştı.

Model kolu şöyle sürer: kamera görüntüsünü ve yönergeyi okur, birkaç sayı yazar. Sayılar kolun ucunun ne kadar kayıp döneceğini, tutucunun ne kadar açılacağını söyler. Bunları motor kuvvetine ayrı bir denetleyici çevirir. Sayılar belli basamaklara yuvarlanıp token olarak yazılabildiği için, görüntüyü ve cümleyi okuyan bir dil modeli eylem yazmaya da alıştırılabilir. Ortaya çıkana **görme-dil-eylem modeli** denir.

Böyle bir kola "kırmızı kalemi oyun kumandasına it" deniyor. O robotun kayıtlarında yalnız küçük bloklar var. Kol yine de doğru kaleme gidiyor ve itiyor; kalem yuvarlanıp masadan düşüyor. Kalemi tanıması internetten geldi, çünkü orada "kalem" sözcüğü ile kalemin görüntüsü sayısız kez yan yana geçmişti. Robot kayıtlarından öğrendiği "oraya git, it" bu hazır eşleşmeye bağlandı. İtilen kalemin yuvarlanacağını ise ne internetten ne bloklardan öğrenebilmişti.

Tanıma tarafı, görülmemiş nesne ve ortamlarda ölçüldü. Hazır bir görüntü-dil modelinden başlayan ve internet verisini görmeyi sürdüren sürüm yönergelerin yüzde 62'sini tamamladı. Böyle başlamayan model yüzde 32'de kaldı, ama çok daha küçüktü; farkın tamamı internete yazılamaz. Hareket tarafında sayı yok, yalnız gözlem var: model, kayıtlarda bulunmayan bir harekette, örneğin bezle silmede kötü iş çıkardı.

İnternetteki havlu katlama videolarında da hareketin görüntüsü var, komutu yok: elin kaç santim kaydığı, hangi açıyla döndüğü, ne kadar sıktığı yazmıyor. Programlar elin yolunu görüntüden ancak gürültülü biçimde kestirebiliyor. Metin ve fotoğraf boldur, çünkü insanlar bunları başka sebeplerle zaten üretiyordu. Hareketin güvenilir, komutlu kaydını ise çoğu kez birinin o iş için, gerçek zamanda üretmesi gerekir. Bir ekibin on yedi ay boyunca topladığı kayıt, robot başına günde yirmi kadardı.

Kaydı her seferinde bir insana ürettirmemenin iki yolu var, ikisi de eksik. Simülasyonda sanal robotun binlerce kopyası aynı anda dener, fakat sanal sürtünme ve ağırlık gerçeğini tam tutmaz. Bu değerler her denemede rastgele değiştirilirse robot tek bir ayarı ezberleyemez, gerçek dünya da alıştığı çeşitlerden biri gibi görünür. Karşılığında çok daha fazla deneme gerekir, fark da bütünüyle kapanmaz. Başka bir robotun kaydı gerçektir, ama orada kolun ucunu kaydıran sayı burada bir eklem açısı olabilir.

Fiziği iyi hesaplanan dar bir işte simülasyon yine de insan kaydının yerini tutabilir: bir yarış dronu 50 dakikalık simülasyon eğitimi ve yaklaşık 50 saniyelik gerçek uçuşun ardından insan şampiyonlara karşı 25 yarışın 15'ini kazandı. 32 ile 62 arasındaki fark ise bir ekibin mutfak robotunda, çoğu tutup taşıma olan işlerde ölçüldü; yürüyen bir robottan aynı kazancı beklemeye yetmez.
