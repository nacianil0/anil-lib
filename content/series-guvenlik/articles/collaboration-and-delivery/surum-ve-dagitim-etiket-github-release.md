---
article_id: article_2bb514ae-50bc-4555-b83e-0855a87cf1ed
title: "Sürüm ve Dağıtım: Etiket, GitHub Release ve Geri Dönüş Yolu"
slug: surum-ve-dagitim-etiket-github-release
category: collaboration-and-delivery
level: advanced
reading_order: 10
summary: "Aynı sürüm adı iki farklı içeriği gösterebiliyorsa üretimde neyin çalıştığını ve neye dönüleceğini nasıl kanıtlarsın? Başarısız bir dağıtımı, taşınan bir etiketi ve acil bir düzeltmeyi tek bir deney deposunda izler."
tags:
  - git
  - etiket
  - github-release
  - semver
  - geri-donus
content_hash: sha256:609598541601929f6b4e07f744de8ab5f587e8a50086276980ff4a4db31cd949
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "`git cherry`'deki eksi, hatanın dönmeyeceğini değil düzeltmenin `main` geçmişinde olduğunu gösterir; geri dönüş hedefinde kanarya yalnız yanıtta değil, belgenin başlığında da aranır."
---
## Aynı ad, iki içerik

23 Ekim Cuma, 14.00. Haftanın sürüm sorumlusu, XXE yamasını yazan güvenlik geliştiricisi `gelistirici-b`, 1.4.0'ı çıkarıyor: `VERSION`'ı güncelliyor, commit'e `v1.4.0` etiketini atıyor, GitHub'da bir Release açıyor. Hat, yani etiketi görünce yazılımı kendiliğinden derleyip paketleyen iş akışı, etiketten bir imaj yapıyor ve imaj 15.00'te üretime dağıtılıyor. Hazırlık ortamında o sırada hâlâ Çarşamba günkü aday, rc.2 çalışıyor; e-arşiv dışa aktarımı ise koda Cuma öğlen girdi. 15.20'de e-arşiv hata vermeye başlıyor: e-arşiv entegratörü para birimi alanı olmayan kayıtları reddediyor. 15.30'da ekip 1.3.0'a dönüyor. 16.00'da `main`'e 1.5'e ait bir e-imza arayüzü, 16.30'da eksik alanı ekleyen düzeltme giriyor. 17.00'de fatura geliştiricisi "numara değişmesin" diyerek `v1.4.0` etiketini `main`'in yeni ucuna taşıyor ve gönderiyor. Pazartesi sabahı acil bir 1.4.1 hazırlanırken ekipte iki ayrı "1.4.0" olduğu ortaya çıkıyor.

Etiketi taşıyana göre ortada bir sorun yok: numara SemVer'e uyuyor, düzeltme de zaten 1.4.0'ın parçası olmalıydı. Cuma akşamı olay notunu yazan kişi ise iki şeye güveniyor: "Etiket bir kez atıldı mı değişmez, 1.4.0'da ne olduğunu oradan okuruz. Geri dönmek gerekirse revert commit'i atıp yeniden dağıtırız." İlk cümle, bir adın içeriği söylediğini varsayıyor. İkincisi dağıtım aracındaki bir geri dönüşü Git'teki bir geri döndürmeyle karıştırıyor.

Bir yanda başka bir içeriğe yeniden verilebilen adlar var: etiket, sürüm numarası, imaj adı. Öbür yanda içeriğin kendisinden hesaplanan kimlikler: commit kimliği ve **imaj özeti (image digest)**. İçerik değişince kimlik de değişir, ad ise aynı kalabilir. Güven sınırı ikisinin arasından geçer. İkinci bir sınır, deponun söylediği ile çalışan sistemin çalıştırdığı arasında: depo doğruyu söylerken üretimde başka bir yapı çalışıyor olabilir. Korunacak varlık, sürümün adı ile içeriği arasındaki bağ; üretimde neyin çalıştığını, neye dönüleceğini ve bir düzeltmenin hangi sürümlere girdiğini ancak o bağla kanıtlayabilirsin. Bağı, depoya yazma yetkisi olan herhangi bir hesap bozabilir; ele geçirilmiş ya da iyi niyetli ama yanılan. Yazma yetkisi etiket oluşturmaya, bir kural yoksa onu taşımaya da yeter.

Türkçede "sürüm" iki şeyi anlatıyor: bir yazılımın numaralı hâlini (version) ve o hâlin kullanıma çıkarılmasını (release). Burada numaraya **sürüm numarası**, adlandırılıp kullanıma çıkarılan yapıya **sürüm (release)**, onun bir ortama konmasına **dağıtım (deploy)** diyoruz; GitHub'ın nesnesi adıyla GitHub Release. **Yapı çıktısı (build artifact)**, koddan bir kez üretilip saklanan ve dağıtılan dosyadır; bizde konteyner imajı.

Öyküdeki ilk hata etiketin taşınmasından önce yapıldı. Sınanan rc.2'ydi, dağıtılan ondan üç commit sonraki 1.4.0; adayın sınanmış olması sürümü sınanmış yapmaz. OWASP'ın A03:2025 önlem listesi bu yüzden çıktının her ortam için yeniden yapılmasını değil, terfi ettirilmesini ister: `v1.4.0`'dan yapılan imaj önce hazırlığa gider, orada sınanan özet üretime aynen taşınır. NIST'in SSDF v1.1'i de (PS.3.1) her sürümün dosyalarının ve bütünlük bilgisinin güvenle arşivlenmesini ister. Geri dönüş bu arşive dayanacak.

Deney deposu, ekip akışı yazısının `main`'ini burada gereken dosyalara indiriyor. Kimlikler o yazıdakilerle aynı değil; 1.3.0'ın içeriği ve tarihi temsilî: XML ucu var, ayrıştırıcıya dış varlıkları çözdürüp XXE açığını getiren `noent` satırı henüz yok. `main`'e ve sürüm dalına yapılan `git push`'lar, incelenip birleşmiş bir PR'ın yerini tutuyor; etiket gönderimleri ise gerçekten doğrudan push. Çıktılar Git 2.55.0 (Windows için Git) ile alındı. Önce `bash` yazıp yeni bir kabuk aç ve blokları orada sırayla çalıştır: `export` satırı kendi Git ayarlarını, imza ve kanca (hook) ayarların dahil, o kabukta devre dışı bırakır. Bitince `exit` yazman yeter.

