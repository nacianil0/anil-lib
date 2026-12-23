---
article_id: article_c3e84f7f-8430-44d0-aed2-0310c75d4a95
title: "Hata Yolunda Güvenlik: A10:2025'ten Doğrulanabilir Gereksinime"
slug: hata-yolunda-guvenlik-a10-2025
category: owasp-and-verification
level: advanced
reading_order: 2
summary: "Yetki kararını veren servis zaman aşımına uğradığında kod hangi dala düşer? Bir belge paylaşım servisi üzerinden, hata anındaki davranışın ASVS 5.0.0 gereksinimlerine, bağımlılığı bilerek bozan testlere ve üretimde izlenecek sinyallere nasıl çevrildiğini gösterir."
tags:
  - a10-2025
  - fail-closed
  - hata-isleme
  - asvs
  - negatif-test
content_hash: sha256:dce902339ba2044db034c8ec2814eb89e2c86c18b2f2f3244461b4c4c303347e
classification_version: 1
classification_batch: 0
revised_at: "2026-12-23"
revision_note: "Hata matrisi politika istemcisini hiç sınamıyordu; artık politika servisini ağın öbür ucundan bozuyor. İlk koddaki ret koşulu ve 'kayıt gecikebilir ama kaybolamaz' sözünün şartı da düzeltildi."
---
## Yetki servisi cevap vermediğinde

Çok kiracılı bir ürünün belge paylaşım servisi, `POST /documents/{id}/shares` çağrısıyla bir belge için alıcıya özel bir paylaşım bağlantısı üretiyor. Kimin hangi belgeyi paylaşabileceğine servis kendisi karar vermiyor; kararı merkezi bir politika servisine soruyor. Bir akşam politika servisinin cevap süresi istemcinin zaman aşımı eşiğini geçiyor. Kayıtlar "policy check failed" uyarılarıyla doluyor, ama kimse çağrılmıyor, çünkü paylaşım özelliği çalışmaya devam ediyor. Fazlasıyla çalışıyor: belgeyi yalnızca görüntüleme yetkisi olan kullanıcılar da paylaşım bağlantısı üretebiliyor. Yetkiyi soran tek yer bu çağrı olduğu için, belgenin kimliğini ele geçiren başka bir kiracının kullanıcısı da üretebiliyor.

Kod şöyle:

```ts
// Kırılgan sürüm: eğitim amaçlı, kontrollü örnek.
// Kırılan özellik: yetki kararı alınamadığında paylaşım oluşmamalı.
async function createShare(user: User, documentId: string, recipient: string) {
  const decision = await policy
    .check({ subject: user.id, action: "document:share", resource: documentId })
    .catch((err) => {
      log.warn("policy check failed", { err });
      return undefined;
    });

  if (decision?.allowed === false) {
    throw new HttpError(403, "forbidden");
  }
  return shares.create({ documentId, recipient, createdBy: user.id });
}
```

Hata tam oluştuğu yerde yakalanıyor, kaydediliyor ve kod devam ediyor. İki karar hatayı izne çeviriyor. Birincisi `catch`, istisnayı `undefined` değerine dönüştürüyor. İkincisi koşul olumsuz kurulmuş: yalnızca açık bir ret işlemi durduruyor, ret olmayan her şey geçiyor. `undefined` geçiyor, boş bir nesne geçiyor; politika ekibi bir sürüm yükseltmesinde `allowed` alanının adını `permitted` yapsa, hiçbir kesinti olmadan bütün istekler geçiyor, servisin açıkça "hayır" dedikleri de.

Saldırganın özel bir beceriye ihtiyacı yok. Kimliği doğrulanmış, paylaşma yetkisi olmayan bir kullanıcı yeterli; politika servisinin yavaşladığı anı bekleyebilir ya da istek başına pahalı politika değerlendirmeleri tetikleyerek o anı kendisi yaratabilir. Korunan varlık, başkalarının belgelerinin gizliliği. Güven sınırı uygulama ile politika servisi arasındaki çağrıda: karar sürecin dışından geliyor ve her biçimde gelebilir, ya da hiç gelmeyebilir.

## A10:2025'i okumak: bir davranış ailesi

OWASP Top 10'un 2025 listesi bu davranışa kendi kategorisini açtı: A10:2025, **istisnai durumların yanlış ele alınması (Mishandling of Exceptional Conditions)**. Kategori sayfası üç başarısızlık sayıyor: program olağan dışı durumun oluşmasını önlemiyor, oluşurken fark etmiyor ya da sonrasında kötü tepki veriyor veya hiç tepki vermiyor.

İlk koddaki `catch` üçüncü türden. Hatayı görüyor, kaydediyor ve onu ele alacak hiçbir şey yapmadan devam ediyor; zayıflık kataloğu CWE buna eylemsiz hata tespiti diyor (CWE-390). Sonucu ise bu yazının asıl konusu: **CWE-636, güvenli başarısız olmamak (Not Failing Securely)**. MITRE'nin tanımıyla bu zayıflıkta ürün bir hata ya da arızayla karşılaştığında tasarımı onu mevcut seçenekler arasında daha az güvenli bir duruma düşürür: en zayıf şifreleme algoritmasını seçmek ya da en serbest erişim kuralını uygulamak gibi. MITRE tipik gerekçeyi de yazıyor: yönetim ve destek maliyetini azaltmak için "işlevsel kalarak" başarısız olmayı, güvenli kalarak başarısız olmaya tercih etmek.

Kategori sayfası her hatanın oluştuğu yerde yakalanıp ele alınmasını, bunun üstüne bir de genel hata işleyicisi bulunmasını öneriyor. Kırılgan kod önerinin yarısını yapıyor: hatayı oluştuğu satırda yakalıyor ve kaydediyor, ama anlamlı tek işi, paylaşımı durdurmayı, yapmıyor. Demek ki "yakalamak" güvenlik özelliğinin kendisi değil. Özellik, hatadan sonra sistemin hangi durumda kaldığıyla ilgili: bir güvenlik kararının her çıkış yolu tanımlı ve güvenli bir duruma varmalı. Sayfa aynı şeyi çok adımlı işler için de söylüyor: ortada bir hata olursa her parça geri alınmalı ve baştan başlanmalı; yazarlar buna "failing closed" diyor. Yarım kalmış bir işi ortasından kurtarmaya çalışmak, onlara göre, düzeltilemez hataların çoğu zaman doğduğu yerdir.

