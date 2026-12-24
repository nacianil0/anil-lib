---
article_id: article_b4fca595-5e96-4fc9-b14f-9180cc4834d1
title: "Tehdit Modelleme: Güven Sınırını Çizmek, Varsayımı Yazmak"
slug: tehdit-modelleme-guven-sinirini-cizmek
category: design-and-configuration
level: advanced
reading_order: 3
summary: "Yalnız kendi API'mizin yazdığı mesajları okuyan bir iç ağ işçisinin girdisine güvenilir mi? Bir belge ürününün önizleme hattında veri akışlarını çizip güven sınırının nereden geçtiğini arar, her geçişi bir gereksinime ve düşebilen bir teste bağlar."
tags:
  - tehdit-modelleme
  - guven-siniri
  - veri-akis-diyagrami
  - stride
  - dosya-yukleme
content_hash: sha256:d8946814cf05c95f3c2bf359e5b8757ff2feb8da71095ab53fbfc17fcc2ca26f
classification_version: 1
classification_batch: 1
revised_at: "2026-12-24"
revision_note: "Biçim imzası dosyanın gerçek türünü kanıtlamaz, onu da yükleyen yazar; bu düzeltildi. Yol geçişi örneği düzeldi, denetimden sonra değiştirilen dosya ve iç içe bomba eklendi."
---
## Önizleme işçisi neye güveniyor?

Belge paylaşım servisinin hata yollarını incelediğimiz çok kiracılı ürüne yeni bir özellik ekleniyor: kullanıcı bir PDF, DOCX ya da PNG yüklediğinde ürün arka planda bir önizleme görüntüsü üretecek. Tasarım dört parçadan oluşuyor. Yükleme API'si dosyanın adını, türünü ve boyutunu alır ve karşılığında kısa ömürlü bir **imzalı yükleme adresi (presigned URL)** verir; tarayıcı baytları bu adresle doğrudan nesne deposuna yazar. Yükleme bitince tarayıcı API'ye haber verir, API de bir kuyruğa önizleme isteği bırakır. Önizleme işçisi mesajı alır, dosyayı nesne deposundan indirir, türüne göre bir dönüştürücü kütüphaneye verir ve çıkan PNG'yi nesne deposuna `previews/` önekiyle, yani bu parçayla başlayan bir adla yazar.

Tasarım belgesinin güvenlik bölümü tek cümle: "İşçi iç ağda çalışır ve yalnızca kendi API'mizin yazdığı mesajları okur; girdisi güvenilirdir." Kod bu cümleye göre yazılmış:

```ts
// Kırılgan sürüm: eğitim amaçlı, kontrollü örnek.
// Kırılan özellik: işçi, istemcinin beyanını sunucunun ürettiği kimliklerle aynı güvenle kullanıyor.

// Yükleme API'si, yükleme tamamlandığında:
await queue.publish("preview.requested", {
  tenantId: session.tenantId,
  documentId: doc.id,
  objectKey: `incoming/${session.tenantId}/${upload.fileName}`,
  contentType: upload.contentType,
});

// Önizleme işçisi:
async function onPreviewRequested(msg: PreviewRequested): Promise<void> {
  const workFile = path.join("/var/work", msg.objectKey);
  await storage.download(msg.objectKey, workFile);
  const png = await converters[msg.contentType](workFile);
  await storage.put(`previews/${msg.tenantId}/${msg.documentId}.png`, png);
}
```

Mesajın dört alanından ikisi sunucudan geliyor: kiracı kimliği oturumdan, belge kimliği veritabanından. Öbür ikisi kullanıcının sözü. `objectKey` kullanıcının verdiği dosya adını taşıyor, `contentType` tarayıcının gönderdiği tür beyanı; dosyanın baytları ise baştan sona kullanıcının. İşçi hepsini aynı güvenle kullanıyor: adı yerel bir dosya yolu kurmak için, beyan edilen türü hangi ayrıştırıcının çalışacağını seçmek için, baytları da o ayrıştırıcıyı beslemek için. Dönüştürücü işçinin kendi sürecinde çalışıyor ve işçinin depolama kimlik bilgisi her kiracının önekinde okuma ve yazma yetkisi taşıyor; önizlemeler bütün kiracılar için aynı işçide üretildiğinden bu yetki kolaylık olsun diye verilmiş.

Saldırganın özel bir yeteneğe ihtiyacı yok. Herhangi bir kiracının, dosya yükleyebilen herhangi bir kullanıcısı yeter: dosyanın adını, beyan edilen türünü ve içeriğini o seçiyor. Korunan varlık üç tane: öteki kiracıların belgeleri ve önizlemeleri, işçinin bütün kiracılara uzanan kimlik bilgisi ve bütün kiracıların paylaştığı önizleme hattının çalışır kalması. Güven sınırı, tasarım belgesinin baktığı yerde, iç ağın kenarında durmuyor. Bir kullanıcının seçtiği baytlar ile o baytları bütün kiracılar adına işleyen süreç arasında duruyor.

Belgedeki cümlenin bir zayıflık kaydı var. MITRE'nin CWE-501'i, **güven sınırı ihlali (trust boundary violation)**, bir ürünün güvenilen ve güvenilmeyen veriyi aynı veri yapısında ya da aynı mesajda karıştırmasıdır. Bu karışıklığı kod yazılmadan önce, tasarım incelemesinde yakalamanın yöntemi **tehdit modellemedir (threat modeling)**: özelliğin veri akışını çizersin, her sınır geçişinde neyin ters gidebileceğini sorarsın ve bulduğun her tehdide bir cevap verirsin. Azaltmaya karar verdiğin tehdit, doğrulanabilir bir gereksinime ve bir negatif teste dönüşür.

## Dört soru ve sınırın tanımı

OWASP'ın tehdit modelleme rehberine göre sisteme saldırganın gözüyle, ideal olarak tasarım aşamasında bakılır ve model sistemle birlikte güncellenir. Rehberin dayandığı Tehdit Modelleme Manifestosu (2020) yöntemi dört soruya indirger: Ne üzerinde çalışıyoruz? Ne ters gidebilir? Bununla ne yapacağız? Yeterince iyi iş çıkardık mı?

