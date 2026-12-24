---
article_id: "article_028a7a74-55f7-40c6-b0e7-cbcbcf969c7d"
slug: "fatura-numarasi-sunucuyu-ikiye-katlamak-neyi-degistirir"
source_hash: sha256:d45c313bbd06484795011b975dce984a0afc8aaf0c5054479e96d7d769cd7470
approved_at: 2026-12-24
explains: ["sıralı bölüm", "kilit tutma süresi", "performans aracı olarak iş kuralı"]
relies_on: ["pay"]
---

Bütün işlerin tek tek geçmek zorunda olduğu bir adım varsa sistemin en yüksek hızını o adımın süresi belirler; sunucu eklemek seni o hıza yaklaştırabilir, ötesine geçirmez.

Bir fatura servisi düşün. Numaralar tek seride ve boşluksuz ilerleyeceği için son numara veritabanında tek bir satırda duruyor. Her fatura kendi transaction'ında o satırı artırıyor, kalan işini yapıp commit ediyor; satırın kilidi 8 ms tutuluyor, dışında kayda değer iş yok. Dört sunucu sekizer fatura taşıyor, önlerindeki kuyruk hiç boşalmıyor. Dört sunucu daha alırsan saniyede kaç fatura kesersin? 8 ms kısa bir süre, sunucular da ayrı makineler; iki katı makul görünüyor.

Dört sunucuyla da sekiz sunucuyla da saniyede en çok 125 fatura kesersin. İkinci fatura birincinin commit'ini beklemek zorundadır, çünkü birinci geri alınırsa sayaç eski değerine döner ve erkenden alınmış sonraki numara arada boşluk bırakırdı. Faturalar arka arkaya dizilir, bir saniyeye 1.000 / 8 = 125 tane sığar. Aynı anda yalnız birinin yürütebildiği bu parçaya sıralı bölüm, kilidin alındığı andan bırakıldığı ana kadar geçen süreye kilit tutma süresi denir. Yeni sunucular içerideki faturaları 32'den 64'e çıkarır, onlar da kilidin önünde bekler: bir faturanın süresi 32 × 8 = 256 ms'den 64 × 8 = 512 ms'ye uzar. SQL Server'da kilidi yapay bir işle 9 ms'ye yakın tutup denedik: aynı anda bir fatura keserken de on altı fatura keserken de saniyede 110 fatura bitti.

Aynı öneri başka bir serviste işe yarar. Her fatura numarayı almadan önce 56 ms bilgi toplasın, her sunucu aynı anda tek fatura kessin. Bir fatura 64 ms sürer, dört sunucu saniyede en çok 62,5 fatura keser ve kilit zamanın yarısında boş durur. Sekiz sunucu o boşluğu doldurup hızı en çok 125'e çıkarır, on altı sunucu da 125'i geçemez. Sıralı bölümün payı 1/8; sunucular kilit dışındaki işi ne kadar paylaşırsa paylaşsın geriye 8 ms kalır ve hız tek sunucunun 64 / 8 = 8 katını aşamaz. Kendi sisteminde o satırdan saniyede geçen işi tutma süresiyle çarp: 1.000 ms'ye dayanmışsa kilit hiç boş kalmıyordur, buradaki dört sunucu gibi 500 ms'deyse eklenecek işe yer vardır.

Kilit doluysa önce tutma süresini kısaltırsın. SQL Server değiştirdiği satırın kilidini transaction bitene dek bırakmaz, bu yüzden sayacı artırdıktan sonra yapılan her iş, commit de içinde, bu süreye girer. Numaraya bakmayan işler sayacın önüne alınıp süre 2 ms'ye inerse saniyede 500 fatura kesilebilir. Sayaçtan sonraki hesapları dolu bir sunucu yapıyorsa fatura, kilidi elinde tutarken işlemci sırası bekler; o zaman sunucu eklemek de süreyi kısaltır.

Bu da yetmezse kuralı yazana gidersin. Hızlanmak için kodu değil kuralı değiştirmeye performans aracı olarak iş kuralı diyelim: kural biraz gevşerse sınır yükselir. Her şube kendi serisini kullanabiliyorsa sekiz seri, faturalar eşit dağıldığında saniyede 1.000'e izin verir. Faturaların yarısı tek şubedeyse sınır 250'dir, çünkü o şubenin satırı 125'te kalır ve bu, toplamın yarısıdır. Numara biraz gecikebiliyorsa tek bir görev bekleyenleri toplu numaralar, yani kilidi bir kez alıp birçok faturaya birden numara verir. Boşluk kabul ediliyorsa SQL Server'ın dizi nesnesi numarayı transaction'ın dışında üretir, kimse sıraya girmez; geri alınan faturanın numarası yanar.

Yine de önce kaç fatura gerektiğini hesapla. Günde 100.000 fatura kesiyorsan ve en yoğun an ortalamanın yirmi katıysa saniyede 23 fatura gerekir, 125'lik sayaca dokunma. Günde 500.000 faturada bu 116'ya çıkar; kilit 8 yerine 9 ms tutulursa sınır 111'e iner ve yetişemezsin.
