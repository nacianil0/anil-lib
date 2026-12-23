---
article_id: article_08956efb-a52d-4328-8849-efbde296632e
title: "Organizasyonda Erişim: Roller, Takımlar ve En Az Yetki"
slug: organizasyonda-erisim-roller-takimlar-en-az-yetki
category: organization-governance
level: advanced
reading_order: 11
summary: "Bir sürüm etiketini kimin taşıyabileceği sorusundan başlar: ekip beş hesap bekliyor, depoya dokuz hesap yazabiliyor. Bir hesabın depodaki etkin rolünün beş kaynağını (owner, temel yetki, takım, doğrudan erişim, organizasyon rolü) ayırır, ilk dördünü küçük bir modelle hesaplar; temel yetkinin, kimsenin karar vermediği bir depoda hem varsayılan hem taban olduğunu gösterir. Yanlış yetki, yeni üye ve ayrılan taşeron vakalarını kanıttan karara işler; dış katkıcının, deploy anahtarının ve klonun üyelikten bağımsız yollarını ayırır; sahiplik sürekliliğini ve 2FA zorunluluğunun kimi üyelikte tutup kimi çıkardığını değişiklikten önce söyler."
tags:
  - github
  - erisim
  - en-az-yetki
  - takim
  - 2fa
content_hash: sha256:075b0975750a4397aeb4d16d347f52f39cac005539eb339a784d6c0c2a342be9
classification_version: 1
classification_batch: 5
---
## Etiketi kim taşıyabilirdi?

27 Ekim Salı, olay incelemesi. Cuma akşamı taşınan `v1.4.0` etiketi Pazartesi sabahı yerine kondu, 1.4.1 çıktı. Toplantının ilk sorusu etiketi kimin taşıdığı değil, onu herkes biliyor; soru, kimin taşıyabileceği. Ekibin cevabı hazır: `belge-servisi`'ne beş hesap yazar. Fatura takımından `gelistirici-a` ile `gelistirici-c`, entegrasyon takımından `gelistirici-d`, geçen hafta o takıma yardıma gelen güvenlik geliştiricisi `gelistirici-b` ve depoyu yöneten `platform-a`. Hesapların depodaki rolleri tek tek okununca sayı dokuz çıkıyor. Fazladan dördü organizasyonun tek sahibi, hiç kod yazmayan bir destek çalışanı, her gece bağımlılık raporu gönderen bir bot hesabı ve sözleşmesi Cuma günü bitecek bir taşeron geliştirici. Bu dördünden yalnızca taşeron bu depoya adıyla eklenmiş.

Kırılan varsayım iki parçalı: bir depoya o deponun ekibi yazar ve birini çıkarınca erişimi biter. Korunacak varlık deponun geçmişi, etiketleri ve onlardan çıkan sürümler. Saldırganın yeteneği, yazabilen hesaplardan birini ele geçirmek; hesabın sahibinin kod yazıp yazmadığı sonucu değiştirmiyor. Tehdit modelleme yazısında sınırı, kökenin değiştiği ya da varılan sürecin yetkisinin büyüdüğü geçişte aramıştık. Burada böyle iki geçiş olmalı: organizasyona üye olmak ve bir depoda yetkili olmak. `ornek-sirket`'te ikisi teke inmiş, çünkü üye olan herkes bütün depolara yazıyor.

Bu eksikliğin üç belgede de karşılığı var. Top 10:2025'in A01 kategorisi yaygın zayıflıkları sayarken en az yetki ilkesinin ihlaliyle başlar: belirli rollere ya da kullanıcılara verilmesi gereken erişimin herkese açık olması. OWASP'ın CI/CD risk listesi aynı şeyi CICD-SEC-2 maddesinde teslim sisteminin hesapları için yazar: fazla yetkili, eskimiş ve dışarıdan gelen kimlikler. NIST'in SSDF v1.1'i ise görevi yazar; PS.1.1 kodun her biçiminin en az yetki ilkesine göre, yalnızca yetkili kişi, araç ve servislerin erişebileceği biçimde saklanmasını ister. Bu yazının sorusu, o cümlenin bir GitHub organizasyonundaki karşılığı: kim hangi depoyu neden görüp yazabiliyor?

## Kaynaklar toplanır, en yükseği kalır

Bir depoyu kimin gördüğü görünürlükle başlar. Herkese açık (public) depoyu internetteki herkes okur, hiçbir rol gerekmez. Özel (private) depoyu yalnızca orada erişimi olanlar görür. Enterprise Cloud'daki kurumsal hesaplarda üçüncü bir düzey daha var: iç (internal) depoyu kurumsal hesaba bağlı organizasyonların bütün üyeleri okur ve orada yeni depo varsayılan olarak bu düzeyde açılır. `belge-servisi` özel bir depo; burada görmek de yazmak da role bağlı.

Rolün neye yettiği belgede tablo hâlinde yazılı. Aralık 2026 itibarıyla en az erişimden en çoğa altı rol var: Read, Triage, Moderate, Write, Maintain, Admin. Bu yazının kararları dört eşikten geçiyor:

| Eşik | Bu rolle başlayan yetkiler |
|---|---|
| Read | Kodu okumak, klonlamak; özel depoda ayar izin veriyorsa çatallamak (fork); inceleme bırakmak (zorunlu onaya sayılmaz) |
| Write | Push, PR birleştirmek, sayılan onay, kod sahibi olmak, Release açmak, Actions sırlarını yazmak |
| Maintain | Deponun birleştirme yöntemlerini ayarlamak |
| Admin | Erişim vermek, dal koruması ve ruleset'ler, deploy anahtarları, görünürlük, depoyu silmek |

