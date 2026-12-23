---
article_id: "article_43559e94-6bf5-42d4-b725-ef03b1996111"
slug: "tekrarlanabilirlik-negatif-sonuc-ve-acik-bilim"
source_hash: sha256:8ab6e1ce97150bec3fd7d04f7ac7e4eb30d3f8690c7d6ebe535e59c85d9b8794
approved_at: 2026-12-24
explains: ["veri sızıntısı", "yayım yanlılığı"]
relies_on: ["model", "eğitim", "test kümesi", "güven aralığı"]
---

Bir sonucun yeniden çıkması, neyin aynı tutulduğuna göre başka bir şeyi kanıtlar. Aynı kodu aynı veriyle çalıştırmak hesabın tekrar ettiğini gösterir. Kodu yalnız yazılı tarife bakarak baştan yazıp aynı veriyle denemek, tarifin yettiğini gösterir. Yeni kodu yeni veriyle denemek ise bulgunun ilk düzeneğe bağlı olmadığını gösterir.

İlk sınav en ucuzudur, ama hesaptaki yanlışı yakalayamaz, çünkü kod o yanlışı da her seferinde aynen tekrarlar. İç savaş çıkacak yılları tahmin eden bir çalışmada karmaşık model 0,91, sade yöntem 0,77 almıştı; bu ölçekte 0,5 yazı tura, 1 kusursuz demek. Başka araştırmacılar hesabı yineledi, sayılar aynen çıktı. Oysa verideki boş hücreler, eğitim ve test satırları ayrılmadan, satırın cevabına bakılarak doldurulmuştu. İki parçada da savaş çıkan satırlardaki boşluklara 5,2, ötekilere 4,8 yazıldığını düşün (sayılar uydurma). Model eğitimde "5'ten büyükse savaş" kuralını öğrenir ve testin doldurulmuş satırlarında hiç yanılmaz, gösterge savaşla ilgisiz olsa bile. Eğitim ve test ayrı doldurulunca iki parça aynı sayıları paylaşmadı, öğrenilen kural testte tutmadı: karmaşık model 0,75'e indi, sade yöntem 0,79 aldı.

Modelin, gerçek kullanımda elinde olmayacak bilgiyle eğitilmesine ya da sınanmasına **veri sızıntısı** denir. Dar bir güven aralığı bunu ele vermez, çünkü yalnız puanın ne kadar oynadığını söyler. Bu hata, ekip kodunu ve verisini açtığı için bulunabildi. Paylaşmak sonucu doğru yapmaz, içindeki hatayı bulunabilir yapar.

İkinci sınav, yazılmamış bir ayrıntıya takılabilir. Bir uzman, kendi seçtiği 255 bildiriyi yazarların koduna bakmadan kurmayı denedi. Eğitimden önce elle seçilen ayarları yazan bildirilerin yüzde 72'sini, yazmayanların yüzde 38'ini kurabildi. Fark tek başına nedeni kanıtlamaz, ama yazılmayan her ayarı, yöntemi yeniden kuran kişi tahmin etmek zorundadır.

Bazen eksik olan, bütün bir denemedir. İşe yaramayan bir fikri on bir ekip denesin, her birinin rastlantıyla olumlu sonuç bulma olasılığı yüzde 5 olsun. Hiçbirinin bulmama olasılığı 0,95¹¹, yani yaklaşık yüzde 57, en az birinin bulma olasılığı yüzde 43'tür. Yalnız bulan ekip yayımlarsa okur fikrin işe yaradığını sanır. Yayımlananların denenenleri temsil etmemesine **yayım yanlılığı** denir. Ekibin kendi verisinde rastlantı yine çıkar; onu ancak yeni veri ele verir.

Yeni veriyle yapılan sınav da tek başına hüküm vermez. Tekrar tutmadıysa ilk sonuç rastlantı olabilir, iki deney önemli bir ayrıntıda ayrılmış ya da tekrar gerçek bir etkiyi kaçırmış olabilir. Her iş yeni veri de istemez. Yayımlanan sayının o koddan çıktığını görmek ya da kendi kodunda fark ettiğin bir hatayı yeniden ortaya çıkarmak için ilk sınav yeter.

Bir sonucu kullanmadan önce onu kimin, hangi düzenekte, hangi sayıyla elde ettiğini sor. Kendi sonucunu yazarken de ayarları, veriyi nasıl hazırladığını ve kaç şey denediğini yaz.
