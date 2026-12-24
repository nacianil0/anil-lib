---
article_id: "article_8f8aabe8-a41a-4f75-b02f-62c8ae0ebf0c"
slug: "diziler-bagli-listeler-yigin-ve-kuyruk"
source_hash: sha256:bb087f2ff9c9e1bc6a79d62411c1119f7f343df6d5771379fc1a7657e8806ff5
approved_at: 2026-12-24
explains: ["dizi", "bağlı liste", "amortize maliyet", "yığın", "kuyruk"]
relies_on: []
---

Bir veri yapısında hangi işlemin ucuz olacağını, elemanların bellekte nasıl durduğu belirler. Bu yüzden yapı seçimi, hangi işlemi sık yapacağını sormakla başlar.

Bir yazıcıda bekleyen işleri düşün. Dizide işler eşit boyda hücrelerde yan yana durur. İşleri 0'dan numaralarsan i numaralı işi aramazsın; başlangıç adresine i hücre boyu ekleyince adresi çıkar ve bu hesap bin işte de aynı sürer. Bedeli de aynı düzendedir: baştaki iş alınınca kalanların hepsi birer hücre öne kaymalıdır, yoksa hesap yanlış yeri gösterir.

**Bağlı listede** her iş kendi düğümünde durur ve düğüm sıradakinin adresini taşır. İşler bellekte dağınık olabildiği için araya girmek kimseyi kaydırmaz, birkaç adres değişir. Ama adresi hesaplayacak bir düzen de kalmaz; yedi yüzüncü işe baştan yürürsün.

Dizinin boyu sabittir. Dolunca daha büyük bir yer ayırıp bütün işleri oraya kopyalarsın. Her dolduğunda bir hücre büyütürsen, boş diziye bin iş eklemek 499.500 kopya ister. Yeri her seferinde ikiye katlarsan 1 + 2 + 4 + … + 512 = 1.023 kopya yeter. Çünkü her kopya öncekinin iki katıdır, ama iki kopya arasına sığan ucuz ekleme sayısı da iki katına çıkar; eklenen iş başına düşen pay büyümez. İkiye katlamak şart değildir, eklenen yer o anki boyla orantılı olsun yeter. Her seferinde yüz hücre eklersen kopyalar büyür, ama aralarına hep yüz ucuz ekleme girer.

Boş bir yapıdan başla ve toplam maliyeti işlem sayısına böl. İşlem başına düşen payın hiç aşmadığı sınır **amortize maliyettir**. Burada olasılık yoktur; işlemler en kötü sırayla gelse de sınır tutar. Küçültürken de aynı denge gerekir. Yarı yarıya boşaldığı anda küçültürsen, sınırda bir ekleyip bir silen kullanıcı her adımda bütün diziyi kopyalatır. Dörtte biri dolu kalınca yarıya indirirsen iki kopyanın arasına boyla orantılı sayıda ucuz adım girer.

Yazıcı sırası ilk geleni önce verir; bu davranışın adı **kuyruktur (queue)**. En son geleni önce veren yapıya **yığın (stack)** denir. İkisi de yalnız neyin yapılabildiğini söyler, fiyatı alttaki düzen belirler. Yığın büyüyen bir dizinin sonunda çalışır, orada kaydırılacak kimse yoktur. Kuyruğu diziyle kurarken ise işleri kaydırmak yerine "sıranın başı burada" diyen numarayı ilerletirsin. Yeni işler dizinin ucuna dayanınca baştaki boşalmış hücrelere yazılır; boş hücre oldukça ekleme de alma da sabit sürer.

"Kaçıncı eleman?" sorusu sıksa diziyi, elindeki düğümün yanına girip çıkmak sıksa bağlı listeyi seçersin.

Amortize söz tek işlemi korumaz. 1.025. iş geldiğinde önce 1.024 iş kopyalanır; her eklemenin kısa sürmesi gerekiyorsa yeri baştan ayırman gerekir. Bağlı listenin ucuz silmesi de düğüm elindeyken geçerlidir, üstelik önceki düğümü de bilmen ya da iki yöne bağlı bir liste kullanman gerekir. Elinde yalnız işin adı varsa önce baştan ararsın. Sırasız işler arasında aramayı dizi de ucuzlatmaz. Diziyi sıralı tutarsan arama hızlanır, ama her yeni iş ötekileri kaydırır.