Bu soruların yakaladığı şey bir tasarım kusurudur. Top 10:2025'in A06 kategorisi, güvensiz tasarım (Insecure Design), ayrımı açıkça yapar: güvensiz tasarım ile güvensiz uygulamanın kök nedenleri, ortaya çıktıkları zaman ve düzeltmeleri farklıdır; güvenli bir tasarım uygulama hatası taşıyabilir, ama güvensiz bir tasarım kusursuz bir uygulamayla düzelmez, çünkü gereken kontrol hiç tasarlanmamıştır. Önizleme işçisinin kodu tasarım belgesini sadakatle uyguluyor; kusur belgede.

Top 10'u okuduğumuz yazıda güven sınırına, verinin, isteğin ya da kararın güvenin değiştiği yerden geçtiği nokta demiştik. CWE-501'in açıklaması onu programın içinden geçen bir çizgi olarak anlatır: çizginin bir yanında veri güvenilmezdir, öbür yanında güvenilir sayılır; doğrulama mantığının işi verinin çizgiyi güvenle geçmesini sağlamaktır ve ihlal, program bu çizgiyi bulanıklaştırdığında olur. Çizginin nereden geçtiğini ise tasarlayan bulmak zorunda. Ağ haritası bunu göstermez: ağ bir mesajın hangi makineden geldiğini bilir, içindeki değeri kimin seçtiğini bilmez.

Burada kullandığımız mühendislik ölçütü bizim çıkarımımız ve iki sorudan oluşuyor. Bu veriyi kim seçti, yani kökeni ne? Ve veri hangi sürece varıyor, o süreç kandırılırsa neye dokunabilir? Kökenin değiştiği ya da varılan sürecin yetkisinin büyüdüğü her geçiş bir sınır geçişidir. Köken burada sürece göre okunur: o ana kadar ekibin seçtiği değerlerle çalışan bir süreç, bu akıştan sonra başkasının seçtiği değerle çalışıyorsa köken değişmiştir. Önizleme işçisine sor. Okuduğu dosya adını herhangi bir kullanıcı seçti. Kandırılırsa bütün kiracıların belgelerine dokunabilir. İki cevap da sınırı işçinin girişine koyuyor.

Ölçüt, çizgi gerekmeyen yeri de gösterir. Kendi hazırladığın bir dosyayı kendi bilgisayarında, kendi hesabınla dönüştürüyorsan veriyi seçen ile işleyen aynı yetkiyi taşır; süreci kandırarak kazanabileceğin bir şey yoktur.

## Ne üzerinde çalışıyoruz: veri akış diyagramı

Rehber modeli kurmanın en yaygın yolu olarak **veri akış diyagramını (data flow diagram, DFD)** verir ve çizimin beş şeyi açıkça göstermesini ister: **dış varlıklar (external entity)**, yani sistemin denetlemediği aktörler; **süreçler (process)**, yani veriyi işleyen kod; **veri depoları (data store)**; **veri akışları (data flow)**; ve güven sınırları. Şekil 1 önizleme özelliğinin ilk tasarımını bu dille çiziyor. Akışlar numaralı; tehdit listesi, hangilerinin bir sınırı geçtiğinden çıkacak.