```bash
# Nerede: boş bir geçici klasör, yeni açtığın bash (Git Bash, Linux ya da macOS) · Önkoşul: Git 2.38 ya da sonrası
# Değişen durum: yalnızca bu klasör: origin.git (bare depo), b ve a klonları; bu kabuğun Git ayar değişkenleri · Veri kaybı riski: yok
# Doğrulama: dört commit ve iki etiket
cd "$(mktemp -d)"
: > bos.gitconfig                      # kendi Git ayarların deneye karışmasın
export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
olarak() {  # olarak <kişi> <tarih> <git komutu…>: commit'ler ve etiketler her makinede aynı kimliği alsın
  k=$1 t=$2; shift 2
  GIT_AUTHOR_NAME="$k" GIT_AUTHOR_EMAIL="$k@example.test" GIT_AUTHOR_DATE="$t" \
  GIT_COMMITTER_NAME="$k" GIT_COMMITTER_EMAIL="$k@example.test" GIT_COMMITTER_DATE="$t" git "$@"
}
kaydet() { olarak "$1" "$2" commit -q -m "$3"; }
yaz() { f=$1; shift; mkdir -p "$(dirname "$f")"; printf '%s\n' "$@" > "$f"; git add "$f"; }
git init -q --bare -b main --object-format=sha1 origin.git
git clone -q origin.git b 2>/dev/null && cd b
yaz VERSION '1.3.0' && yaz import/xml.ts 'export const parseOptions = {};'
kaydet gelistirici-b 2026-10-09T11:00:00+03:00 "sürüm: 1.3.0"
olarak gelistirici-b 2026-10-09T11:05:00+03:00 tag -a v1.3.0 -m "1.3.0"
yaz VERSION '1.4.0-rc.2' && yaz import/xml.ts 'export const parseOptions = {};' 'export const rejectDoctype = true;'
kaydet gelistirici-b 2026-10-21T09:15:00+03:00 "sürüm: 1.4.0 adayı 2, XXE yamasıyla"
git tag v1.4.0-rc.2                    # CI'nin 21 Ekim adayına attığı hafif etiket
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdvGosterimi = "oran-bazinda";'
kaydet gelistirici-a 2026-10-23T11:00:00+03:00 "fatura: PDF şablonu ve KDV gösterimi"
yaz fatura/e-arsiv.ts 'import { kdvGosterimi } from "./pdf.ts";' '' 'export const eArsivSatiri = { bicim: "e-arsiv", kdv: kdvGosterimi };'
kaydet gelistirici-b 2026-10-23T12:20:00+03:00 "e-arşiv: dışa aktarım satırı"
git push -q origin main v1.3.0 v1.4.0-rc.2 && cd .. && git clone -q origin.git a
git -C b log --oneline --decorate
```

```text
06994f8 (HEAD -> main, origin/main) e-arşiv: dışa aktarım satırı
5c44797 fatura: PDF şablonu ve KDV gösterimi
703b5a1 (tag: v1.4.0-rc.2) sürüm: 1.4.0 adayı 2, XXE yamasıyla
85a4e4e (tag: v1.3.0) sürüm: 1.3.0
```

## Etiket: yerinde duran bir işaretçi

Etiket de dal gibi bir ref, yani bir ad ile o adın gösterdiği nesnenin kimliği. Daldan farkı, commit attığında ilerlememesi. Bu, Git'in onu kilitlediği anlamına gelmez; kimse oynatmadığı için yerinde durur.

Git'te iki tür etiket var. **Hafif etiket (lightweight tag)** yalnızca bir ad: bir nesneyi, çoğunlukla bir commit'i gösteren bir ref. **Açıklamalı etiket (annotated tag)** ise kendi başına bir nesne: oluşturma tarihini, etiketi atanın adını ve e-postasını, bir mesajı ve isteğe bağlı bir kriptografik imzayı taşır. Kılavuz ayrımı açıkça yapar: açıklamalı etiketler sürüm içindir, hafif etiketler özel ya da geçici adlandırma içindir; bu yüzden `git describe` gibi komutlar hafif etiketleri varsayılan olarak görmezden gelir. Sürüm sorumlusu 1.4.0'ı açıklamalı etiketle atıyor:

```bash
# Nerede: b klonu, main · Önkoşul: kurulum · Değişen durum: main'de bir commit, yerelde bir etiket; sonra ikisi uzak depoda
# Veri kaybı riski: yok · Doğrulama: ilk listede v1.4.0 yok, ikincide var
cd b && yaz VERSION '1.4.0' && kaydet gelistirici-b 2026-10-23T14:00:00+03:00 "sürüm: 1.4.0"
olarak gelistirici-b 2026-10-23T14:05:00+03:00 tag -a v1.4.0 -m "1.4.0: e-arşiv dışa aktarımı"
git cat-file -t v1.4.0; git cat-file -t v1.4.0-rc.2
git cat-file -p v1.4.0
git push -q && git ls-remote --tags origin 'v1.4*'
git push -q --follow-tags && git ls-remote --tags origin 'v1.4*'
```

```text
tag
commit
object b58fd17be103deca3acc1f72787c2ed795da874b
type commit
tag v1.4.0
tagger gelistirici-b <gelistirici-b@example.test> 1792753500 +0300

1.4.0: e-arşiv dışa aktarımı
703b5a1d4319293cc07c813de7ed6e67bed5773e	refs/tags/v1.4.0-rc.2
4ba554139725161969a031b5edfa9be7275e1e7b	refs/tags/v1.4.0
b58fd17be103deca3acc1f72787c2ed795da874b	refs/tags/v1.4.0^{}
703b5a1d4319293cc07c813de7ed6e67bed5773e	refs/tags/v1.4.0-rc.2
```

`v1.4.0` bir etiket nesnesini, `v1.4.0-rc.2` ise doğrudan bir commit'i gösteriyor: `cat-file -t`, adın çözüldüğü nesnenin türünü söylüyor. Etiket nesnesinin kimliği `4ba5541`; içinde gösterdiği commit `b58fd17`, etiketi atanın yazdığı ad ve e-posta, Unix zamanıyla tarih ve mesaj var. İmza yoksa ad ve e-posta yalnızca beyandır; Git onları doğrulamaz, etiketi kimin gönderdiğini de kanıtlamazlar. Uzak depo listesindeki `^{}` satırı, etiketin arkasındaki commit'i gösterir.

İki liste bir şey daha öğretiyor: düz `git push` etiketi göndermedi. Pro Git bunu açıkça yazar, etiketler varsayılan olarak sunucuya taşınmaz. `--follow-tags`, gönderilen ref'lerden ulaşılabilen ve uzakta henüz olmayan açıklamalı etiketleri de gönderir; hafif etiketleri göndermez. Unutulan bir etiket yalnızca senin klonunda kalır. Hat onu görmez, Release'i başka bir makineden açan biri de aynı adı fark etmeden başka bir commit'e verebilir.

## Geri dönüş, geri döndürme değildir

*Gözlem ve kanıt.* 15.20'de hata oranı yükseliyor. Dağıtım kaydı çalışan imajın özetini ve `org.opencontainers.image.revision` ek açıklamasını, yani imajın yapıldığı commit'in tam kimliğini gösteriyor: `b58fd17…`. Entegratörün ret mesajı kusuru da söylüyor: e-arşiv satırında para birimi alanı yok.

*Seçenekler.* Birincisi **geri dönüş (rollback)**: önceki sürümün saklanan yapı çıktısını, yani 1.3.0'ın imajını yeniden dağıtmak. İkincisi geri alma yazısında kurduğumuz geri döndürme: kusurlu değişikliği tersine çeviren yeni bir commit (`git revert`), ondan yeni bir yapı, onun dağıtımı. Üçüncüsü **ileri düzeltme (roll forward)**: eksik alanı ekleyip yeni bir sürüm çıkarmak. Olay notundaki tarif ikinci seçeneği "geri dönmek" sanıyor. Onu iki biçimde deneyelim: önce 1.3.0'dan sonraki dört commit'in hepsini, sonra yalnız e-arşiv commit'ini geri döndürerek.

