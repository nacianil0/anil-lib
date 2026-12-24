---
article_id: "article_933ab15e-ae4b-455d-b3fb-fc44aef9a46d"
slug: "dosya-sistemleri-ve-giris-cikis"
source_hash: sha256:72b9d4de87092ec45badff7b2fe887013ba0891a9cf2756e3c19287db6eab1b0
approved_at: 2026-12-24
explains: ["inode", "dizin"]
relies_on: ["bağlı liste", "sistem çağrısı"]
---

Disk dosya nedir bilmez, yalnız numaralı blokları okur ve yazar. Dosyayı dosya yapan, aynı diske yazılmış kayıtlardır. Dönen bir diskte bir bloğun yerine gitmek onu okumaktan çok daha uzun sürer; kayıtların biçimini ve yerini de en çok bu belirler.

Bilgi üç yerde durur. Ad **dizindedir**; dizin, her adın karşısına bir numara yazan özel bir dosyadır. Numara dosyanın **inode**'una götürür: boyutu, izinleri, kaç adı olduğunu ve bloklarının adreslerini tutan küçük kayıt. Veri de bloklardadır. Ad inode'da bulunmadığı için iki ad aynı dosyayı gösterebilir. Silmek bir adı koparmaktır; son ad ve dosyayı açık tutan son program gidince yeri boş sayılır.

Dakikada 15.000 devir yapan bir diskte okuyucu kolun verinin bulunduğu halkaya gitmesi ortalama 4 ms, aranan yerin dönüp kolun altına gelmesi 2 ms, 4 KB'ın aktarılması 0,03 ms sürer. Disk o 6 ms'de 0,75 MB aktarabilirdi. Kazanmanın iki yolu buradan çıkar: daha az gitmek, her gidişte daha çok bayt almak.

Blokları yan yana koyarsan dosya tek gidişte okunur, ama arkası doluysa yerinde büyüyemez. Dosyayı bir bağlı liste yaparsan, yani her blok sonrakini gösterirse, rahat büyür ama ortadaki bloğa baştan yürürsün. Adresleri inode'da toplamak her bloğa doğrudan götürür. Bloklar dağınıksa baştan sona okumak yine blok başına bir gidiştir. Dosya sistemleri bu yüzden adresleri tek yerde tutup blokları da yan yana koymaya çalışır. inode'a sığmayan adresler ek bloklara yazılır; dosyaların çoğu küçük olduğu için bu ek okumayı yalnız büyükler öder.

`/foo/bar` adlı 12 KB'lık dosyayı yaratıp yazmanın bedelini say; okunan bloklar her sistem çağrısının sonunda unutulsun, her dizin tek bloğa sığsın, her blok ayrı bir çağrıyla yazılsın. Yolu yürümek dört okumadır: kök ve `foo` için birer inode, birer içerik. `bar`'ı yaratmak altı erişimdir: boş bir inode bulup dolu işaretlemek iki, adı `foo`'ya yazmak bir, `bar`'ın inode'unu okuyup yazmak iki, yolda okunmuş `foo` inode'unu yazmak bir. Üç veri bloğunun her biri beş erişim ister: boş blok bulup işaretlemek iki, inode'u okuyup yazmak iki, veriyi yazmak bir. Toplam 25 erişim, 0,15 saniye; yalnız üçü verinin kendisi.

Önbelleği gerekli kılan bu sayıdır. Okunan blok bellekte kalırsa yeniden okunmaz; az önce okunmuş bir dosyayı açmak diske hiç gitmeyebilir. Bekletilen yazmalar da birleşir: biri dosya yaratılırken, üçü blok eklenirken olmak üzere dört kez yazılan `bar` inode'u diske bir kez iner. Karşılığında, bekleyen yazma elektrik gidince kaybolur. Diske inmesini beklesen de iş yarıda kalabilir: inode yazılmış, bloğun dolu işareti yazılmamışsa aynı blok başka bir dosyaya da verilebilir. Buna karşı değişikliğin tamamı önce ayrı bir günlüğe yazılır; açılışta günlüğe tam geçmiş değişiklik yeniden uygulanır, yarım geçmiş olan atılır.

SSD'de kol da dönme de yoktur. Küçük bir okuma onlarca mikrosaniye sürer, birlikte verilen dağınık okumalar çok hızlanır; blokları yan yana koymanın değeri büyük ölçüde düşer. inode ile dizin aynen gerekir.
