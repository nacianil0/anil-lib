---
article_id: article_92b34d29-8459-4373-b248-5b8bbe14bca5
title: "Güvenli Varsayılanlar: Yapılandırma Bir Güvenlik Kararıdır"
slug: guvenli-varsayilanlar-yapilandirma
category: design-and-configuration
level: advanced
reading_order: 4
summary: "Bir belge ürününün yapılandırma incelemesinden çıkan dört bulgu üzerinden, kimsenin yazmadığı ya da adı yanıltan bir ayarın üretimde nasıl güvensiz tarafa düştüğünü ve açılışta, testte, çalışırken nasıl yakalanacağını gösterir."
tags:
  - guvenli-varsayilan
  - yapilandirma
  - a02-2025
  - xxe
  - saldiri-yuzeyi
content_hash: sha256:0d73957e3ec109e9873bf46d27b109e88bae6267522a7da79155cc7d03ab539f
classification_version: 1
classification_batch: 1
revised_at: "2026-12-24"
revision_note: "Düzeltildi: iki ortamın aynı olması ayarın doğru olduğunu göstermez, kaymayı canlı sistemi depoyla karşılaştırmak bulur. .NET'te XXE koruması kurulu sürüme değil hedef sürüme bağlıdır."
---
## Hazırlıkta çalışıyordu

Tehdit modelini çizdiğimiz önizleme özelliği incelemeden geçti ve sürüm adayına girdi. Aday üretime çıkmadan önce ekip, hazırlık (staging) ve üretim ortamlarının etkin yapılandırmasını, yani çalışan sürecin gerçekten kullandığı değerleri, ilk kez yan yana koyuyor. İki ortama aynı yapı çıktısı (build artifact) dağıtılıyor ve ekip farkın birkaç adres ile kimlik bilgisinden ibaret olmasını bekliyor. Beklenti doğru çıkıyor, adresler dışında fark yok. Sorun da burada: değerleri ilk kez biri okuyunca, iki ortamın aynı dört yanlış değeri taşıdığı görülüyor.

| Bulgu | Aday üretime çıktığında etkin olacak değer | Değeri kim yazdı |
|---|---|---|
| `/internal/debug` uçları | açık, kimlik doğrulamasız | Kimse; `DEBUG_ROUTES` tanımsızken uçları açan koşulu ekip yazmış |
| XML içe aktarma ayrıştırıcısı | dış varlıkları yüklüyor | Uygulama kodu: bir müşterinin dosyası için eklenen `noent: true` |
| Beklenmeyen hatanın yanıtı | yığın izi | Kimse; yeni konteyner imajında `NODE_ENV` yok, yokluğu geliştirme kipi saymayı çerçevenin yazarları seçmiş |
| Önizleme işçisinin depolama rolü | bütün depolama alanında okuma, yazma, listeleme (üretimde şimdiden böyle) | Bir operatör: hazırlıkta hata ayıklamak için genişletilen rolü konsoldan üretime kopyalamış |

Son iki değer hiçbir dosyada görünmüyor: `NODE_ENV` tanımlı değil, rol konsoldan değişmiş. İlk ikisi ise kodda duruyor, ama adlarına bakan biri ne yaptıklarını göremiyor. Bu iki durumun çaresi farklı. Görünmeyen değer için bekleneni depoya yazıp çalışan sistemi onunla karşılaştırmak, görünen değerin de davranışını sınamak gerekir.

Hata ayıklama uçları yüklü yapılandırmayı ve ortam değişkenlerini döküyor: kimliği doğrulanmamış bir istemci için gizli değerlere giden en kısa yol. XML ayrıştırıcısı, içe aktarma yetkisi olan her kullanıcının sunucudaki bir dosyayı içe aktarılan belgenin içine çekmesine izin veriyor. Yığın izi kaynak yollarını, kütüphane adlarını ve iç bağlantı hedeflerini anlatıyor. Genişletilmiş rol ise tehdit modelleme yazısında iki öneke daralttığımız işçi yetkisini, kimse fark etmeden geri açmış.

Dördü de Top 10:2025'in A02 kategorisine, güvenlik yapılandırma hatasına (Security Misconfiguration) giriyor. Kategori sayfası ortak kökü de adlandırıyor: tekrarlanabilir bir sertleştirme süreci olmayan sistemler daha yüksek risk altındadır.

Kırılan varsayım iki parçalı: varsayılanlar güvenlidir ve iki ortam aynıysa ayar doğrudur. Saldırganın yeteneği bulguya göre değişiyor: hata ayıklama ucu ve hata yanıtı için internetteki herhangi biri, XML için içe aktarma yetkisi olan herhangi bir kullanıcı, depolama rolü için tehdit modelinde konuştuğumuz gibi işçiyi ele geçiren biri. Güven sınırı bu kez incelenmiş yapılandırma kaynağı ile çalışan sürecin etkin değeri arasında. Bir varsayılandan, bir ortam değişkeninden ya da konsoldan gelen değer bu sınırı incelenmeden aşıyor.

## Varsayılan kimin kararı?

Tabloda iki kez "Kimse" yazıyor, ama iki kararın da bir sahibi var. `NODE_ENV` yokken geliştirme kipini seçen, çerçevenin yazarları; `DEBUG_ROUTES` yokken uçları açan ise ekibin kendi koşulu. Ayarı yazmamak, kararı varsayılanı yazana bırakmaktır. **Güvenli varsayılan (secure by default)**, bu kararın korunan tarafa verilmiş olmasıdır. OWASP'ın önleyici kontroller listesi Proactive Controls 2024, C5 maddesinde bunu şöyle açıyor: yazılım kapsamlı bir kullanıcı yapılandırması gerektirmeden güvenli bir durumda başlar ve varsayılan ayar her zaman en güvenli seçenektir.

