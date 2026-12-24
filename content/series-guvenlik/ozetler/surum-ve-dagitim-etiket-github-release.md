---
article_id: "article_2bb514ae-50bc-4555-b83e-0855a87cf1ed"
slug: "surum-ve-dagitim-etiket-github-release"
source_hash: sha256:609598541601929f6b4e07f744de8ab5f587e8a50086276980ff4a4db31cd949
approved_at: 2026-12-24
explains: ["sürüm etiketi", "imaj özeti", "geri dönüş"]
relies_on: ["commit", "commit kimliği", "dal", "imaj", "geri döndürme"]
---

Bir sürümün adı içinde ne olduğunu kanıtlamaz; bunu, dağıtım sırasında kaydedilen kimlikler kanıtlar. Ad derken üç şeyi kastediyoruz: **sürüm etiketi**, yani Git'te bir commit'i gösteren `v1.4.0` gibi bir işaret, sürüm numarası ve imajın adı. Üçü de sonradan başka bir içeriğe verilebilir. Commit kimliği ile **imaj özeti** ise içeriğin kendisinden hesaplanır. Commit kimliği kaynak kodu, imaj özeti o koddan yapılıp çalıştırılan paketi tanıtır. İçerik değişince bu kimlikler de değişir, ad aynı kalabilir.

Bir ekip Cuma günü 1.4.0'ı etiketliyor, etiketten bir imaj yapıp üretime dağıtıyor. Yarım saat sonra dışa aktarılan kayıtlarda bir alanın eksik olduğu anlaşılıyor ve ekip 1.3.0'a dönüyor. Akşam bir geliştirici düzeltmeyi `main`'e ekliyor, sonra "numara değişmesin" diye `v1.4.0` etiketini `main`'in ucuna taşıyor. Bir kural engellemiyorsa depoya yazma yetkisi buna yeter. `main`'de henüz yayımlanmamış 1.5 işi de olduğu için taşınan etiket onu da 1.4.0'ın içine alıyor.

Pazartesi, sürüm sorumlusunun klonundaki `v1.4.0` eski commit'i, uzak depodaki yenisini gösteriyor. Düz `git fetch` bu ayrılığı haber vermiyor. Etiketlere bakarak hangisinin doğru olduğunu bulamazsın, çünkü ikisi de aynı adı taşıyor. Cuma günkü dağıtım kaydında ise üretime çıkan imajın hangi commit'ten yapıldığı yazıyor; kullanıcıya 1.4.0 diye çıkan içerik odur. Etiket o commit'e geri konur ve ekibe duyurulur. Düzeltme yeni bir numara alır, 1.4.1. Yeni içeriğe eski numara verilseydi "1.4.0'da hata var" cümlesinin hangi 1.4.0'ı anlattığını kimse bilemezdi.

**Geri dönüş** de bu kayda dayanır: 1.3.0'ın saklanan imajını özetiyle bulup yeniden dağıtırsın. O imaj sınanmıştır ve üretimde çalışmıştır. Geri döndürme, yani kusurlu değişikliği tersine çeviren yeni bir commit atmak, başka bir iştir. Dosyalar 1.3.0 ile birebir aynı olsa bile imaj yeniden yapılır ve arada bir bağımlılık değiştiyse farklı çıkabilir; bu yüzden sınama baştan başlar. Yayımdan önce bir adayı sınamış olmak da ardından yapılan yeni imajı sınanmış kılmaz. Üretime, sınanan imajın kendisi gitmelidir.

Acil 1.4.1, `main`'den değil, doğrulanmış `v1.4.0`'dan açılan ayrı bir dalda hazırlanır ve yalnız düzeltmeyi alır. Böylece bitmemiş iş sürüme girmez, yeniden sınanacak fark da küçük kalır. Düzeltme `main`'de de bulunmalıdır, yoksa 1.5 hatayı geri getirir. Git'in geçmişi değişikliğin iki dala da girdiğini gösterir; hatanın gerçekten düzeldiğini iki dalda koşan test gösterir.

Dağıtım sırasında kimlikler kaydedilmediyse iki 1.4.0'dan hangisinin üretime çıktığı sonradan bilinemez. Eski imaj silinmişse, veritabanı şeması eski sürümün yazamayacağı biçimde değişmişse ya da eski sürüm kapatılmış bir güvenlik açığını geri getiriyorsa geri dönüş yolu da kapanır; yeni bir yapı çıkarıp sınamak gerekir. Ad ise ancak platform onu içeriğe kilitlediyse kanıt yerine geçer. GitHub'ın değişmez sürüm özelliği açıldıktan sonra yayımlanan bir sürümün etiketi orada taşınamaz; imaj deposundaki ad bu kilidin dışında kalır.
