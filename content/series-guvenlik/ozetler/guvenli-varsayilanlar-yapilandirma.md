---
article_id: "article_92b34d29-8459-4373-b248-5b8bbe14bca5"
slug: "guvenli-varsayilanlar-yapilandirma"
source_hash: sha256:0d73957e3ec109e9873bf46d27b109e88bae6267522a7da79155cc7d03ab539f
approved_at: 2026-12-24
explains: ["güvenli varsayılan", "yapılandırma kayması"]
relies_on: []
---

Bir güvenlik ayarını yazmadığında karar ortadan kalkmaz; ayar yokken ne olacağını kim yazdıysa kararı senin yerine o vermiş olur. Bu kişi bazen kullandığın çerçevenin yazarıdır, bazen kendi kodundaki koşulu yazan sensin. **Güvenli varsayılan**, ayar hiç verilmediğinde sistemin korunan tarafta kalmasıdır.

Bir ekip, sistemin gizli değerlerini de döken hata ayıklama uçlarını bir ortam değişkenine bağlamış: `DEBUG_ROUTES` "false" değilse uçlar açılıyor. Hazırlık ortamında değişken bilerek `true`. Üretimde ise kimse tanımlamamış; sürüm oraya çıkınca uçlar orada da açılacak, çünkü olmayan bir değer de "false" değildir. Koşul "yalnız `true` ise aç" diye yazılsaydı aynı unutkanlık uçları kapalı bırakırdı. Hangi ayarın unutulacağını önceden bilemezsin, ama unutulduğunda hangi tarafa düşeceğini koşulu yazarken seçersin.

İki ortamı karşılaştıran bir denetim bu açığı bulamaz: uçlar ikisinde de açık olacak, ortada fark yok. Ortamların aynı olması, hazırlıkta geçen bir testin üretim için de geçerli kalmasını sağlar; değerin doğru olduğunu göstermez.

Her ayarın güvenli bir tarafı da yoktur. Hangi veritabanına bağlanılacağı yazılmamışsa hiçbir tahmin güvenli değildir. Böyle bir ayar eksikse ya da `DEBUG_ROUTES` gibi bir ayara `True` gibi tanınmayan bir değer verilmişse süreç hiç açılmamalıdır. Bunun bedeli açılmayan bir servistir, ama onu herkes görür. Yanlış değerle sessizce açılan servisi kimse fark etmez.

Yazılmış bir ayar da yanıltabilir. Bir XML kütüphanesindeki `noent` seçeneği, adına bakılırsa belgedeki kısaltmaları kapatır. Gerçekte kısaltmanın yerine karşılığını koyar. Karşılık olarak sunucudaki bir dosyanın adresi verilmişse, kütüphane yerine koyacağı metni bulmak için o dosyayı okur ve içerik belgeyi gönderenin eline geçer. Kütüphane kendi hâline bırakılsa dosyayı okumayacaktı; güvenli varsayılanı tek satır kod geri almıştı. Bunu ayarı okuyan biri değil, davranışı deneyen bir test yakalar: sunucuya içinde benzersiz bir metin olan zararsız bir dosya konur, onu çekmeye çalışan bir belge gönderilir ve metnin yanıtta görünmediğine bakılır.

Doğru değer kod deposunda yazılıyken çalışan sistem ondan ayrılabilir. Biri acele bir iş için bir yetkiyi yönetim konsolundan genişletir, depo bunu bilmez. Buna yapılandırma kayması denir. Onu yalnız, canlı değeri düzenli olarak depodaki tanımla karşılaştıran bir denetim görür. Yanlış değer o tanıma da yazılmışsa bu denetim de fark bulmaz.

Süreç açılırken yapılan denetim de ortamın kendisi hakkında söylediğine inanır. Üretimdeki bir sürece yanlışlıkla "burası geliştirme ortamı" denirse üretim için yazılmış kuralların hiçbiri çalışmaz. Hata ayıklama kodunu dağıtılan yapıya hiç koymamak bu yüzden değişkeni kapatmaktan güçlüdür: orada olmayan kodu yanlış bir değer açamaz.
