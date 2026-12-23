---
article_id: "article_7c1b9d42-3fa6-4e07-95c8-1d8b0f6e2a34"
slug: "surekli-ogrenme-ve-kisisellestirme"
source_hash: sha256:aad3396d27ff63990b3df438b5a1415cd72480f49602ce340a5f4ac3efed1d3c
approved_at: 2026-12-24
explains: ["felaket unutması"]
relies_on: ["dil modeli"]
---

Bir dil modeli eğitildiği anda donar. Dünya değişince yeni bilgiyi ya modelin ağırlıklarına, yani eğitimin ayarladığı sayılara, ya da cevap verirken okuduğu metne, yani bağlama yazarsın. Seçimi en çok, o bilginin başka cevapları da değiştirip değiştirmediği belirler.

Ağırlıklara yazmanın düz yolu eğitmeye devam etmektir. Zorluk şu: eski becerileri de aynı ağırlıklar taşır. Yeni veriyle eğitirken modelin hatası yalnız yeni işte ölçülür; ağırlıklar ona göre kayar ve eski iş bozulur. Bunun uç hâline **felaket unutması** denir. Araya eski veriden bir pay karıştırmak, eskiyi koruyan baskıyı geri getirir. Eski ağırlıkları dondurup küçük bir ek eğitmek de zararı azaltır ama bitirmez, çünkü eski soruların cevabı da o ekten geçer. Modele yeni bir alan ya da süren bir üslup öğretiyorsan bu bedel ödenmeye değer.

Değişen tek bir olguysa yalnız onu düzeltmek çekici görünür. Modelin tanıdığı Ayşe yeniden evlenmiş, eşi artık Ali olsun. Düzeltme, ağırlıklara Ayşe adını tanıyan küçük bir ek yapar ve bu ek, "Ayşe'nin eşi kim?" sorusunda Ali dedirtecek biçimde ayarlanır. Başka kişiler büyük ölçüde korunur. Ama ek soruyu değil adı tanır: Ayşe adı geçince, sorulan doğum yeri ya da kayınbiraderi olsa da devreye girer. Öbür sorular da böylece yalnız eş sorusuna göre ayarlanmış düzeltmeyi alır. Doğum yeri bu yüzden bozulabilir. Kayınbiraderi ise düzelmeyebilir: önce Ali'ye, oradan Ali'nin kardeşine gitmek gerekir. Ek ise yalnız eş sorulunca Ali dedirtmeye ayarlıdır, ikinci adımı kurmaz.

"Ayşe'nin eşi artık Ali" cümlesi bağlamda duruyorsa model onu kayınbiraderi sorulurken de okur ve iki adımı atabilir. Bir ölçümde yalnız tutan düzeltmeler sayıldı: değişen olguya bağlı öteki cevapların, bilgi ağırlığa yazılınca yüzde 37'si, bağlama yazılınca yüzde 73'ü doğru çıktı. Model gereken öteki bilgileri önceden biliyordu; eksik olan, iki bilginin birleşmesiydi.

Düzeltmeler üst üste binince ağırlıklar bir bedel daha öder. Her düzeltme, benzeyen başka kişilere de biraz dokunur ve bu paylar birikir. Son düzeltme tuttuğu için aşınma fark edilmez; görmek için eski düzeltmeleri ve hiç dokunmadığın olguları da sorman gerekir. Bağlamın bedeli her soruda yeniden okunmasıdır, ama oradaki yanlış bir kaydı silip değiştirmek yeter. Sık değişen, kişiye özel ya da başka cevapları etkileyen bilgi bu yüzden bağlama uyar.

Bu üstünlük, kaydın gerçekten orada olmasına bağlı. İki bilgi de bir depodan aranıp getirilecekse, "Ayşe'nin kayınbiraderi kim?" sorusu Ali'nin kardeşini söyleyen kaydı bulamayabilir, çünkü soruda Ali'nin adı geçmez. Bir ölçümde getirme, iki adımlı soruların başarısını yüzde 40'tan ancak 49'a çıkardı. Taşınacak bir sonuç yoksa üstünlük önemini de yitirir: hiçbir cevabın dayanmadığı ve bir daha değişmeyecek yanlış bir doğum yılı için, kişinin öteki bilgileri yerinde duruyorsa, ağırlıkta tek bir düzeltme de iş görür.
