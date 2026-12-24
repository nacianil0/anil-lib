---
article_id: "article_2291c9e3-0e58-48b8-9d9b-3fc3d205d854"
slug: "sekiz-sunucudan-otuz-ikiye"
source_hash: sha256:f4a4b13e05d1171967d3d519b03427d9fc7b4ca7b31beb8dacda35a9f8c72148
approved_at: 2026-12-24
explains: ["çekişme", "eşgüdüm bedeli", "tepe noktası"]
relies_on: ["sıralı bölüm"]
---

Sunucular ortak bir kilidin içinde birbirinden tek tek onay bekliyorsa, belli bir sayıdan sonra eklediğin sunucu servisi yavaşlatır, çünkü beklettiği onaylar getirdiği işten fazla zaman alır.

Bir stok servisinde bütün adetler her sunucunun kendi belleğinde duruyor. Yüz istekten biri satış. Satışı alan sunucu tek kilidi alıyor, 5 ms'de kaydını yazıyor, yeni adedi ötekilere sırayla bildiriyor, sunucu başına 0,5 ms onay bekliyor ve kilidi öyle bırakıyor. Yük aracı her turda her sunucuya 100 istek veriyor, herkes bitirince yeni tura geçiyor. Bir, iki, dört ve sekiz sunucu saniyede 1.000, 1.887, 3.306 ve 4.908 istek işlemiş. Otuz iki sunucu kaç istek işler?

4.261, sekiz sunucudan %13 az. Tek sunucu 100 isteği 100 ms'de bitirdiğine göre 95 ms'lik iş kilidin dışında ve onu herkes aynı anda yapıyor. Sonra kilide tek tek giriliyor. Otuz iki kayıt 160 ms sürüyor; sıra beklemenin bu bedeline çekişme denir ve tek başına kalsa eğriyi yalnız düzleştirirdi. Her satış öteki 31 sunucudan onay beklediği için onaylar 496 ms tutuyor. Herkesin elindeki bilgiyi aynı tutmanın bu bedeli, eşgüdüm bedeli, sunucu dört katına çıkarken yaklaşık 18 katına çıkıyor. Tur toplam 751 ms sürüyor, içinde 3.200 istek bitiyor.

Eklenen sunucunun en kötü ihtimalle boşa gideceğini düşünmek, kilidin süresi sabitken doğrudur. Fatura numarası veren serviste numaranın kilidi kaç sunucu olursa olsun aynı süre tutuluyordu. Burada bir satış kilidi sekiz sunucuda 8,5 ms, otuz ikide 20,5 ms tutuyor.

İş hacminin en yüksek olduğu sunucu sayısına tepe noktası denir. N sunucuda her yüz isteğe 95 / N ms kilit dışı iş ve aşağı yukarı 0,5 × N ms onay düşer; biri azalırken öteki artar, toplamları eşitlendikleri yerde en küçüktür. Bu yük aracında orası √(95 / 0,5), yani 14 sunucu dolayıdır ve servis 5.469'a ulaşır. Kaydın 5 ms'si her sayıda aynı kaldığı için yeri değiştirmez. Gerçek müşterilerin satışları dağınık gelir ve kilide birlikte yığılmaz; o zaman iş hacmi artar, tepe 12 sunucu dolayına iner, otuz iki sunucu yine sekizden az iş yapar.

Yük testinin dört sayısı bunu göstermezdi. Sıralı bölümün payını sabit sayan bir eğri de o sayıların yakınından geçiyor, ama otuz iki sunucuda 8.818'e varıyor. Karar için ortak kilidin istek başına kaç ms tutulacağını hesapla: 20,5 ms yüz isteğe bölününce 0,205 ms, saniyede en çok 4.878 istek. Bu tavan bugünkü ölçümü %10'dan fazla geçmiyorsa sunucu ekleme; %10 bizim seçtiğimiz bir pay. Geçiyorsa makine almadan ara sayıları ölç, çünkü tavanın yüksek olması oraya varılacağını göstermez.

Haberler birlikte gönderilir, onayların hepsi 0,5 ms'de dönerse kilit 5,5 ms tutulur ve otuz iki sunucu 11.800 dolayına çıkar; süreyi o zaman en yavaş onay belirler. Satış yüzde bir yerine binde birse kilit hiç değişmeden de sunucu eklemek işe yarar.