Etkin değerin nereden geldiğini bulmak için katmanlara bakmak gerekir. Tipik bir serviste bir ayar en az beş katmandan geçer: kütüphanenin ya da çerçevenin varsayılanı, **kod deposundaki (repository)** yapılandırma dosyası, ortam değişkeni, uygulama kodunun kendi değeri ve çalışma anında elle yapılan değişiklik. Etkin değer, onu son yazan katmanın değeridir; hiçbir katman yazmadıysa varsayılan kazanır. Hangi katmanın "son" sayıldığını ise ayarı okuyan kod belirler ve sıra üründen ürüne değişir. Express'te kodda unutulmuş bir `app.set("env", "development")`, ortamda `NODE_ENV=production` yazsa bile kazanır; bunu 5.3.0'da denedik ve istemciye yığın izi gitti. Ortam değişkenine bakıp "üretim kipindeyiz" demek bu yüzden yetmez, etkin değeri sormak gerekir (Express'te `app.get("env")`).

Şekil 1 iki bulguyu ilk dört katmanda izliyor. Beşinci katman, elle değişiklik, Şekil 2'nin konusu.

![İki sütun, her biri yukarıdan aşağıya beş kutu. Sol sütun hata yanıtının ayrıntısı: vurgulu kutu çerçeve varsayılanı, NODE_ENV yoksa development: yığın izi; kesikli kutular kod deposundaki yapılandırma, ortam değişkeni ve uygulama kodu, üçü de değer yazmıyor; etkin değer, istemciye yığın izi. Altındaki kutu açılış denetimi: dağıtılan ortamda NODE_ENV=production şart. Sağ sütun XML dış varlıkları: kütüphane varsayılanı, dış varlık yüklenmez; kesikli kutular kod deposundaki yapılandırma ve ortam değişkeni; vurgulu kutu uygulama kodu, noent: true, bir müşteri dosyası için; etkin değer, dış varlıklar yüklenir. Altındaki kutu kanarya testi: belge 400 almazsa yapı ilerlemez.](assets/etkin-degerin-katmanlari.svg "Şekil 1 — Etkin değeri hangi katman yazdı ve onu hangi denetim yakalar")

Hata yanıtı sütununda değeri yazan tek katman çerçevenin varsayılanı. Express 5.3.0'ın varsayılan hata işleyicisini sağlayan finalhandler 2.1.1, ortamı sırasıyla kendisine verilen seçenekten, `NODE_ENV` değişkeninden ya da ikisi de yoksa `development` diye belirler ve ortam tam olarak `production` değilse yanıt gövdesine `err.stack` koyar. Express'in belgesi de varsayılan işleyicinin yığın izini istemciye yazdığını, istisnanın üretim ortamı olduğunu söyler. Davranışı yerelde, her isteği bir hatayla bitiren küçük bir sunucuyla ölçtük (kendi deneyimiz: Node.js 24.22, finalhandler 2.1.1, boş bir klasöre kurulu). Komutlar Bash için; PowerShell'de değişkeni önce `$env:NODE_ENV = "staging"` ile ver.

```ts
// probe.mts: Node.js 24 tür bildirimlerini ayıklayarak doğrudan çalıştırır.
import { createServer } from "node:http";
import finalhandler from "finalhandler";

const server = createServer((req, res) => {
  finalhandler(req, res, { onerror: () => {} })(new Error("db: connection refused (pg-primary.internal:5432)"));
});

server.listen(0, "127.0.0.1", async () => {
  const { port } = server.address() as { port: number };
  const res = await fetch(`http://127.0.0.1:${port}/`);
  const pre = (await res.text()).match(/<pre>([\s\S]*?)<\/pre>/)?.[1] ?? "";
  const firstLine = pre.split("<br>")[0].replaceAll("&nbsp;", " ").trim();
  console.log(`NODE_ENV=${process.env.NODE_ENV ?? "(yok)"} -> ${res.status} ${firstLine}`);
  server.close();
});
```

```text
$ node probe.mts
NODE_ENV=(yok) -> 500 Error: db: connection refused (pg-primary.internal:5432)
$ NODE_ENV=staging node probe.mts
NODE_ENV=staging -> 500 Error: db: connection refused (pg-primary.internal:5432)
$ NODE_ENV=Production node probe.mts
NODE_ENV=Production -> 500 Error: db: connection refused (pg-primary.internal:5432)
$ NODE_ENV=production node probe.mts
NODE_ENV=production -> 500 Internal Server Error
```

Dört çalıştırmanın üçünde istemci hatanın metnini alıyor; gövdenin sonraki satırları dosya yollarıyla birlikte yığın izini taşıyor. Hata yolunu incelediğimiz yazıdaki CWE-209 zayıflığının başka bir hâli bu: orada veritabanı şeması sızıyordu, burada iç ağdaki bir sunucunun adı ve portu. `staging` meşru bir ortam adı, ama çerçeve için `production` olmayan her değer geliştirme demek. `Production` da büyük harfle yazıldığı için aynı kapıdan geçemiyor. Güvenli davranış tam olarak doğru yazılmış tek bir dizgeye bağlı; dizgenin yokluğu ya da küçük bir yazım farkı güvensiz tarafa düşüyor.

Hata yolu yazısında istemciye genel bir hata dönen, ayrıntıyı korelasyon kimliğiyle kayda gönderen merkezi bir işleyici kurmuştuk. Buradaki yanıtın ondan gelmemesinin nedeni basit: önizleme uçları ayrı bir Express uygulamasında açılmış ve merkezi işleyici ona takılmamış. İşleyici her uygulamaya ayrı takılır; unutulduğu yerde kararı yine varsayılan verir. Düzeltmenin ilk yarısı bu yüzden işleyiciyi takmak. İkinci yarısı `NODE_ENV`, çünkü işleyici yerindeyken de çerçevenin varsayılanı devreye girebilir: işleyicinin kendisi hata verirse Express bu yeni hatayı varsayılan işleyiciye götürür. Denediğimizde `production` olmayan ortamda istemci yine yığın izini aldı.

## Varsayılan bir sürüm özelliğidir

XML sütununda kütüphanenin varsayılanı güvenliydi ve onu uygulamanın kendi kodu ezdi. Nasıl olduğunu görmek için XML'de **varlığın (entity)** ne olduğunu bilmek gerekiyor. Varlık, belgenin başındaki `DOCTYPE` bildiriminde tanımlanan bir kısaltmadır; metnin içinde `&ad;` diye çağrılır:

```xml
<!DOCTYPE import [
  <!ENTITY firma "Örnek A.Ş.">
  <!ENTITY x SYSTEM "file:///srv/app/config/production.json">
]>
<import><title>&firma; faturası</title></import>
```

`firma` bir iç varlıktır, karşılığı belgenin içinde yazar. `x` bir dış varlıktır, karşılığı bir adrestir. (Tehdit modelindeki dış varlıkla, yani sistemin denetlemediği aktörle, yalnızca adı ortak.) Ayrıştırıcı `&x;` yerine metin koyacaksa önce o metni elde etmek zorundadır; bu da adresteki dosyayı okumak demektir.

Eski bir sistemden gelen bir müşterinin dosyaları iç varlık kullanıyordu ve içe aktarılan başlıklarda `Örnek A.Ş. faturası` yerine `&firma; faturası` görünüyordu. Ekip çözümü bir seçenekte buldu. Node.js'teki libxml2 bağlaması libxmljs2'nin kendi testleri de `noent` seçeneğini böyle masum bir işte gösterir, bir iç varlığı değerine çevirirken:

```diff
 // import/xml.ts