![Veri akış diyagramı. Solda, internet sınırının dışında Kullanıcı, her kiracıdan. Sınırın içinde Yükleme API'si beyanı doğrular; Kuyruk preview.requested; Nesne deposu incoming/ ve previews/; Önizleme işçisi geniş depolama yetkisi taşır, içinde vurgulu kutu: dönüştürücü, aynı süreç. Akışlar: 1 beyan ve yükleme bitti haberi, 2 imzalı yükleme adresi, 3 baytlar API'ye uğramadan depoya, 4 önizleme isteği, 5 teslim, 6 ham baytlar işçiye, 7 önizleme PNG'si depoya. 3 ve 6 vurgulu: kullanıcının seçtiği baytlar. Vurgulu kesikli çizgi işçinin sol ve üst kenarını sarar: tasarım belgesinde olmayan sınır; 5 ve 6 onu keserek girer, 7 keserek çıkar. İşçiden kuyruğa noktalı ok: hata, sınırsız yeniden teslim.](assets/onizleme-veri-akisi.svg "Şekil 1 — Önizleme özelliğinin veri akış diyagramı ve tasarımın görmediği sınır")

Çizim iki şeyi görünür kılıyor. Birincisi baytların yolu. Tasarım toplantısında API'nin doğrulamaları konuşulmuştu: ad uzunluğu, izin verilen türler, boyut üst sınırı. Ama API yalnızca 1 numaralı akışı, kullanıcının beyanını görüyor. Baytlar 3 numaralı akışla internetten doğrudan nesne deposuna, 6 ile işçiye ve oradan aynı süreçteki dönüştürücüye gidiyor; bu yol üzerinde onları doğrulayan tek bir süreç yok. Beyan doğrulandı, içerik hiç görülmedi. İkincisi kuyruk. 4 ve 5 numaralı akışların iki ucu da bizim, bu yüzden sınır geçmiyor gibi görünüyorlar; ama mesajın iki alanı 1 numaralı akışta internetten gelmiş beyanların kopyası. Bir sınırı geçmiş veri kendi sistemimizin içinde dolaşırken güvenilir hâle gelmez; kökeni onunla birlikte taşınır. Vurgulu kesikli çizgi bu yüzden işçinin girişini iki yandan sarıyor: hem kuyruktan gelen 5 hem depodan gelen 6 onu keserek giriyor. 7 aynı çizgiyi dışarı doğru kesiyor; çıkan önizlemeyi de kullanıcının baytlarını işleyen kod üretti.

Diyagramda bir de noktalı kenar var. Bir veri akışında hata yolları da kenardır ve çizilmeyen kenar tasarlanmaz. Dönüştürücü bir dosyada her seferinde çöküyorsa kuyruk o mesajı yeniden teslim eder; sınırsız yeniden denenen böyle bir **zehirli mesaj (poison message)** işçileri meşgul eder ve bütün kiracıların önizlemelerini bekletir. Yarım kalan iş ise hata yolunu incelediğimiz yazıdaki kısmi başarısızlıktır: önizleme yazılmış ama belgenin durumu güncellenememişse mesaj yeniden teslim edilir ve dönüştürme baştan çalışır. Bu zararsızdır, çünkü çıktının adı belge kimliğinden üretilir ve ikinci sonuç birincinin üzerine yazılır; işlem eşgüçlüdür (idempotent).

Çizim kapsamını da ele verir. Hazır önizlemenin kullanıcıya nasıl sunulduğu burada yok; o akış için bu model hiçbir şey söylemez.

## Ne ters gidebilir: sınır geçişlerinde STRIDE

İkinci soru için rehber örnek yöntem olarak STRIDE'ı kullanır: altı tehdit sınıfının baş harflerinden oluşan bir hatırlatıcı. Her sınıf korunmak istenen bir özelliğin ihlalidir: kimlik sahteciliği (spoofing) kimlik doğrulamayı, kurcalama (tampering) bütünlüğü, inkâr (repudiation) hesap verebilirliği, bilgi ifşası (information disclosure) gizliliği, hizmet reddi (denial of service) erişilebilirliği, yetki yükseltme (elevation of privilege) yetkilendirmeyi bozar; aşağıdaki tabloda parantez içindeki harfler bu İngilizce adların baş harfleri. Altı sınıf doldurulacak bir form değil, her sınır geçişinde sorulacak altı sorudur; rehberin önerisi de her tehdidi hangi bileşeni, akışı ya da sınırı etkilediğiyle birlikte kaydetmek.

Önizleme hattında sorular şu cevapları veriyor. 1 numaralı akışta kullanıcı başka bir kiracı adına yükleme yapmayı deneyebilir; kiracı kimliği istekten değil oturumdan alındığı sürece bu kimlik sahteciliği kapanır. Aynı akıştaki tür, boyut ve "yükleme bitti" haberi ise birer iddiadır.

2 numaralı akış kullanıcıya bir yetki verir. İmzalı adresi elinde tutan herkes, süresi dolana kadar aynı ada yeniden yazabilir; S3 belgesi adresin birden çok kez kullanılabildiğini ve var olan nesnenin yenisiyle değiştirildiğini yazar. İşçiye bir dosya denetimi eklemek bu yüzden yetmez: saldırgan önce zararsız bir dosya yükler, denetimin geçmesini bekler ve baytlar dönüştürücüye gitmeden yenisini yazar. Denetlenen dosya ile işlenen dosya artık aynı değildir. Bu kurcalamanın adı **denetim ile kullanım arasındaki yarıştır (time-of-check to time-of-use, TOCTOU)**.

3 numaralı akışta içerik beyandan ayrılır. Adı `.png` ile biten dosya PDF, SVG ya da bambaşka bir biçim olabilir ve dönüştürücü beyana göre seçiliyorsa hangi ayrıştırıcının çalışacağını saldırgan seçer. Çoğu biçim, dosyanın ilk baytlarında duran bir imzayla, yani **sihirli baytlarla (magic bytes)** tanınır. İmza, ayrıştırıcının ne okuyacağına addan daha yakındır, ama onu da dosyayı hazırlayan yazmıştır. OWASP'ın dosya yükleme rehberi imza denetimine tek başına güvenilmemesini bu yüzden ister. Başı PDF gibi görünen bir dosya aynı anda geçerli bir zip de olabilir. İmza yine de iki işe yarar: beyanla uyuşmayan dosyayı ucuza eler ve ayrıştırıcıyı sunucunun kapalı listesinden seçtirir. Dosyanın zararsız olduğunu göstermez.

Hizmet reddi iki biçimde gelir: küçük duran ama açılınca belleği ya da diski dolduran bir arşiv, yani **sıkıştırma bombası (decompression bomb, CWE-409)**, ve dosyası küçük ama piksel boyutu dev bir görüntü, yani **piksel seli (pixel flood)**. DOCX'in kendisi bir zip arşivi olduğu için bomba yalnızca arşiv yükleyen özelliklerin sorunu değil.

4 ve 5 numaralı akışlarda kurcalama ile yetki yükseltme birleşir. Nesne deposunda klasör yoktur; ad düz bir metindir ve içindeki `../` yalnızca üç karakterdir. İşçi aynı adı `path.join` ile dosya yoluna çevirdiği anda o üç karakter "bir üst dizin" anlamını kazanır: **yol geçişi (path traversal, CWE-22)**. A kiracısından biri dosyasına `../tenant-b/rapor.pdf` adını verirse yol `/var/work/incoming/tenant-b/rapor.pdf` olur; A'nın baytları B'nin çalışma dosyasının yerine yazılır. Üç `../` ise `/var/work` dizininin dışına çıkar. S3 kökün üstüne çıkan böyle bir adı baştan reddeder, ama birinci örneği geçerli sayar; başka bir deponun kuralı farklı olabilir. Kuyruğa yazabilen her bileşen de, ister kendi kodumuzdaki bir hata ister iç ağdaki başka bir servis olsun, işçiye başka bir kiracının anahtarını dönüştürtebilir ve çıktıyı istediği öneke yazdırabilir; işçinin yetkisi bütün kiracılara uzandığından bu bir kiracılar arası bilgi ifşasıdır. İnkâr burada sessizdir: mesaj, hangi kullanıcının isteğiyle üretildiğini taşımıyor.

Dönüştürücüye varan baytlarda tehdit sınıfı değişir. ASVS 5.0.0, güvenilmeyen verinin seri dışına çıkarılmasını (deserialization, yani gelen baytlardan nesne kurmayı), ham dosya ya da ikili veri ayrıştırmayı, dinamik kod çalıştırmayı ve doğrudan bellek işlemeyi **tehlikeli işlev (dangerous functionality)** diye adlandırır ve bu işlemlerdeki açıkların uygulamayı ele geçirtme, hatta altındaki altyapıyı açığa çıkarma riskinin yüksek olduğunu yazar. Ayrıştırıcıda kod çalıştıran bir dosya, o kodu işçinin kimlik bilgisiyle çalıştırır: yetki yükseltme. Kod çalıştırmak da gerekmeyebilir: bir ofis belgesi dış bir adrese ya da yerel bir dosyaya bağlantı taşıyabilir. Dönüştürücü bağlantıyı izlerse sunucu kullanıcının seçtiği adrese istek yapar, yani sunucu taraflı istek sahteciliği (SSRF) doğar, ya da yerel bir dosya önizlemeye gömülür: bilgi ifşası.

Bu listeyi gören bir ekip arkadaşın kuyruk için şunu öneriyor: "API mesajı HMAC ile imzalasın, işçi imzayı doğrulasın; böylece mesaj güvenilir olur." Bu öneri hangi tehdidi kapatır, hangisini olduğu gibi bırakır?

HMAC, paylaşılan gizli bir anahtarla hesaplanan mesaj özetidir; mesajı anahtarı bilen birinin yazdığını ve yolda değişmediğini gösterir. İç ağda anahtarı bilmeyen bir bileşenin işçiye sahte istek bırakmasını, yani 4 ve 5 numaralı akışlardaki kimlik sahteciliğini ve kurcalamayı kapatır; kuyruğa yazabilen bileşen sayısı arttıkça bu değerli bir kontroldür. Ama kurallara uyan bir API, kullanıcının verdiği `../` içeren dosya adını ve yanlış tür beyanını sadakatle imzalar; imza doğrulanır, işçi yine yanlış yolu kurar ve yine yanlış ayrıştırıcıyı seçer. Mesajı kimin yazdığı ile mesajın alanlarını kimin seçtiği iki ayrı sorudur. İlkini kimlik doğrulama çözer, ikincisini kökene göre tasarım: mesaj yalnızca sunucunun ürettiği kimliği taşır. CWE-501'in tarif ettiği karışıklık imzalı bir mesajda da olduğu gibi durur.

## Tehditten gereksinime ve teste

Üçüncü soru, "bununla ne yapacağız", rehberde dört cevapla verilir: azaltmak, ortadan kaldırmak, aktarmak ya da kabul etmek; azaltma kararları da uygulanabilir güvenlik gereksinimlerine çevrilir. Aşağıdaki tablo önizleme hattının tehditlerini sürümlü ASVS 5.0.0 gereksinimlerine ve her birini bir negatif teste bağlıyor. Tabloyu bir tehdit modeline çeviren son sütundur: testi yazılamayan satır henüz bir karar değildir.

| Geçiş | Tehdit | Karar | Gereksinim | Negatif test |
|---|---|---|---|---|
| 1 | Başka kiracı adına yükleme (S) | Kiracı oturumdan alınır, istekteki yok sayılır | `v5.0.0-8.4.1` (L2) | A'nın oturumuyla B'ye yükleme denemesi: belge A'da oluşur ya da istek reddedilir |
| 2–3 | Dosya denetimden sonra değiştiriliyor (T) | Nesnenin sürüm kimliği kayda yazılır, bütün okumalar ona bağlanır | `v5.0.0-15.4.2` (L3) | Ön denetim sürerken aynı ada başka dosya yaz: dönüştürücüye ilk dosya gider |
| 3 | İçerik uzantının türüyle uyuşmuyor (T) | İmza beyanla karşılaştırılır; DOCX için zip dizininde Word parçaları da aranır | `v5.0.0-5.2.2` (L1) | Adı `.png`, içeriği PDF olan dosya ve adı `.docx` olan sıradan zip: ikisi de reddedilir, dönüştürücü çağrılmaz |
| 3 | Aşırı büyük dosya, sıkıştırma bombası, piksel seli (D) | Ham boyut depodan; girdi sayısı ve açılmış boyut zip dizininden, piksel sayısı PNG başlığından. PDF için ön eleme yok | `v5.0.0-5.2.1` (L1), `v5.0.0-5.2.3` (L2), `v5.0.0-5.2.6` (L3) | 26 MiB'lık PDF, 60 MiB'a açılan 61 KB'lık DOCX ve 20.000 × 20.000 PNG: üçü de reddedilir |
| 4–5 | Ad yolu kuruyor, mesaj kiracıyı taşıyor (T, E) | Mesajda yalnızca belge kimliği; anahtar ve yol sunucuda üretilir | `v5.0.0-5.3.2` (L1) | Adı `../../tenant-b/rapor.pdf` olan dosya: okunan ve yazılan anahtarlar yalnız kiracı ile belge kimliğinden oluşur, adın hiçbir parçası geçmez |
| 4–5 | Önizlemeyi kimin istediği bilinmiyor (R) | Yükleyen ve zamanı belge kaydında; işçi günlüğü belge kimliğini taşır | `v5.0.0-16.2.1` (L2) | Bir önizleme olayının günlük satırından yükleyen kullanıcı bulunur |
| 6 | Ayrıştırıcıda kod çalışması, dış başvuru (E, I) | Dönüştürücü yalıtımda: kimlik bilgisi ve ağ yok, kaynakları sınırlı | `v5.0.0-15.2.5` (L3), `v5.0.0-15.1.5` (L3) | Yalıtım içinden yerel bir test sunucusuna bağlantı denemesi başarısız olur |
| hata kenarı | Zehirli mesaj (D) | Üç deneme, ölü mektup kuyruğu, kiracı başına eşzamanlılık sınırı | `v5.0.0-15.1.3`, `v5.0.0-15.2.2` (L2) | Hep çöken dosya üç denemeden sonra ölü mektup kuyruğunda; öteki kiracının işi ilerler |

Yol satırının testi tam eşitlik arar. "Anahtar A'nın önekiyle başlıyor mu?" diye bakan bir test hiç düşmez, çünkü saldırgan öneki bozmaz, arkasına ekler: `incoming/tenant-a/../../tenant-b/rapor.pdf` de A'nın önekiyle başlar.

Düzeltilmiş tasarım tablonun satırlarını koda çeviriyor. "Yükleme bitti" haberi gelince API nesnenin varlığını ve boyutunu depodan okur, sürüm kimliğini belge kaydına yazar, belgeyi ancak o anda "bekliyor" durumuna geçirir ve kuyruğa mesajı öyle bırakır. Depo sürüm tutmuyorsa kayda, içerikle birlikte değişen ETag yazılır ve okuma ona koşullanır; araya giren dosya yine dönüştürücüye gitmez, ama ilki de artık durmadığı için okuma hata verir. Mesaj yalnızca sunucunun ürettiği belge kimliğini taşıyor; şemada başka alan yok, fazlası reddediliyor. İşçi kiracıyı, nesne anahtarını, sürümü ve beklenen türü veritabanındaki kayıttan alıyor. Kullanıcının beyanı veritabanında kalıyor ve yalnızca karşılaştırılıyor; hiçbir yol, anahtar ya da ayrıştırıcı seçimi onunla yapılmıyor.

Kuyruğa yazabilen kötü bir bileşen hâlâ B'nin belge kimliğini bırakabilir. Kazancı küçüktür. Neyin okunacağına ve nereye yazılacağına artık mesaj karar vermiyor; yüklemesi bitmemiş ya da önizlemesi hazır bir belge için de işçi hiçbir şey yapmıyor. Böyle bir mesaj en çok bekleyen bir önizlemeyi başlatır ve sonuç yine B'nin kendi yerine yazılır. HMAC eklenirse, etkisi zaten küçülmüş bir mesaj için ikinci katman olur. Şekil 2 iki tasarımı yan yana koyuyor.

![İki panel. Önce: karışık mesaj, tek süreç. Mesajda tenantId ve documentId sunucunun ürettiği alanlar; objectKey: ad ve contentType kullanıcının seçtiği veri. Mesaj tek bir sürece gider: işçi kodu, dönüştürücü ve kimlik bilgisi bir arada; ad yolu kurar, beyan ayrıştırıcıyı seçer. Sonra: yalnızca kimlik, iki süreç. Mesajda yalnızca documentId var. Kimlik bilgisini tutan işçi, kiracı ile anahtarı veritabanından alır, tür ile pikseli dosyanın kendisinden okur; dosya kutusu vurgulu, çünkü onu kullanıcı seçti. Baytlar yeni güven sınırının, yalıtımın içindeki dönüştürücüye gider; orada ağ yok, kimlik yok. Dönen PNG de vurgulu. Beyan veritabanında kalır, yalnızca karşılaştırılır.](assets/once-sonra-isci-siniri.svg "Şekil 2 — Önce ve sonra: mesajın alanları ve kimlik bilgisinin yeri")

```ts
type PreviewRequested = { documentId: string };

const LIMITS = {
  maxBytes: 25 * 1024 * 1024,
  maxUnpackedBytes: 50 * 1024 * 1024,
  maxEntries: 1_000,
  maxPixels: 40_000_000,
};

export async function onPreviewRequested(raw: unknown): Promise<void> {
  const { documentId } = parsePreviewRequested(raw);  // tek alan, UUID; fazlası reddedilir
  const doc = await documents.get(documentId);
  if (!doc || doc.previewStatus !== "pending") return; // bilinmeyen, yüklemesi bitmemiş ya da tekrar teslim: yan etkisiz

  // Anahtar sunucuda üretildi, ad yok; sürüm sabit, sonradan yazılan dosya okunmaz.
  const object = { key: `incoming/${doc.tenantId}/${doc.id}`, version: doc.objectVersion };
  const { size } = await storage.head(object);        // boyutu nesne deposu ölçtü, kullanıcı değil
  if (size > LIMITS.maxBytes) return reject(doc, "too-large");

  const head = await storage.readRange(object, 0, 64);
  const kind = sniff(head);                           // imza: "png" | "pdf" | "zip" | null
  if (kind === null || kind !== doc.expectedKind) return reject(doc, "type-mismatch");
  if (kind === "png" && pngPixels(head) > LIMITS.maxPixels) return reject(doc, "too-many-pixels");
  if (kind === "zip") {
    const dir = await zipDirectory(object);           // merkez dizin: ön eleme, kesin sınır değil
    if (dir.entries > LIMITS.maxEntries || dir.declaredBytes > LIMITS.maxUnpackedBytes) {
      return reject(doc, "archive-limits");
    }
    const isDocx = dir.names.includes("[Content_Types].xml") && dir.names.some((n) => n.startsWith("word/"));
    if (!isDocx) return reject(doc, "type-mismatch"); // zip olarak yalnızca DOCX kabul ediliyor
  }

  // Yalıtılmış ortam: kimlik bilgisi ve ağ yok; bellek, süre ve açılan bayt sınırlı.
  const png = await sandbox.convert(storage.stream(object), { kind, limits: LIMITS, timeoutMs: 20_000 });
  if (png.length > LIMITS.maxBytes || pngPixels(png) > LIMITS.maxPixels) return reject(doc, "bad-output");
  await storage.put(`previews/${doc.tenantId}/${doc.id}.png`, png);
  await documents.markPreviewReady(doc.id);           // önizleme kalıcı olduktan sonra
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function pngPixels(head: Buffer): number {
  // İmza (8 bayt), sonra ilk parça IHDR: 4 bayt uzunluk, 4 bayt tür, genişlik, yükseklik.
  if (head.length < 24 || !head.subarray(0, 8).equals(PNG_SIGNATURE) || head.toString("ascii", 12, 16) !== "IHDR") {
    return Number.POSITIVE_INFINITY; // PNG değil ya da yarım: her sınırı aşar, reddedilir
  }
  return head.readUInt32BE(16) * head.readUInt32BE(20);
}
```

Koddaki sayılardan yalnız dosyanın ham boyutunu nesne deposu ölçtü; geri kalanı dosyayı hazırlayanın sözü. Zip arşivinin sonunda duran merkez dizin (central directory), her girdinin adını, sıkıştırılmış ve açılmış boyutunu yazan bir listedir. Bu alanlar da bir beyandır: dizine 100 bayt yazılıp içeriğin 60 MiB'a açılması mümkündür ve bazı açıcılar dizine bakmadan veri bitene kadar açar. Bu yüzden ASVS'nin açmadan önce istediği kontrol bir ön elemedir.

PNG'nin genişliği ile yüksekliği de beyandır. PNG belirtimine göre ilk sekiz bayt imzadır, ilk parça IHDR'dir ve bu iki sayı onun ilk iki dört baytlık alanıdır; dosyanın ilk yirmi dört baytı ikisini okumaya yeter. Fark, yalanın burada saldırgana az şey kazandırmasında: çözücüler görüntünün belleğini genellikle bu iki sayıya göre ayırır. Küçük yazan kendi bombasını söndürür, büyük yazan ön elemede yakalanır. Bu davranış çözücüye bağlı olduğundan bellek sınırı yine yalıtımda durur.

Tablodaki dosyaları kendimiz ürettik (Python 3.14'ün `zipfile` ve `zlib` modülleri, en yüksek sıkıştırma düzeyi). İçinde `word/document.xml` adıyla 60 MiB sıfır bulunan bir zip 61.287 bayt tutuyor; oran yaklaşık 1.027'ye 1. 20.000 × 20.000 piksellik, tek kanallı ve 8 bitlik bir PNG 388.871 bayt; çözüldüğünde yalnızca piksel verisi 400 MB, görüntüyü dört kanala açan bir kütüphanede 1,6 GB eder. İki dosya da 25 MiB'lık yükleme sınırının çok altında kalıyor, onları ön eleme durduruyor.

Ön eleme ise yalnız en dış katmanı görür. Aynı PNG'yi, sayfasında onu gösteren beş girdili bir DOCX'in içine koyduğumuzda ortaya 2.370 baytlık bir dosya çıktı. Dizinde yazan toplam açılmış boyut 390.962 bayt, yani 50 MiB sınırının çok altında; dosya yukarıdaki denetimlerin hepsinden geçiyor. Belgenin gösterdiği görüntüyü Windows'un GDI+ kütüphanesiyle dört kanala açtığımızda ise süreç yine 1,6 GB bellek istedi. PDF'in sıkıştırılmış akışlarına bakan bir ön eleme de kodda yok. İç katmanlara tek tek bakmak, dosyayı işçide ayrıştırmak demektir; asıl koruma bu yüzden dosyayı açan kodun çevresinde durur.

Dönüştürücüyü yalıtmak ASVS'de üçüncü seviyededir. `v5.0.0-15.2.5`, belgelerde tehlikeli işlev içerdiği yazılmış kısımların çevresinde **yalıtılmış ortam (sandbox)**, kapsülleme, konteyner ya da ağ düzeyinde ayırma gibi ek korumalar ister; amaç, uygulamanın bir parçasını ele geçiren saldırganın oradan başka bir yere geçmesini geciktirmek ve caydırmaktır. Önizleme hattında dönüştürücü işçinin içinde değil, her dosya için açılıp iş bitince yok edilen ayrı bir ortamda çalışır; baytları girdisinden alır, PNG'yi çıktısına yazar. Depolama kimlik bilgisi ve ağ erişimi yoktur, diski geçicidir; belleği, işlemci süresi ve başından sonuna geçen gerçek süre sınırlıdır.

Süreci ayırmak bu özellikleri kendiliğinden vermez. Olağan bir alt süreç, onu başlatan işçinin ortam değişkenlerini, dosyalarını ve ağını devralır; kimlik bilgisi bir ortam değişkenindeyse dönüştürücü onu yine okur. Güvenceyi sürecin çevresindeki ortam verir: ağı güvenlik duvarında kapatılmış, kimlik bilgisi hiç verilmemiş, kök olmayan kullanıcıyla çalışan bir konteyner ya da sanal makine. OWASP'ın belge ve medya dönüştürme rehberi de ağ yasağının uygulama kodundaki bir adres denetimiyle değil, ağ katmanında konmasını ister. Sınır iki yönlüdür: ele geçirilmiş bir dönüştürücü PNG yerine başka bir şey döndürebilir, bu yüzden işçi gelen baytların imzasına ve boyutuna bakmadan yazmaz.

Kimlik bilgisi işçide, ayrıştırma yalıtılmış ortamda kalır. İşçinin kendi yetkisi de **en az yetki (least privilege)** ilkesine göre, işini yapmaya yeten en dar yetkiye iner; aşağıdaki şematik politikanın sözdizimi sağlayıcıya göre değişir, içeriği değişmez:

```json
{
  "principal": "preview-worker",
  "allow": [
    { "action": "object:read", "resource": "documents/incoming/*" },
    { "action": "object:write", "resource": "documents/previews/*" }
  ],
  "deny": [{ "action": ["object:list", "object:delete"], "resource": "documents/*" }]
}
```

Statik bir politika kiracıyı mesaj başına ayıramaz; kiracı sınırını, anahtarın mesajdan değil veritabanından türetilmesi korur. Politika başka bir şeyi sınırlar: ele geçirilmiş bir işçi nesne deposunda listeleyemez, silemez ve iki önekin dışındaki hiçbir yere dokunamaz. Öneklerin içinde ise bütün kiracıların dosyaları hâlâ elinin altındadır; adını bildiği her belgeyi okuyabilir. Adlar belge kimliğinden oluştuğu için işçinin veritabanı yetkisi de dar tutulur: kimliği verilen tek kaydı okumak ve yalnız önizleme durumunu güncellemek. Yoksa depoda listeleyemediği adları tablodan sayar.

Hata kenarı da kararını alıyor: üç denemeden sonra mesaj bir **ölü mektup kuyruğuna (dead-letter queue)** taşınır ve belge "önizleme üretilemedi" durumuna geçer. Belgenin durumu ancak önizleme nesne deposunda kalıcı olduktan sonra "hazır" olur; yeniden teslim edilen bir mesaj, durumu artık "bekliyor" olmayan bir belgede hiçbir şey yapmaz.

Yalıtımın bedeli yoğun saatlerde görünür: dönüştürücü havuzu dolar, önizlemeler gecikir. O zaman şu öneri gelir: "Havuz 30 saniye içinde yanıt vermezse işçi dosyayı kendi sürecinde dönüştürsün; kullanıcı önizlemesiz kalmasın."

Öneriyi değerlendirmek için havuzu kimin doldurabildiğine bak: dönüştürülmesi uzun süren dosyaları art arda yükleyen herhangi bir kullanıcı. Önce havuzu doldurur, sonra asıl dosyasını yükler ve o dosya bütün kiracılara yetkili süreçte ayrıştırılır. Yalıtım, saldırganın seçtiği anda kalkmış olur. Bu, hata yolunu incelediğimiz yazıdaki fail-open'ın, yani karar alınamadığında izin verici duruma düşmenin mimarideki karşılığıdır: koruma yalnızca her şey yolundayken vardır. 30 saniyeyi 5 dakikaya çıkarmak bir şey değiştirmez, çünkü geri dönüşü yine saldırgan tetikler. Sınır bozulma kipinde de korunmalıdır: önizleme gecikir, kuyruk bekler, kiracı başına eşzamanlılık sınırlanır ve uzayan bekleme bir alarm üretir.

## Yeterince iyi iş çıkardık mı?

Dördüncü sorunun ilk cevabı testlerdir. Rehberin gözden geçirme listesindeki son madde tam olarak bunu sorar: üzerinde anlaşılan azaltımlar test edilebiliyor mu, gereksinimlerin başarısı ya da başarısızlığı ölçülebiliyor mu? Tablodaki testler aynı kalıbı izler: tehdit edilen geçişe kötü niyetli girdiyi verir ve hem sonucu hem yan etkiyi denetler. Aşağıdaki blok, tablonun işçiyle ilgili satırlarını sınıyor; dönüştürücü burada çağrıları sayan bir taklit.

```ts
describe("önizleme işçisi: sınır geçişleri", () => {
  const uploadAndHandle = async (fixture: string, opts: UploadOptions = {}) => {
    const doc = await seed.upload({ tenant: "tenant-a", fixture, ...opts });
    await worker.handle({ documentId: doc.id });
    return doc;
  };

  it.each([
    ["26mib.pdf", "rejected:too-large"],
    ["aslinda-pdf.png", "rejected:type-mismatch"],
    ["duz-zip.docx", "rejected:type-mismatch"],      // içinde word/ parçası yok
    ["sifir-60mib.docx", "rejected:archive-limits"], // 61.287 bayt
    ["20000x20000.png", "rejected:too-many-pixels"], // 388.871 bayt
  ])("%s dönüştürücüye verilmez", async (fixture, status) => {
    const doc = await uploadAndHandle(fixture);
    expect(await documents.previewStatus(doc.id)).toBe(status);
    expect(sandbox.calls).toHaveLength(0);
  });

  it("denetim sürerken yazılan dosya dönüştürücüye gitmez", async () => {
    const doc = await seed.upload({ tenant: "tenant-a", fixture: "kucuk.png" });
    storage.afterNextRead(() => storage.overwrite(`incoming/tenant-a/${doc.id}`, "20000x20000.png"));
    await worker.handle({ documentId: doc.id });
    expect(sandbox.received[0]).toEqual(fixtureBytes("kucuk.png"));
  });

  it("dosya adı hiçbir anahtar ya da yol kurmaz", async () => {
    const doc = await uploadAndHandle("kucuk.pdf", { fileName: "../../tenant-b/rapor.pdf" });
    expect(new Set(storage.reads)).toEqual(new Set([`incoming/tenant-a/${doc.id}`]));
    expect(storage.writes).toEqual([`previews/tenant-a/${doc.id}.png`]);
  });

  it("belge kimliğinden fazlasını taşıyan mesaj reddedilir", async () => {
    const docOfB = await seed.upload({ tenant: "tenant-b", fixture: "kucuk.pdf" });
    await expect(worker.handle({ documentId: docOfB.id, tenantId: "tenant-a" })).rejects.toThrow(/unexpected field/);
    expect(storage.writes).toHaveLength(0);
  });

  it("hep çöken dosya üç denemeden sonra ölü mektup kuyruğuna gider", async () => {
    const doc = await seed.upload({ tenant: "tenant-a", fixture: "kucuk.pdf" });
    sandbox.failAlwaysFor(doc.id);
    await queue.drain();
    expect(await deadLetters.ids()).toContain(doc.id);
    expect(await documents.previewStatus(doc.id)).toBe("failed");
  });
});
```

Kalan satırlar başka yerde sınanır. Kiracı satırı yükleme API'sinin testindedir, eşzamanlılık sınırı kuyruğunkinde. Günlük satırı gerçek bir önizleme kaydından geriye doğru aranır. Yalıtımı ise taklit hiç sınamaz; onun testi gerçek yalıtım ortamında koşar: içeriden yerel bir dinleyiciye bağlanmayı ve işçinin ortam değişkenini okumayı dener, ikisi de başarısız olmalıdır.

OWASP'ın test rehberindeki kötü niyetli dosya yükleme testi (`WSTG-BUSL-09`, v4.2) aynı listeyi dışarıdan dener. Rehber bomba denemesini ancak riskler değerlendirilip yazılı onay alındıktan sonra yapmayı şart koşar; otomatik ölçeklenen bir altyapıda bomba bir maliyet kalemine de dönüşebilir. Yukarıdaki blok bombaları hiç açmaz, çünkü ön eleme onları dönüştürücüye vermeden reddeder. Dosyaların kendisi yine de gerçektir; onları yalnız yerel ya da yetkili test ortamında tut.

Testlerin sınırı da yazılmalı. Bir test ancak tabloya girmiş bir tehdidi ve koştuğu kod yolunu kanıtlar; tabloya hiç girmemiş bir akışı bulmaz. Önizlemeler bir gün e-postayla gönderilmeye başlandığında diyagramda yeni bir akış ve büyük olasılıkla yeni bir sınır geçişi doğar; model güncellenmezse testler yeşil kalmaya devam eder. Hata yolunu incelediğimiz yazıdaki kural burada da geçerli: kanıt, kapsadığı kadar konuşur.

## Model değişiklikle birlikte yaşar

Sistem değişip model aynı kalırsa model artık başka bir sistemi anlatır. Manifesto'nun beş değerinden ikisi doğrudan buna karşıdır: tek bir teslim yerine sürekli iyileştirme ve bir güvenlik ya da mahremiyet fotoğrafı yerine bir anlayış yolculuğu.

Pratikte bu üç alışkanlığa dönüşür. Model, kodun yanında ve kodla aynı inceleme sürecinden geçen bir dosyada yaşar: diyagramın kaynağı ve tehdit tablosu. Her tehdit satırının bir cevabı vardır; azaltma cevabı bir test dosyasına, kabul cevabı bir kişinin adına ve bir gözden geçirme tarihine bağlıdır. Değişiklik açıklamasında da tek bir soru durur: bu değişiklik yeni bir veri akışı, veri deposu, dış varlık, sınırı geçen yeni bir alan ya da yeni bir yetki ekliyor mu? Cevap evetse model aynı değişiklikte güncellenir.

Kendi düzeltmemiz bu soruya evet dedirtiyor. İşçi artık veritabanından kayıt okuyor ve oraya durum yazıyor; Şekil 1'de böyle bir ok yok. Düzeltmeyle aynı değişiklikte diyagrama bu akış, tabloya da veritabanı yetkisinin daraltılması eklenir. Kayıt şöyle görünebilir:

```yaml
feature: belge-onizleme
diagram: docs/threat-model/belge-onizleme.md
reviewed: 2026-10-21
threats:
  - id: T4
    crossing: "4-5 kuyruk → işçi"
    stride: [T, E]
    response: mitigate
    requirement: v5.0.0-5.3.2
    test: tests/preview/boundaries.spec.ts
  - id: T9
    crossing: "hata kenarı"
    stride: [D]
    response: accept
    owner: önizleme ekibinin teknik lideri
    review_by: 2027-01-31
    note: "Bir kullanıcı kendi kiracısının önizlemelerini yavaşlatabilir; kiracı başına sınır etkiyi o kiracıda tutar."
```

Bu dosya bir kanıt değildir; Top 10'u okuduğumuz yazıdaki kanıt dosyası gibi bir kapının girdisidir. Kapı iki kuralı denetleyebilir: her azaltma satırının test dosyası mevcuttur ve bu yapıda koşmuştur; her kabul satırının bir sahibi ve geçmemiş bir gözden geçirme tarihi vardır. Kapı tehdit bulmaz. Tehdidi insanlar bulur; kapı yalnızca bulunmuş bir tehdidin sessizce düşmesini engeller.

## Karar kartı

- **Varsayım:** "İşçi iç ağda ve yalnızca kendi API'mizin yazdığı mesajları okuyor; girdisi güvenilir."
- **Güven sınırı:** Dosyayı seçen herhangi bir kullanıcı ile bütün kiracılara yetkili önizleme işçisi arasında; ikinci sınır, kimlik bilgisini tutan işçi ile baytları ayrıştıran dönüştürücü arasında. Sınırı ağ konumu değil, verinin kökeni ve vardığı sürecin yetkisi belirler.
- **Karar:** Mesaj yalnızca sunucunun ürettiği belge kimliğini taşır; işçi kiracıyı, anahtarı ve beklenen türü veritabanından, biçim imzasını ve piksel boyutunu sabitlenmiş sürümün içeriğinden okuyup ön eleme yapar. Dönüştürücü kimlik bilgisi ve ağı olmayan, kaynakları sınırlı bir yalıtımda çalışır; yalıtım yanıt vermezse önizleme bekler, işçide dönüştürülmez. Üç denemeden sonra ölü mektup kuyruğu.
- **Somut risk:** Bir kullanıcının yüklediği dosyanın işçinin yetkisiyle başka kiracıların dosyalarına ulaşması; tek bir sıkıştırma bombası ya da piksel seliyle önizleme hattının bütün kiracılar için durması.
- **Doğrulanabilir özellik:** `v5.0.0-5.3.2` (yollar ve anahtarlar sunucuda üretilir), `v5.0.0-5.2.2` (içerik uzantının türüyle tutarlı), `v5.0.0-5.2.3` (girdi sayısı ve açılmış boyut açmadan önce), `v5.0.0-15.4.2` (denetlenen dosya ile işlenen dosya aynı), `v5.0.0-15.2.5` (tehlikeli işlev yalıtılır), `v5.0.0-8.4.1` (kiracılar arası denetim).
- **Negatif test:** Boyut sınırını aşan dosya, türü uyuşmayan dosya, 60 MiB'a açılan 61 KB'lık DOCX, 20.000 × 20.000 piksellik PNG ve fazladan alan taşıyan mesaj: hepsinde önizleme yok, nesne deposunda yan etki yok. Adında `../` olan dosya olağan biçimde dönüştürülür; okunan ve yazılan anahtarlarda adın hiçbir parçası yoktur. Hep çöken dosya üç denemede ölü mektup kuyruğunda; yalıtım içinden ağ bağlantısı başarısız.
- **Üretimde sinyal:** Ret nedenine göre sayaçlar (boyut, tür uyuşmazlığı, arşiv sınırı, piksel sınırı, bozuk çıktı); yalıtımda kaynak sınırına takılan dönüşümler; ölü mektup kuyruğunun derinliği ve kiracı başına bekleme süresi; işçinin nesne deposunda reddedilen erişim denemeleri.
- **Kalan risk:** Model yalnızca çizilen akışları kapsar ve değişiklikle bayatlar. Yalıtım ayrıştırıcının ele geçirilmesini engellemez, etkisini sınırlar. Dönüştürücünün çıktısı da güvenilmeyen veridir ve kullanıcıya nasıl sunulacağı ayrı bir sınır sorusudur. Kabul edilen bir risk, sahibi yazılmadıkça kimsenin değildir.

### Sırada ne var

Modelde kapalı diye yazılan bir hata ayıklama ucu üretimde açık kalabilir, adı yanıltan bir ayrıştırıcı seçeneği iki ortamda birden açık duruyor olabilir. Kodun nasıl davrandığını çevresindeki ayarlar da belirler; bunlar da birer güvenlik kararıdır, ama çoğu zaman kimse onları kod gibi incelemez. Sıradaki yazı bu ayarları ele alıyor: güvenli varsayılanlar.

## Kaynakça

- MITRE. *CWE-501: Trust Boundary Violation*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/501.html)
- OWASP Cheat Sheet Series. *Threat Modeling Cheat Sheet*. OWASP Foundation. Erişim: 23 Aralık 2026. [Bağlantı](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html)
- Braiterman, Z., Shostack, A., Marcil, J., de Vries, S., Michlin, I., Wuyts, K., Hurlbut, R., Schoenfield, B. S. E., Scott, F., Coles, M., Romeo, C., Miller, A., Tarandach, I., Douglen, A. & French, M. (2020). *Threat Modeling Manifesto*. Erişim: 23 Aralık 2026. [Bağlantı](https://www.threatmodelingmanifesto.org/)
- van der Stock, A., Glas, B., Smithline, N., Janca, T. & Gigler, T. (2025). *A06:2025 – Insecure Design*. OWASP Top 10:2025. OWASP Foundation. Erişim: 23 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A06_2025-Insecure_Design/)
- Amazon Web Services. *Download and upload objects with presigned URLs*. Amazon S3 User Guide. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- OWASP Cheat Sheet Series. *File Upload Cheat Sheet*. OWASP Foundation. Erişim: 23 Aralık 2026. [Bağlantı](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- MITRE. *CWE-409: Improper Handling of Highly Compressed Data (Data Amplification)*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/409.html)
- MITRE. *CWE-22: Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal')*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/22.html)
- Amazon Web Services. *Naming Amazon S3 objects*. Amazon S3 User Guide. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html)
- OWASP ASVS Projesi (2025). *OWASP Application Security Verification Standard 5.0.0* — V15 Secure Coding and Architecture; V8.4 Other Authorization Considerations; V16.2 General Logging. OWASP Foundation. [Bağlantı](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x24-V15-Secure-Coding-and-Architecture.md)
- OWASP Cheat Sheet Series. *Server-Side Document and Media Rendering Cheat Sheet*. OWASP Foundation. Erişim: 24 Aralık 2026. [Bağlantı](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Document_and_Media_Rendering_Cheat_Sheet.html)
- OWASP ASVS Projesi (2025). *OWASP Application Security Verification Standard 5.0.0* — V5 File Handling. OWASP Foundation. [Bağlantı](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x14-V5-File-Handling.md)
- Blume, C., Lemieux, P.-A., Lilley, C., Needham, C., Rosenthol, L., Seeger, C. A., Thompson, S. & Truta, C. (Ed.) (2025). *Portable Network Graphics (PNG) Specification (Third Edition)*. W3C Recommendation, 24 Haziran 2025. [Bağlantı](https://www.w3.org/TR/2025/REC-png-3-20250624/)
- OWASP WSTG Projesi (2020). *Web Security Testing Guide v4.2* — WSTG-BUSL-09: Test Upload of Malicious Files. OWASP Foundation. [Bağlantı](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/10-Business_Logic_Testing/09-Test_Upload_of_Malicious_Files/)
