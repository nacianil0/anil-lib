---
article_id: "article_b16b4d33-25fb-4f40-a5b9-8f86caa89da5"
slug: "ajan-mimarileri"
source_hash: sha256:8f380fd006f1e639259e74fe66456a7caf81ed7c1d0197266d05773b33783f7d
approved_at: 2026-12-24
explains: ["gerektiğinde ayrıştırma", "hata döngüsü"]
relies_on: ["dil modeli", "ajan", "istem"]
---

Ajan, sıradaki eylemini her turda yeniden seçen bir dil modelidir ve bu seçimi iyileştirmek için eklenen her düzen belli bir koşula yaslanır; koşul yoksa düzen boşa, bazen de zarara çalışır. En yalın hâlinde model o ana kadar olana bakar ve yalnız bir sonraki eylemi yazar. Öbür uçta işi baştan adımlara böler, sonra o listeyi izler.

Bir oyunda tahta kılıç yapacaksın. Tarif baştan bellidir: önce tahta, sonra çubuk, sonra kılıç. Planı hiçbir şeye dokunmadan doğru yazabilirsin ve liste seni, tarifin neresinde olduğunu her turda yeniden çıkarmaktan kurtarır. İnternetten ayakkabı alırken ise hangi ürünlerin çıkacağını aramadan bilemezsin. Baştan yazılan plan, henüz görmediğin bir liste hakkında karar verir. Bir ölçümde plan yazan ajan böyle tariflerin %27'sini, her adımda karar veren %19'unu çözdü; alışverişte sıra döndü, 17'ye karşı 32. Plan, gereken bilgi eylemden önce görünüyorsa kazandırır.

Hangisi olduğunu baştan bilmiyorsan işi olduğu gibi dener, başaramayınca parçalara bölersin; parça da zor gelirse onu da bölersin. Buna **gerektiğinde ayrıştırma** denir ve aynı ölçümde iki işte de öne geçti. Ama bölmenin başlaması için birinin "başaramadın" hükmünü vermesi gerekir. Hükmü modelin kendisi veriyorsa ve yanlış ayakkabıyı doğru sanıyorsa iş bölünmeden kalır.

Başarısızlıktan ders çıkarmak da bu hükme dayanır. Model biten denemenin kaydını okur, neyin ters gittiğini birkaç cümleyle yazar ve bu not bir sonraki denemede istemin başına girer. Kod yazan bir ajanda hükmü, modelin kendi yazdığı testler veriyordu. Düzen, ikisi de %80,1'den başlayan iki soru kümesinin birinde 91,0'a çıktı, öbüründe 77,1'e düştü. Olası neden, ikincide testlerin "kaldı" dediği kodların çoğunun aslında çalışmasıdır: sağlam kodu düzeltmeye kalkan ajan onu bozabilir. Bu yüzden ders yazdırmadan önce hükmü vereni sınarsın.

Ajan birkaç yolu deneyip kötü gidenden geri de dönebilir; her yolun sonucunu, sıradakini seçerken kullanır. Bunun için modelin okuduğu metni geri sarmak yetmez, dünya da geri dönebilmelidir. Ürün aramak iz bırakmaz, ama satın alınan ayakkabının parası ödenmiştir, gönderilen e-posta geri gelmez. Böyle eylemlerde yollar ancak gerçeğin bir kopyasında denenir, gerçekte yalnız seçilen yol uygulanır.

Hangi düzen seçilirse seçilsin ajan takılıp kalabilir: aynı eylemi yapar, aynı cevabı alır, yeniden dener. Bu **hata döngüsünde** eksik olan yeni bilgidir. Tekrarları sayan bir sınır ajanı yalnız durdurur. İlerleten, dışarıdan gelen bir gözlemdir: çalıştırılan testin çıktısı ya da gerçekten açılıp bakılan sayfa.

Model bir işi ilk denemede zaten çözüyorsa bu düzenlerin kazandıracağı bir şey kalmaz; baştan yazılan plan, denenen ek yollar ve yazdırılan testler yine çağrı harcar. Çoğu ilk denemede çözülen kısa kod sorularında geri dönmeli arama, testi geçene kadar yeniden sormaktan elli kat pahalıya geldi ve onu geçemedi. Buradaki sayılar da 2022–2024 modellerinden; yeni bir modelde yalın döngüyle başlar, eklediğin her parçanın kazancını yeniden ölçersin.