```bash
# Nerede: b klonu, ayrık HEAD · Önkoşul: önceki blok · Değişen durum: yalnızca yerelde, hiçbir dala bağlı olmayan commit'ler
# Veri kaybı riski: yok · Doğrulama: ilk denemede içerik aynı, commit kimliği farklı; ikincide içerik de farklı
git switch -q --detach v1.4.0
olarak gelistirici-b 2026-10-23T15:35:00+03:00 revert --no-edit v1.3.0..v1.4.0 > /dev/null
git diff --quiet v1.3.0 HEAD; echo "1.3.0 ile içerik farkı (0: yok): $?"
echo "commit: $(git rev-parse --short 'v1.3.0^{commit}') → $(git rev-parse --short HEAD)"
git switch -q --detach v1.4.0
olarak gelistirici-b 2026-10-23T15:35:00+03:00 revert --no-edit HEAD~1 > /dev/null
git diff --stat v1.3.0 HEAD; echo "VERSION: $(git show HEAD:VERSION)"
git switch -q main
```

```text
1.3.0 ile içerik farkı (0: yok): 0
commit: 85a4e4e → 5f5b231
 VERSION       | 2 +-
 fatura/pdf.ts | 2 ++
 import/xml.ts | 1 +
 3 files changed, 4 insertions(+), 1 deletion(-)
VERSION: 1.4.0
```

İlk denemede dosyalar 1.3.0 ile birebir aynı, commit ise yeni. Dağıtım aracı commit değil imaj dağıtır ve `5f5b231`'in imajı henüz yok. Hat onu şimdi yapacak; arada değişmiş bir temel imaj ya da bağımlılık bile sonucu 1.3.0'ın imajından farklı kılabilir, o yüzden sınama baştan başlar. İkinci denemede içerik de başka: XXE yaması, PDF şablonu ve KDV gösterimi duruyor, e-arşiv yok. Ne 1.3.0 ne 1.4.0 olan, hiç sınanmamış bir yapı; `VERSION` hâlâ 1.4.0 dediği için de ikinci bir "1.4.0". Geri dönüş saklanan çıktıyı yeniden dağıtır ve Git'e hiç dokunmaz. Geri döndürme, dosyalar aynı olsa bile yeni bir çıktı ister.

Üç yolu iki soru ayırır: hatayı ne kadar çabuk durdurur ve neyi yeniden sınatır? Geri dönüş dakikalar içinde, üretimde çalışmış bir çıktıyla olur; öbür ikisi yeni bir yapıyı ve sınamasını bekler. Buna karşılık geri dönüşün üç şartı var: eski çıktı saklanmış olmalı, veri onunla çalışmalı, eski sürüm kapanmış bir açığı geri getirmemeli. Biri yoksa yeni yapı kaçınılmazdır. Kusuru hangi commit'in getirdiği belli ama çözümü henüz belli değilse o commit'i geri döndürürsün; bizimki gibi çözümü belli, küçük bir kusurda ileri düzeltirsin. Geri döndürmenin bir üstünlüğü de görünüyor: yalnız kusurlu işi çıkarır, XXE yamasını yerinde bırakır. Geri dönüş yamayı da götürür.

*Güvenli karar.* Önce geri dönüş; düzeltme normal akışla gelir. Üç şarta sırayla bakalım.

Çıktının saklanmış olması, adının durmasıyla aynı şey değildir. `belge-servisi:1.3.0` gibi bir imaj adı (konteyner dünyası buna da tag der; bu seride "etiket" yalnızca Git etiketidir) başka bir imaja yeniden verilebilir. OCI imaj belirtimine göre özet ise içeriğin tanımlayıcısıdır ve içerikten hesaplanır. Dağıtım bu yüzden adla değil özetle yapılır.

Veri şeması kodla birlikte geri dönmez. 1.4.0 bir sütunun adını değiştirseydi ya da varsayılan değeri olmayan zorunlu bir sütun ekleseydi, 1.3.0 o tabloya yazamazdı. Geri dönüşü mümkün kılan, şema değişikliğini eski sürümün de çalışabileceği adımlara bölmektir; bu bir mühendislik çıkarımı, bir standardın maddesi değil.

Güvenlik şartını, Git'in zihinsel modeli yazısında kurduğumuz sürüm kapısı tek başına cevaplayamaz. Kapı 1.3.0 için "durdur" der, çünkü yamayı getiren commit onun geçmişinde yok. Ama kapı yamayı arar, açığı değil; 1.3.0, açığı getiren `noent` satırından önce çıktı, yani onu taşımıyor olmalı. Bunu davranış kanıtlar. Güvenli varsayılanlar yazısındaki test, dış varlıkla sunucudaki bir kanarya dosyasını çekmeye çalışan bir XML gönderiyor ve üç şey bekliyordu: 400 yanıtı, yanıtta kanaryanın görünmemesi, içe aktarma kaydının oluşmaması. 1.3.0'da `DOCTYPE` taşıyan belgeyi reddeden satır olmadığı için birinci ve üçüncü beklenti tutmaz. Kalan ikincisi tek başına yetmez: kanarya belgenin başlığına yazılıyor ve uç, yanıtta yalnız yeni belgenin kimliğini döndürüyorsa açık bir sürüm de bu sınamayı geçer. Bu yüzden test ortamında oluşan belgenin başlığı da okunur. Sınamanın açığı görebildiği de önce gösterilir: 1.3.0'a `noent` satırı eklenmiş bir yapıda kanarya başlıkta çıkmalıdır. Aynı sınamada 1.3.0 belgeyi oluşturduğu hâlde kanarya iki yerde de yoksa geri dönüş bu açığı yeniden açmıyor demektir. `DOCTYPE` reddini, yani bir savunma katmanını yine de geri alıyor; karar bunu bilerek verilir.

*Kalan risk.* Dağıtım yarım kalabilir: hata yolunu incelediğimiz yazıdaki kısmi başarısızlık burada filonun bir kısmının 1.4.0, bir kısmının 1.3.0 çalıştırması demek. Geri dönüşün bittiği, dağıtım aracının "başarılı" demesiyle değil, çalışan her kopyanın (instance) imaj özetine ve revision değerine bakılarak doğrulanır. Revision tek başına kaynağı söyler; aynı commit'ten iki kez yapılmış iki imaj aynı revision'ı taşır.

## Taşınan etiket

17.00'de fatura geliştiricisi düzeltmeyi 1.4.0'ın içine almak istiyor. Aşağıdaki blok o kazayı canlandırıyor; özgün etiket nesnesi `4ba5541` bundan sonra yalnız b'nin klonunda bir adla duruyor.

```bash
# Nerede: a klonu, main · Önkoşul: önceki bloklar · Değişen durum: main'de iki commit; yerel ve uzak v1.4.0 başka bir commit'e taşınır
# Veri kaybı riski: VAR; yayımlanmış etiketin eski hâli uzak depodan düşer; kurtarma: b'deki 4ba5541 · Doğrulama: ret ve zorla güncelleme
cd ../a && git pull -q
yaz fatura/e-imza.ts 'export interface EImza { sertifika: string }'
kaydet gelistirici-a 2026-10-23T16:00:00+03:00 "fatura: e-imza arayüzü (1.5)" && git push -q
yaz fatura/e-arsiv.ts 'import { kdvGosterimi } from "./pdf.ts";' '' 'export const eArsivSatiri = { bicim: "e-arsiv", kdv: kdvGosterimi, paraBirimi: "TRY" };'
kaydet gelistirici-a 2026-10-23T16:30:00+03:00 "e-arşiv: para birimini ekle" && git push -q
olarak gelistirici-a 2026-10-23T17:00:00+03:00 tag -f -a v1.4.0 -m "1.4.0: e-arşiv dışa aktarımı" main
git push origin v1.4.0 2>&1 | sed -n '2p'; echo "push: ${PIPESTATUS[0]}"
git push --force origin v1.4.0 2>&1 | sed -n '2p'; echo "push --force: ${PIPESTATUS[0]}"
```