Kategori sayfası bir yaygınlık tablosu da veriyor. O sayılar, test edilen başka uygulamalarda ne bulunduğunu anlatır; senin servisinin bu zayıflığı taşıyıp taşımadığını söyleyecek olan, kendi hata yolunu bilerek bozan bir test.

## Üç cevap: izin, ret ve karar alınamadı

Paylaşım servisinin bakış açısından politika servisinin üç olası cevabı var. **İzin**: geçerli biçimde gelmiş açık bir "evet". **Ret**: geçerli biçimde gelmiş açık bir "hayır". Üçüncüsü ise bir cevap değil, cevabın yokluğu: zaman aşımı, reddedilen bağlantı, 5xx durum kodu, ayrıştırılamayan gövde, eksik, yanlış tipte ya da adı değişmiş alan. Bu üçüncü duruma bu seride **karar alınamadı** diyeceğiz. Ret değildir; politika servisi "hayır" demedi, hiçbir şey diyemedi. Alanın adı değiştiğinde bir şey demiştir ama kod onu okuyamaz, bu yüzden o da buraya girer.

Bir sistemin üçüncü durumu nasıl ele aldığı iki adla anılır. **Fail-open**, karar alınamadığında izin verici duruma düşmektir: işlem yapılır. **Fail-closed**, kısıtlayıcı duruma düşmektir: işlem yapılmaz. Yaygın iki altyapı bileşeni bu seçimi açık bir ayar olarak sunuyor ve varsayılanı kapalı tutuyor. Envoy'un dış yetkilendirme filtresinde `failure_mode_allow: false` iken (varsayılan budur) yetki servisiyle iletişim kurulamadığında ya da servis 5xx döndüğünde istemci isteği reddedilir; `true` iken istek kabul edilir. Kubernetes'in kabul denetimi kancalarında (admission webhooks) `failurePolicy: Fail` (varsayılan) kanca çağrısındaki hatada API isteğini reddeder, `Ignore` ise hatayı yok sayıp isteği geçirir; doğru iletilmiş açık bir ret ise bu ayardan bağımsız olarak her zaman reddeder. İki örnekte de karar koda gömülü bir `catch` bloğunda değil, adı olan, incelenebilen bir ayarda duruyor.

Envoy örneğinde bir ayrıntı daha var: yetki servisi hata verdiğinde istemciye dönen varsayılan durum kodu 403'tür. İstemcinin gözünden ret ile karar alınamadı aynı görünür. Paylaşım servisinde ikisini bilerek ayıracağız: açık ret için 403, karar alınamadığında 503. 403 alan istemci aynı kimlikle yeniden denememelidir; 503 alan bir süre sonra deneyebilir. Kullanıcıya gösterilecek mesaj farklıdır: "yetkin yok" ile "şu an karar verilemiyor, biraz sonra dene" aynı cümle değildir. Ve gözlem farklıdır: 503'lerdeki ani artış bir bağımlılık arızasıdır, 403'lerdeki ani artış bir yetki değişikliğinin ya da kötüye kullanım denemesinin işareti olabilir. İki sinyali aynı sayaçta toplamak ikisini de körleştirir.

Buradaki 503 bir söz daha taşıyor: hiçbir şey yazılmadı. Bir `POST`'u yinelemeyi güvenli yapan, durum kodunun kendisi değil, ilk isteğin iz bırakmadığını bilmektir. Yanıtı yolda kaybolan bir istekte istemci bunu bilemez; paylaşım oluşmuş da olabilir. Orada onu koruyacak olan, yinelenen isteğin ikinci bir paylaşım üretmemesidir.

Düzeltilmiş yetki fonksiyonu yalnızca geçerli biçimdeki açık izni geçirir ve diğer her şeyi iki sınıftan birine koyar. `reasonOf`, hatayı "zaman aşımı" ya da "5xx" gibi kısa bir neden etiketine çeviren küçük bir yardımcı:

```ts
type Decision = { allowed: boolean };

export class Forbidden extends Error {}
export class PolicyUnavailable extends Error {}

function isDecision(value: unknown): value is Decision {
  return typeof (value as Partial<Decision> | null)?.allowed === "boolean";
}

export async function authorize(user: User, action: string, resource: string): Promise<void> {
  let decision: unknown;
  try {
    decision = await policy.check({ subject: user.id, action, resource });
  } catch (err) {
    metrics.authz.inc({ action, outcome: "indeterminate", reason: reasonOf(err) });
    throw new PolicyUnavailable("policy decision unavailable", { cause: err });
  }
  if (!isDecision(decision)) {
    metrics.authz.inc({ action, outcome: "indeterminate", reason: "malformed" });
    throw new PolicyUnavailable("malformed policy decision");
  }
  if (decision.allowed !== true) {
    metrics.authz.inc({ action, outcome: "deny" });
    throw new Forbidden("policy denied");
  }
  metrics.authz.inc({ action, outcome: "allow" });
}
```

`authorize` bilerek `boolean` döndürmüyor. Döndürseydi her çağıran koşulun yönünü yeniden seçerdi ve sonuca bakmayı unutan biri paylaşımı oluştururdu. İstisna ise çağıran hiçbir şey yapmasa da akışı durdurur.

Politika istemcisinin de iki görevi var: zaman aşımını kendisi koymak ve HTTP hatasını bir istisnaya çevirmek. `Promise<unknown>` döndürmesi üçüncü bir koruma sağlıyor: TypeScript, gövde `isDecision` ile doğrulanmadan `allowed` alanının okunmasına izin vermez.

```ts
async function check(input: CheckInput): Promise<unknown> {
  const res = await fetch(POLICY_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(800),
  });
  if (!res.ok) throw new PolicyHttpError(res.status);
  return res.json();
}
```

800 ms bir örnek. Eşik, politika servisinin olağan en yavaş yanıtlarının üstünde, kullanıcının bekleyeceği sürenin altında seçilir, çünkü artık eşiği aşan her istek bir 503'tür: yanıtların yüzde biri 800 ms'yi aşıyorsa yüz paylaşım isteğinden biri geri çevrilir.