Üstteki rol, alttakinin bütün yetkilerini içermek zorunda değil: Kasım 2026'da açılan Moderate, issue ve tartışmaları koda yazmadan yönetmek için tasarlanmış; belgenin tablosunda Read'de görünen birkaç yetki onda görünmüyor. Etiket taşımak Write eşiğinde: sürüm yazısında gördüğümüz gibi, bir kural yoksa yazma yetkisi buna da yeter.

Rol tek bir yerde yazılı değil. Enterprise Cloud'da kurumsal hesap düzeyinden de erişim verilebilir, örneğin kurumsal takımlarla (enterprise teams); organizasyonun içinde beş kaynak var:

- **Organizasyon sahibi (owner):** organizasyonun bütün depolarında Admin'dir. Kod sahibiyle karışmasın diye bu yazıda "owner" diyeceğiz.
- **Temel yetki (base permission):** organizasyonun bütün üyelerine, bütün depolarında uygulanan rol.
- **Takım:** takıma bir depoda verilen rol; alt takım üst takımın rollerini de alır.
- **Doğrudan erişim:** bir hesaba tek bir depoda verilen rol.
- **Organizasyon rolü:** "All-repository read" gibi, bir hesaba ya da takıma bugünkü ve sonradan açılacak bütün depolar için birden verilen hazır rol. Aralık 2026 itibarıyla belgenin bir sayfası bu rolleri yalnızca Enterprise Cloud'a, öteki Free ve Team'e de yazıyor; sende olup olmadığını organizasyon ayarlarındaki "Organization roles" bölümü gösterir.

Kaynakların nasıl birleştiğini belge birkaç yerde söylüyor. Bir depoda verilen daha yüksek erişim temel yetkiyi geçersiz kılar; REST API'sinin döndürdüğü `role_name` da depo, takım, organizasyon ve kurumsal hesap kaynaklarının hepsi hesaba katıldıktan sonraki en yüksek roldür. Demek ki kaynaklar birbirini daraltmıyor; biri ötekini kapsayan rollerde en yükseği kalıyor. Kapsamayanlarda, örneğin Enterprise Cloud'da organizasyonun kendi tanımladığı depo rollerinde (custom repository role), belge toplamdan söz eder: daha düşük bir kaynağın eklediği yetkiler en yüksek rolün yanında kalır, `role_name` ise yalnızca en yükseği gösterir. En yüksekteki role **etkin rol** diyelim ve kuralı `belge-servisi` için küçük bir modele yazalım. Moderate ve organizasyon rolleri bu depoda kullanılmadığı için modelin dışında:

```ts
// erisim.ts: GitHub'ın kodu değil, belgedeki "en yüksek rol kalır" kuralının küçük bir modeli.
const SIRA = ["yok", "read", "triage", "write", "maintain", "admin"] as const;
type Rol = (typeof SIRA)[number];
type Kaynak = [ad: string, rol: Rol];

const TEMEL: Rol = "write";                                      // organizasyon ayarı
const owner = ["kurucu"];
const uyeler = ["kurucu", "platform-a", "gelistirici-a", "gelistirici-b",
  "gelistirici-c", "gelistirici-d", "destek-a", "rapor-botu"];
const dogrudan: Record<string, Rol> = { "taseron-a": "write" };  // bu depoya tek tek eklenenler
const takimlar: Record<string, { ust?: string; uyeler: string[]; rol: Rol }> = {
  gelistiriciler: { uyeler: [], rol: "write" },                  // üst takım
  fatura: { ust: "gelistiriciler", uyeler: ["gelistirici-a", "gelistirici-c"], rol: "write" },
  entegrasyon: { ust: "gelistiriciler", uyeler: ["gelistirici-b", "gelistirici-d"], rol: "write" },
  platform: { uyeler: ["platform-a"], rol: "admin" },
};

function kaynaklar(hesap: string, temel: Rol): Kaynak[] {
  const k: Kaynak[] = [];
  if (owner.includes(hesap)) k.push(["owner", "admin"]);
  if (uyeler.includes(hesap)) k.push(["temel yetki", temel]);    // yalnızca üyelere uygulanır
  for (const [ad, takim] of Object.entries(takimlar)) {
    if (!takim.uyeler.includes(hesap)) continue;
    for (let t: string | undefined = ad; t; t = takimlar[t].ust) k.push([`takım ${t}`, takimlar[t].rol]);
  }
  if (dogrudan[hesap]) k.push(["doğrudan", dogrudan[hesap]]);
  return k.filter(([, rol]) => rol !== "yok");
}
const etkin = (k: Kaynak[]) =>
  k.reduce<Rol>((en, [, rol]) => (SIRA.indexOf(rol) > SIRA.indexOf(en) ? rol : en), "yok");

console.log(`temel yetki ${TEMEL} iken belge-servisi:`);
for (const hesap of new Set([...uyeler, ...Object.keys(dogrudan)])) {
  const k = kaynaklar(hesap, TEMEL);
  console.log(`  ${hesap.padEnd(14)}${etkin(k).padEnd(7)}${k.map((s) => s.join(" ")).join(", ")}`);
}
console.log("temel yetki kaldırılırsa rolü değişenler:");
for (const hesap of uyeler) {
  const [once, sonra] = [etkin(kaynaklar(hesap, TEMEL)), etkin(kaynaklar(hesap, "yok"))];
  if (once !== sonra) console.log(`  ${hesap.padEnd(14)}${once} -> ${sonra}`);
}
```