```text
Updated tag 'v1.4.0' (was 4ba5541)
 ! [rejected]        v1.4.0 -> v1.4.0 (already exists)
push: 1
 + 4ba5541...c608efd v1.4.0 -> v1.4.0 (forced update)
push --force: 0
```

Git'in push kuralları hedef `refs/tags/` altındaysa her güncellemeyi reddeder; `--force` ya da refspec başındaki `+` bu reddi aşar. Kılavuz bir ayrıntıyı daha yazar: silme ve oluşturma güncelleme sayılmaz, yapılandırma ya da sunucudaki bir kanca (push geldiğinde çalışan betik) engellemedikçe her zaman izinlidir. Uzaktaki etiketi silip aynı adla yeniden oluşturmak `--force` bile istemez; istemcideki bu kurallar etiketi değişmez yapmaz.

Pazartesi 09.00'da sürüm sorumlusu 1.4.1'e hazırlanıyor. Bu bir **hotfix**: yayımlanmış bir sürüme, `main`'deki bitmemiş işi almadan yapılan acil düzeltme. İşe etiketten değil, elindeki en sağlam kanıttan, dağıtım kaydındaki tam kimlikten başlıyor:

```bash
# Nerede: b klonu · Önkoşul: önceki blok · Değişen durum: origin/main ilerler; yerel v1.4.0 değişmez
# Veri kaybı riski: yok · Doğrulama: ilk getirme etiket hakkında sessiz, ikincisi ret; kayıt ile uzaktaki etiket ayrışıyor
cd ../b && git fetch; echo "fetch: $?"
git fetch --tags 2>&1 | grep v1.4.0; echo "fetch --tags: ${PIPESTATUS[0]}"
revision=b58fd17be103deca3acc1f72787c2ed795da874b        # dağıtım kaydı: Cuma 15.00 imajının revision ek açıklaması
echo "b'de v1.4.0:   $(git rev-parse --short 'v1.4.0^{commit}')"
echo "uzakta v1.4.0: $(git ls-remote origin 'refs/tags/v1.4.0^{}' | cut -c1-7)"
git log --oneline "$revision..origin/main"
tasinan=$(git ls-remote origin refs/tags/v1.4.0 | cut -f1)    # uzaktaki taşınmış etiket nesnesi
```

```text
From …/origin
   b58fd17..7d8f549  main       -> origin/main
fetch: 0
 ! [rejected] v1.4.0     -> v1.4.0  (would clobber existing tag)
fetch --tags: 1
b'de v1.4.0:   b58fd17
uzakta v1.4.0: 7d8f549
7d8f549 e-arşiv: para birimini ekle
3f2af4f fatura: e-imza arayüzü (1.5)
```

İlk getirme `origin/main`'i taşıdı ve etiket hakkında tek kelime söylemedi. Kılavuza göre varsayılan getirme, getirilen geçmişe işaret eden etiketleri de alır; deneyde gördüğümüz ise şu: yerelde aynı adla bir etiket varken getirme onu güncellemiyor ve bunu söylemiyor. `--tags` ile açıkça istenince Git reddetti. Kılavuza göre Git 2.20'den beri getirme, var olan bir etiketi `+` ya da `--force` olmadan güncellemez; 2.20'nin sürüm notu gerekçeyi de yazar: etiketler hareket etmeyen çapa noktaları olmalı.

Bu ret, elindeki son sağlam kopyayı koruyor; karşısına çıkınca komuta `--force` ekleme. Eklersek b'deki `4ba5541` de `c608efd` ile değişir ve Git etiketler için varsayılan olarak reflog tutmadığından eski değer oradan okunamaz. Zorla getirmiş bulunduysan nesne çoğu zaman bir süre daha klondadır: `git fsck --no-reflogs` onu "dangling tag" diye listeler, `git update-ref refs/tags/v1.4.0 <kimlik>` adı ona geri verir.

Hangi 1.4.0'ın doğru olduğunu iki etiket de söyleyemez. Karşılaştırmanın tanığı imajın kaydı; b'nin etiketi yalnızca onunla eşleştiği için güvenilir. Sonuç Şekil 1'de: aynı ad iki klonda iki commit'i gösteriyor ve uzaktaki "1.4.0", yayımlanmamış e-imza arayüzünü de içeriyor.

![İki panel, aynı altı commit; oklar commit'ten ebeveynine. Soldan sağa 703b5a1 (rc.2, XXE), 5c44797 (PDF, KDV), 06994f8 (e-arşiv), b58fd17 (1.4.0), vurgulu 3f2af4f (e-imza, 1.5), 7d8f549 (düzeltme). Üst panel b'nin klonu, Pazartesi 09.00, getirmeden sonra: v1.4.0 · 4ba5541 ve main b58fd17'de, origin/main 7d8f549'da. İmaj 1.4.0, Cuma 15.00–15.30 üretimdeydi, noktalı çizgiyle b58fd17'ye bağlı. Alt panel uzak depo ve a'nın klonu, Cuma 17.00'den sonra: vurgulu v1.4.0 · c608efd ve main 7d8f549'da. Hafif etiket v1.4.0-rc.2 iki panelde de 703b5a1'de. Notlar: b'de git fetch etiket hakkında sessiz, git fetch --tags would clobber existing tag diyor; taşınan 1.4.0, yayımlanmamış 1.5 işini içeriyor.](assets/tasinan-etiket-iki-surum.svg "Şekil 1 — Taşınan etiket: aynı ad, iki klonda iki commit")

GitHub Release de tanık değil: etikete dayandığı için o da artık `7d8f549`'u gösteriyor. GitHub'ın belgesi bunun sonucunu açıkça yazar; etiketler başka commit'lere taşınabildiğinden, aynı etiketin kaynak arşivi sonradan başka içerikle inebilir.

Kılavuzun "On Re-tagging" bölümü bu durum için iki yol sayar. Akıllıca olan, hatayı kabul edip başka bir ad kullanmaktır. Akılsızca olan, herkes eskisini görmüşken yeni içeriğe de aynı adı vermektir. Kılavuz bunu bir güvenlik meselesi sayar: insanlar etiket adlarına güvenebilmelidir. Bizde yeni içerik yeni adı alacak, 1.4.1. Geriye taşınmış `v1.4.0` kalıyor ve onu özgün nesnesine geri koymak, yeni içeriğe eski adı vermek değil, yanlış bir taşımanın geri alınmasıdır. Dağıtım kaydı ve b'nin klonu `b58fd17`'yi söylüyor; 1.4.0'ın anlamı o.

Geri koymak da zorla push. Geri alma yazısı bunu paylaşılmış dallarda yasaklamıştı; aynı neden etikette de geçerli, çünkü başkaları o ada bakarak iş yapıyor. Buradaki, bilerek ve duyurularak yapılan bir istisna ve kirasız yapılmaz: `--force-with-lease`, uzaktaki değer beklediğin değer değilse gönderimi reddeder. Etiketlerin uzak izleme kaydı olmadığı için düz kiranın karşılaştıracağı bir değer yok; beklenen değeri, yani az önce kaydettiğimiz taşınmış nesneyi açıkça veriyoruz. Arada biri etiketi yeniden taşıdıysa gönderim reddedilir. Fatura geliştiricisi de kılavuzun tarifini uyguluyor: yerel etiketi sil, aynı adla yeniden getir.