-const doc = libxml.parseXml(body);
+const doc = libxml.parseXml(body, { noent: true }); // müşterinin dosyasındaki varlıklar çözülsün
 const title = doc.get("title").childNodes().map((n) => n.toString()).join("");
```

"No entity" gibi okunan ad yanıltıyor. libxml2'nin belgesine göre seçenek, adındaki karışıklığa rağmen, varlıkların yerine konmasını açar ve bununla birlikte dış varlıkların yüklenmesini de açar; belge bunu tehlikeli diye niteler. OWASP'ın XXE önleme rehberi libxml2'nin 2.9 sürümünden beri dış varlıkları varsayılan olarak yüklemediğini yazıyor. Bu tek satır o varsayılanı geri aldı. Artık içe aktarma yetkisi olan herkes, başlığına `&x;` yazdığı bir belgeyle sunucudaki bir dosyanın içeriğini kendi belgesinin başlığı olarak okuyabilir. Zayıflığın sözlükteki kaydı CWE-611, kısaltması **XXE (XML External Entity)**.

Seçeneğe hiç gerek de yoktu. Aynı düğüm `toString()` yerine `.text()` ile okununca, seçeneksiz ayrıştırmada başlık `Örnek A.Ş. faturası` olarak geliyor, `&x;` içeren başlık ise boş dönüyor (kendi deneyimiz, libxmljs2 0.37.0). Bir gevşetmeyi açmadan önce, istediğin sonucu onsuz alıp alamadığını dene.

Bulguyu kapatmak için ilk önerilen değişiklik de bir seçenek adına güveniyordu: `{ noent: true, nonet: true }`, "ayrıştırıcının ağ erişimi kapatıldı, dış varlık artık hiçbir yere ulaşamaz" açıklamasıyla. Bunu bir **kanaryayla** sınayabilirsin. Kanarya, başka hiçbir yerde geçmeyen zararsız bir işaret metnidir; onu çıktıda görmek, dosyanın okunduğunu kanıtlar. (Kademeli dağıtımdaki kanaryayla ilgisi yok.) Dış varlık, içinde `KANARYA-7f3a` yazan yerel bir dosyayı gösterdiğinde:

```text
seçeneksiz                      -> ""
{ noent: true }                 -> "KANARYA-7f3a"
{ noent: true, nonet: true }    -> "KANARYA-7f3a"
```

`nonet` yalnızca ağ üzerinden yüklemeyi hedefler, `file://` ile gösterilen yerel dosya ise ağ değildir. libxml2'nin belgesi daha güvenli bir seçenek de öneriyor, `XML_PARSE_NO_XXE`; ama o 2.13 ile geldi ve libxmljs2 0.37.0'ın içinde 2.9.9 var (`libxml.libxml_version`). Okuduğun belge ile çalıştırdığın sürüm farklı olabilir. Bu paketin README'si artık bakılmadığını da söylüyor; yeni bir projede bakımı süren bir ayrıştırıcı seç.

