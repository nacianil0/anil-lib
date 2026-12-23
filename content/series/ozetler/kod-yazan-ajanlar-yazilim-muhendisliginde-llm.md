---
article_id: "article_7c2f0a4e-9b1d-4e63-8f5a-2d1c6e8b3a55"
slug: "kod-yazan-ajanlar-yazilim-muhendisliginde-llm"
source_hash: sha256:0690bedcf7dd715030af69305f0b24aefd4df0cd768b3db7dd419fe8c694d5a6
approved_at: 2026-12-24
explains: ["yama", "birim test", "makul yama"]
relies_on: ["dil modeli", "ajan", "eğitim"]
---

Testleri geçen bir düzeltme, hatanın gittiğini göstermez; testin sorduğu birkaç durumda sorun çıkmadığını gösterir. Bir kod ajanı "düzelttim, testler geçiyor" dediğinde bildiğimiz bu kadardır.

Kod ajanı, sıradaki adımını kendisi seçen bir dil modelidir. Ona bir projenin bütün dosyaları ve bir kullanıcının yazdığı hata kaydı verilir, o da bir **yama** üretir: hangi satırların silinip yerine ne yazılacağını söyleyen metin. Yaygın ölçütte bu yamayı kimse okumaz. Aynı hatayı vaktiyle düzelten insanın yazdığı testler çalıştırılır, hepsi geçerse görev çözülmüş sayılır.

Zayıflık testin yapısından gelir. Birim test, bir işlevi seçilmiş bir girdiyle çağırıp sonuca bakan kısa bir programdır. İşlevin karşılaşabileceği durumlar sayısızdır, test birkaçını dener. Yama yalnız o birkaçını karşılamak zorundadır.

Bir çizim kütüphanesinde yaşanmış bir örnek: kullanıcı işleve bir tablo ve hangi hücrelerin boş sayılacağını söyleyen kendi listesini veriyor. İşlev bu listenin üstüne yazıyor; liste salt okunursa program çöküyor. İnsan, listeyi her zaman kopyalatarak düzeltmiş. Ajan ise yalnız salt okunur listeyi kopyalatmış. Düzeltmeyle gelen test salt okunur bir liste verip programın çökmediğine bakıyor, ajanın yaması da geçiyor. Ama sıradan bir liste hâlâ sessizce değişebiliyor. Şikâyet "listeme yazıyorsun"du, test "çöküyor mu?" diye sordu.

Testi geçen yamaya bu yüzden yalnız **makul yama** denir. Doğru yama, hatayı testin denemediği girdilerde de giderir. İyi yama bir de projeye uyar: var olan bir işlevi yeniden yazmaz, başka yeri bozmaz. Bir çalışma, geçen yamaların kabaca dokuzda birinin yanlış olduğunu kestirdi; bir başkasında proje sorumluları, kod kalitesine de bakınca yaklaşık yarısını projeye almazdı. Test ters yönde de yanılır. Kayıtta adı geçmeyen bir işlevi ismiyle çağırıyorsa, aynı işi başka adla yapan doğru yamayı geri çevirir.

Kusurlu test yine de elemeye yarar. Bir düzende model aynı hata için kırk aday yama yazdı. 300 görevin 126'sında adaylardan en az biri ölçütün gizli testlerini geçiyordu; en iyi seçim bile bunu aşamazdı. En sık yazılan aday seçilince 77 görev çözüldü. Adaylar projenin eski testleriyle ve modelin kendi yazdığı testle elenince sayı 96'ya çıktı. Seçme yolu bile puanı böyle oynattığı için, yamanın kaç adaydan nasıl seçildiği ve kaça mal olduğu bilinmeden puan okunmaz. Çözüm kayıtta ya da modelin eğitim verisinde duruyorsa puan, kapalı bir projede ne olacağını da söylemez.

Makul ile doğru arasındaki fark her yerde yoktur. Test, küçük bir işlevin alabileceği bütün girdileri tek tek deniyor ve her birinde sonucun doğruluğuna bakıyorsa onu geçmek doğru olmaktır. Öbür uçta, hiç testi olmayan bir projede ya da "bu kodu daha okunur yap" gibi bir istekte ise geçilecek test yoktur; yamayı insanın okuması gerekir.