```bash
# Nerede: önce b, sonra a klonu · Önkoşul: önceki blok ($tasinan) · Değişen durum: uzak ve a'daki v1.4.0 özgün nesneye döner
# Veri kaybı riski: VAR; taşınmış etiket uzak depodan düşer (bilerek, duyurularak) · Doğrulama: a'da 4ba5541 → b58fd17
git push --force-with-lease origin v1.4.0 2>&1 | sed -n '2p'
git push --force-with-lease=refs/tags/v1.4.0:"$tasinan" origin v1.4.0 2>&1 | sed -n '2p'
cd ../a && git fetch --tags 2>&1 | grep v1.4.0
git tag -d v1.4.0 && git fetch -q origin tag v1.4.0
echo "a'da v1.4.0: $(git rev-parse --short v1.4.0) → $(git rev-parse --short 'v1.4.0^{commit}')"
```

```text
 ! [rejected]        v1.4.0 -> v1.4.0 (stale info)
 + c608efd...4ba5541 v1.4.0 -> v1.4.0 (forced update)
 ! [rejected] v1.4.0     -> v1.4.0  (would clobber existing tag)
Deleted tag 'v1.4.0' (was c608efd)
a'da v1.4.0: 4ba5541 → b58fd17
```

Etiket nesnesinin kimliği bile Cuma 14.05'teki hâliyle aynı: `4ba5541`. Ama etiketi geri koymak, arada olanları geri almaz. Hafta sonu taşınmış etiketi getiren her klon a'nın yaptığını yapmalı; Git bunu onların yerine yapmaz. Hat çoğu zaman temiz bir klonla başladığı için eski etiketi hiç görmez, uyarı da almaz. Bizim hattımız etiket push'uyla başlıyor: 17.00'deki zorla push onu yeniden çalıştırdı ve `belge-servisi:1.4.0` adı `7d8f549`'dan yapılmış bir imaja geçti. Pazartesi'nin push'u hattı bir kez daha çalıştırdı; imajın kaynağı yine `b58fd17`, ama Cuma 15.00'te dağıtılan imajla aynı olduğunun güvencesi yok. Dağıtımın özetle yapılmasının nedeni bu. Hat da kaydı olan bir sürümü yeniden yapmamalı, durmalı; imaj deposu destekliyorsa imaj adı da kilitlenir.

Aynı hareket saldırıda da kullanılıyor. Mart 2025'te saldırganlar `tj-actions/changed-files` action'ının sürüm etiketlerini zararlı bir commit'e taşıdı; action'ı etiket adıyla çağıran iş akışlarının gizli bilgileri günlüklere döküldü.

## GitHub Release ve değişmez sürüm

GitHub'da bir **Release**, Git etiketlerine dayanır; etiketin işaret ettiği noktaya sürüm notları ve ikili dosyalar ekler. Release'leri görmek okuma, yönetmek yazma yetkisi ister. Bir tuzak `gh release create`'te: komut eşleşen etiketi uzak depoda bulamazsa varsayılan dalın son hâlinden kendisi bir etiket oluşturur. Gönderilmesi unutulan `v1.4.0` böyle doğsaydı, `main` o arada ilerlediyse başka bir commit'i gösterirdi. `--verify-tag`, etiket uzak depoda yoksa işlemi durdurur; etiketin hangi commit'i gösterdiğine bakmaz.

Taşınan etikete karşı platformun önlemlerinden biri **değişmez sürüm (immutable release)**. GitHub'ın belgesine göre değişmez bir Release yayımlandığında etiketi bir commit'e kilitlenir; Release var oldukça etiket taşınamaz ve silinemez. Release'e dosya eklenemez, var olan dosyalar değiştirilemez ya da silinemez. Release silinirse etiket silinebilir ama aynı ad bir daha kullanılamaz; depo silinip aynı adla yeniden açılsa bile. 1.4.0 değişmez yayımlanmış olsaydı Cuma 17.00'deki zorla push etiketi taşıyamazdı.

Başlık, notlar ve "pre-release" ya da "latest" işareti ise değiştirilebilir. Bozuk 1.4.0'ın ihtiyacı da bu: etiketi ve dosyaları yerinde kalır, nota "dağıtma, 1.4.1'e geç" yazılır, "latest" işareti 1.4.1'e geçer. Adı silmek, onu dağıtmış birinin elindeki kaydı karşılıksız bırakırdı.

Kilit yayımlama anında devreye girer; o âna kadar etiketi ancak bir etiket kuralı korur, o da kuralların platforma yazılmasının konusu. Taslak bir Release, yetkisi olan kullanıcılar ve iş akışları tarafından değiştirilebilir; belge bu yüzden önce taslak açmayı, dosyaları eklemeyi, sonra yayımlamayı önerir. Değişmez sürüm depo ya da organizasyon düzeyinde açılır ve yalnızca açıldıktan sonra yayımlanan sürümlere uygulanır. Aralık 2026 itibarıyla GitHub Docs bu özellik için bir plan ya da görünürlük koşulu yazmıyor; GitHub özelliği 28 Ekim 2025'te genel kullanıma açtığını duyurmuştu.

Değişmez sürüm bir de **sürüm tasdiki (release attestation)** üretir: etiketi, commit kimliğini ve dosyaları taşıyan, kriptografik olarak doğrulanabilir bir kayıt. `gh release verify v1.4.0` tasdikin geçerli olduğunu, `gh release verify-asset v1.4.0 <dosya>` indirilen dosyanın özetinin tasdikteki özetle eşleştiğini denetler; kaynak kodu arşivlerini denetleyemez, çünkü onlar indirme anında üretilir. Bizim öykümüzde üretime giden şey Release dosyası değil, imaj deposundaki imaj; kilit de tasdik de ona uzanmaz. İmajın özetini Release'e bir dosya olarak eklersen (bizim önerimiz) kilit o kaydı da kapsar. İmajın kendisi için ayrı bir tasdik üretilir.

## SemVer bir sözdür

**Anlamsal sürümleme (Semantic Versioning, SemVer)** 2.0.0, numarayı bir söze bağlar. Önce bir genel API ilan edilir; `belge-servisi`'nde bu, belgelenmiş REST uçları. Geriye uyumsuz bir değişiklik MAJOR'ı, geriye uyumlu yeni işlev MINOR'ı, yalnızca geriye uyumlu hata düzeltmesi PATCH'i artırır. Belirtimin 3. kuralı Cuma akşamına doğrudan dokunuyor: sürüm numarası verilmiş bir paket yayımlandıktan sonra o numaranın içeriği değiştirilmemelidir; her değişiklik yeni bir numarayla yayımlanmalıdır.

Sözün iki sınırı var. Birincisi, SemVer numarayı veren kişinin beyanıdır; hiçbir araç 1.4.1'in gerçekten geriye uyumlu olduğunu numaradan çıkarmaz. Onu, ilan edilmiş API'ye karşı koşan uyumluluk testi sınar. İkincisi, söz yalnız servisin kendi API'si hakkındadır. 1.4.0 doğru numaralanmıştı, geriye uyumlu yeni bir işlev MINOR'ı artırdı; sürüm yine de çalışmadı. Eksik olan, servisin çağırdığı entegratörün beklediği alandı ve onu ancak entegratörün şemasına karşı koşan ayrı bir test yakalardı.