Varsayılan, bir kütüphane adının değil, bir sürümün ve onunla verilen seçeneklerin özelliğidir. .NET Framework'te buna uygulamanın bildirdiği hedef de eklenir. `XmlDocument` dış varlıkları 4.5.2'den itibaren varsayılan olarak yüklemez, ama ölçü makinede kurulu sürüm değil, uygulamanın hedef sürümüdür. 4.8.1 kurulu bir makinede aynı programı iki kez derledik: hedefi 4.8 olan dosyayı okumadı, hedefini hiç bildirmeyen okudu. OWASP rehberi ASP.NET için aynı uyarıyı yapar: `Web.config` içindeki `httpRuntime` etiketinin `targetFramework` değeri yazılmamışsa davranış güvensizdir. "Sunucularımız 4.8" cümlesi bu yüzden bir güvence vermez; eksik bir bildirim de karar vermiştir.

Düzeltmede ayrıştırıcı tek bir yerden, hiçbir seçenek almadan çağrılıyor ve `DOCTYPE` taşıyan belge içe aktarılmadan reddediliyor:

```ts
// import/xml.ts: XML'in ayrıştırıldığı tek yer.
export function parseImport(body: Buffer) {
  const doc = libxml.parseXml(body); // seçenek yok: dış varlık yüklenmez
  if (doc.getDtd() !== null) throw new ImportRejected("DOCTYPE kabul edilmiyor"); // uç bunu 400'e çevirir
  return doc;
}
```

Belgede `DOCTYPE` olup olmadığına metin araması değil, ayrıştırıcı karar veriyor. Gövdede `<!DOCTYPE` arayan bir süzgeci denediğimizde aynı saldırının UTF-16 ile kodlanmış hâlini kaçırdı, yorumunda bu sözcük geçen zararsız bir belgeyi ise reddetti. Ret, `noent`'i kaldırmaktan ayrı bir katman: ileride biri varlıkları yükleyen bir seçenek eklerse (`noent` tek değil, `dtdvalid` de aynı dosyayı okudu) belge yine içeri girmez. Her seçeneği kapsamaz: başka bir dosyayı etiketle çağırmaya izin veren `xinclude` açılınca, `DOCTYPE`'sız bir belge de aynı dosyayı okuttu. Asıl güvence, ayrıştırıcının seçeneksiz çağrılmasıdır. İçe aktarma biçimimizin `DOCTYPE`'a ihtiyacı yok; bedeli, o müşterinin eski dosyalarını göndermeden önce dönüştürmesi.

Seçeneği `XML_NOENT=true` gibi bir ortam değişkenine bağlamak sorunu çözmez, yerini değiştirir. Onu artık incelemeden geçen kod değil, değişkeni yazabilen kişi açar. Değişken bütün sürece uygulandığından, tek bir müşteri için açılan seçenek içe aktarma yetkisi olan herkese açılmış olur. ASVS 5.0.0'ın `v5.0.0-1.5.1` gereksinimi de (birinci seviye) ayrıştırıcının kısıtlayıcı yapılandırmayla çalışmasını ve dış varlık çözmenin kapalı olmasını ister.

Kararı sabitleyen test aynı kanaryayı kullanıyor:

```ts
it("DOCTYPE taşıyan belge reddedilir ve kanarya yanıtta görünmez", async () => {
  const canary = await testEnv.writeFile("xxe-kanarya.txt", "KANARYA-7f3a");
  const body = [
    '<?xml version="1.0"?>',
    `<!DOCTYPE import [<!ENTITY x SYSTEM "${pathToFileURL(canary).href}">]>`,
    "<import><title>&x;</title></import>",
  ].join("\n");

  const res = await api.as(editor).post("/imports", body, { "content-type": "application/xml" });

  expect(res.status).toBe(400);
  expect(await res.text()).not.toContain("KANARYA-7f3a");
  expect(await imports.countFor(editor.tenantId)).toBe(0);
});
```

Bu testi önce kırılgan sürümde koş ve kırmızı olduğunu gör. Adresi elle `"file://" + yol` diye kurarsan Windows'ta geçersiz olur; ayrıştırıcı belgeyi başka bir nedenle reddeder ve test açık yerinde dururken yeşil kalabilir. Test yanıtı ölçer, dosyanın okunup okunmadığını ölçmez: `noent` geri gelse ama `DOCTYPE` reddi yerinde kalsa yine geçer.

## Eksik değer hangi yöne düşer?

Hata ayıklama uçlarını açan satır şu:

```ts
// Kırılgan sürüm: eğitim amaçlı, kontrollü örnek.
// Kırılan özellik: ayar hiç verilmediğinde güvensiz taraf seçiliyor.
if (process.env.DEBUG_ROUTES !== "false") {
  app.use("/internal/debug", debugRouter); // yüklü yapılandırmayı ve ortam değişkenlerini döker
}
```

Hata yolunu incelediğimiz yazıdaki kırılgan yetki kontrolünü hatırla: yalnızca açık bir ret işlemi durduruyordu, ret olmayan her şey geçiyordu. Bu satır aynı koşulun yapılandırmadaki hâli: yalnızca açıkça yazılmış `false` uçları kapatıyor; değişkenin yokluğu, boş dizge, `False` ya da `0` açıyor. Hazırlıkta değişken bilerek `true` verilmişti ve uçlar beklendiği gibi açıktı; üretimde ise değişkeni kimse tanımlamadığı için açık olacaklar. Bu, CWE-489'un tarif ettiği durum: hata ayıklama kodu etkin hâlde sürüme çıkan bir ürün.