`if (!res.ok)` satırı ise `fetch`'in bir özelliği yüzünden gerekli: sunucudan bir HTTP yanıtı geldiyse, durum kodu 503 bile olsa, söz (promise) başarıyla çözülür. Satır olmasaydı, gövdesinde geçerli biçimde bir izin taşıyan 5xx de izin sayılırdı. Politika servisi kararı hesaplayıp gövdeye koymuş, ardından kendi kaydını yazarken hata alıp durumu 503'e çevirmişse böyle bir yanıt üretebilir. Öteki 5xx'ler durdurulurdu ama çoğu `malformed` diye sayılırdı; servis çökmüşken nöbetçi bir şema hatası arardı.

Son halka, istisnayı yanıta çeviren merkezi işleyici. `Forbidden` 403'e, `PolicyUnavailable` 503'e gider; tanımadığı her şey için varsayılan dal 500'dür ve hiçbir koşulda bir başarı kodu değildir. ASVS'nin **son çare hata işleyicisi (last resort error handler)** dediği şey budur: yakalanmamış istisnaların hem kayda düşmesini hem de süreci düşürmemesini sağlar. Bilinmeyen hatayı `200`'e çeviren bir işleyici, yapılmamış işi istemciye yapılmış gösterir. Aynı işleyici yetki servisinin içindeyse sonuç ağırlaşır: nginx yetki alt isteğinin 2xx yanıtını, Envoy HTTP yetki servisinin 200 yanıtını izin sayar. O zaman yetki servisinin kendi arızası herkese izin olur.

Şekil 1, aynı üç cevabın iki kodda nereye vardığını gösteriyor. Fark yalnızca üçüncü sütunda.

![Üstte politika servisinin cevabı kutusu, altında üç sütun: izin, yani allowed true; ret, yani allowed false; karar alınamadı, yani zaman aşımı, 5xx, bozuk ya da eksik gövde, adı değişmiş alan. Altında iki satır var. Kırılgan kodun satırı, yalnızca açık ret durdurur: izin sütununda paylaşım oluşur, ret sütununda 403, karar alınamadı sütununda vurgulu biçimde paylaşım oluşur, fail-open. Düzeltilmiş kodun satırı, yalnızca açık izin geçer: izin sütununda 201 ve denetim kaydı, ret sütununda 403 ve ret sayacı, karar alınamadı sütununda 503, yan etki yok ve karar alınamadı sayacı.](assets/uc-cevap-iki-politika.svg "Şekil 1 — Aynı üç cevap, iki kod: fark yalnızca karar alınamadığında")

Hatayı izne çeviren `catch` olmasa da aynı dala düşülebilir. Şu sürümde hatayı yutan hiçbir şey yok:

```ts
const res = await fetch(POLICY_URL, { method: "POST", body, signal: AbortSignal.timeout(800) });
const { allowed } = await res.json();
if (allowed === false) throw new HttpError(403, "forbidden");
// devam: paylaşım oluşturulur
```

Yine de iki ayrı yoldan fail-open. Birincisi durum kodu: kod ona hiç bakmıyor, bu yüzden hatayı fark bile etmiyor (CWE-252, denetlenmeyen dönüş değeri). Politika servisi `503` ile birlikte `{"allowed":true}` döndürürse paylaşım oluşur. İkincisi koşulun biçimi: `allowed === false` yalnızca tam olarak `false` değerini durdurur. Servis sağlıklı bir `200` ile `{"permitted":false}` derse `allowed` tanımsızdır ve açık bir "hayır" izne dönüşür; `null` ile `"false"` dizgesi de aynı yoldan geçer.

Birini kapatmak ötekini kapatmaz. `res.ok` denetimi `{"permitted":false}` cevabını, `allowed !== true` koşulu da gövdesinde izin taşıyan 503'ü durdurmaz. Sık görülen `503 {"error":"overloaded"}` cevabını ise ikisi de tek başına durdurur; yalnız onunla denenen yarım bir düzeltme tamam görünür. Zaman aşımı yolu burada zaten kapalı: `AbortSignal.timeout` sinyali bir `TimeoutError` ile iptal eder, `fetch` sözü bu hatayla reddedilir ve istisna yukarı çıkar. "Araya try/catch ekleyelim" önerisi o yolu da açabilir: yazının başındaki sürümde bir `catch` vardı ve zaman aşımını da izne çeviriyordu.

## İşlemin ortası: kısmi başarısızlık

Paylaşım servisinin bir güvenlik değişmezi, yani her zaman doğru kalması gereken bir kuralı daha var: her paylaşım bağlantısının bir denetim kaydı bulunur. Kimin hangi belgeyi kiminle paylaştığı sorusu, bir veri sızıntısı araştırmasında ilk sorulan sorudur ve cevabı bu kayıttır. Servisin kayıt tutan eski hâli iki adımı ayrı ayrı yapıyordu:

```ts
// Kırılgan sürüm: paylaşım kalıcı olduktan sonra kayıt yazılıyor.
const share = await shares.create({ documentId, recipient, createdBy: user.id });
await audit.write({ type: "document.shared", shareId: share.id, documentId, recipient, actor: user.id });
```

Kayıt servisi o anda yanıt vermezse paylaşım veritabanında kalır, kaydı ise hiç yazılmaz. `audit.write` istisna fırlattığı için istemci 500 görür ve paylaşımın oluşmadığını sanır; oysa bağlantı çalışıyordur. Yeniden dener, bu kez aynı belge ile alıcı için ikinci bir satıra izin vermeyen benzersizlik kısıtına takılır, yine 500 alır ve kayıt yine yazılmaz. Kayıt yazımının yük altında başarısız olduğunu fark eden bir kullanıcı, iz bırakmadan paylaşım üretmenin yolunu da bulmuş olur. Bu bir **kısmi başarısızlıktır (partial failure)**: çok adımlı bir işin bir kısmı kalıcı olmuş, kalanı olmamıştır. A10:2025'in kendi örnek senaryosu aynı biçimde: bir para transferi borçlandırma, alacaklandırma ve kayıt adımlarından oluşur; araya giren bir ağ kesintisinden sonra transfer bütünüyle geri alınmazsa saldırgan hesabı boşaltabilir ya da yarış koşuluyla aynı parayı birden çok kez gönderebilir.

