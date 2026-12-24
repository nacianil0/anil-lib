---
article_id: "article_b4fca595-5e96-4fc9-b14f-9180cc4834d1"
slug: "tehdit-modelleme-guven-sinirini-cizmek"
source_hash: sha256:d8946814cf05c95f3c2bf359e5b8757ff2feb8da71095ab53fbfc17fcc2ca26f
approved_at: 2026-12-24
explains: ["tehdit modelleme", "güven sınırı"]
relies_on: []
---

Kendi API'mizin iç kuyruğa yazdığı bir mesaj bile güvenilmez veri taşıyabilir, çünkü bir değere ne kadar güveneceğini onu kimin seçtiği belirler; hangi yoldan geldiği bunu değiştirmez. Çok kiracılı, yani birçok müşterinin aynı sistemi paylaştığı bir belge ürünü düşün. Kullanıcının tarayıcısı dosyayı doğrudan depoya yazıyor, API iç kuyruğa bir mesaj bırakıyor, arka plandaki bir işçi de mesajı okuyup dosyadan önizleme üretiyor. Tasarım belgesi "işçi iç ağda, yalnız kendi API'mizin mesajlarını okuyor, girdisi güvenilir" diyor. Oysa mesajdaki dosya adını ve türü bir kullanıcı yazdı, dosyanın içini de o hazırladı. İşçi ise bütün kiracıların dosyalarına erişebiliyor. A kiracısından biri dosyasına `../tenant-b/rapor.pdf` adını verirse, `../` bir üst klasöre çıkmak demek olduğu için işçi A'nın dosyasını B'nin çalışma klasörüne yazar.

Ekipten biri, API'nin mesajları gizli bir anahtarla imzalamasını öneriyor. API kullanıcının verdiği adı da olduğu gibi imzalar; imza doğrulanır, işçi yine yanlış yolu kurar. İmza mesajı kimin yazdığını gösterir, alanlarını kimin seçtiğini göstermez.

**Güven sınırının** yerini bu yüzden ağ haritası göstermez, iki soru buldurur: bu veriyi kim seçti ve vardığı süreç kandırılırsa neye dokunabilir? Burada herhangi bir kullanıcının seçtiği veri bütün kiracılara yetkili bir sürece varıyor, demek ki sınır işçinin girişinde. Bunu kod yazılmadan görmenin yolu **tehdit modellemedir**. Veri akışlarını çizer, sınırı geçen her akışta neyin ters gidebileceğini sorar ve bulduğun her tehdide bir cevap yazarsın. Azaltmaya karar verdiğin tehdidi, koruma bozulunca düşecek bir teste bağlarsın. Çizim, konuşurken kaçanı da gösterir: API dosyanın yalnız adını, türünü ve boyutunu görmüş, içeriğine kimse bakmamış.

Düzeltmenin ilk parçası mesajı küçültür. Mesaj yalnız sunucunun ürettiği belge kimliğini taşır; işçi dosyanın kimin olduğunu ve nerede durduğunu veritabanındaki kayıttan bulur. Neyin okunup nereye yazılacağına artık mesaj karar vermez, işçi de yalnız önizlemesi bekleyen belgeyi işler. Kuyruğa sahte mesaj bırakan biri en çok bekleyen bir önizlemeyi başlatabilir.

Dosyanın içi hâlâ kullanıcının sözüdür. Türünü belli eden ilk baytları da, bir zip arşivi olan Word belgesinin açılınca ne kadar yer tutacağını söyleyen listeyi de o yazmıştır. Bunlara bakmak uygunsuz dosyaları ucuza eler, ama yalnız en dış katmanı görür: 2.370 baytlık bir Word belgesi bu denetimlerden geçip, içindeki görüntü açılınca 1,6 GB bellek isteyebilir. Dosyayı açan kütüphanede bir açık varsa saldırgan orada kendi kodunu da çalıştırabilir. İkinci parça bu yüzden dönüştürmeyi yalıtır: işçiden ayırıp kimlik bilgisi ile ağı olmayan, belleği ve süresi sınırlı bir ortama koyar. Yalıtım ele geçirilmeyi önlemez, ele geçirilen sürecin dokunabileceği şeyleri azaltır. Yoğun saatte yetişemezse önizleme bekler. "O zaman işçi dönüştürsün" denirse, yalıtımı ağır dosyalarla dolduran saldırgan korumanın ne zaman kalkacağını seçer.

Yöntem yalnız çizilmiş akışlar için konuşur. Önizlemeler bir gün e-postayla da gönderilmeye başlar ve bu akış çizime girmezse bütün testler yeşil kalır, ama yeni geçişi kimse sorgulamamıştır. Bu yüzden yeni bir akış ya da yetki getiren değişiklik modeli de aynı anda günceller. Veriyi seçen ile işleyen aynı yetkiyi taşıyorsa korunacak bir sınır da yoktur: kendi hazırladığın belgeyi kendi bilgisayarında, kendi hesabınla dönüştürürken süreci kandırmak sana yeni bir yetki kazandırmaz.