Koşulu `=== "true"` diye çevirmek yokluğu kapalı tarafa düşürür. Ama her ayarın düşebileceği güvenli bir taraf yoktur. "Hangi ortamdayım?" sorusunun ya da veritabanı adresinin güvenli bir varsayılanı olamaz; `NODE_ENV`'in varsayılanını da sen değil çerçeve seçer. Ölçüt şu: kendi kodunun okuduğu ve güvenli tarafı belli olan ayarın yokluğu o tarafa düşer, ötekilerin yokluğu süreci durdurur. Tanınmayan bir değer her durumda durdurur, çünkü birinin bir şey istediğini gösterir, ama ne istediği anlaşılmaz.

Kod iki değişken okuyor. `NODE_ENV` bir ortam adı değil, çerçevenin kipidir ve dağıtılan her ortamda `production` olmalıdır. Sürecin nerede çalıştığını ayrı bir değişken, `APP_ENV`, söyler. Böylece hazırlık kendi adını korur ama çerçeve orada da üretimdeki gibi davranır. Yapılandırma, süreç açılırken tek bir yerde doğrulanmış bir nesneye çevrilir:

```ts
const ENVS = ["development", "test", "staging", "production"] as const;

function flag(name: string, value: string | undefined): boolean {
  if (value === undefined || value === "false") return false; // yokluk kapalı tarafa düşer
  if (value === "true") return true;
  throw new ConfigError(`${name} "true" ya da "false" olmalı, bulunan ${JSON.stringify(value)}`);
}

export function loadConfig(source: Record<string, string | undefined>): AppConfig {
  const env = ENVS.find((e) => e === source.APP_ENV);
  if (!env) throw new ConfigError(`APP_ENV tanımsız ya da bilinmiyor: ${JSON.stringify(source.APP_ENV)}`);
  const deployed = env === "staging" || env === "production";

  const debugRoutes = flag("DEBUG_ROUTES", source.DEBUG_ROUTES);
  if (deployed && debugRoutes) throw new ConfigError(`${env}: hata ayıklama uçları açılamaz`);
  if (deployed && source.NODE_ENV !== "production") {
    throw new ConfigError(`${env}: NODE_ENV "production" olmalı, bulunan ${JSON.stringify(source.NODE_ENV)}`);
  }
  return { env, debugRoutes };
}

it.each([
  [{ APP_ENV: "production", NODE_ENV: "production" }, null],
  [{ APP_ENV: "production" }, /NODE_ENV/],
  [{ APP_ENV: "production", NODE_ENV: "Production" }, /NODE_ENV/],
  [{ APP_ENV: "staging", NODE_ENV: "production", DEBUG_ROUTES: "true" }, /hata ayıklama/],
  [{ APP_ENV: "development", DEBUG_ROUTES: "True" }, /DEBUG_ROUTES/],
  [{ APP_ENV: "prod", NODE_ENV: "production" }, /APP_ENV/],
  [{}, /APP_ENV/],
])("açılış denetimi: %o", (source, error) => {
  if (error) expect(() => loadConfig(source)).toThrow(error);
  else expect(loadConfig(source).debugRoutes).toBe(false);
});
```

Bu açılış denetimi, hata yolu yazısındaki fail-closed kararının yapılandırmadaki karşılığı ve aynı bedeli taşıyor: eksik ya da yanlış bir değer varsa servis açılmaz. Kademeli dağıtımda bu bedel küçüktür, eski örnekler ayakta kalır ve herkes yeni sürümün açılmadığını görür. Güvensiz bir değerle sessizce açılan süreci ise kimse görmez. Aynı `loadConfig`'i dağıtım hattında her ortamın değerleriyle bir kez kuru çalıştırırsan hata süreç açılmadan önce çıkar. Değer dağıtımdan sonra değişirse durum farklıdır: çalışan süreç bunu fark etmez, denetim ancak bir sonraki açılışta konuşur ve o gün yeni örnek açılmaz. Aradaki boşluğu birazdan göreceğimiz kayma denetimi kapatır.

Denetimin iki sınırı var. Yalnızca ona yazdığın kuralları uygular; listede olmayan bir ayar eskisi gibi varsayılanına güvenir. Bir de ortamın kendisi hakkında söylediğine inanır. Üretime yanlışlıkla `APP_ENV=development` ve `DEBUG_ROUTES=true` ile giden bir süreç hiçbir kurala takılmadan, uçları açık olarak başlar. Yazım hatası yakalanır, geçerli ama yanlış değer yakalanmaz.

## Kayma: aynı yapı, iki ortam

Dördüncü bulgu ötekilerden farklı: depolama rolünün doğru tanımı kod deposunda duruyor, tehdit modelleme yazısında yazdığımız iki önekli politika. Çalışan ortam ondan ayrışmış. Buna **yapılandırma kayması (configuration drift)** diyoruz: çalışan bir sistemin etkin yapılandırmasının, incelenmiş kaynağındaki tanımdan zamanla uzaklaşması. Şekil 2 bunun nasıl olduğunu iki yolla gösteriyor: biri inceleme sınırından geçer, öbürü onun etrafından dolaşır.