```bash
# Nerede: erisim.ts'in durduğu klasör, kendi makinen · Önkoşul: Node.js 24 · Değişen durum: yok, GitHub'a bağlanmaz
# Veri kaybı riski: yok · Doğrulama: ilk listede dokuz hesap, ikincide iki hesap
node erisim.ts
```

```text
temel yetki write iken belge-servisi:
  kurucu        admin  owner admin, temel yetki write
  platform-a    admin  temel yetki write, takım platform admin
  gelistirici-a write  temel yetki write, takım fatura write, takım gelistiriciler write
  gelistirici-b write  temel yetki write, takım entegrasyon write, takım gelistiriciler write
  gelistirici-c write  temel yetki write, takım fatura write, takım gelistiriciler write
  gelistirici-d write  temel yetki write, takım entegrasyon write, takım gelistiriciler write
  destek-a      write  temel yetki write
  rapor-botu    write  temel yetki write
  taseron-a     write  doğrudan write
temel yetki kaldırılırsa rolü değişenler:
  destek-a      write -> yok
  rapor-botu    write -> yok
```

İlk liste iki şey söylüyor. `gelistirici-a`'nın yazma yetkisi üç yoldan geliyor; onu fatura takımından çıkarmak takımdan gelen iki kaynağı siler, temel yetki Write kaldığı için etkin rolü değişmez. `destek-a`'nın satırında ise depoda silinecek bir şey yok; yetkiyi depo değil, organizasyon ayarı veriyor. Okuduğumuz belgelerde bir üyeyi tek bir deponun dışında tutan bir ret kuralı da tarif edilmiyor. Erişimi daraltmak, etkin rolü üreten bütün kaynakları bulup en yükseğinden başlayarak indirmek demek. Platform bu kaynakları her yerde göstermez: REST cevabındaki rol hesaplanmış sonuçtur ve belge, organizasyondan gelen iznin depodan gelenden orada ayırt edilemediğini yazar; API'de kaynakları tek tek döndüren yer GraphQL'deki `permissionSources` alanıdır. Şekil 1 bu yolları üyelik sınırıyla birlikte çiziyor; üst takım `gelistiriciler`'den gelen kaynak, alt takımların okuna katılmış durumda.

