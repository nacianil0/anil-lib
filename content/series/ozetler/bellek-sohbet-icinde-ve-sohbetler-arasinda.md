---
article_id: "article_e1f28bc3-2db7-4299-bbc9-fef3a9ee2e9a"
slug: "bellek-sohbet-icinde-ve-sohbetler-arasinda"
source_hash: sha256:5b6fc5a61ed6c7855cf07c9544a0e6878f8c477cea3ba117663498e4fcf23dc8
approved_at: 2026-12-24
explains: ["kalıcı bellek"]
relies_on: ["model", "bağlam penceresi", "anlamsal arama"]
---

Bir sohbet asistanı dünkü konuşmayı bildiğinde onu hatırlayan model değildir; modeli çalıştıran sistem söylediğini bir yere yazmış, bugünkü soruda bulmuş ve modelin okuyacağı metne geri koymuştur. Model her çağrıda yalnız önüne konan metni görür, çağrı bitince o metinden modelde iz kalmaz.

Geçmiş kısayken bütün konuşmaları her seferinde yeniden okutmak yeter. Geçmiş uzayınca bu yol iki yerden bozulur. Önce, modelin bir çağrıda görebildiği metnin, yani bağlam penceresinin bir sınırı vardır. Sonra, geçmiş oraya sığsa bile gereken cümle yığının içinde kalır: yalnız ilgili oturumları okuyunca soruların yüzde 87'sini doğru cevaplayan bir model, elli oturumluk geçmişin tamamını okuyunca yüzde 61'e düşmüş. Özetlemek yer açar, ama özetler de birikir ve özeti yazan, ileride hangi ayrıntının sorulacağını bilemez.

Bu yüzden arama işi modelden alınır. **Kalıcı bellek**, geçmişten çıkan kayıtların modelin dışında tutulduğu depodur ve üç adımla çalışır. Yazma, biten konuşmayı kayda çevirir. Getirme, yeni soru gelince ona anlamca yakın birkaç kaydı bulup pencereye koyar. Okuma, modelin bu kayıtlara bakıp cevap vermesidir. Aynı uzun geçmişte, hepsini okuyunca yüzde 29'u geçemeyen başka bir model, depodan gelen birkaç kayıtla yüzde 67'ye çıkmış.

Yanlış hatırlamanın nedeni de bu üç adımdan birinde aranır. Üç ay önce "İstanbul'da oturuyorum", dün "Ankara'ya taşındım" dedin. Bugün yeni bir sohbette "yakınımda bir dişçi bul" diyorsun ve asistan İstanbul'dan birini öneriyor. Belki taşındığın hiç yazılmadı; o zaman aramayı iyileştirmek bir şey değiştirmez. Belki yazıldı, ama aramada yalnız eski adres geldi; taşınma notu dişçi sorusuna daha uzak kaldı. Model eksik kaydı göremez, önündekiyle cevap verir. Belki de iki kayıt birlikte geldi ve model eskisini kullandı. Bu sonuncusu nadir değil: iyi kurulmuş bir düzende bile hataların yaklaşık yarısı, doğru kayıt modelin önündeyken yapılıyor.

Eski adres kaydı aslında yanlış değildir, geçmiş için hâlâ doğrudur; "iki ay önce nerede oturuyordum" sorusu onu ister. Soruya yakınlık, bugün hangisinin geçerli olduğunu söylemez. İki kayıttan hangisinin yeni olduğunu tarihleri söyler, bu yüzden kayıtlar modele tarihleriyle verilir. Yalnız eski kayıt geldiyse hata da görünmez: model kayıtta yazanı doğru aktarmıştır, cevabı o kayıtla karşılaştıran biri çelişki bulamaz.

Depo, cevabın birkaç kayıtta durduğu uzun geçmişler içindir. Geçmiş pencereye rahatça sığıyorsa seçmek yalnız yanlış seçme ihtimali ekler. Üç ile altı oturumluk geçmişlerde her şeyi okuyan model yüzde 92, aynı modelle çalışan ama kendi tuttuğu notlara bakan ürün yüzde 58 almış. Bir yılın konuşmalarından genel bir eğilim çıkarmak gibi, geçmişin bütününü isteyen işlerde de soruya en çok benzeyen birkaç kayıt yetmez.