![Yapılandırmanın iki yolu. Solda Geliştirici, inceleme ister; oku kesikli inceleme sınırını geçerek kod deposuna gider: incelenmiş kaynak, config/ ve policy/. Kod deposundan Yapı ve dağıtım kutusuna, aynı yapı iki ortam; oradan Hazırlık ve Üretim kutularına, her biri etkin değer. Kayma denetimi kutusu, beklenen ile çalışanı karşılaştırır: noktalı oklarla kod deposundan beklenen değeri, Üretim'den çalışan değeri alır. Altta Operatör, konsol; vurgulu ok inceleme sınırına hiç uğramadan Üretim'e gider: incelemesiz yol, konsoldan elle değişiklik; kod deposunda iz yok, kayma doğar.](assets/yapilandirmanin-iki-yolu.svg "Şekil 2 — Yapılandırmanın iki yolu: incelenen değişiklik ve kayma")

İncelenen yolda bir değişiklik kod deposuna girer ve aynı yapı iki ortama dağıtılır. Konsoldaki elle değişiklik kod deposuna hiç uğramaz; depo hâlâ doğruyu söyler, ama çalışan sistem artık onu dinlemiyordur. C5'in önerisi bu yolu kapatmaya yarar: altyapı ve politika elle değil dosyalarla tanımlanır, dosyalar da kaynak kod gibi sürümlenir ve değişiklik yönetiminden geçer.

Yolu kapatsan da iki ayrı soruyu düzenli sormak gerekir ve ikisi kolayca karışır. Birincisi "ortamlar birbirine benziyor mu?" sorusu. Dağıtımdan önce, depodaki tanımlara sorulur; cevabı evet değilse hazırlıkta geçen bir test üretim için bir şey söylemez. A02:2025'in önleme listesi de ortamların, kimlik bilgileri dışında aynı yapılandırılmasını ister. İkincisi "çalışan sistem depodaki tanıma benziyor mu?" sorusu. Çalışan sisteme sorulur ve kaymayı yalnızca bu bulur. İki soruya da aynı karşılaştırma yeter:

```ts
import { isDeepStrictEqual } from "node:util";

// Ortamlar arasında yalnızca kimlik, adres ve ölçek ayrışabilir; güvenlik ayarları aynı olmak zorunda.
const MAY_DIFFER = new Set(["env", "storageBucket", "publicBaseUrl", "databaseUrlRef", "replicas"]);

export function unexpectedDifferences(a: Record<string, unknown>, b: Record<string, unknown>): string[] {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].filter((k) => !MAY_DIFFER.has(k) && !isDeepStrictEqual(a[k], b[k]));
}

// 1. Dağıtımdan önce. effectiveConfig: loadConfig çıktısı ile o ortamın depodaki rol ve sınır ayarları.
it("hazırlık ve üretim yalnızca izin verilen anahtarlarda ayrışır", () => {
  expect(unexpectedDifferences(effectiveConfig("staging"), effectiveConfig("production"))).toEqual([]);
});

// 2. Çalışırken, düzenli bir işte: canlı rol depodaki politikayla aynı mı?
const drift = unexpectedDifferences(
  { workerRole: await readLivePolicy("production") },
  { workerRole: effectiveConfig("production").workerRole },
);
```

İlk karşılaştırma işe yaraması gereken yerde kolayca gevşetilir. Diyelim hazırlıkta hata ayıklamayı kolaylaştırmak için geniş rol ve uzun oturum depoya da yazıldı ve dağıtım kapısı şunu raporladı:

```text
storageBucket   staging=docs-stg              production=docs-prd
workerRole      staging=documents/*:rwl       production=incoming/*:r, previews/*:w
sessionMinutes  staging=480                   production=30
```

Ekip "üretim doğru, hazırlık zaten iç ortam" diyerek geçmek istiyor. İlk satır bir ortam kimliği, izin listesinde duruyor. Öteki ikisi güvenlik ayarı ve iki nedenle kabul edilemez. Hazırlık üretimi temsil etmek için var: işçi orada geniş rolle çalıştığı için, dar rolde patlayacak bir erişim hatası hazırlıkta hiç görünmez ve ilk kez üretimde çıkar. İkincisi, "iç ortam" bir güven derecesi değil bir ağ konumudur; hazırlığa ulaşabilen her kişinin ve her bileşenin bu rolü kullanabileceğini varsaymak gerekir. Üretimdeki kayma da böyle başlamıştı: geniş rol önce hazırlıkta vardı, sonra konsoldan kopyalandı.

İkinci karşılaştırma için süreç, açılırken gizli olmayan ayarlarını adları ve değerleriyle kayda yazar; izleme bunları sürümün beklenen değerleriyle karşılaştırır. Bu liste açılış anını anlatır. Sonradan değişebilen ve uygulamanın dışında duran ayarları, örneğin depolama rolünü, düzenli bir iş canlı ortamdan salt okunur bir sorguyla okur. Fark bir uyarıdır, otomatik bir düzeltme değil: önce farkı kimin ve neden yarattığı bilinmelidir, çünkü konsoldaki değişiklik bir olay müdahalesinin parçası da olabilir.

Baştaki dört bulguya bu iki soruyla dönünce hangi denetimin neyi gördüğü ortaya çıkıyor:

| Bulgu | Hazırlık ile üretimi karşılaştırmak | Bulguyu yakalayan |
|---|---|---|
| Hata ayıklama uçları | fark yok, ikisinde de açık | sonraki bölümdeki envanter testi; açılış denetimi hazırlıktaki `true`'yu durdurur, üretimdeki yokluğu görmez |
| `noent: true` | fark yok, ikisinde de aynı kod | kanarya testi |
| Yığın izi | fark yok, ikisi de `production` değil | açılış denetimi |
| Geniş rol | fark yok, biri öbüründen kopyalanmış | canlı rolü depodaki politikayla karşılaştırmak |

