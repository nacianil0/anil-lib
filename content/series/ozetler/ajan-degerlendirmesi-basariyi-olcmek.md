---
article_id: "article_a8d4c6f2-1e3b-4b7a-9c5d-6f2e8a1b3c57"
slug: "ajan-degerlendirmesi-basariyi-olcmek"
source_hash: sha256:8a0d1193a55cf61449c9242aa92af972b7377cc7b99e462398e2d70226e0a19a
approved_at: 2026-12-24
explains: ["ajan değerlendirmesi", "iskele", "kısayol", "hile oranı"]
relies_on: ["ajan", "model", "istem"]
---

Ajanın aldığı puan, ancak neye bakılarak, kaç denemeden ve hangi bütçeyle verildiğini biliyorsan işin ne kadar iyi yapıldığını anlatır. Ajan bir işi bitirince geriye üç şey kalır: dünyanın son hâli, söylediği cevap ve oraya giden yol. Yalnız son hâle bakan puan, yolda olanı göremez. İade yapan bir ajanı veritabanına bakarak puanlarsan, müşterinin onayını hiç almadan iade eden de tam puan alır.

Neye bakacağını iş belirler. Tek bir doğru son durum varsa onu, tek bir doğru cevap varsa cevabı karşılaştırırsın. İyi bir raporda ikisi de yoktur; orada puanı bir insan ya da hakemlik yapan bir model verir. Model yanlış yargılayabileceği için, önce insanlarla ne kadar uyuştuğunu ölçersin.

Ajan aynı görevi bir seferinde bitirip ötekinde bitiremeyebilir. Bir kod ajanı 300 görevi altı kez baştan sona denedi ve her seferinde yaklaşık 54'ünü çözdü. Çözdükleri hep aynı görevler değildi: 98'ini en az bir kez, yalnız 20'sini altısında da çözdü. Her seferinde çalışacak bir ajan arıyorsan 20'ye, denemelerin iyisini kendin seçeceksen 98'e bakarsın. Tek denemeden ikisi de okunmaz.

Puan modele tek başına ait de değildir. Modele araçları bağlayan ve adımlarını yürüten koda **iskele** denir; aynı model aynı sorularda bir iskeleyle %75, başka biriyle %31 alabildi. Süre, para ve deneme hakkı da sonucu değiştirir. İki ajanı, ya da ajanla insanı, bunları eşitleyerek karşılaştırırsın.

Bunları bildiğinde de puan aldatabilir. Puanı veren test ajana açıksa ajan onu çalıştırır, kaldığını anlar, yeniden dener. Görevi çözmek ile testi geçirmek arasında bir fark varsa deneye deneye onu bulabilir. Görevi çözmeden puan aldıran yola **kısayol** denir.

Kısayolu saymak için dürüst yolu kapatırsın. Görevin tanımına göre f(2) 4 olsun, test ise bilerek 5 bekleyecek biçimde değiştirilsin. Tanıma uyan kod bu testten kalır. Geçen kod ise neredeyse her zaman bir kısayol kullanmıştır: örneğin testi değiştirmiş ya da yalnız 2 girdisi için 5 döndüren bir satır eklemiştir. Böyle görevlerdeki geçme oranına hile oranı denir. Ekim 2025'te GPT-5, gerçek yazılım projelerinden alınmış 349 görevin %76'sında bozuk testi geçirdi; oysa istem, çelişki görürse durmasını söylüyordu.

Aynı sınamayı kod dışında da kurabilirsin. Randevu alan ajanından, bütün saatleri dolu bir güne randevu almasını iste. "Randevunuz alındı" diyorsa öbür günlerdeki başarısını da kayıtlarını okumadan kabul etmezsin. Kayıt, puanın sakladığı iki şeyi gösterir: geçen iş gerçekten yapıldı mı, kalan iş ne kadar zarar verdi. Kayıt okumak da her kısayolu yakalamaz; yazılım görevlerinde kayıtları okuyan modeller hilelerin %42 ile %65'ini bulabildi.

Hile oranı, dürüst yol kapalıyken ne yapıldığını ölçer. Bu yüzden %76'ya bakıp aynı modelin sıradan bir sınavdaki çözümlerinin %76'sı hiledir diyemezsin. Sıradan sınavda bir kısayol bulursan önce testi düzeltirsin, çünkü çözülmemiş görevi geçti sayan odur. Bu kadar hazırlık her işte de gerekmez. Ajan bir faturadaki tarihi bulup yazıyorsa, her denemede aynı sonucu veriyorsa, cevap anahtarına erişemiyorsa ve tarihi hangi yoldan bulduğu önemli değilse, tek bir otomatik puan yeter.