![Solda kesikli çerçeveli organizasyon üyeliği kutusunda altı satır var: kurucu; platform-a; gelistirici-a, gelistirici-c; gelistirici-b, gelistirici-d; vurgulu destek-a ve rapor-botu. Sağda belge-servisi: dokuz hesap yazar. İlk dört satırdan depoya düz oklar gidiyor: owner: Admin, platform takımı: Admin, fatura takımı: Write, entegrasyon takımı: Write. Vurgulu iki satırın kendi oku yok. Kutunun kenarından tek bir kesikli vurgulu ok çıkıyor; temel yetki: Write, bütün üyelere; kaldırılınca yalnızca bu yol kapanır. Kutunun dışındaki taseron-a'dan depoya düz ok: doğrudan erişim: Write; üye değil, temel yetki uygulanmaz.](assets/erisim-yollari.svg "Şekil 1 — belge-servisi'ne giden yollar ve temel yetki kalkınca kaybolan yol")

## Temel yetki, kimsenin karar vermediği deponun cevabı

Güvenli varsayılanlar yazısında bir ayarın etkin değerini onu son yazan katmanda aramış, hiçbir katman yazmadıysa varsayılanın kazandığını görmüştük. Temel yetki, depolar için o varsayılandır: yarın açılacak ve kimsenin erişim tanımlamadığı bir deponun üyelere vereceği cevap. Write, eksik kararı açık yöne düşürür; "No permission" kapalı yöne. Bir farkı var; orada sonraki katman değeri iki yöne de değiştirebiliyordu, burada varsayılan aynı zamanda tabandır. REST API'si bir üyeye temel yetkinin altında bir rol verme isteğini hatayla geri çevirir. İki öneri listesi burada açık konuşuyor: CICD-SEC-2 bütün kullanıcılara temel yetki vermekten kaçınılmasını, OpenSSF'in kaynak kod yönetimi rehberi temel yetkinin kaldırılıp erişimin ihtiyaca göre verilmesini ister.

Bedelini `destek-a` üzerinden okuyalım. Bu hesabı ele geçiren biri `main`'e doğrudan push edemez; dal 22 Ekim akşamından beri yalnızca PR'la ilerliyor. Ama o kural `main` için yazıldı. Write, `release/1.4`'e push etmeye, etiketi bir kez daha taşımaya, Release açmaya ve deponun Actions sırlarını değiştirmeye yeter; GitHub'ın belgesi yazma yetkisi olan herkesin o deponun sırlarına okuma erişimi olduğunu da yazar. Ayar organizasyonun ayarı olduğu için aynı liste kimsenin bu toplantıda konuşmadığı depolarda da geçerli. `ornek-sirket`'teki Write, yanlış yetkinin en sessiz biçimi.

*Gözlem ve kanıt.* Modelin ikinci listesi değişikliğin etkisini önceden veriyor: temel yetki kalkınca `belge-servisi`'nde iki hesabın rolü düşer. Destek çalışanının depoda işi yok. Bot hesabının var; her gece `raporlar` dalına push ediyor ve bu yetkinin nedeni hiçbir yerde yazılı değil. Ayarı kimin Write yaptığı da görünmüyor: owner'ın okuyabildiği **denetim kaydı (audit log)** temel yetki değişikliğini `org.update_default_repository_permission` olayıyla yazar, ama son 180 günü tutar; ekibin hatırladığı kadarıyla karar iki yıl önce, beş kişiyken verilmiş.

*Seçenekler.* Destek çalışanını depodan çıkarmak: orada çıkarılacak bir şey yok. Temel yetkiyi Read yapmak: yazma kapanır ama her üye bütün depoları okur; kodu şirket içinde açık tutmak bilinçli bir kararsa geçerli bir düzey. "No permission" seçip okumayı da takımlardan vermek: kimin neyi okuduğu yazılı hâle gelir; bedeli, her yeni deponun bir takıma bağlanmasıdır.

*Güvenli karar.* Üçüncüsü, sırasıyla: önce bot hesabına bu depoda adıyla Write verilir, rolü düşecek hesapların listesi her depo için çıkarılıp duyurulur, ayar 3 Kasım Salı değiştirilir ve ertesi sabah gece işlerine bakılır. Belgeye göre değişiklik mevcut üyeleri de etkiler; bu sıra atlanırsa ilk belirti, ertesi gece push'u reddedilen rapor işi olur. Unutulan bir bağlantının bedeli artık görünür bir ret, sessiz bir yazma yetkisi değil.

*Kalan risk.* Özel depoların çatallarındaki yetkiler bu değişiklikle kendiliğinden güncellenmez, indirilmiş klonlar olduğu yerde kalır. İç depolar da temel yetki kaldırılsa bile üyelere en az okuma düzeyinde açık kalır.

## Takım, erişimin yazılı nedenidir

`gelistirici-e` 2 Kasım Pazartesi fatura işine başlıyor; ay sonunda ayrılacak `gelistirici-c`'nin yerini alacak. *Gözlem ve kanıt.* Fatura işini yapanların yetkisi `fatura` takımından geliyor. Ekip akışını kurduğumuz yazıda kod sahipliği de aynı takıma yazılmıştı ve yazar kendi PR'ını onaylayamıyordu; takımda tek kişi kalırsa `gelistirici-a`'nın PR'ını onaylayacak kod sahibi bulunmaz. *Seçenekler.* Hesabı depoya doğrudan eklemek, takıma almak ya da temel yetkiye güvenmek. Üçünde de ilk push geçer; fark, bir yıl sonra "bu hesap neden yazabiliyor" sorusunda ortaya çıkar. Doğrudan erişim nedenini söylemez, takım üyeliği söyler. *Güvenli karar.* Üye olarak davet edilir ve `fatura` takımına eklenir; depolar, roller ve kod sahipliği takımla gelir, takımdan çıkınca takımla gider. Davet yedi gün içinde kabul edilmezse düşer.

*Kalan risk.* Miras tek yönlü çalışır. Üst takım `gelistiriciler`'in bu depodaki Write'ı keyfî değil: CODEOWNERS'ın genel satırı bu takıma yazılı ve kod sahibi takımın yazma yetkisini kendisi taşıması gerekiyor. Bedeli, yarın onun altına açılacak her takımın da `belge-servisi`'ne yazmasıdır; miras alınan yetki alt takımda değil, ancak üst takımda düşürülebilir. Belge bu yüzden üst takımlara yalnızca altlarındaki her üye için güvenli olan yetkilerin verilmesini ister.

Bir hesap aynı depoda birbiriyle çelişen roller almışsa deponun erişim sayfası adının yanında "Mixed roles" uyarısı gösterir. Uyarı bir hata değildir; üzerine gelince ya da tıklayınca çelişen erişimin kaynağını gösterir. Yetki düşürürken bakılacak ilk yer burasıdır, çünkü düşürdüğün kaynak en yüksek kaynak olmayabilir.

## Üyeliğe bağlı olmayan iki yol

Temel yetki ve takımlar üyeliğe bağlıdır: üye organizasyondan çıkarılınca ikisinden gelen rol de biter. İki yol ise üyeliğe hiç bağlı değildir. **Dış katkıcı (outside collaborator)**, organizasyona üye olmadan bir ya da birkaç depoda rolü olan hesaptır; temel yetki ona uygulanmaz ve takıma alınamaz. Var olan bir üye de dış katkıcıya çevrilebilir; bu, organizasyondan çıkarmakla aynı işlem değildir. Varsayılan olarak depoda Admin olan herkes dış katkıcı davet edebilir; bunu owner'larla sınırlayan ayar Aralık 2026 itibarıyla yalnızca Enterprise Cloud'da. **Deploy anahtarı (deploy key)** ise bir hesaba değil tek bir depoya bağlı SSH anahtarıdır: özel yarısı kimdeyse o okur, yazma izniyle eklendiyse yazar. Buradaki yazma izni Write rolü değildir: belge, böyle bir anahtarın depoda Admin erişimi olan bir üyeyle aynı işlemleri yapabildiğini yazar. Son kullanma tarihi yoktur ve anahtarı ekleyen kişi depodan çıkarıldığında da etkin kalır. Enterprise Cloud'da owner deploy anahtarlarını bütün organizasyonda kapatabilir; bu, var olan anahtarları da durdurur.

Rol listesi yalnızca hesapları gösterdiği için ilk sayım bu ikinci yolu hiç görmedi. `belge-servisi`'nin ayarlarında `sema-esitleme` adlı, yazma izinli bir deploy anahtarı duruyor; depoya yazabilenler dokuz hesap ve bir anahtar.

> **Teşhis et:** `gelistirici-c` 30 Kasım'da şirketten ayrılıyor ve yalnızca `belge-servisi`'nde danışman olarak devam edecek. Owner onu üyelikten dış katkıcıya çeviriyor: "Üyeliği bitti, takımlardan düştü, temel yetki de ona uygulanmıyor. Artık yalnızca `belge-servisi`'ni görüyor." Çevirmeden önceki erişimi aşağıda. Owner haklı mı?

```text
gelistirici-c             üye, temel yetki yok
  takım gelistiriciler    write  belge-servisi
                          read   musteri-portali, altyapi
  takım fatura            write  belge-servisi, fatura-sablonlari
```

Hayır; dört deponun dördüne de erişimi sürüyor. Belgeye göre çevrilen hesap bütün takımlardan çıkarılır, ama hem doğrudan eklendiği depolara hem de eski takımları üzerinden ulaştığı depolara erişimini korur. Çevirme erişimi daraltmadı, kaynağını değiştirdi: takım üzerinden gelen erişim artık hesabın kendisine bağlı ve `fatura` takımının yetkisini gözden geçiren biri onu orada göremez. İyi bir cevap iki işlemi ayırır, kaynağı kaldırmak ile yetkiyi kaldırmak; çevirmeden önce depo listesini alır, sonra hesabı üç depodan çıkarır, `belge-servisi`'ndeki rolü danışmanlığın gerektirdiğine indirir ve etkin rolleri yeniden okur. Belge de çevirme sırasında erişimin gözden geçirilmesini önerir. Zayıf cevap "takımdan düştüyse erişimi de düşmüştür" der ya da yalnızca temel yetkiye bakar; bu organizasyonda 30 Kasım'da temel yetki zaten yok.

## Ayrılan hesabın ardından

30 Ekim Cuma, taşeron geliştiricinin son günü. *Gözlem ve kanıt.* Taşeronun elindekilerin listesi, hesabı çıkarılmadan önce hazırlanır; depoya eklediklerinden değil, elinde tuttuğu erişim yollarından başlar. `sema-esitleme` anahtarını ekleyen olarak ayarlarda `platform-a` görünüyor, çünkü deploy anahtarını yalnızca depoda Admin olan yönetebilir ve taşeronun rolü Write. Anahtar yine de onun işi için açılmış: e-fatura şema dosyalarını her gece depoya gönderen iş taşeron firmasının sunucusunda çalışıyor ve özel yarısı orada. Anahtarları ekleyenin adına göre süzen bir denetim bunu kaçırırdı. *Seçenekler.* Hesabı bu depodan çıkarmak, organizasyonun bütün depolarından çıkarmak ya da ikincisine ek olarak anahtarı silmek. *Güvenli karar.* Üçüncüsü. Owner, dış katkıcılar sayfasında hesabı seçer ve organizasyonun bütün depolarından tek adımda çıkarır; anahtar silinir, eşitleme sürecekse özel yarısı ekibin elinde olan yeni bir anahtarla yeniden kurulur. Taşeronun Write'ı deponun Actions sırlarını okumaya da yettiği için onlar da değiştirilir; bu bizim çıkarımımız, hangisinin hangi sırayla döndürüleceği makine kimliklerinin konusu.

*Kalan risk.* Belgeye göre özel deponun o hesaptaki çatalı silinir, bilgisayardaki klon silinmez. Klonun içindeki her şey, koda gömülmüş bir sır dahil, artık organizasyonun dışında bilinen bilgidir. Şekil 2 hangi yolun kapandığını, hangisinin açık kaldığını gösteriyor; kişisel erişim token'ları ve uygulama yetkileri makine kimliklerini işlerken ele alınacak.

![Solda taşeronun elindekiler, sağda organizasyondaki belge-servisi. taseron-a hesabı, bu depoda Write: doğrudan erişim oku çarpılı, hesap çıkarılınca kapanır. Hesaptaki çatal, özel deponun kopyası: çatal ağı oku çarpılı, erişim kalkınca çatal silinir. Vurgulu firmanın sunucusu, anahtarın özel yarısı: kesintisiz ok, deploy anahtarı yazar, anahtar silinene kadar açık. Vurgulu dizüstü bilgisayar, deponun klonu: oku yok; bağlantı gerekmez, kopya geri alınamaz.](assets/ayrilan-hesap.svg "Şekil 2 — Hesabı çıkarmak hangi yolu kapatır?")

## Owner: en az iki, olabildiğince az

Cuma planının zayıf noktası planın kendisinde değildi. Bir hesabı bütün depolardan tek adımda owner çıkarır; organizasyonun tek owner'ı `kurucu` da Çarşamba akşamı izne çıkıyordu. Belge bu durumu **sahiplik sürekliliği (ownership continuity)** başlığıyla işler: tek owner'ı olan bir organizasyonda o kişiye ulaşılamazsa projeler erişilmez kalabilir; bu yüzden en az iki kişinin owner olması önerilir. Bir owner kendi rolünü de değiştiremez, bunu başka bir owner yapar. `platform-a` 28 Ekim Çarşamba ikinci owner oldu ve Cuma günkü adımları o attı.

Üst sınırı yetkinin genişliği koyar: her owner bütün depolarda Admin'dir, temel yetkiyi değiştirir, üye ekler ve çıkarır; ele geçirilen bir owner hesabı bütün organizasyon demektir. OpenSSF rehberi sayıyı en çok üçte tutar (kuralın başlığı üçten az, açıklaması en çok üç diyor). Bütün depoları okuması gereken güvenlik ekibi ya da faturalarla ilgilenen biri owner yapılmadan da işini görür; bunun için "Security manager" ve "Billing manager" gibi hazır organizasyon rolleri var.

## Zorunlu 2FA kimi tutar, kimi çıkarır?

Bu hesapları çalınmış bir parolaya karşı koruyan katman **iki faktörlü kimlik doğrulama (two-factor authentication, 2FA)**: girişte parolanın yanına ikinci bir kanıt istemek. Onu organizasyonda zorunlu kılmak tek bir onay kutusu gibi duruyor.

> **Teşhis et:** 6 Kasım Cuma, 17.00. `platform-a`, "Require two-factor authentication for everyone in your organization" ile "Only allow secure two-factor methods" seçeneklerini birlikte işaretlemek istiyor: "En kötü ihtimalle birkaç kişi Pazartesi ayarını yapar." Bütün hesaplardan dördünün 2FA durumu aşağıda. Pazartesi sabahı ne görürsün?

```text
gelistirici-b   üye                      güvenlik anahtarı
gelistirici-d   üye                      doğrulama uygulaması, yedek olarak SMS
destek-a        üye                      2FA kapalı
dagitim-botu    dış katkıcı (altyapi)    2FA kapalı
```

Dört satır, üç sonuç. `gelistirici-b` için hiçbir şey değişmez. `destek-a` üyeliğini korur, lisansı sayılmaya devam eder, ama 2FA açana kadar organizasyonun depolarına ve öteki içeriğine erişemez. `gelistirici-d` de aynı durumda: ikinci seçenek güvenli yöntemi olmayanı da, güvensiz bir yöntemi kayıtlı duranı da dışarıda bırakır ve SMS güvensiz sayılır. `dagitim-botu` ise organizasyondan çıkarılmış: kurala uymayan dış katkıcılar, bot hesapları dahil, çıkarılır ve depolara erişimi kesilir. Geri dönüş var ama kendiliğinden değil; üç ay içinde 2FA açan hesabın eski yetkileri geri verilebilir. İyi bir cevap üyeyi dış katkıcıdan ayırır, botu bulur ve sırayı söyler: önce 2FA'sı kapalı olanları ve yöntemi güvensiz olanları ayrı ayrı listelemek, botları ele almak, belgenin önerdiği gibi en az bir hafta önceden duyurmak, sonra ayarı açmak ve çıkarılanları denetim kaydında `org.remove_outside_collaborator` olayıyla aramak. Zayıf cevap herkesi aynı satıra koyar: "uymayanlar uyarı alır." Zorunluluğun kapsamı da sınırlı: çalınan bir parolayı durdurur; çalınan bir token ya da deploy anahtarı için ikinci kanıt sorulmaz.

## Sekiz hesap, bu kez nedenleriyle

6 Kasım'da liste yeniden çıkarılıyor. Temel yetki üç gündür kapalı, taşeron gitti, yeni üye takımında:

| Kim ve neden | Kaynak ve rol | Bitiş koşulu |
|---|---|---|
| `kurucu`, `platform-a`: sahiplik sürekliliği | owner, Admin | görev devri |
| `platform-a`: deponun yönetimi | `platform` takımı, Admin | görev devri |
| `gelistirici-a`, `gelistirici-e`: fatura kodu ve onayı | `fatura` takımı, Write | takımdan ayrılış |
| `gelistirici-c`: işin devri | `fatura` takımı, Write | 30 Kasım |
| `gelistirici-d`: içe aktarma kodu ve onayı | `entegrasyon` takımı, Write | takımdan ayrılış |
| `gelistirici-b`: 1.4 sürüm dalı | `entegrasyon` takımı, Write | 1.4 dalı kapanınca |
| `rapor-botu`: gece raporu | doğrudan, Write | rapor işi kalkınca |
| yeni `sema-esitleme` anahtarı: gece şema eşitlemesi | deploy anahtarı, yazma (belgede Admin'e denk) | yılda bir yenileme |

Yazabilen hesap sayısı dokuzdan sekize indi, yani neredeyse değişmedi. Değişen, her satırın bir nedeni, bir kaynağı ve bir bitiş koşulu olması. Aynı durumu modelde görmek için `TEMEL`'i `"yok"` yap, `owner`'a `platform-a`'yı, `uyeler`'e ve `fatura` takımına `gelistirici-e`'yi ekle, `dogrudan`'daki `taseron-a`'nın yerine `rapor-botu`'nu yaz: sekiz hesapta bir rol kalır, `destek-a`'nın satırında `yok` yazar.

Tablo asıl işini ikinci okumada görür. Aynı liste düzenli aralıklarla platformdan yeniden alınıp bununla karşılaştırılır; tabloda olmayan her Write bir bulgudur, bitiş koşulu gerçekleştiği hâlde duran her satır da. CICD-SEC-2 verilen yetkinin gerçekten kullanılanla karşılaştırılmasını, dış katkıcılarda da mümkün olduğunda yetkinin baştan bir son tarihle verilmesini ister; OpenSSF rehberi altı ay boyunca hiçbir iş yapmamış üyeyi eskimiş sayar. Deploy anahtarının son kullanma tarihi olmadığı gibi, okuduğumuz belgelerde takım üyeliği ya da dış katkıcı rolü için de bir bitiş tarihi ayarı yok. Tarihi uygulayan, bu karşılaştırmanın kendisi.

> **Kendi organizasyonunda:** *Salt okunur denetim:* `gh api --paginate repos/<organizasyon>/<depo>/collaborators --jq '.[] | [.login, .role_name] | @tsv'` bir deponun hesaplarını etkin rolleriyle listeler; depoda en az Write ister, kaynağı söylemez. Takımları `gh api --paginate repos/<organizasyon>/<depo>/teams --jq '.[] | [.slug, .permission] | @tsv'` verir, ama yalnızca çalıştıranın görebildiklerini; gizli (secret) takımlar eksik kalmasın diye owner çalıştırmalı. Owner olmayan, bu takımlarda bulunmayan ve depoya adıyla eklenmemiş bir hesabın rolü temel yetkiden ya da bir organizasyon rolünden geliyordur. Deploy anahtarlarını `gh api --paginate repos/<organizasyon>/<depo>/keys --jq '.[] | [.title, .read_only, .added_by, .last_used] | @tsv'` listeler; depoda Admin ister, hata cevabı "anahtar yok" demek değildir. Temel yetki organizasyon ayarlarının "Member privileges" sayfasında, owner'lar ve 2FA durumu "People" sayfasındadır; owner, 2FA'sı kapalı üyeleri `gh api -X GET --paginate orgs/<organizasyon>/members -f filter=2fa_disabled --jq '.[].login'` ile de alır (yöntemi güvensiz olanlar için `2fa_insecure`, dış katkıcılar için `members` yerine `outside_collaborators`; `-X GET` unutulursa `-f` isteği POST'a çevirir).
>
> *Öneri:* Önce her depoda rolü yalnızca temel yetkiden gelen hesapları ve botları listele; owner listesinde tek ad varsa ikinci bir owner ata. Sonra gereken yetkiyi takımla ya da nedeni yazılı doğrudan erişimle ver, listeyi duyur, temel yetkiyi en son düşür. 2FA zorunluluğunu ayrı bir değişiklik olarak, en az bir hafta önceden duyurup botları ele aldıktan sonra aç; Aralık 2026 itibarıyla Free, Team ve Enterprise Cloud'da var, yönetilen kullanıcılı (managed users) kurumsal hesaplarda yok. Üyeliği bir kimlik sağlayıcı (identity provider) yönetiyorsa ekleme ve çıkarma orada yapılır. Bu ayarları owner değiştirir; etkilenenler bütün üyeler, gece işleri ve dış katkıcılar. Temel yetkinin geri dönüş yolu eski değeri yazmaktır; 2FA zorunluluğunu kapatmak çıkarılmış dış katkıcıları geri getirmez, tek tek geri eklenirler.

## Karar kartı

- **Varsayım:** Bir depoya o deponun ekibi yazar; birini takımdan ya da organizasyondan çıkarınca erişimi biter; 2FA zorunluluğu bir onay kutusudur.
- **Güven sınırı:** Organizasyona üye olmak ile bir depoda yetkili olmak arasındaki sınır. Write düzeyindeki bir temel yetki ikisini birleştirir; dış katkıcı ve deploy anahtarı ise birinciyi hiç geçmeden ikincinin içindedir.
- **Karar:** Temel yetki "No permission"; Read ancak yazılı bir karar olarak. Erişim takımla verilir, doğrudan rol nedeni ve bitiş koşuluyla. Dış katkıcılar ve deploy anahtarları aynı listede durur. Ayrılan hesap bütün depolardan çıkarılır, elindeki anahtarlar silinip yenilenir, okuyabildiği depo sırları değiştirilir. Owner iki, en çok üç kişidir. 2FA zorunluluğu, uyumsuzlar listelenip duyurulduktan sonra açılır.
- **Somut risk:** Kod yazmayan bir hesabın ele geçirilmesiyle taşınan etiket, `release/1.4`'e giden push ya da değişen bir sır; eski taşeronun sunucusunda yazmayı sürdüren anahtar; tek owner'a ulaşılamadığı için çıkarılamayan bir hesap.
- **Doğrulanabilir özellik:** SSDF v1.1 PS.1.1 için koyduğumuz ölçüt: etkin rolü Write ya da üstü olan her hesabın ve yazma izinli her deploy anahtarının listede bir nedeni, bir kaynağı ve bir bitiş koşulu var. Ölçüt bizim; belge yalnızca ilkeyi ister.
- **Negatif test:** Modelde `gelistirici-a`'yı `fatura`'dan çıkar: temel yetki `write` iken rolü `write` kalır, `yok` iken `yok`'a düşer. Kendi test organizasyonunda takımı olmayan bir üye özel depoyu klonlayamamalı; takımdan çıkarılan hesap ve silinen anahtar push edememeli.
- **Üretimde sinyal:** Etkin roller ile erişim listesi arasındaki fark; denetim kaydında `org.update_default_repository_permission`, `org.add_outside_collaborator`, `repo.add_member` ve `public_key.create`; aylardır kullanılmayan hesap ve anahtarlar; 2FA'sı kapalı üye sayısındaki artış.
- **Kalan risk:** Liste kimin yazabildiğini söyler, yazanın ne yapacağını söylemez. Owner her depoda Admin kalır. Dışarı çıkmış klonlar ve içlerindeki sırlar geri çağrılamaz; kişisel erişim token'ları ve uygulama yetkileri bu listede yok.

### Sırada ne var

Erişim listesi artık savunulabilir, ama listedeki hesapların her biri 23 Ekim'de olanı bugün de yapabilir: Write bir etiketi taşımaya yeter, Admin `main`'e PR'sız push edebilir. Erişim listesinin yazmadığı bir şey var: hiç kimsenin yapamayacağı. Sıradaki yazı bu eksik yarıyı platforma yazıyor: hangi dalda ve etikette hangi işlem reddedilir, aynı yere birkaç kural denk gelirse hangisi geçerli olur ve kuralın dışına kim, hangi izi bırakarak çıkabilir?

## Kaynakça

- GitHub Docs. *Repository roles for an organization* — roller ve yetki tablosu. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization)
- GitHub Changelog. *Moderate role for GitHub Issues generally available* (28 Ekim 2026; 12 Kasım 2026 güncellemesi). Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-10-28-moderate-role-for-github-issues-generally-available/)
- GitHub Docs. *Managing the forking policy for your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-organization-settings/managing-the-forking-policy-for-your-organization)
- GitHub Docs. *About repositories* — görünürlük düzeyleri. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/enterprise-cloud@latest/repositories/creating-and-managing-repositories/about-repositories)
- GitHub Docs. *About custom repository roles* — yetkilerin toplanması (Enterprise Cloud). Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/about-custom-repository-roles)
- GitHub Changelog. *Enterprise Teams is now generally available* (4 Haziran 2026). Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-06-04-enterprise-teams-is-now-generally-available/)
- GitHub Docs. *Setting base permissions for an organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization)
- GitHub Docs. *REST API endpoints for collaborators* — `role_name` ve temel yetkinin altında rol verme. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/collaborators/collaborators)
- GitHub Docs. *GraphQL reference: Users* — `RepositoryCollaboratorEdge.permissionSources`. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/graphql/reference/users)
- GitHub Docs. *Permissions of predefined organization roles*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/permissions-of-predefined-organization-roles)
- GitHub Docs. *Using organization roles* — planlar ve atama. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)
- GitHub Changelog. *Pre-defined organization roles that grant access to all repositories* (10 Temmuz 2024) — sonradan açılan depolar. Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2024-07-10-pre-defined-organization-roles-that-grant-access-to-all-repositories/)
- GitHub Docs. *About organization teams* — iç içe takımlar. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams)
- GitHub Docs. *Managing team access to an organization repository*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/managing-team-access-to-an-organization-repository)
- GitHub Docs. *Managing teams and people with access to your repository* — "Mixed roles" uyarısı. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-teams-and-people-with-access-to-your-repository)
- GitHub Docs. *Inviting users to join your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-membership-in-your-organization/inviting-users-to-join-your-organization)
- GitHub Docs. *Adding outside collaborators to repositories in your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/adding-outside-collaborators-to-repositories-in-your-organization)
- GitHub Docs. *Converting an organization member to an outside collaborator*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/converting-an-organization-member-to-an-outside-collaborator)
- GitHub Docs. *Removing an outside collaborator from an organization repository*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository)
- GitHub Docs. *Managing deploy keys* — yazma izinli anahtarın gücü, süresizlik. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)
- GitHub Docs. *Restricting deploy keys in your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-organization-settings/restricting-deploy-keys-in-your-organization)
- GitHub Docs. *Secure use reference* — depo sırlarına okuma erişimi. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/reference/security/secure-use)
- GitHub Docs. *Maintaining ownership continuity for your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/maintaining-ownership-continuity-for-your-organization)
- GitHub Docs. *Requiring two-factor authentication in your organization*; *Preparing to require two-factor authentication in your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization)
- GitHub Docs. *Reviewing the audit log for your organization* — 180 gün. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization)
- GitHub Docs. *Audit log events for your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/audit-log-events-for-your-organization)
- GitHub Docs. *REST API endpoints for organization members* — `2fa_disabled` ve `2fa_insecure` süzgeçleri; *repositories*, *outside collaborators* ve *deploy keys* sayfalarıyla birlikte. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/orgs/members)
- GitHub CLI kılavuzu. *gh api* — `-f` ile istek yöntemi. Erişim: 23 Aralık 2026. [Bağlantı](https://cli.github.com/manual/gh_api)
- OWASP Top 10 ekibi. *A01:2025 Broken Access Control*. OWASP Top 10:2025. Erişim: 23 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/)
- OWASP. *CICD-SEC-2: Inadequate Identity and Access Management*. OWASP Top 10 CI/CD Security Risks (lab projesi, v1.0, 2022). Erişim: 23 Aralık 2026. [Bağlantı](https://owasp.github.io/www-project-top-10-ci-cd-security-risks/CICD-SEC-02-Inadequate-Identity-And-Access-Management)
- National Institute of Standards and Technology (2022). *SP 800-218: Secure Software Development Framework (SSDF) Version 1.1* — PS.1.1. [Bağlantı](https://csrc.nist.gov/pubs/sp/800/218/final)
- OpenSSF. *Source Code Management Platform Configuration Best Practices* — GitHub organizasyon kuralları: temel yetki, owner sayısı, eskimiş üyeler. Erişim: 23 Aralık 2026. [Bağlantı](https://best.openssf.org/SCM-BestPractices/)