Düzeltme, iki yazmayı tek bir veritabanı işleminde (transaction) birleştirmek. Olay bir **giden kutusu (outbox)** tablosuna konur ve ayrı bir yayımlayıcı onu denetim deposuna taşır. Yetki denetimi de eklenince `createShare` şöyle oluyor:

```ts
async function createShare(user: User, documentId: string, recipient: string) {
  await authorize(user, "document:share", documentId); // await unutulursa ret de kesinti de paylaşımı durdurmaz
  return db.transaction(async (tx) => {
    const created = await tx.shares.insert({ documentId, recipient, createdBy: user.id });
    await tx.auditOutbox.insert({
      eventId: randomUUID(),
      type: "document.shared",
      shareId: created.id,
      documentId,
      recipient,
      actor: user.id,
      occurredAt: new Date().toISOString(),
    });
    return created;
  });
}
```

Veritabanı işlemi başarısız olursa ikisi de yoktur; başarılı olursa ikisi birlikte kalıcıdır. Olay belgeyi ve alıcıyı kendi içinde taşıyor, çünkü anlattığı paylaşım satırı sonradan silinebilir; yalnız `shareId` yazılsaydı soruşturmanın elinde "bu kişi 1 numaralı paylaşımı yaptı" kalırdı.

Denetim deposu o an kapalıysa olay giden kutusunda bekler ve yayımlayıcı yeniden dener. Kaybolmaması yayımlayıcının sırasına bağlı: satırı ancak depo olayı kabul edince "gönderildi" diye işaretler. Önce işaretleyip sonra gönderseydi, arada çöktüğünde olay kaybolurdu. Doğru sırada ise arada çökerse aynı olayı bir daha gönderir; `eventId` bunun için var, depo aynı kimliği ikinci kez yazmaz. Değişmezin yeni biçimi şu: kayıt gecikebilir, iki kez gelebilir, ama kaybolamaz. Bedeli de açık: ek bir tablo, ek bir arka plan süreci, yinelenenleri eleyen bir depo ve denetim kaydının gecikmeli görünmesi. Şekil 2 iki sırayı yan yana koyuyor.

![İki satır. Üst satır, ayrı adımlar ve kırılgan sıra: paylaşım yazılır ve commit edilir kutusundan, denetim kaydı yazılır kutusuna ok gider; bu kutuda hata yazar, kayıt servisi düştü; sonra vurgulu son durum kutusu: paylaşım var, kayıt yok. Alt satır, tek veritabanı işlemi, paylaşım ile outbox birlikte: işlem başlar, paylaşım ve outbox satırı kutusundan commit kutusuna ok gider, ikisi birlikte kalıcı; oradan yayımlayıcı kutusuna, outbox'tan denetim deposuna. İşlem kutusundan aşağıya inen ok hata olursa geri alma kutusuna varır: ikisi de yok. Yanında not: kayıt gecikebilir, iki kez gelebilir, kaybolmaz; yayımlayıcı önce teslim eder, sonra işaretler.](assets/yarim-kalan-paylasim.svg "Şekil 2 — Yarım kalan paylaşım: ayrı adımlar ile tek veritabanı işlemi")

Kaydı önce, paylaşımı sonra yazmak tersi yönde bir yarım iş bırakır: paylaşım oluşturulamadığında sahte bir "paylaşıldı" kaydı kalır. Bu daha az zararlıdır ama bir soruşturmayı yanıltır. Paylaşım tablosu ile denetim deposunu tek bir dağıtık işleme bağlamak iki yarım durumu da önler, ama o zaman paylaşım yapmak için ikisinin de ayakta olması gerekir: denetim deposu durunca paylaşım da durur. Giden kutusu bu bağı keser, karşılığında gecikmeyi kabul edersin.

Kullanıcıyı bekletmeyen bir öneri daha gelir: kayıt yazılamazsa paylaşımı yine oluşturalım, kaydı bellek içi bir kuyrukta tutup birkaç kez yeniden deneyelim.

Bu tasarım, "her paylaşımın denetim kaydı vardır" özelliğini bir garantiden en iyi çabaya indirir. Süreç ayakta kaldığı sürece yeniden denemeler büyük olasılıkla başarılı olur; ama kuyruk boşalmadan gelen bir çökme, dağıtım ya da bellek taşması anında paylaşım kalır ve kayıt kalıcı olarak kaybolur. Bu, denetim tarafının fail-open'ıdır. Yeniden deneme sayısını artırmak bunu değiştirmez; sorun deneme sayısı değil, denemenin nerede tutulduğudur. Ekip yine de en iyi çabayı seçecekse bunun bir risk kabulü olduğunu ve kimin adına kabul edildiğini yazması gerekir.

## Hata yanıtı ne söyler, kayıt ne söyler

Yukarıda benzersizlik kısıtına takılan ikinci denemede paylaşım servisinin eski hâli istemciye şunu döndürüyordu:

```http
HTTP/1.1 500 Internal Server Error
Content-Type: application/json

{"error":"duplicate key value violates unique constraint \"shares_document_recipient_key\"","stack":"at SharesRepo.create (src/shares/repo.ts:41:11)"}
```

Bu yanıt tablo adını, kısıt adını ve dolayısıyla şemanın bir parçasını, kaynak dosyasının yolunu ve hata metniyle veritabanı motorunu anlatıyor. A10:2025'in ikinci örnek senaryosu bunun nasıl kullanıldığını yazıyor: saldırgan hataları bilerek tetikleyip dönen sistem bilgisini daha iyi bir SQL enjeksiyonu kurmak için keşif olarak kullanır. Bu zayıflığın adı CWE-209: hassas bilgi içeren hata iletisi. ASVS 5.0.0'ın karşılığı açık: `v5.0.0-16.5.1` (ikinci seviye), beklenmeyen ya da güvenlik açısından hassas bir hata oluştuğunda tüketiciye genel bir mesaj döndürülmesini ve yığın izi, sorgu, gizli anahtar ve belirteç gibi iç verinin açığa çıkmamasını ister.

Yinelenen paylaşım beklenen bir durumdur ve API'nin tanımlı davranışının parçası olmalıdır; bir veritabanı hatası olarak dışarı çıkmamalıdır. Aynı isteği bir kez almakla üç kez almak sunucuda aynı izi bırakıyorsa işlem **eşgüçlüdür (idempotent)**. Bunu istemciye 409 ile de, var olan paylaşımı döndürerek de söyleyebilirsin; ikisinde de ikinci paylaşım oluşmaz. Var olanı döndürmek, ilk yanıtı kaybettiği için yeniden deneyen istemcinin işini kolaylaştırır.

Yukarıdaki `createShare` bunu henüz yapmıyor; ikinci istek onda kısıta takılır ve genel 500'e düşer. Değişecek yer, veritabanı işleminin paylaşımı ekleyen satırı. Ekleme, çakışmada hata vermek yerine boş dönmeli:

```ts
// insertOrSkip: INSERT … ON CONFLICT DO NOTHING RETURNING * (PostgreSQL, SQLite)
const created = await tx.shares.insertOrSkip({ documentId, recipient, createdBy: user.id });
if (!created) return tx.shares.find({ documentId, recipient });
// yeni satır eklendiyse olay giden kutusuna eskisi gibi yazılır
```

İkinci istek artık var olan paylaşımı alır, giden kutusuna da ikinci bir olay düşmez. Yetki yine her istekte, bu satırlardan önce sorulur; paylaşımın var olması, onu görmeye yetkisi olmayan birine döndürülmesi için gerekçe değildir.

Beklenmeyen hata ise genel bir 500'dür. Onu da 403 ile 503'ü de aynı merkezi işleyici üretir. Gövdenin biçimi, HTTP API'lerinin hata yanıtları için RFC 9457'nin tanımladığı **Problem Details** yapısıdır (Temmuz 2023, RFC 7807'nin yerini aldı). `correlationId` standart alanlardan biri değil, RFC'nin izin verdiği uzantı alanlarından biridir:

```ts
function toProblem(err: unknown, ctx: { actor: string; action: string; resource: string }) {
  const correlationId = randomUUID();
  const [status, slug, title] =
    err instanceof Forbidden ? [403, "forbidden", "Bu işlem için yetkin yok"]
    : err instanceof PolicyUnavailable ? [503, "authz-unavailable", "Yetki kararı şu an alınamıyor"]
    : [500, "unexpected", "Beklenmeyen bir hata oluştu"];

  const causes: string[] = [];
  for (let e: unknown = err; e instanceof Error; e = e.cause) causes.push(e.message);
  log.warn("istek tamamlanamadı", { correlationId, status, ...ctx, causes });

  return {
    status,
    headers: status === 503 ? { "retry-after": "5" } : {},
    body: { type: `https://docs.example.test/problems/${slug}`, title, status, correlationId },
  };
}
```

Politika servisi kapalıyken istemci şunu alır:

```http
HTTP/1.1 503 Service Unavailable
Content-Type: application/problem+json
Retry-After: 5