Numaranın ardına tire ile ek alan sürüme ön sürüm (pre-release) denir; adayımız `1.4.0-rc.2` bunlardan biri. Belirtime göre ön sürüm normal sürümden önce gelir ve amaçlanan uyumluluk şartlarını karşılamayabilir. Git'in etiket sıralaması bu kuralı bilmez. Hazırlık ortamının dağıtım betiği "en son sürümü" aşağıdaki satırla seçiyor ve bugüne kadar hep bekleneni seçti; bir ekip üyesi onu üretime de taşımayı öneriyor. Cuma 14.10'da, depoda `v1.3.0`, `v1.4.0-rc.2` ve `v1.4.0` varken satır hangisini döndürürdü? Okumadan önce tahmin et.

```bash
son=$(git tag --list 'v*' --sort=-version:refname | head -n 1)
```

`v1.4.0-rc.2`'yi. Hazırlığın Cuma günü rc.2'de kalmasının nedeni de bu satır. Kılavuza göre Git'in sürüm sıralaması aynı taban sürümlü ama farklı sonekli adları sözlük sırasıyla dizer: "1.0-rc1", "1.0"dan sonra gelir. `-c versionsort.suffix=-rc` eklediğimizde satır `v1.4.0` döndürdü. Ayar yine de yalnızca bugünü kurtarır: depoya `v1.4.1` ve `v1.5.0-rc.1` eklenince ayarlı satır da `v1.5.0-rc.1`'i, bir adayı seçti. SemVer'e göre doğru sıralama, dağıtım için yanlış karar; kusur "en son etiketi dağıt" diyen kuralda. Dağıtım, adıyla açıkça seçilmiş bir sürümden yapılır ve betik o adın neyi gösterdiğini dağıtım kaydıyla karşılaştırır:

```bash
# Nerede: a klonu · Önkoşul: "Taşınan etiket"in blokları ($tasinan) · Değişen durum: ../kayit.txt; a'daki etiket taşınıp geri konur
# Veri kaybı riski: yok · Doğrulama: yalnız kayıtla eşleşen etiket dağıtılır
echo "v1.4.0 b58fd17be103deca3acc1f72787c2ed795da874b" > ../kayit.txt    # dağıtım kaydı: etiket ve revision
dagit() {  # dagit <etiket>
  [ -r ../kayit.txt ] || { echo "dur: dağıtım kaydı okunamadı"; return 1; }
  [ "$(git cat-file -t "$1" 2>/dev/null)" = tag ] || { echo "dur: $1 açıklamalı bir etiket değil"; return 1; }
  kimlik=$(git rev-parse "$1^{commit}")
  kayitli=$(awk -v s="$1" '$1 == s { print $2 }' ../kayit.txt)
  [ "${kayitli:-$kimlik}" = "$kimlik" ] || { echo "dur: $1 kayıtta ${kayitli:0:7}, depoda ${kimlik:0:7}"; return 1; }
  echo "dağıt: $1 ${kimlik:0:7}"
}
dagit v1.4.0; dagit v1.4.0-rc.2
git update-ref refs/tags/v1.4.0 "$tasinan"; dagit v1.4.0               # Cuma 17.00'deki hâl
git update-ref refs/tags/v1.4.0 4ba554139725161969a031b5edfa9be7275e1e7b
```

```text
dağıt: v1.4.0 b58fd17
dur: v1.4.0-rc.2 açıklamalı bir etiket değil
dur: v1.4.0 kayıtta b58fd17, depoda 7d8f549
```

Taşınmış etiket de açıklamalı olduğu için tür denetiminden geçti; onu durduran, kimliğin kayıtla karşılaştırılması. İlk kez dağıtılan bir sürümün kaydı yoktur. Gerçek betik o zaman dağıttığı kimliği ve imajın özetini kayda yazar; ilk dağıtımdan önce taşınmış bir etiketi ise bu denetim göremez.

## Acil hotfix: sürüm dalı

*Gözlem ve kanıt.* Üretimde Cuma'dan beri 1.3.0 çalışıyor: e-arşiv yok, `DOCTYPE` reddi de yok. 1.4.1'i acil yapan bu iki eksik. Düzeltme `7d8f549` `main`'de, ama `main`'de 1.5'e ait `3f2af4f` da var ve e-imza işi bitmedi.

*Seçenekler.* Birincisi `main`'den 1.4.1 çıkarmak; e-imza arayüzü de sürüme girer. Oysa acil bir sürümün farkı yalnız düzeltme olmalı, çünkü fark büyüdükçe yeniden sınanacak şey de büyür. İkincisi üretimdeki `v1.3.0`'dan başlamak; XXE yaması ve yeni işlevler orada olmadığı için hepsini tek tek taşımak gerekir. Üçüncüsü `v1.4.0`'dan bir **sürüm dalı (release branch)** açıp yalnızca düzeltmeyi almak.

*Güvenli karar.* Üçüncüsü. Dal, kimliği doğrulanmış etiketten açılır: b'nin `v1.4.0`'ı dağıtım kaydıyla eşleşti. Düzeltme `main`'e girmiş olduğu için oradan `cherry-pick` ile alınır; komut, commit'in yaptığı değişikliği bu dala yeni bir commit olarak uygular. Ona `origin/main` değil `7d8f549` yazıyoruz, çünkü `main` sen bakarken ilerlemişse ad başka bir commit'i getirir. Satırları bağlayan `&&` de gerekli: alım çatışmayla durduğunda betik sürseydi düzeltmesiz bir 1.4.1 etiketlenirdi. Gerçek akışta `release/1.4` korunan yeni bir base'tir; düzeltme ve sürüm commit'i ona PR'la, gerekli kontrol ve onayla girer, `v1.4.1` birleştirmeden sonra atılır. Deney bu adımı kısaltıyor.

```bash
# Nerede: b klonu · Önkoşul: önceki bloklar · Değişen durum: yeni release/1.4 dalı ve v1.4.1 etiketi, uzak depoda da
# Veri kaybı riski: yok · Doğrulama: 1.4.0 ile 1.4.1 arasında iki dosya; git cherry'de düzeltme "-", yalnız sürüm commit'i "+"
cd ../b && git switch -q -c release/1.4 v1.4.0
olarak gelistirici-b 2026-10-26T10:00:00+03:00 cherry-pick -x 7d8f549 > /dev/null &&
yaz VERSION '1.4.1' && kaydet gelistirici-b 2026-10-26T10:05:00+03:00 "sürüm: 1.4.1" &&
olarak gelistirici-b 2026-10-26T10:10:00+03:00 tag -a v1.4.1 -m "1.4.1: e-arşiv para birimi" &&
git push -q --follow-tags -u origin release/1.4
git log --format='%h %s%n%b' -1 HEAD~1 | sed '/^$/d'
git diff --stat v1.4.0 v1.4.1
git cherry -v origin/main release/1.4
```

```text
d4919e6 e-arşiv: para birimini ekle
(cherry picked from commit 7d8f5490b9027e1eb82d1433434c1ef44cbcbad9)
 VERSION           | 2 +-
 fatura/e-arsiv.ts | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
- d4919e63883c65732962741d84f95ae29958f6fa e-arşiv: para birimini ekle
+ 5064c404f9133d427fd45d22ffbe4267627db192 sürüm: 1.4.1
```

1.4.1, 1.4.0'dan iki dosyayla ayrılıyor: düzeltme ve numara. Yayımlanmamış e-imza yok. Şekil 2'de iki etiket de yerinde duruyor; düzeltme iki dalda iki ayrı commit, noktalı çizgi onların aynı değişiklik olduğunu gösteriyor. Çalıştırılacak bloklar burada bitti; `exit` ile kendi kabuğuna dönebilirsin.