İki ortamın eşitliği hiçbirini yakalamıyor, çünkü eşitlik değerin doğru olduğunu söylemez. Doğruluk için dışarıdan bir ölçü gerekir. SSDF v1.1'in PW.9.1 uygulaması buna temel çizgi (baseline) der: güvenliği etkileyen her ayar için güvenli varsayılanın ne olduğu önceden yazılır. `loadConfig`'in kuralları ve depodaki politika bu yazının temel çizgisidir. Yanlış değer oraya da yazılmışsa hiçbir karşılaştırma onu bulmaz.

## Saldırı yüzeyi envanteri

Hata ayıklama uçları için geriye bir soru kalıyor: neden üretim yapısının içindeler? Bu soruyu her uç için sorabilmek bir liste ister. **Saldırı yüzeyi envanteri (attack surface inventory)**, bir ortamın dışarıdan veri aldığı ya da dışarıya bağlandığı her noktanın listesidir: yönlendirme tablosundaki uçlar, dinlenen portlar, yönetim, belge ve izleme uçları, kabul edilen dosya ve veri biçimleri, sunucunun bağlandığı dış adresler. Son madde bir giriş değil, ama XXE'de gördüğümüz gibi sunucunun nereye bağlanacağını bazen gelen veri seçer. ASVS 5.0.0 bu listenin üretimde nasıl görünmesi gerektiğini ikinci seviyedeki üç gereksinimle söyler: `v5.0.0-13.4.2` bütün bileşenlerde hata ayıklama kiplerinin kapalı olmasını, `v5.0.0-13.4.5` iç API belgelerinin ve izleme uçlarının bilerek istenmedikçe açılmamasını, `v5.0.0-15.2.3` ortamın yalnızca uygulamanın çalışması için gereken işlevi içermesini, test kodu, örnek parçalar ve geliştirme işlevi barındırmamasını ister.

Hata ayıklama yönlendiricisi bu son ölçütü geçemez. Anahtarını kapalı tutmak da yetmez, çünkü açılış denetimi `APP_ENV`'in kendisi yanlışsa onu kaçırır. Yapıdan çıkarılmış kod ise yanlış bir değerle bile çalışamaz. Karar bu yüzden yönlendiriciyi üretim yapısına hiç koymamak; geliştirme makinesinde, yapıya girmeyen ayrı bir giriş dosyasından yüklenir. Aynı yapı iki ortama gittiği için uçlar hazırlıkta da yoktur. Orada hata ayıklamak gerekiyorsa bu ihtiyaç ayrı, kayıt tutulan ve süreli bir erişimle karşılanır.

Envanter bir dosya olarak kod deposunda durur ve sınanır:

```ts
it("uygulamanın kaydettiği uçlar envanterle birebir aynı", async () => {
  const app = await buildApp(loadConfig({ APP_ENV: "production", NODE_ENV: "production" }));
  expect(listRoutes(app)).toEqual(readInventory("production").routes);
});

it.each(["/internal/debug/config", "/internal/debug/env", "/api-docs"])(
  "%s üretim benzeri ortamda bulunmaz",
  async (path) => {
    const res = await fetch(new URL(path, PROD_LIKE_BASE_URL));
    expect(res.status).toBe(404);
  },
);
```

İki test farklı şeyler görür. İçeriden test, uygulamanın kaydettiği uçların envanterle aynı olduğunu gösterir; listeye yazılmamış yeni bir uç onu düşürür. Yük dengeleyicinin yönetim arayüzünü ya da yardımcı bir konteynerin açtığı portu ise bilmez. Dışarıdan test bunları görebilir, ama yalnızca denediği yollar için konuşur: üç yolun 404 dönmesi dördüncüsünün olmadığını kanıtlamaz. OWASP'ın test rehberindeki platform yapılandırması (`WSTG-CONF-02`) ve yönetim arayüzleri (`WSTG-CONF-05`) testleri, dışarıdan neyin aranacağına iyi bir başlangıç listesi verir; altyapının girişleri için ayrı bir envanter ve tarama gerekir.

İkisi de hata ayıklama kodunun yapıda olup olmadığını göstermez. Yönlendirici yapıda dursa ama anahtarı kapalı olsa içeriden test yine geçer. Bunun kanıtını dağıtılacak dosyalarda ara: dağıtım hattına, yapı çıktısında `/internal/debug` dizgesini arayan ve bulursa duran bir adım ekle.

## Karar kartı