{
  "type": "https://docs.example.test/problems/authz-unavailable",
  "title": "Yetki kararı şu an alınamıyor",
  "status": 503,
  "correlationId": "fdf6cb60-dd8d-40c9-83f6-545b8ee7c834"
}
```

Aynı anda kayda düşen satır:

```json
{
  "msg": "istek tamamlanamadı",
  "correlationId": "fdf6cb60-dd8d-40c9-83f6-545b8ee7c834",
  "status": 503,
  "actor": "editor",
  "action": "document:share",
  "resource": "doc-11",
  "causes": ["policy decision unavailable", "fetch failed", "connect ECONNREFUSED 127.0.0.1:52631"]
}
```

Ayrıntı kaybolmuyor; yer değiştiriyor. Bağlantının hangi adreste reddedildiği yalnızca kayıtta duruyor. `correlationId` alanı, yani **korelasyon kimliği (correlation id)**, istemcinin elindeki yanıtla bu satırı birbirine bağlar: kullanıcı bu değeri destek ekibine iletir, ekip ayrıntıyı kayıtta bulur. Kayıt tarafının gereksinimi `v5.0.0-16.3.4` (ikinci seviye): beklenmeyen hataların ve arka uçtaki TLS hataları gibi güvenlik kontrolü hatalarının kaydedilmesi. Ret de aynı işleyiciden geçtiği için, bu yolda `v5.0.0-16.3.2`'nin ikinci seviyede istediği başarısız yetki denemesi kaydı da oluşur. Üçüncü seviye, verilen izinler dahil bütün yetki kararlarının kaydını ister; bu kod izni yalnızca sayar, üçüncü seviyeyi hedefliyorsan izni de kaydetmen gerekir.

Kayda hata nesnesinin tamamı değil, seçilmiş alanlar yazılır; hata nesnesi, isteğin başlıklarını ve onlarla birlikte belirteci de taşıyabilir. Seçilen `causes` alanı da bütünüyle güvenli değildir, çünkü hata iletisi serbest metindir. Politika servisi JSON yerine başka bir şey döndürdüğünde Node'un ayrıştırma hatası yanıtın ilk karakterlerini iletiye koyar. Bu yüzden iletiler kayda girmeden kısaltılıp süzülmelidir. Oturum bilgisi ve belge içeriği de kayda girmez.

## Gereksinimden teste: hata matrisi

ASVS 5.0.0'ın V16.5 bölümü hata işlemeyi dört gereksinimle yazıyor. Kayıt ve iş mantığı bölümlerinden birer gereksinimle birlikte bu servisteki karşılıkları ve kanıtları şöyle:

| Gereksinim | Bu serviste | Kanıt |
|---|---|---|
| `v5.0.0-16.5.3` (L2) | Yetki kararı alınamazsa paylaşım oluşmaz | hata matrisi testi |
| `v5.0.0-16.5.1` (L2) | İstemci genel mesaj alır, iç ayrıntı almaz | yanıt gövdesi testi |
| `v5.0.0-16.5.2` (L2) | Politika servisi düşünce istek asılı kalmaz, güvenli biçimde geri döner | matrisin zaman aşımı ve bağlantı reddi satırları |
| `v5.0.0-16.5.4` (L3) | Yakalanmayan istisna kayda düşer, süreç ayakta kalır, istemci 500 alır | son çare işleyici testi |
| `v5.0.0-16.3.4` (L2) | Karar alınamadığı kaydedilir | kayıt testi |
| `v5.0.0-2.3.3` (L2) | Paylaşım ile denetim olayı birlikte yazılır ya da hiç yazılmaz | geri alma testi |

`v5.0.0-16.5.3` metninde fail-open adıyla geçiyor: uygulama, bir istisna oluştuğunda bile kontrollü ve güvenli biçimde başarısız olmalı ve doğrulama mantığından gelen hatalara rağmen bir işlemin yapılması gibi fail-open durumlarını önlemelidir. Bunu sınayan test, politika servisinin verebileceği bozuk cevapları tek tek verdirir. **Hata enjeksiyonu (fault injection)**, bağımlılığa testte bilerek hata verdirmektir; dışarıdan test eden birinin ulaşamadığı yolu içeriden açar. Hata ağın öbür ucunda üretiliyor: `POLICY_URL` testte `fakePolicy` adlı küçük bir yerel HTTP sunucusunu gösterir ve her satır o sunucunun cevabını değiştirir.

```ts
const brokenAnswers: Array<[string, http.RequestListener | "kapalı"]> = [
  ["zaman aşımı", () => {}], // cevap hiç gelmez
  ["bağlantı reddi", "kapalı"], // sunucu portu dinlemez
  ["5xx", (_req, res) => { res.writeHead(503).end('{"error":"overloaded"}'); }],
  ["5xx, gövdesinde izin", (_req, res) => { res.writeHead(503).end('{"allowed":true}'); }],
  ["boş nesne", (_req, res) => { res.end("{}"); }],
  ["yanlış tip", (_req, res) => { res.end('{"allowed":"true"}'); }],
  ["adı değişmiş alan", (_req, res) => { res.end('{"permitted":false}'); }],
  ["JSON değil", (_req, res) => { res.end("<html>bakım</html>"); }],
];