![b'nin klonu, Pazartesi 10.10; oklar commit'ten ebeveynine. Üst sırada 703b5a1 (rc.2, XXE), 5c44797 (PDF, KDV), 06994f8 (e-arşiv), b58fd17 (1.4.0), 3f2af4f (e-imza, 1.5), 7d8f549 (düzeltme). Hafif etiket v1.4.0-rc.2 703b5a1'de; v1.4.0 ve main b58fd17'de; origin/main 7d8f549'da. b58fd17'den ayrılan alt sırada vurgulu d4919e6 (cherry-pick) ve 5064c40 (1.4.1); v1.4.1, release/1.4 ve kesikli çerçeveli origin/release/1.4 5064c40'ta. 7d8f549'dan d4919e6'ya noktalı çizgi: aynı değişiklik, git cherry'de eksi. En altta git cherry çıktısı: eksi d4919e6 düzeltme, artı 5064c40 sürüm 1.4.1.](assets/surum-dali-hotfix.svg "Şekil 2 — Sürüm dalı: etiketler sabit, düzeltme iki dalda")

Düzeltme `main`'de de bulunmalı, yoksa 1.5.0 eski kusuru geri getirir. Bizde önce oraya girmişti; önce sürüm dalında yazılsaydı `main`'e taşınması kolayca unutulurdu. `git cherry` bunu sorar: `release/1.4`'te olup `origin/main`'de olmayan commit'leri sıralar, yaptığı değişikliğin eşdeğeri öbür dalda varsa başına `-`, bulunamazsa `+` koyar. Eşdeğerlik, satır numaraları ve boşluklar atılmış farka göre kurulur. Burada düzeltme `-`, tek `+` sürüm numarası.

İki işaret de göründüğünden azını söyler. `-`, aynı değişikliğin `main`'in geçmişinde bulunduğunu gösterir. Düzeltmeyi `main`'de sonradan geri döndürdüğümüzde de işaret `-` kaldı. `+` ise "unutulmuş" değil, "eşdeğer fark bulunamadı" demektir: çatışma elle çözüldüyse, düzeltmenin komşu satırları iki dalda farklıysa ya da hotfix PR'ı squash ile birleşip düzeltmeyi sürüm commit'ine kattıysa, düzeltme `main`'de olduğu hâlde `+` çıkar. Sürüm dalına hiç girmemiş bir düzeltme de listede görünmez. Kural bu yüzden üç parçalı: hotfix PR'ı squash edilmeden birleşir, düzeltmenin kendi satırı listede aranır, sürüm commit'i dışında kalan her `+` satırına elle bakılır. Hat bu denetimi kendisi yapacaksa önce komutun başarısına bakar. Komut `+` bulduğunda da 0 ile çıkar; karşılaştıramadığında, örneğin sığ klonda `origin/main` yoksa, hata verir ve liste boş kalır. Yalnız `+` satırı arayan bir koşul bu boş listeyi temiz sanır, düzeltme dala hiç girmediğinde de geçer. Hat bu yüzden komut hata verdiyse, düzeltmenin satırı listede yoksa ya da sürüm commit'i dışında bir `+` kaldıysa durur.

Geçmişi `git cherry`, davranışı test kanıtlar. E-arşiv satırında para birimini arayan test hem 1.4.1'in imajında hem `main`'den yapılan 1.5 yapısında geçmeli. `-x`'in mesaja yazdığı "cherry picked from" satırı ise bir nottur. Kılavuz onun yalnız çatışmasız alımda eklendiğini söyler; Git 2.55.0'da çatışmayı elle çözüp sürdürdüğümüzde de satır yerinde kaldı.

*Kalan risk.* Dal koruması yalnızca `main` için yazıldıysa `release/1.4` incelemesiz bir yoldur; aynı kural sürüm dallarına da uygulanmalı. Sahada desteklenen her sürüm bir dal, her düzeltme bir taşıma, her taşıma ayrı bir sınama demek. `belge-servisi` için sürüm dalı kısa ömürlü: 1.4.1 çıktı, sıradaki sürüm `main`'den gelecek.

> **Kendi organizasyonunda:** *Salt okunur denetim:* `gh release list -R <organizasyon>/<depo>` bir deponun Release'lerini, `gh release view <etiket> -R <organizasyon>/<depo> --json tagName,isImmutable,publishedAt` bir Release'in değişmez olup olmadığını gösterir; `gh release verify <etiket> -R <organizasyon>/<depo>` değişmez bir Release'in tasdikini denetler. Depo ayarını gösteren `gh api repos/<organizasyon>/<depo>/immutable-releases` depoda yönetici okuma yetkisi ister; ayar kapalıysa 404 döner. Yetki eksikliği de hataya yol açabildiği için 404'ü tek başına "kapalı" diye okuma, `isImmutable` ile birlikte değerlendir. Organizasyon politikasını `gh api orgs/<organizasyon>/settings/immutable-releases` gösterir; ince ayarlı bir token'da organizasyonun "Administration" okuma izni yeter, klasik token `admin:org` ya da `repo` kapsamı ister (Aralık 2026).
>
> *Öneri:* Önce Release'e sonradan dosya ekleyen hatları ve etiketi bilerek taşıyan akışları listele; GitHub Actions'ta `v1` gibi taşınan büyük sürüm etiketleri için belge Release oluşturmamayı önerir. Hatları taslak açma, dosya ekleme ve yayımlama sırasına geçir, kararı duyur, sonra değişmez sürümü önce bir test deposunda, ardından kademeli olarak aç. Depo düzeyinde bunu Admin rolü yapar. Başkasının action'ını `v1` gibi bir etiketle çağırıyorsan taşınma riski sende: Actions kilit dosyası (`gh actions-lock` ile üretilir) etiketi doğrulanmış bir commit'e sabitler.
>
> *Geri dönüş:* Ayarı kapatmak yalnız sonraki Release'leri yeniden değiştirilebilir kılar; silinen değişmez bir Release'in etiket adı bir daha kullanılamaz.

## Karar kartı

- **Varsayım:** "Etiket bir kez atıldı mı değişmez; SemVer'e uyan numara uyumluluğu garanti eder; geri dönmek bir revert commit'i atıp yeniden dağıtmaktır."
- **Güven sınırı:** Değişebilen adlar (etiket, sürüm numarası, imaj adı, "en son") ile değişmeyen içerik kimlikleri (commit kimliği, imaj özeti) arasındaki durum sınırı; ayrıca bir klonun bildiği etiket ile uzak deponun şimdiki etiketi ve deponun söylediği ile çalışan sistemin çalıştırdığı arasındaki sınırlar.
- **Karar:** Sürüm, açıklamalı bir etiket, o etiketten bir kez yapılıp özetiyle saklanan bir yapı çıktısı ve çıktıya kaydedilmiş tam commit kimliğidir; hazırlıkta sınanan özet üretime aynen gider.
  - Yayımlanmış etiket taşınmaz; düzeltme yeni numarayla çıkar. Bozuk sürüm yerinde kalır, notu "dağıtma" der. Yanlışlıkla taşınan etiket, dağıtım kaydının söylediği nesneye kirayla geri konur ve duyurulur.
  - GitHub Release `--verify-tag` ile var olan etiketten açılır ve değişmez yayımlanır.
  - Başarısız dağıtımda önce önceki çıktı özetiyle yeniden dağıtılır. Çıktı saklanmamışsa, şema ilerlemişse ya da hedef bir açığı geri getiriyorsa geri döndürme ya da ileri düzeltme yeni bir yapıyla sınanır.
  - Desteklenen sürümün düzeltmesi, korunan bir sürüm dalına `main`'deki commit'in kimliğiyle alınır; `git cherry` ile ve iki dalda koşan testle denetlenir.
  - Dağıtım "en son etiket"ten değil, açıkça adlandırılmış ve kayıtla karşılaştırılmış sürümden yapılır.
