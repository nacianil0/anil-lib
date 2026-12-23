---
article_id: "article_57dd0a42-134a-46dd-a9dc-edc8095eee4a"
slug: "arac-kullanimi-islev-cagrisi"
source_hash: sha256:5330a518b936d580f6484cd08242969dec386d97eee7bfe0067671ee1fe203ab
approved_at: 2026-12-24
explains: ["işlev çağrısı", "şema"]
relies_on: ["dil modeli", "token", "istem", "ince ayar"]
---

Bir dil modeli hiçbir işlevi kendisi çalıştıramaz; hangi işlevin hangi değerlerle çalıştırılmasını istediğini yazar, işi başka bir program yapar. Başka türlü olamaz, çünkü modelin üretebildiği tek şey token'dır. İşlev, bir programın adıyla çağrılan parçasıdır: girdi alır, bir iş yapar, sonuç döndürür. Modelin onu bir programın okuyabileceği biçimde yazarak istemesine **işlev çağrısı** denir.

İki siparişi olan bir müşteri, mağazanın yardım penceresinde birini iade etmek istesin. Modelin okuduğu istemde iade işlevinin adı, ne zaman kullanılacağı ve istediği girdi yazılıdır: sekiz haneli bir sipariş numarası. Model ince ayarda çok sayıda çağrı örneği görmüştür; açıklamaya uyan bir istek gelince cevap yerine işlevin adını ve numarayı içeren bir satır yazar ve susar. Mağazanın kodu bu satırı okur, iadeyi yapar, sonucu modelin kendi sözü sanılmayacak biçimde işaretleyip metnin sonuna ekler. Model oradan sürdürür. Çağrı çalışmazsa eklenen şey hata metnidir; model onu okuyup çağrıyı düzeltir ya da müşteriye sorar.

Kod yazılanı yapar, müşterinin neyi kastettiğini bilmez. Bu yüzden okunabilen bir çağrı yine de yanlış olabilir. Girdilerin adını, türünü ve hangilerinin zorunlu olduğunu söyleyen tanıma **şema** denir; üretim sırasında şemaya uymayan token'lar elenerek modelin onun dışına çıkması engellenebilir. O zaman numara alanı boş kalmaz, içine harf girmez. Ama sekiz haneli on milyonlarca sayı vardır ve şema hangisinin doğru olduğunu göremez. Numara kayıtlarda yoksa bu, işlev çalışınca ortaya çıkar. Başka bir müşterininse çağrıyı ancak siparişin sahibine bakan bir denetim durdurur; mağaza onu ayrıca yazmalıdır. Müşterinin öbür siparişininse hiçbir şey takılmaz ve yanlış ürün iade edilir. Bunu ancak çağrıyı müşterinin isteğiyle karşılaştırmak yakalar: "Mavi montu iade ediyorum, doğru mu?"

Hangi işlevi tanımlarsan tanımla aynı üç soruyu sorabilirsin: şema neyi önler, neyi ancak çalıştırınca görürsün, neyi hiçbiri göstermez? Üçüncü türden hata geri alınamayan bir iş yapıyorsa onay çağrıdan önce gelir. Yanlış bir arama yinelenir, yanlış bir iade yinelenerek düzelmez.

Model aynı işi bir seferinde doğru, başka bir seferinde yanlış yapabilir; tek bir başarılı deneme bu yüzden güven vermez. Mağaza müşteri hizmetini canlandıran bir sınavda 2024'ün en iyi modeli görevlerin yüzde 61,2'sini tek denemede bitiriyordu; aynı görevi sekiz denemenin sekizinde de bitirme oranı yüzde 25'in altındaydı. Aynı istek her gün başka müşterilerden gelir; işin her seferinde doğru çıkıp çıkmadığını ikinci sayı anlatır.

Şemanın değeri göremediği kuralı, olası değerler sayılabildiğinde geçmez. İade nedeni alanı yalnız "bozuk", "beden uymadı" ve "vazgeçtim" kabul ediyorsa model listede olmayan bir neden yazamaz; geriye listeden yanlışını seçmek kalır. Uygulamanın zaten bildiği değeri ise modele hiç yazdırmazsın; oturum açmış müşterinin numarası böyledir.