- **Varsayım:** "Varsayılanlar güvenlidir ve iki ortam aynıysa ayar doğrudur."
- **Güven sınırı:** İncelenmiş yapılandırma kaynağı ile çalışan sürecin etkin değeri arasında.
- **Karar:** Güvenli tarafı belli olan ayarın yokluğu o tarafa düşer; ötekilerin yokluğu ve tanınmayan her değer süreci durdurur. Güvenlik ayarları ortamlar arasında aynıdır. Hata ayıklama kodu yapıya girmez. XML tek yerden, seçeneksiz ayrıştırılır ve `DOCTYPE` reddedilir. Canlı yapılandırma kod deposundakiyle düzenli karşılaştırılır.
- **Somut risk:** Kimliği doğrulanmamış bir istemcinin hata ayıklama ucundan gizli değerleri okuması; içe aktarma yetkisi olan bir kullanıcının XXE ile sunucudaki bir dosyayı okuması; yığın iziyle iç adreslerin sızması; konsoldan genişletilmiş bir rolün tehdit modelindeki daraltmayı geri alması.
- **Doğrulanabilir özellik:** `v5.0.0-13.4.2` (üretimde hata ayıklama kipleri kapalı), `v5.0.0-15.2.3` (üretimde yalnızca gereken işlev), `v5.0.0-1.5.1` (XML ayrıştırıcısı kısıtlayıcı yapılandırmada), `v5.0.0-13.4.5` (belge ve izleme uçları bilerek açılmadıkça kapalı).
- **Negatif test:** `NODE_ENV`'siz, `Production` yazımlı ya da `DEBUG_ROUTES=true` taşıyan dağıtılmış ortam yapılandırmasıyla süreç açılmaz; kanaryalı XXE belgesi 400 alır ve kanarya yanıtta yoktur; hata ayıklama ve belge uçları üretim benzeri ortamda 404'tür; hazırlık ile üretim yalnızca izin verilen anahtarlarda ayrışır.
- **Üretimde sinyal:** Açılış denetiminin durdurduğu dağıtımlar; açılış kaydındaki değerlerin sürümün beklenen değerlerinden ayrılması; canlı politika ile kod deposundaki politika arasındaki fark; reddedilen `DOCTYPE` taşıyan içe aktarmalar.
- **Kalan risk:** Kuralı yazılmamış ayar ve geçerli ama yanlış bir `APP_ENV` açılış denetiminden geçer; bir kütüphane yükseltmesinin değiştirdiği varsayılanı yalnızca davranışı sınayan test yakalar; envanter uygulamanın dışındaki girişleri görmez; depoya da yazılmış yanlış değeri hiçbir karşılaştırma bulmaz.

### Sırada ne var

XXE düzeltmesi artık kod deposunda, ama bu henüz bir yer söylemiyor. Üretime giden yapı onu içeriyor mu ve ana daldan önceden açılmış bir **dal (branch)**, ana dala sonradan giren bu düzeltmeyi kendiliğinden alır mı?

## Kaynakça

- van der Stock, A., Glas, B., Smithline, N., Janca, T. & Gigler, T. (2025). *A02:2025 – Security Misconfiguration*. OWASP Top 10:2025. OWASP Foundation. Erişim: 23 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/)
- OWASP Proactive Controls Projesi (2024). *C5: Secure By Default Configurations*. OWASP Top 10 Proactive Controls 2024. OWASP Foundation. Erişim: 23 Aralık 2026. [Bağlantı](https://top10proactive.owasp.org/the-top-10/c5-secure-by-default/)
- pillarjs. *finalhandler 2.1.1* — `index.js`. [Bağlantı](https://github.com/pillarjs/finalhandler/blob/v2.1.1/index.js)
- Express (2026). *Error Handling: The default error handler*. Express 5.x belgeleri. Erişim: 24 Aralık 2026. [Bağlantı](https://expressjs.com/en/guide/error-handling.html)
- libxmljs2 (2025). *libxmljs2 0.37.0* — ayrıştırıcı seçenekleri ve paketin bakım durumu. [Bağlantı](https://github.com/marudor/libxmljs2)
- The libxml2 project. *parser.h File Reference* — xmlParserOption: XML_PARSE_NOENT, XML_PARSE_NO_XXE, XML_PARSE_NONET, XML_PARSE_DTDVALID. libxml2 belgeleri. Erişim: 23 Aralık 2026. [Bağlantı](https://gnome.pages.gitlab.gnome.org/libxml2/html/parser_8h.html)
- OWASP Cheat Sheet Series. *XML External Entity Prevention Cheat Sheet*. OWASP Foundation. Erişim: 24 Aralık 2026. [Bağlantı](https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html)
- MITRE. *CWE-611: Improper Restriction of XML External Entity Reference*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/611.html)
- OWASP ASVS Projesi (2025). *OWASP Application Security Verification Standard 5.0.0* — V1.5 Safe Deserialization. OWASP Foundation. [Bağlantı](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x10-V1-Encoding-and-Sanitization.md)
- MITRE. *CWE-489: Active Debug Code*. Common Weakness Enumeration, CWE List Version 5.1. Erişim: 23 Aralık 2026. [Bağlantı](https://cwe.mitre.org/data/definitions/489.html)
- Souppaya, M., Scarfone, K. & Dodson, D. (2022). *Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities* (NIST SP 800-218) — PW.9.1. NIST. [Bağlantı](https://doi.org/10.6028/NIST.SP.800-218)
- OWASP ASVS Projesi (2025). *OWASP Application Security Verification Standard 5.0.0* — V13.4 Unintended Information Leakage. OWASP Foundation. [Bağlantı](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x22-V13-Configuration.md)
- OWASP ASVS Projesi (2025). *OWASP Application Security Verification Standard 5.0.0* — V15.2 Security Architecture and Dependencies. OWASP Foundation. [Bağlantı](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x24-V15-Secure-Coding-and-Architecture.md)
- OWASP WSTG Projesi (2020). *Web Security Testing Guide v4.2* — WSTG-CONF-02: Test Application Platform Configuration; WSTG-CONF-05: Enumerate Infrastructure and Application Admin Interfaces. OWASP Foundation. [Bağlantı](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/02-Configuration_and_Deployment_Management_Testing/)