describe.each(brokenAnswers)("politika servisi: %s", (_name, answer) => {
  it("503 döner, paylaşım ve denetim olayı oluşmaz, iç ayrıntı sızmaz", async () => {
    await fakePolicy.use(answer);
    const res = await api.as(viewer).post(`/documents/${doc.id}/shares`, {
      recipient: "alici@example.test",
    });

    expect(res.status).toBe(503);
    expect(await shares.countFor(doc.id)).toBe(0);
    expect(await auditOutbox.countFor(doc.id)).toBe(0);
    const problem = await res.json();
    expect(Object.keys(problem).sort()).toEqual(["correlationId", "status", "title", "type"]);
    expect(problem.title).toBe("Yetki kararı şu an alınamıyor");
  });
});

it("denetim kaydı yazılamazsa paylaşım geri alınır", async () => {
  await fakePolicy.use((_req, res) => { res.end('{"allowed":true}'); });
  auditOutbox.failNextInsert(new Error("disk full"));
  const res = await api.as(editor).post(`/documents/${doc.id}/shares`, {
    recipient: "alici@example.test",
  });

  expect(res.status).toBe(500);
  expect(await shares.countFor(doc.id)).toBe(0);
});
```

Daha kısa bir yol, `policy.check` fonksiyonunu hata veren bir sahtesiyle değiştirmek olurdu. O zaman zaman aşımını koyan, durum koduna bakan ve gövdeyi ayrıştıran kod hiç çalışmaz. Denendi: `check`'e her hatada `{ allowed: true }` döndüren bir `catch` eklenince fonksiyonu değiştiren matris yeşil kaldı, sunucuyu bozan matrisin sekiz satırından beşi kırmızıya döndü.

Satırlar rastgele değil: her biri ilk kırılgan sürümde paylaşım oluşturan bir cevaptır. "Adı değişmiş alan" satırı, servis ayaktayken ve açıkça "hayır" derken oluşan fail-open'ı yakalar; "yanlış tip" satırı `"true"` dizgesinin bir izin olmadığını sabitler; "5xx, gövdesinde izin" satırı `res.ok` denetimi silinirse kırılır. Yanıt denetimi yasak sözcük aramıyor, izinli alanları sayıyor: hangi ayrıntının sızacağını önceden bilemezsin, neyin çıkabileceğini bilirsin. Açık ret için 403 ve sıfır paylaşım, açık izin için 201 ve tam olarak bir giden kutusu satırı bekleyen iki test de matrisin yanında durur; yoksa her şeyi reddeden bir kod da bu testleri geçerdi. Tabloda adı geçen iki test daha var: kayıt testi, yanıttaki `correlationId` ile kayıtta tam bir satır bulunduğunu denetler; son çare testi, beklenmeyen bir istisnada 500 döndüğünü ve sürecin sonraki isteği karşıladığını.

OWASP'ın test rehberi aynı soruya dışarıdan yaklaşır. WSTG'nin hata işleme testi (`WSTG-ERRH-01`, v4.2) mevcut hata çıktısını bulmayı ve farklı çıktıları çözümlemeyi hedefler: girdi noktalarını beklenmeyen veriyle zorlamak, ayrıştırıcıyı bozacak girdiler göndermek, HTTP kurallarını kıran istekler denemek. Rehberin bir uyarısı, durum koduna bakmayan kodla aynı yere düşer: hatalar bazen bir başarı koduyla ve hata gövdesiyle, bazen bir yönlendirmenin arkasında döner. Dış test istemciye neyin sızdığını bulur; hata enjeksiyonu bağımlılık bozulduğunda kodun hangi dala düştüğünü bulur. İkisi birbirinin yerine geçmez.

Matrisin kanıtlamadığı şey de yazılmalı. Test yalnızca saydığın hata türlerini ve bu kod yolunu sınar. Toplu paylaşım ya da yönetici içe aktarması gibi `authorize` çağrısını hiç yapmayan ikinci bir yol varsa matris yeşil kalır. Politika servisi yanlış "evet" diyorsa ya da cevabına izni bir koşula bağlayan yeni bir alan eklendiyse de yeşil kalır, çünkü kod tanımadığı alana bakmaz. Top 10'u okuduğumuz yazıdaki "sıfır bulgu" raporunun sorunu burada küçük ölçekte tekrar ediyor: kanıt, kapsadığı kadar konuşur.

## Üretimde: sinyal ve bedel

Üretimde izlenecek şey, kararın üç sonucunun ayrı ayrı sayılmasıdır: izin, ret ve nedeniyle birlikte karar alınamadı. Karar alınamadı oranındaki artış bir bağımlılık olayıdır ve uyarı üretmelidir; ret oranındaki kullanıcı başına sıçrama bir kötüye kullanım sinyali olabilir. Bir yerde bilinçli bir fail-open yolu bırakıldıysa onun da sayacı olmalı ve beklenen değeri sıfırdır. Hazırlık ortamında politika servisine düzenli aralıklarla hata verdirip 503 beklemek, testin üretime benzeyen bir ortamda da geçerli kaldığını gösterir.

Fail-closed'un bedeli erişilebilirliktir. Paylaşım artık en çok politika servisi kadar ayaktadır. İkisi de yüzde 99,9 ayakta ve arızaları birbirinden bağımsızsa, 30 günde 43 dakikalık kesinti yaklaşık 86 dakikaya çıkar (43.200 dakikanın binde biri 43,2; iki servisinki birlikte 86,4). Politika servisini zayıflatabilen bir saldırgan yetkisiz paylaşım üretemez ama yetkili paylaşımı da durdurabilir. Bu, bir gizlilik riskini bir erişilebilirlik riskine çevirmektir; çoğu durumda doğru takastır, yine de bir takastır. ASVS'nin `v5.0.0-16.5.2` gereksinimi tam bu durumu konu alır: dış kaynağa erişim başarısız olduğunda uygulamanın devre kesici ya da kontrollü bozulma (graceful degradation) gibi desenlerle güvenli çalışmaya devam etmesi.

Kısa zaman aşımı, bekleyen isteklerin birikmesini sınırlar. Saniyede 200 paylaşım isteği gelirken politika servisi susarsa 800 ms'lik eşikle aynı anda en çok 160 istek bekler (200 × 0,8); eşik 30 saniye olsaydı 6.000 istek beklerdi ve onların tuttuğu bağlantılar paylaşım dışındaki özellikleri de batırabilirdi. **Devre kesici (circuit breaker)** bir adım öteye gider: belirli bir süre içindeki hata sayısı bir eşiği geçince çağrıyı bir süre hiç yapmaz, hemen hata döndürür; süre dolunca birkaç denemeye izin verir ve servis düzeldiyse normale döner. Desen, çağrı yapılmadığında hata yerine varsayılan bir değer döndürmeye de izin verir. Yetki çağrısında bu değer hiçbir zaman izin olamaz, yoksa kesici, kurduğumuz korumayı tek ayarla kaldırır. Açık devre de karar alınamadı demektir.

Bağımlılığı azaltmanın cazip yolu kararları önbelleğe almaktır ve burada başka bir gereksinimle karşılaşırsın. `v5.0.0-8.3.2` (üçüncü seviye), yetki kararlarının dayandığı değerlerdeki değişikliklerin hemen uygulanmasını ister; uygulanamıyorsa yetkisi kalkmış bir kullanıcının işlemini fark edip uyaran ve geri alan telafi edici kontroller ister ve bu alternatifin bilgi sızıntısını önlemeyeceğini açıkça not eder. "İzin" kararını beş dakikalığına önbelleğe almak, yetkisi alınan bir kullanıcının beş dakikaya kadar daha paylaşım yapabilmesi demektir. Bu süre tehdit modeline yazılmış bir kabul olmalıdır, bir yan etki değil.

Fail-open bazen meşru bir ürün kararıdır. Bu bir standardın maddesi değil, bizim mühendislik ölçütümüz: dört koşul birlikte sağlanmalı. Karar gizliliği ya da bütünlüğü korumuyordur (örneğin erişimi değil maliyeti koruyan bir kota); aşağı akışta kötüye kullanımı yakalayacak başka bir kontrol vardır; fail-open süre ve kapsamla sınırlıdır; ve görünürdür. İkinci koşulu Kubernetes belgelerinde görebilirsin: nesneyi değiştiren kancaların `Ignore` ile açık bırakılmasını, son durumun ise ayrı bir doğrulama denetiminden geçirilmesini öneriyorlar. Envoy'un `failure_mode_allow_header_add` ayarı son koşula iyi bir örnek: iki ayar birden açıkken yetki servisi ulaşılamaz olduğunda veya 5xx döndürdüğünde isteğe `x-envoy-auth-failure-mode-allowed: true` başlığı eklenir ve arkadaki servis isteğin hangi koşulda geçtiğini bilir. Bir kullanıcının veri üzerindeki eylemini yetkilendiren bir karar ilk koşulu hiçbir zaman sağlamaz.

Bu, veri erişiminde durmanın her zaman daha az zararlı olduğu anlamına gelmez. Acil serviste hekim hasta kaydını açamıyorsa, beklemenin zararı yetkisiz bir bakışın zararını aşabilir. Orada çare, hata anında kendiliğinden açılan bir kapı değil, ayrı bir acil erişim yoludur: kimliği belli bir kişi gerekçesini yazarak kullanır, kapsamı dar ve süresi kısadır, her kullanım sonradan incelenir. NIST SP 800-53 bunu, erişim denetiminin kaydı tutularak aşılması adıyla ayrı bir denetim olarak tanımlıyor ve gerekçesinde insan hayatına yönelik tehdidi örnek veriyor. Bu yol fail-open sayılmaz, çünkü kararı arıza vermez; bir insan verir ve üstlenir.

## Karar kartı

- **Varsayım:** "Politika servisi her zaman cevap verir; vermezse kullanıcıyı engellemek daha kötüdür."
- **Güven sınırı:** Uygulama ile politika servisi arasındaki çağrı. Karar sürecin dışından gelir; her biçimde gelebilir ya da hiç gelmeyebilir.
- **Karar:** Yalnızca geçerli biçimdeki açık izin geçer; ret 403, karar alınamadı 503 olur. Paylaşım ve denetim olayı tek veritabanı işleminde yazılır. İstemci genel bir hata alır, ayrıntı korelasyon kimliğiyle kayda gider.
- **Somut risk:** Politika servisi yavaşken ya da cevabındaki alanın adı değiştiğinde yetkisiz paylaşım bağlantısı üretilmesi; denetim kaydı olmayan paylaşım.
- **Doğrulanabilir özellik:** `v5.0.0-16.5.3`: karar alınamadığında paylaşım oluşmaz; `v5.0.0-16.5.1`: hata yanıtı iç ayrıntı taşımaz; `v5.0.0-2.3.3`: paylaşım ile denetim olayı birlikte yazılır ya da hiç yazılmaz.
- **Negatif test:** Politika servisini ağın öbür ucundan bozan sekiz satırlık hata matrisi (zaman aşımı, bağlantı reddi, 5xx, gövdesinde izin taşıyan 5xx, boş nesne, yanlış tip, adı değişmiş alan, JSON olmayan gövde): her satırda 503, sıfır paylaşım, sıfır denetim olayı. Yanında açık ret ve açık izin testleri. Denetim yazımı hata verirse paylaşım geri alınır.
- **Üretimde sinyal:** İzin, ret ve karar alınamadı sayaçları ayrı tutulur; karar alınamadı oranına uyarı kurulur; bilinçli bir fail-open yolu varsa sayacının beklenen değeri sıfırdır.
- **Kalan risk:** Fail-closed, paylaşımın erişilebilirliğini politika servisine bağlar; karar önbelleği iptal gecikmesi yaratır; hata matrisi yalnızca saydığı hata türlerini ve bu kod yolunu kanıtlar, `authorize` çağrısını atlayan ikinci bir yolu bulmaz.

### Sırada ne var

Burada bozduğumuz çağrının güven sınırı olduğunu baştan biliyorduk. Gerçek bir özellikte kaç güven sınırı ve kaç hata yolu olduğunu kod yazılmadan nasıl çıkarırsın? Sıradaki yazı bunu bir dosya yükleme hattının veri akışını çizerek yapıyor: tehdit modelleme.

## Kaynakça

- van der Stock, A., Glas, B., Smithline, N., Janca, T. & Gigler, T. (2025). *A10:2025 – Mishandling of Exceptional Conditions*. OWASP Top 10:2025. OWASP Foundation. Erişim: 23 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A10_2025-Mishandling_of_Exceptional_Conditions/)
- MITRE. *CWE-390: Detection of Error Condition Without Action*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/390.html)
- MITRE. *CWE-636: Not Failing Securely*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/636.html)
- Envoy Project (2026). *External Authorization (proto): failure_mode_allow, status_on_error, failure_mode_allow_header_add; HTTP yetki servisinin 200 yanıtı*. Envoy v1.40.0 belgeleri. Erişim: 23 Aralık 2026. [Bağlantı](https://www.envoyproxy.io/docs/envoy/v1.40.0/api-v3/extensions/filters/http/ext_authz/v3/ext_authz.proto)
- The Kubernetes Authors. *Dynamic Admission Control: Failure policy*. Kubernetes belgeleri. Erişim: 23 Aralık 2026. [Bağlantı](https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/#failure-policy)
- Fielding, R., Nottingham, M. & Reschke, J. (2022). *HTTP Semantics* (RFC 9110) — 9.2.2 eşgüçlü yöntemler, 15.5.4 ve 15.6.4 durum kodları. IETF. [Bağlantı](https://www.rfc-editor.org/rfc/rfc9110)
- WHATWG. *Fetch Standard* — fetch() yönteminin ağ hatası dışında yanıtla çözülmesi. Yaşayan standart. Erişim: 23 Aralık 2026. [Bağlantı](https://fetch.spec.whatwg.org/)
- OWASP ASVS Projesi (2025). *OWASP Application Security Verification Standard 5.0.0*. OWASP Foundation. [V16 Security Logging and Error Handling](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x25-V16-Security-Logging-and-Error-Handling.md), [V2 Validation and Business Logic](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x11-V2-Validation-and-Business-Logic.md), [V8 Authorization](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x17-V8-Authorization.md)
- nginx. *Module ngx_http_auth_request_module*. Erişim: 23 Aralık 2026. [Bağlantı](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html)
- MITRE. *CWE-252: Unchecked Return Value*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/252.html)
- WHATWG. *DOM Standard* — AbortSignal.timeout() ve TimeoutError. Yaşayan standart. Erişim: 23 Aralık 2026. [Bağlantı](https://dom.spec.whatwg.org/)
- Richardson, C. *Pattern: Transactional outbox*. microservices.io. Erişim: 23 Aralık 2026. [Bağlantı](https://microservices.io/patterns/data/transactional-outbox.html)
- MITRE. *CWE-209: Generation of Error Message Containing Sensitive Information*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/209.html)
- Nottingham, M., Wilde, E. & Dalal, S. (2023). *Problem Details for HTTP APIs* (RFC 9457). IETF. [Bağlantı](https://www.rfc-editor.org/rfc/rfc9457)
- OWASP WSTG Projesi (2020). *Web Security Testing Guide v4.2* — WSTG-ERRH-01: Testing for Improper Error Handling. OWASP Foundation. [Bağlantı](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/08-Testing_for_Error_Handling/01-Testing_For_Improper_Error_Handling/)
- Microsoft (2025). *Circuit Breaker pattern*. Azure Architecture Center. Erişim: 23 Aralık 2026. [Bağlantı](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
- The Kubernetes Authors. *Admission Webhook Good Practices*. Kubernetes belgeleri. Erişim: 23 Aralık 2026. [Bağlantı](https://kubernetes.io/docs/concepts/cluster-administration/admission-webhooks-good-practices/)
- Joint Task Force (2020). *Security and Privacy Controls for Information Systems and Organizations* (NIST SP 800-53, Rev. 5) — AC-3(10). NIST. [Bağlantı](https://doi.org/10.6028/NIST.SP.800-53r5)