- **Somut risk:** Taşınan bir etiketin aynı numara altında yayımlanmamış işi üretime taşıması ve klonların sessizce ayrışması; "en son etiket" seçen bir betiğin sürüm adayını dağıtması; geri dönüş yerine revert'le hiç sınanmamış bir yapının üretime gitmesi; geri dönüşün bir güvenlik düzeltmesini sessizce geri alması; sürüm dalındaki düzeltmenin `main`'e ulaşmaması.
- **Doğrulanabilir özellik:** SSDF v1.1 PS.3.1 (her sürümün dosyalarının ve bütünlük ile köken bilgisinin güvenle arşivlenmesi) ve PS.2.1 (bütünlük doğrulama bilgisinin sunulması). Git'le: `git rev-parse 'v1.4.0^{commit}'` dağıtım kaydındaki revision'a eşittir; `git diff --stat v1.4.0 v1.4.1` yalnız düzeltmeyi ve numarayı gösterir; `git cherry -v origin/main release/1.4` düzeltmeyi `-` ile listeler ve sürüm commit'i dışında `+` satırı vermez.
- **Negatif test:** Deney deposunda yayımlanmış etiketin zorlamasız push'u "already exists", başka klonda `git fetch --tags` "would clobber existing tag", beklenen değeri verilmemiş (düz) `--force-with-lease` "stale info" ile reddedilir; `dagit` hafif aday etiketinde, taşınmış `v1.4.0`'da ve kayıt okunamadığında durur. Değişmez sürümün açık olduğu bir test deposunda yayımlanmış Release'in etiketini taşımak ve silmek reddedilir.
- **Üretimde sinyal:** Çalışan her kopyanın revision'ı ve imaj özeti dağıtım kaydıyla karşılaştırılır; uzak depodaki etiketlerin gösterdiği commit kayıttakinden farklıysa uyarı üretilir; değişmez olmayan Release'ler sayılır; sürüm dallarında `main`'e taşınmamış düzeltmeler listelenir.
- **Kalan risk:** Veri şeması kodla birlikte geri dönmez; yarım kalan dağıtım filoyu iki sürümde bırakabilir; geri dönüş hedefi bir savunma katmanını ya da sonradan çıkan bir güvenlik düzeltmesini içermeyebilir. Dağıtım anında kimlik ve özet kaydedilmediyse hangi 1.4.0'ın doğru olduğu sonradan bilinemez. Değişmez sürüm yalnızca açıldıktan sonra yayımlananları ve yalnızca GitHub'daki etiketi kilitler; klonlardaki etiketleri ve imaj adlarını kilitlemez.

### Sırada ne var

Etiketi taşımak da geri koymak da aynı yetkiyi istedi: depoya yazma. Sıradaki yazı bu yetkinin kaynağını soruyor: bir GitHub organizasyonunda kim hangi depoyu neden görüp yazabiliyor?

## Kaynakça

- OWASP. *A03:2025 Software Supply Chain Failures*. OWASP Top 10:2025 — yapı çıktısının terfi ettirilmesi, değişmez yapılar. Erişim: 24 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/)
- National Institute of Standards and Technology (2022). *SP 800-218: Secure Software Development Framework (SSDF) Version 1.1* — PS.2.1, PS.3.1. [Bağlantı](https://csrc.nist.gov/pubs/sp/800/218/final)
- Git projesi. *git-tag Documentation* (son güncelleme: Git 2.55.0) — açıklamalı ve hafif etiket, "On Re-tagging", `--sort`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-tag)
- Git projesi. *gitrevisions Documentation* (son güncelleme: Git 2.98.0) — `<rev>^{}`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/gitrevisions)
- Chacon, S. & Straub, B. *Pro Git* (2. baskı) — 2.6 Git Basics: Tagging. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/book/en/v2/Git-Basics-Tagging)
- Git projesi. *git-push Documentation* (son güncelleme: Git 2.98.0) — `--follow-tags`, `--force-with-lease`, `refs/tags/` güncelleme kuralları. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-push)
- Open Container Initiative (2025). *Image Format Specification* v1.1.1 — Descriptors, `digest`. [Bağlantı](https://github.com/opencontainers/image-spec/blob/v1.1.1/descriptor.md)
- Git projesi. *git-fetch Documentation* (son güncelleme: Git 2.98.0) — etiket güncellemeleri, Git 2.20. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-fetch)
- Git projesi. *Git 2.20.0 Release Notes* — `git fetch`'in var olan etiketleri `--force` olmadan güncellememesi. [Bağlantı](https://github.com/git/git/blob/v2.56.0/Documentation/RelNotes/2.20.0.adoc)
- Git projesi. *git-config Documentation* (son güncelleme: Git 2.98.0) — `versionsort.suffix`, `core.logAllRefUpdates`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-config)
- GitHub Docs. *About releases*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
- GitHub Docs. *Downloading source code archives* — etiket taşınınca arşivin içeriği. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives)
- GitHub Docs. *Events that trigger workflows* — `push`: commit ya da etiket gönderimi. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
- GitHub Advisory Database. *GHSA-mrrh-fwg8-r2c3: tj-actions/changed-files* (Mart 2025) — sürüm etiketlerinin zararlı commit'e taşınması. Erişim: 24 Aralık 2026. [Bağlantı](https://github.com/advisories/GHSA-mrrh-fwg8-r2c3)
- GitHub CLI kılavuzu. *gh release create*, *gh release view*, *gh release verify*, *gh release verify-asset*. Erişim: 23 Aralık 2026. [Bağlantı](https://cli.github.com/manual/gh_release)
- GitHub Docs. *Immutable releases*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases)
- GitHub Docs. *Managing releases in a repository* — değişmez sürümde dosya ekleme, değiştirme ve silme yasağı; taslakla yayımlama. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- GitHub Docs. *Preventing changes to your releases*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/prevent-release-changes)
- GitHub Changelog. *Immutable releases are now generally available* (28 Ekim 2025). [Bağlantı](https://blog.github.com/changelog/2025-10-28-immutable-releases-are-now-generally-available/)
- GitHub Docs. *Verifying the integrity of a release*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/verify-release-integrity)
- GitHub Docs. *Using artifact attestations to establish provenance for builds* — konteyner imajları için tasdik. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations)
- Preston-Werner, T. *Semantic Versioning 2.0.0*. Erişim: 23 Aralık 2026. [Bağlantı](https://semver.org/spec/v2.0.0.html)
- Git projesi. *git-cherry Documentation* (son güncelleme: Git 2.0.5). Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-cherry)
- Git projesi. *git-cherry-pick Documentation* (son güncelleme: Git 2.98.0) — `-x`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-cherry-pick)
- GitHub Docs. *REST API endpoints for repositories* — Check if immutable releases are enabled for a repository. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/repos/repos)
- GitHub Docs. *REST API endpoints for organizations* — Get immutable releases settings for an organization. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/orgs/orgs)
- GitHub Docs. *Using immutable releases and tags to manage your action's releases*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/using-immutable-releases-and-tags-to-manage-your-actions-releases)
- GitHub Docs. *Workflow dependency lockfiles* — Actions kilit dosyası. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles)
