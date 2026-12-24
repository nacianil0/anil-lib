---
article_id: article_062b627c-e52d-4b82-aa77-8ceca20616ae
title: "GitHub'da Ekip Akışı: Push, PR, Merge ve Dağıtım Ayrı Kararlardır"
slug: github-ekip-akisi-push-pr-merge-dagitim
category: collaboration-and-delivery
level: advanced
reading_order: 9
summary: "Ayrı ayrı yeşil ve onaylı iki PR'ın birlikte main'i nasıl kırdığını yerel bir depoda gösterir; birleşimi önceden sınamanın yollarını, onayın ve kod sahipliğinin neyi güvenceye aldığını, dağıtımın ne zaman ayrı bir karar olduğunu bu olay üzerinden kurar."
tags:
  - github
  - pull-request
  - kod-sahipligi
  - gerekli-kontrol
  - birlestirme-kuyrugu
content_hash: sha256:4a515f845b4d36146267bb6df1706eeeabdfb36e13f822297f614ff813dc6229
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "Düzeldi: main'e push'u dinleyen, önünde kapı olmayan bir dağıtım işi varsa birleştirmek dağıtmaktır; zorunlu onay bir insanın baktığını kanıtlamaz; bozuk CODEOWNERS satırının sonucu."
---
## Yeşil iki PR, kırmızı bir main

22 Ekim akşamı `belge-servisi` deposunu yöneten kişi akışı değiştiriyor: `main` bundan sonra yalnızca PR'la (pull request) ilerleyecek, her PR'da testler koşacak, fatura kodunu fatura ekibi, içe aktarma kodunu entegrasyon ekibi onaylayacak. Ertesi sabah iki PR açılıyor. Fatura geliştiricisi KDV değişkeninin adını netleştiriyor: `kdv` artık `kdvGosterimi`. XXE yamasını yazan güvenlik geliştiricisi `gelistirici-b`, bu hafta entegrasyon ekibine yardım ediyor ve e-arşiv dışa aktarımının ilk satırını ekliyor; satır KDV gösterimini `kdv` adıyla okuyor. İki PR'ın testi de yeşil, ikisi de onay alıyor; biri 11.00'de, öbürü 11.30'da birleşiyor. 11.31'de `main`'in testi kırmızı.

Olay toplantısında üç gerekçe duyuluyor: "Push ettim, demek ki yayında." "PR yeşildi, birleşince `main` de yeşil olur." "CODEOWNERS'ı koyduk; fatura kodu fatura ekibinin onayı olmadan girmez." Her biri bir kararın kanıtını başka bir karara taşıyor. Push bir dalı uzak depoda ilerletir; PR bir öneridir; kontrol belirli bir commit'i sınar; onay, belirli bir andaki farka verilir; birleştirme `main`'i taşır; dağıtım bir yapı çıktısını, yani çalıştırılmaya hazır paketi bir ortama koyar.

Korunacak varlık, `main`'deki her commit'in incelenmiş ve sınanmış olması; sürüm adayları oradan yapılıyor. Saldırganın yeteneği iki parçalı: depoya yazma yetkisi olan herhangi bir hesap, ele geçirilmiş ya da yalnızca aceleci, ve PR açabilen herkes. PR'ın yazarı kendi dalındaki her dosyayı seçer; testleri ve iş akışı dosyasını da. Güven sınırı iki tane. Biri PR'ın iki ucu arasında: yazarın kontrolündeki dal ile ekibin kontrolündeki `main`. Öbürü bir durum sınırı: kontrolün sınadığı commit ile birleştirmeden sonra `main`'de oluşan commit. Kırılan varsayım: "Yeşil işaret, birleştirmeden sonraki `main` hakkında konuşur."

Olayı yerel bir depoda yeniden kuralım; `ci` klonu, GitHub'ın kendi makinelerinde yaptığı işleri canlandıracak. Önce `bash` yazıp yeni bir kabuk aç ve blokları orada sırayla çalıştır: kurulumdaki `export` satırı kendi Git ayarlarını, örneğin commit imzasını ve kancalarını, o kabukta devre dışı bırakır. Bitince `exit` yaz. Çıktılar Git 2.55.0 (Windows için Git) ve Node.js 24.22.1 ile alındı:

```bash
# Nerede: boş bir geçici klasör; bash (Windows'ta Git Bash, macOS'ta önce bash yaz) · Önkoşul: Git 2.38 ya da sonrası; Node.js 22.18+ ya da 24.3+
# Değişen durum: yalnızca bu klasör: origin.git (bare depo), b, a ve ci klonları · Veri kaybı riski: yok
# Doğrulama: başlangıç commit'inin ağacı, geri alma yazısının sonundaki main'in ağacı: f59542e
cd "$(mktemp -d)"
: > bos.gitconfig                      # kendi Git ayarların deneye karışmasın
export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
olarak() {  # olarak <kişi> <tarih> <git komutu…>: yazılan commit'ler her makinede aynı kimliği alsın
  k=$1 t=$2; shift 2
  GIT_AUTHOR_NAME="$k" GIT_AUTHOR_EMAIL="$k@example.test" GIT_AUTHOR_DATE="$t" \
  GIT_COMMITTER_NAME="$k" GIT_COMMITTER_EMAIL="$k@example.test" GIT_COMMITTER_DATE="$t" git "$@"
}
kaydet() { olarak "$1" "$2" commit -q -m "$3"; }
yaz() { f=$1; shift; mkdir -p "$(dirname "$f")"; printf '%s\n' "$@" > "$f"; git add "$f"; }
git init -q --bare -b main --object-format=sha1 origin.git
git clone -q origin.git b 2>/dev/null && cd b
yaz import/xml.ts 'export const parseOptions = {};' 'export const rejectDoctype = true;'
yaz VERSION '1.4.0-rc.2' && yaz docs/fatura.md '# Fatura'
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "oran-bazinda";'
yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});'
kaydet gelistirici-b 2026-10-22T14:30:00+03:00 "başlangıç: 22 Ekim öğleden sonra main'deki dosyalar"
git push -q origin main && cd .. && git clone -q origin.git a && git clone -q origin.git ci
git -C b log --format='%h ağaç %t %s' -1
```

```text
5313039 ağaç f59542e başlangıç: 22 Ekim öğleden sonra main'deki dosyalar
```

## PR: Git'in bilmediği bir nesne

PR Git'in değil, GitHub'ın nesnesidir. Git'in `git request-pull` komutu yalnızca bir metin üretir: kılavuza göre üst projeye, değişiklikleri onun ağacına çekmesini rica eden, değişiklikleri özetleyen ve nereden çekileceğini söyleyen bir istek. Metni standart çıktıya yazar, hiçbir yere göndermez. İnceleme yorumları, onaylar, kontroller ve birleştirme düğmesi GitHub'daki PR'a aittir; depoyu klonladığında hiçbiri gelmez.

PR'ın iki ucu var. GitHub'ın sözlüğünde **base**, PR birleştirildiğinde değişikliklerin birleşeceği dal; **head**, arayüzdeki adıyla compare, değişiklikleri taşıyan dal. PR'ın "Files changed" sekmesi belgesine göre üç noktalı bir farktır: birleştirme tabanı ile head'in son hâli arasındaki değişiklik. Base ile birleştirme tabanı ayrı şeyler: biri dalın şimdiki ucu, öbürü iki ucun ortak atası; onu ayrışan geçmişleri birleştirdiğimiz yazıda kurmuştuk. Bu yazıda dal için yalnızca "base" diyeceğiz. Birleştirme tabanı burada inceleyicinin ekranını belirliyor: PR'ın getirdiğini gösterir, base'de sonradan olanı göstermez.

Akış bir commit'le kuruluyor. `gelistirici-b`, kural açılmadan önceki son doğrudan push'la PR'larda testi koşturacak iş akışını, **kod sahiplerini (code owners)** ve gerçekten çalışan bir KDV testini `main`'e ekliyor:

```bash
# Nerede: b klonu, main · Önkoşul: kurulum · Değişen durum: main'de yeni bir commit, uzak depoda da
# Veri kaybı riski: yok · Doğrulama: testin çıkış kodu 0
cd b && mkdir -p .github/workflows
cat > .github/workflows/ci.yml <<'EOF'
name: ci
on:
  pull_request:
  merge_group:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
      - uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1  # v7.1.0
        with:
          node-version: 24
      - run: node --test fatura/*.test.ts
EOF
cat > .github/CODEOWNERS <<'EOF'
*            @ornek-sirket/gelistiriciler
/fatura/     @ornek-sirket/fatura
/import/     @ornek-sirket/entegrasyon
/.github/    @ornek-sirket/platform
EOF
yaz fatura/kdv.test.ts 'import { test } from "node:test";' 'import assert from "node:assert/strict";' 'import { kdv } from "./pdf.ts";' '' 'test("KDV oran bazında", () => {' '  assert.equal(kdv, "oran-bazinda");' '});'
git add .github && kaydet gelistirici-b 2026-10-22T16:00:00+03:00 "akış: PR kontrolü ve kod sahipleri" && git push -q
node --test fatura/*.test.ts > /dev/null; echo "main'de test: $?"
git log --oneline -1
```

```text
main'de test: 0
fd3505d akış: PR kontrolü ve kod sahipleri
```

Bir iş akışı (workflow) bir ya da daha çok iş (job) taşır; her iş bir çalıştırıcıda (runner), yani GitHub'ın ya da senin bir makinende koşar. Buradaki iş akışı üç olayı dinliyor. `pull_request` PR'ı sınar, `merge_group`'a kuyrukta döneceğiz, `main`'e push ise birleştirmeden sonra `main`'in kendisini sınar; sonuncusu bir birleştirme şartı değil, birleştirmeden sonraki sinyalin kaynağıdır. `permissions: contents: read` işe verilen erişim anahtarını (token) okumayla sınırlıyor. İşin adı `test` ve GitHub'da **gerekli kontrol (required status check)**, yani sonucu birleştirmenin şartı kılınacak kontrol, bu adla seçilecek. Belge bu yüzden iş adının bütün iş akışlarında tek olmasını ister; ikinci bir `test` sonucu belirsizleştirir ve PR'ı takılı bırakabilir.

CODEOWNERS her satırda bir yol örüntüsüne sahip atar. Dosyanın kendisi bu commit'le doğrudan `main`'e girdi; GitHub inceleme isteklerini PR'ın base'indeki CODEOWNERS'a göre açtığı için dosya ancak bir sonraki PR'da iş görmeye başlıyor. Şekil 1'de vurgulu kutuya bak: iş akışı dosyası da PR yazarının tarafında duruyor.

![İki şerit, aralarında kesikli dikey çizgi: güven sınırı, head ↔ base. Solda PR yazarının elinde: head. push: head dalı ilerler; PR açar: öneri, henüz hiçbir şey birleşmedi; vurgulu kutu: iş akışı dosyası da head'de, kontrol PR'daki hâliyle çalışır; onaydan sonra yeni push, onaylanan commit artık uç değil. Sağda base'in tarafında: main, yukarıdan aşağı: karşılaştırma, birleştirme tabanından üç noktalı fark; kontrol: deneme birleştirmesi, base'in deneme anındaki ucu + head; inceleme: kod sahibinden istek, onay ancak ayar açıksa zorunlu; birleştirme: main ilerler, güncel dal ya da kuyruk sınar; dağıtım: kapı varsa ayrı karar, kapı yoksa birleştirmek dağıtmaktır. Sınırı geçen oklar: PR'dan karşılaştırmaya; vurgulu, iş akışı dosyasından kontrole; kesikli, ayara bağlı, yeni push'tan incelemeye.](assets/iki-taraf-bes-karar.svg "Şekil 1 — Bir değişikliğin main'e yolu: kimin elinde, hangi kanıtla")

Sabahki iki PR'ın dallarını kuralım. #41 (`feature/kdv-gosterimi`) KDV değişkeninin adını değiştiriyor, #42 (`feature/e-arsiv`) e-arşiv satırını ekliyor:

```bash
# Nerede: a klonunda feature/kdv-gosterimi, b klonunda feature/e-arsiv · Önkoşul: önceki blok
# Değişen durum: iki yeni dal, uzak depoda da · Veri kaybı riski: yok · Doğrulama: her PR'ın farkı yalnızca kendi dosyaları
cd ../a && git pull -q && git switch -q -c feature/kdv-gosterimi
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdvGosterimi = "oran-bazinda";'
yaz fatura/kdv.test.ts 'import { test } from "node:test";' 'import assert from "node:assert/strict";' 'import { kdvGosterimi } from "./pdf.ts";' '' 'test("KDV oran bazında", () => {' '  assert.equal(kdvGosterimi, "oran-bazinda");' '});'
kaydet gelistirici-a 2026-10-23T09:30:00+03:00 "fatura: kdv adını kdvGosterimi yap" && git push -q -u origin feature/kdv-gosterimi
cd ../b && git switch -q -c feature/e-arsiv
yaz fatura/e-arsiv.ts 'import { kdv } from "./pdf.ts";' '' 'export const eArsivSatiri = { bicim: "e-arsiv", kdv };'
yaz fatura/e-arsiv.test.ts 'import { test } from "node:test";' 'import assert from "node:assert/strict";' 'import { eArsivSatiri } from "./e-arsiv.ts";' '' 'test("e-arşiv satırı KDV gösterimini taşır", () => {' '  assert.equal(eArsivSatiri.kdv, "oran-bazinda");' '});'
kaydet gelistirici-b 2026-10-23T10:00:00+03:00 "e-arşiv: dışa aktarım satırı" && git push -q -u origin feature/e-arsiv
git fetch -q && git diff --stat origin/main...origin/feature/kdv-gosterimi
git diff --stat origin/main...origin/feature/e-arsiv
```

```text
 fatura/kdv.test.ts | 4 ++--
 fatura/pdf.ts      | 2 +-
 2 files changed, 3 insertions(+), 3 deletions(-)
 fatura/e-arsiv.test.ts | 7 +++++++
 fatura/e-arsiv.ts      | 3 +++
 2 files changed, 10 insertions(+)
```

İki fark da yalnızca kendi dosyalarını gösteriyor. #42'yi inceleyen kişi `e-arsiv.ts`'in `kdv`'yi `pdf.ts`'ten okuduğunu görüyor ve `pdf.ts`'te öyle bir değişken gerçekten var; ekranında #41'den hiçbir iz yok. İki PR da kendi başına doğru.

## Kontrol hangi commit'i sınar?

Birleştirmeden önce sorulacak soru "bu dal kendi başına çalışıyor mu?" değil, "`main`'e girince çalışacak mı?" sorusudur. GitHub'da kontrol varsayılan olarak ikincisini sınar ve dalın ucunda koşmaz. Belgeye göre açık ve birleştirilebilir bir PR için `GITHUB_REF` değişkeni `refs/pull/<numara>/merge` ref'ini, `GITHUB_SHA` da o ref'teki son birleştirme commit'ini gösterir; `actions/checkout` varsayılan olarak bu ref'i çeker. Testler head'in, base'in bir ucuyla önceden birleştirilmiş hâline karşı koşar. Bu yazıda o commit'e **deneme birleştirmesi** diyeceğiz; GitHub'ın belgelerindeki adıyla test merge commit.

Hangi ucuyla? Deneme birleştirmesinin üretildiği andaki ucuyla. GitHub Şubat 2026'dan beri bu commit'i üç durumda yeniden üretiyor: PR'ın dalına push gelince, birleştirme tabanı değişince ya da var olan 12 saatten eskiyse. `main`'in ilerlemesi bunların arasında yok. İki durumda deneme birleştirmesi hiç sınanmaz: PR'da birleştirme çatışması varsa iş akışı çalışmaz; checkout'a `ref: ${{ github.event.pull_request.head.sha }}` verilirse yalnızca head sınanır ve bu güvence kaybolur.

`ci` klonunda aynı birleştirmeyi kurup iş akışının komutunu koşturalım. Kimlikler GitHub'ın üreteceklerle aynı olmaz, sınanan anlık görüntünün içeriği aynıdır:

```bash
# Nerede: ci klonu (GitHub'ın PR için yaptığını canlandırır) · Önkoşul: önceki blok
# Değişen durum: yalnızca ci'de ayrık HEAD'de iki yerel commit · Veri kaybı riski: yok · Doğrulama: iki test de 0
cd ../ci && git fetch -q
deneme() {  # deneme <dal> <saat>: PR'ın deneme birleştirmesini kur, iş akışının komutunu koştur
  # HEAD^1 ve HEAD^2: birleştirme commit'inin iki ebeveyni, sırasıyla base ve head
  git switch -q --detach origin/main
  olarak platform "2026-10-23T$2:00+03:00" merge -q --no-ff --no-edit "origin/$1"
  node --test fatura/*.test.ts > /dev/null; s=$?
  echo "$1: deneme $(git rev-parse --short HEAD) = $(git rev-parse --short HEAD^1) + $(git rev-parse --short HEAD^2), test $s"
}
deneme feature/kdv-gosterimi 09:35
deneme feature/e-arsiv 10:05
```

```text
feature/kdv-gosterimi: deneme d2b0938 = fd3505d + f465c47, test 0
feature/e-arsiv: deneme f7fd59b = fd3505d + 45230c0, test 0
```

İki kontrol de yeşil ve ikisi de doğru. #41'in kontrolü `fd3505d` ile `f465c47`'nin birleşimini, #42'ninki `fd3505d` ile `45230c0`'ın birleşimini sınadı. Kanıt, kapsadığı kadar konuşur: `f7fd59b`'nin yeşili, `main`'in 10.05'teki hâli artı #42 hakkındadır.

Bu kanıt kendiliğinden tazelenmez. Belgeye göre `pull_request` iş akışı varsayılan olarak PR açıldığında, yeniden açıldığında ve head dalı güncellendiğinde çalışır; base'in ilerlemesi bu listede yok. Eski yeşil ekrandan da kalkmaz, çünkü Actions sonucu deneme birleştirmesine değil PR'ın head commit'ine yazar (`vitejs/vite` deposunun üç açık PR'ında API'den bakıldı, Aralık 2026) ve `main` ilerlediğinde head değişmez.

Kontrolü elle yeniden koşturmak da işe yaramaz. Yeniden çalıştırma, ilk olayın commit'ini kullanır: #42'nin yazarı düğmeye bir saat sonra bassa `f7fd59b` bir daha sınanır ve saati yeni, içeriği eski bir yeşil çıkar. Kanıtı tazeleyen, dalı `main`'le güncellemek ya da PR'a yeni bir commit göndermektir.

## İki yeşil, bir kırmızı

11.00'de #41, 11.30'da #42 birleşiyor. İkinci birleştirmeden hemen önce Git'e metin düzeyinde bir çatışma olup olmadığını da soralım:

```bash
# Nerede: ci klonu, main · Önkoşul: iki PR onaylandı · Değişen durum: main iki birleştirme commit'iyle ilerler, uzak depoda da
# Veri kaybı riski: yok; ama main'in testi kırılır · Doğrulama: merge-tree çıkışı 0, test çıkışı 1
git switch -q main && git merge -q --ff-only origin/main
olarak platform 2026-10-23T11:00:00+03:00 merge -q --no-ff -m "PR #41: kdv adını kdvGosterimi yap" origin/feature/kdv-gosterimi
git merge-tree --write-tree HEAD origin/feature/e-arsiv > /dev/null; echo "metin çatışması (merge-tree çıkışı): $?"
olarak platform 2026-10-23T11:30:00+03:00 merge -q --no-ff -m "PR #42: e-arşiv dışa aktarım satırı" origin/feature/e-arsiv
git push -q origin main
node --test fatura/*.test.ts 2>&1 | sed -n '/^SyntaxError/p'; echo "main'de test: ${PIPESTATUS[0]}"
git log --oneline --graph -6
```

```text
metin çatışması (merge-tree çıkışı): 0
SyntaxError: The requested module './pdf.ts' does not provide an export named 'kdv'
main'de test: 1
*   e97fb2e PR #42: e-arşiv dışa aktarım satırı
|\
| * 45230c0 e-arşiv: dışa aktarım satırı
* |   6b97c42 PR #41: kdv adını kdvGosterimi yap
|\ \
| |/
|/|
| * f465c47 fatura: kdv adını kdvGosterimi yap
|/
* fd3505d akış: PR kontrolü ve kod sahipleri
* 5313039 başlangıç: 22 Ekim öğleden sonra main'deki dosyalar
```

`git merge-tree` 0 döndü: Git açısından iki PR'ın hiçbir satırı çakışmıyor. Ayrışan geçmişleri birleştirdiğimiz yazıda adını koyduğumuz anlamsal çatışma bu: iki ayrı doğru değişiklik, birlikte yanlış. `main`'in yeni ucu `e97fb2e`, `6b97c42` ile `45230c0`'ın birleşimi ve bu anlık görüntüyü hiçbir PR kontrolü görmedi; onu ilk sınayan, iş akışının `main`'e push'ta koşan çalıştırması oldu ve kırmızı döndü. Şekil 2'de sınanan birleşim ile oluşan birleşim alt alta duruyor; tek farkları birinci ebeveyn.

![Uzak depodaki (origin) commit grafiği; oklar ebeveyni gösterir. fd3505d, akış, 10.05'te main. Üstte f465c47, #41 head, dal feature/kdv-gosterimi; altta 45230c0, #42 head, dal feature/e-arsiv; ikisinin de ebeveyni fd3505d. 6b97c42, PR #41, 11.00'de main, ebeveynleri fd3505d ve f465c47. Vurgulu e97fb2e, PR #42, 11.30, test 1, ebeveynleri 6b97c42 ve 45230c0; main dalı onu gösteriyor. Altında kesik çerçeveli f7fd59b, deneme #42, 10.05, test 0, ebeveynleri fd3505d ve 45230c0; hiçbir dala girmez. Notlar: #42'nin kontrolü f7fd59b'yi sınadı: fd3505d + 45230c0 → test 0; main, 11.30: 6b97c42 + 45230c0 → test 1; bu birleşimi hiçbir PR kontrolü görmedi.](assets/yesil-kontrol-baska-birlesim.svg "Şekil 2 — Yeşil kontrol başka bir birleşimi sınadı")

GitHub'da kontrolün sonucunu birleştirmenin şartı yapan şey bir **dal koruması (branch protection)** kuralıdır. Aynı ayarlar ruleset'lerle, yani depoya ya da organizasyona yazılan adlandırılmış kural kümeleriyle de verilebilir. "Require status checks to pass before merging" seçildiğinde adı verilen kontroller gerekli kontrol olur: hepsi başarılı olmadan PR birleşmez. GitHub'ın sorun giderme sayfasına göre başarı PR'ın en son commit'inde aranır, önceki commit'lerin sonucu sayılmaz. Deneme birleştirmesine durum yazan bir araç varsa o sonuç, yoksa head commit'indeki sonuç geçerlidir. Actions head'e yazdığı için #42'nin 10.05'te alınan yeşili 11.30'da da şartı karşılıyordu; kural, `main`'in arada ilerlediğini sormadı.

Onu ayrı bir seçenek sorar. Sıkı biçimde, yani "Require branches to be up to date before merging" seçiliyken, dal birleştirmeden önce base'le güncel olmak zorundadır. Gevşek biçimde zorunda değildir ve belgenin kendi uyarısı bu yazının olayını tarif eder: base'le uyumsuz değişiklikler varsa kontroller birleştirmeden sonra başarısız olabilir. Ekip gevşek biçimi seçmişti; her birleştirmeden sonra açık dalları güncelleyip yeniden sınatmak istememişlerdi.

## Birleşimi önceden sınamak: güncel dal ya da kuyruk

Çözümün iki biçimi var ve ikisi de `main`'de oluşacak birleşimi, `main` ilerlemeden önce sınar. Sıkı gerekli kontrolde #42'nin yazarı dalını 11.00'deki `main`'le günceller, birleştirme yazısındaki "Update branch" düğmesiyle; kontrol yeni deneme birleştirmesini sınar ve kırmızı döner. **Birleştirme kuyruğu (merge queue)** aynı güvenceyi yazarın eli değmeden verir. Belgesine göre kuyruk, bir PR'ın değişiklikleri base'in son hâline ve kuyrukta önündeki PR'lara eklendiğinde de bütün gerekli kontrollerin geçmesini şart koşar. Bunun için kuyruk, her PR'a, base'in son hâlini, öndeki PR'ları ve bu PR'ı birlikte taşıyan, `gh-readonly-queue/<base>` önekli geçici bir dal açar. GitHub bu birleşime birleştirme grubu (merge group) der; `merge_group` olayı adını buradan alır. Gerekli kontroller bu dallarda koşar; kırmızı dönen PR kuyruktan çıkarılır ve arkasındaki gruplar onsuz yeniden kurulur.

İki yolu `ci`'de, uzak depoya dokunmadan canlandıralım:

```bash
# Nerede: ci klonu, ayrık HEAD · Önkoşul: önceki blok · Değişen durum: yalnızca ci'de yerel commit'ler; uzak depo değişmez
# Veri kaybı riski: yok · Doğrulama: iki yol da #42'yi main'e girmeden kırmızı görür
git switch -q --detach origin/feature/e-arsiv            # güncel dal kuralı: #42'nin dalı 11.00'deki main'le güncellenir
olarak platform 2026-10-23T11:05:00+03:00 merge -q --no-edit 6b97c42
node --test fatura/*.test.ts > /dev/null; s=$?; echo "güncellenmiş #42 $(git rev-parse --short HEAD): test $s"
git switch -q --detach fd3505d                           # kuyruk: iki PR de 10.05'teki main'in üstüne sıraya girer
olarak platform 2026-10-23T11:00:00+03:00 merge -q --no-ff -m "kuyruk grubu: #41" origin/feature/kdv-gosterimi
node --test fatura/*.test.ts > /dev/null; s=$?; echo "grup 1 $(git rev-parse --short HEAD) = main + #41: test $s"
olarak platform 2026-10-23T11:00:00+03:00 merge -q --no-ff -m "kuyruk grubu: #41 + #42" origin/feature/e-arsiv
node --test fatura/*.test.ts > /dev/null; s=$?; echo "grup 2 $(git rev-parse --short HEAD) = grup 1 + #42: test $s"
git switch -q main
```

```text
güncellenmiş #42 b92009d: test 1
grup 1 0751329 = main + #41: test 0
grup 2 1e028ad = grup 1 + #42: test 1
```

Güncellenmiş dal da kuyruğun ikinci grubu da #42'yi `main`'e girmeden kırmızı gördü. Bedelleri farklı. Sıkı kontrol, birleşmek üzere olan her PR'dan dalını güncelleyip yeniden sınanmasını ister. Bizim hesabımızla, sınanmış on PR art arda girecekse yazarlar yalnızca sırası gelen dalı güncellediğinde 9 ek koşu gerekir; her birleştirmede açık dalların hepsi güncellenirse 9 + 8 + … + 1 = 45. Yoğun bir depoda yazarlar sırayla birbirini bekler.

Kuyruk bu sırayı platforma bırakır ama bir yapılandırma şartı getirir: iş akışı `merge_group` olayını dinlemelidir. Dinlemezse belgeye göre kuyruğa giren PR için gerekli kontrol hiç raporlanmaz ve birleştirme başarısız olur; bizim iş akışımızın bu olayı da dinlemesinin nedeni bu. Kuyruğun "Only merge non-failing pull requests" ayarı kapalıysa, kendi grubunda kırmızı dönen bir PR, onu da içeren sonraki bir grup yeşil olduğu sürece yine birleşebilir.

Kuyruğun koşulları dar. Aralık 2026 itibarıyla birleştirme kuyruğu bir organizasyona ait herkese açık depolarda ve GitHub Enterprise Cloud kullanan organizasyonların özel depolarında var; GitHub Enterprise Server'da organizasyona ait her depoda. Kişisel hesaba ait depolarda ve GitHub Team'deki özel depolarda yok. Kuyruğu depoda yönetici (admin) yetkisi olan kişi yapılandırır, PR'ı yazma yetkisi olan kişi kuyruğa ekler; dal koruması kuralının örüntüsü joker karakter içeriyorsa kuyruk açılamaz.

12.10'da düzeltme de aynı akıştan geçiyor:

```bash
# Nerede: b klonunda yeni dal, sonra ci klonu, main · Önkoşul: önceki bloklar
# Değişen durum: uzak depoda yeni dal ve main'de bir birleştirme commit'i · Veri kaybı riski: yok · Doğrulama: #43'te ağaçlar eşit
cd ../b && git switch -q main && git pull -q && git switch -q -c duzeltme/e-arsiv-kdv
yaz fatura/e-arsiv.ts 'import { kdvGosterimi } from "./pdf.ts";' '' 'export const eArsivSatiri = { bicim: "e-arsiv", kdv: kdvGosterimi };'
kaydet gelistirici-b 2026-10-23T12:10:00+03:00 "e-arşiv: kdvGosterimi'ni kullan" && git push -q -u origin duzeltme/e-arsiv-kdv
cd ../ci && git fetch -q && deneme duzeltme/e-arsiv-kdv 12:15 && sinanan=$(git rev-parse HEAD)
git switch -q main && git merge -q --ff-only origin/main
olarak platform 2026-10-23T12:20:00+03:00 merge -q --no-ff -m "PR #43: e-arşiv: kdvGosterimi'ni kullan" origin/duzeltme/e-arsiv-kdv
git push -q origin main && node --test fatura/*.test.ts > /dev/null; echo "main'de test: $?"   # aşağıda ^{tree}: commit'in dosya ağacı
echo "#42: main'in ağacı $(git rev-parse --short 'e97fb2e^{tree}'), kontrolün sınadığı $(git rev-parse --short 'f7fd59b^{tree}')"
echo "#43: main'in ağacı $(git rev-parse --short 'HEAD^{tree}'), kontrolün sınadığı $(git rev-parse --short "$sinanan^{tree}")"
```

```text
duzeltme/e-arsiv-kdv: deneme ac3c2d6 = e97fb2e + b8259ca, test 0
main'de test: 0
#42: main'in ağacı baeb685, kontrolün sınadığı 919ba76
#43: main'in ağacı fbeb0e5, kontrolün sınadığı fbeb0e5
```

Son iki satır bayat kontrolün Git'le kanıtı. #42 birleştikten sonra `main`'in ağacı, #42'nin kontrolünün sınadığı ağaçtan farklıydı. #43'te ikisi aynı: bu kez kontrolün sınadığı anlık görüntü, birleştirmeden sonra `main`'de oluşanın aynısıydı, çünkü #43 açılıp birleşene kadar `main` kıpırdamadı. Gevşek kuralda bu bir şanstı; sıkı kontrol ya da kuyruk onu şart yapar. Ekip sıkı kontrolü açıyor: günde birkaç PR birleşen bir depoda ek koşu az, kuyruk PR sayısı artınca yeniden konuşulacak.

Aynı soruyu kendi deponun geçmişine de sorabilirsin. Birleştirme commit'inin ilk ebeveyni o sıradaki `main`, ikincisi PR'ın dalıdır; ilki ikincinin atası değilse dal birleşirken geride kalmıştır:

```bash
# Nerede: ci klonu, main; birleştirme commit'iyle ilerleyen her depoda çalışır · Önkoşul: önceki blok
# Değişen durum: yok, salt okunur · Veri kaybı riski: yok · Doğrulama: yalnızca #42 listelenir
git log --first-parent --merges --format='%h %p %s' -50 main | while read -r m p1 p2 s; do
  git merge-base --is-ancestor "$p1" "$p2" || echo "birleşirken geride: $m $s"
done
```

```text
birleşirken geride: e97fb2e PR #42: e-arşiv dışa aktarım satırı
```

Listelenen satır bir şüphedir. `main`'in son ilerleyişinden sonra PR'a yeni bir commit geldiyse ya da birleştirmeyi kuyruk yaptıysa doğru birleşim sınanmış olabilir. Squash ve rebase ile birleşen PR'lar birleştirme commit'i bırakmadığı için listede hiç görünmez.

## Zorunlu inceleme ve kod sahipliği

Kontrol bir makinenin kanıtıdır; incelemede bir insanınki beklenir. Top 10:2025'in yazılım tedarik zincirini ele alan A03 kategorisi bunu açıkça ister: hiç kimse kodu tek başına yazıp başka bir insanın gözetimi olmadan üretime kadar taşıyabilmemeli. OWASP'ın CI/CD güvenlik riskleri listesi (lab projesi, v1.0, 2022) aynı boşluğa CICD-SEC-1, yetersiz akış kontrolü der: ek onay isteyen bir mekanizma yoksa, hattaki bir sisteme erişim kazanan saldırgan kötü niyetli kodu hattın sonuna tek başına itebilir.

GitHub'da inceleme de dal korumasıyla zorunlu olur. Üç ayar üç ayrı boşluğu kapatır:

| Ayar | Kapattığı boşluk | Bedeli |
| --- | --- | --- |
| "Require approvals" | Yazar, değişikliğini kimseye göstermeden birleştirir. Belgeye göre yazar kendi PR'ını onaylayamaz; bir kişinin onayı ancak yazma yetkisi varsa sayılır. | İkinci bir kişinin zamanı |
| "Dismiss stale pull request approvals when new commits are pushed" | Onaydan sonra PR'a yeni kod eklenir ve eski onay onu da kapsar görünür. Ayar, fark değişince onayı düşürür. | Farkı değiştiren her push'ta yeniden onay |
| "Require approval of the most recent reviewable push" | İnceleyen kişi PR'a kendisi bir commit ekler, sonra PR'ı onaylar. PR'ın yazarı olmadığı için onayı geçerlidir; eklediği satırı başka kimse görmemiştir. | Son push'u yapandan başka birinin onayı |

Belge üçüncü ayarı, çok incelemeli PR'larda eski onayları koruyan bir uzlaşma sayar; onaysız içerik eklenmesinden kaygılanılıyorsa onları düşürmeyi daha güvenli bulur. İkisi birlikte de açılabilir. Hangisi açık olursa olsun, birleştirme tabanı incelemeden sonra yeni değişiklik getirirse onay düşer.

Bu yüzden iki ayardan biri sıkı kontrolle birleşince bedel büyür. Dalı `main`'le güncellemek onayı da düşürebildiği için yazar güncelle, yeniden sınat, yeniden onay al turuna girer. Kuyruk yazarın dalına dokunmaz; bizim çıkarımımıza göre bu turu da kaldırır.

Onaylayan, insan olmayabilir: Actions ayarlarında izin verildiyse iş akışının, Copilot ayarlarında açıldıysa 1 Eylül 2026'dan beri Copilot'un onayı da sayılıyor. Aralık 2026'da yeni organizasyonlarda ikisi de kapalı gelir, eskilerde Actions izni açık olabilir; "bir onay" tek başına A03'ün istediği insan gözetimini göstermez. Yazar da insan olmayabilir: Copilot'un bir kişi adına değil kendi kimliğiyle açtığı PR'da GitHub, ayarladığın onay sayısına bir ekler. Ek onay ruleset'te kapatılabilir, klasik dal korumasında kapatılamaz (Aralık 2026, önizleme).

Kod sahibi, bir yoldaki değişiklik için incelemesi istenen kişi ya da takımdır ve depodaki CODEOWNERS dosyasıyla atanır. GitHub dosyayı sırasıyla `.github/`, kök ve `docs/` dizininde arar ve ilk bulduğunu kullanır; PR'lar dosyanın base'deki hâline bakar. Sahip olarak yazılan kişinin depoda yazma yetkisi olmalı; takım görünür olmalı ve yazma yetkisi takımın kendisine verilmiş olmalı, üyelerin tek tek yetkisi yetmez. 3 MB'tan büyük dosya hiç yüklenmez.

Satırdaki hatanın türü sonucu değiştirir. Söz dizimi bozuk satır atlanır ve dosya kendisiyle eşleşen başka bir satıra kalır: bizim CODEOWNERS'ta `/fatura/` satırı bozulursa sahip, genel satırdaki `@ornek-sirket/gelistiriciler` olur, onayı o takım verir ve PR olağan görünür. Var olmayan ya da yetkisi yetmeyen bir sahip yazılırsa satır eşleşir ama o sahip atanmaz; satırda başkası yoksa yol sahipsiz kalır ve inceleme isteği kimseye gitmez. Söz dizimi hatalarını dosyanın GitHub'daki sayfası vurgular, API de listeler.

Toplantıdaki üçüncü gerekçe, istek ile onayı karıştırıyordu. Dosya, sahibin yoluna dokunan PR'da kod sahibinden otomatik inceleme ister; taslak PR'larda istemez. Onayı zorunlu kılan ise dosya değil, dal korumasındaki "Require review from Code Owners" ayarıdır ve ayar açıkken satırdaki sahiplerden herhangi birinin onayı yeter. Ayar kapalıyken fatura ekibi yalnızca bir bildirim alır; PR, ekipten kimse onaylamadan da birleşebilir. NIST'in SSDF v1.1'inde PS.1.1 kodun her biçiminin yalnızca yetkili kişi ve araçların erişebileceği biçimde saklanmasını ister; uygulama örneklerinden biri, kod sahibinin başkalarının yaptığı bütün değişiklikleri inceleyip onaylamasıdır. Örnek bir inceleme isteğini değil onayı anlatır; bizim eşlememizle GitHub'da bunun karşılığı dosya değil, dal korumasındaki ayar.

Fatura ekibinin lideri bir gün "güvenlik duvarı kuralları gibi: önce özel satırlar, en genel kural en altta yedek olarak dursun" diyerek CODEOWNERS'ı yeniden sıralayan bir PR açıyor; platform ekibinden biri "yalnız satırların yeri değişmiş" diye onaylıyor:

```text
/fatura/     @ornek-sirket/fatura
/import/     @ornek-sirket/entegrasyon
/.github/    @ornek-sirket/platform
*            @ornek-sirket/gelistiriciler
```

Dal korumasında "Require review from Code Owners" açık. Buna rağmen bir hafta sonra `fatura/pdf.ts`'e dokunan bir PR, fatura ekibinden kimse bakmadan birleşiyor. Hangi satır buna izin verdi?

Sonuncusu. Liderin modeli "ilk eşleşen kazanır"; GitHub'ın belgesine göre ise CODEOWNERS'ta eşleşen son örüntü önceliklidir ve belgenin kendi örneği de genel `*` satırını en üste koyar. Yeni sırada `fatura/pdf.ts`'e eşleşen son satır `*`: dosyanın kod sahibi artık `@ornek-sirket/gelistiriciler` ve o takımdan herhangi birinin onayı "kod sahibi onayı" şartını karşılıyor. Aynı satır `.github/`'ı da genel takıma verdi; iş akışını ve CODEOWNERS'ın kendisini değiştiren PR'lar artık platform ekibine de gitmiyor.

Savunma aslında yerindeydi: sıralama PR'ı base'deki eski dosyaya göre platform ekibinin onayına düştü, ama onay veren kişi satırların sırasının anlam taşıdığını bilmiyordu. Genel satır en üstte durmalı, CODEOWNERS'ın kendisi de bu kuralı bilen bir ekibe ait olmalı; belge de dosyanın kendisine sahip atanmasını önerir.

## Kontrolü kim yazıyor?

Bu yazının kontrolü bir iş akışı dosyası ve o dosya depoda, PR'ın değiştirebildiği yerde duruyor. GitHub'ın belgesine göre her iş akışı çalıştırması, olayın ilişkili olduğu commit'te bulunan iş akışı sürümünü kullanır; `pull_request` için bu commit deneme birleştirmesidir. Yani PR, kendisini yargılayacak kontrolün kendi değiştirdiği hâlini de getirir. Tehdit modelleme yazısında sınırın yerini iki soruyla bulmuştuk: veriyi kim seçti ve veri hangi sürece varıyor? İş akışı dosyasını PR'ın yazarı seçti ve dosya, birleştirmeye izin veren karara varıyor. Aynı cevap, iş akışının PR'ın ağacından çalıştırdığı her şey için geçerli: test dosyaları, çağrılan betikler, `npm test` diyen bir iş akışında `package.json`.

Bir PR fatura koduna ek olarak iş akışına tek bir satır ekliyor; açıklamada "acil düzeltmeler uzun testi beklemesin" yazıyor. PR'ın dalı `acil/kdv-yuvarlama` ve gerekli kontrol `test` yeşil görünüyor:

```yaml
jobs:
  test:
    if: ${{ !startsWith(github.head_ref, 'acil/') }}
    runs-on: ubuntu-latest
```

Bu yeşil hiçbir şeyi kanıtlamıyor, çünkü hiçbir test koşmadı. GitHub'ın belgelerine göre koşul yüzünden atlanan bir iş "Success" bildirir ve gerekli bir kontrol olsa bile birleştirmeyi engellemez. Testin koşmadığı üç durumun sonucu farklı:

| Ne oldu? | Gerekli kontrol | Birleştirme |
| --- | --- | --- |
| Dal ya da yol filtresi yüzünden iş akışı hiç başlamadı | "Pending"de kalır | Engellenir |
| İş, `if` koşuluyla atlandı | "Success" bildirir | Geçer |
| İş, `needs` ile bağlı olduğu iş kırmızı döndüğü için atlandı | Atlanmış sayılır | Geçebilir |

İlki fail-closed, öteki ikisi fail-open; hata yolunu incelediğimiz yazıdaki ayrım burada bir YAML satırında. Üçüncüsü kötü niyet istemez: birkaç işin sonucunu toplayan bir işi gerekli kıldıysan, kırmızı bir test onu atlatıp PR'ı geçirebilir. Belgenin çaresi `needs` ile birlikte `always()` kullanmak; toplayıcı iş böylece her durumda koşar ve bağlı olduğu işlerin sonucunu kendisi denetler.

`acil/` satırı üstelik PR'ın kendi deneme birleştirmesinde ilk kez çalıştı: PR birleşirse, kuyruksuz bir depoda dalını `acil/` diye adlandıran herkes testi atlar. Kuyrukta, yani `merge_group` çalıştırmasında `github.head_ref` boş olduğundan bu satır testi atlatmaz; ama koşulu olay adına göre yazan başka bir satır atlatırdı.

Aynı sonuca `.github/`'a hiç dokunmadan da varılır. `main`'in kırık olduğu `e97fb2e`'de `fatura/e-arsiv.test.ts` dosyasını silip iş akışının komutunu yeniden koşturduk: çıkış kodu 1'den 0'a indi, `e-arsiv.ts` hâlâ yüklenemiyordu. Dosyanın adını `*.test.ts` örüntüsünün dışına taşımak da aynı işi görür.

Savunma, kontrolün tanımını da incelemenin konusu yapmaktır: iş akışı ve CODEOWNERS platform ekibine, testler sınadıkları kodun sahibine ait olur ve kod sahibi onayı zorunlu tutulur. Bizim dosyada `/fatura/` satırı testleri zaten kapsıyor; inceleyenin silinen ya da adı değişen testi ayrıca araması gerekir. GitHub Enterprise Cloud'da organizasyon, geçmesi gereken iş akışını başka bir depodaki dosyayla da dayatabilir. PR o dosyayı değiştiremez, ama sınanan testleri yine PR getirir.

Belge bir boşluğu daha adlandırır: depoda yazma yetkisi olan her kişi ya da entegrasyon herhangi bir kontrolün durumunu ayarlayabilir. Gerekli kontrol eklenirken o kontrolü yakın zamanda bildirmiş bir GitHub App beklenen kaynak olarak seçilirse, başka biri tarafından ayarlanan durum birleştirmeye izin vermez. Kaynağı sabitlemek sahte bir "başarılı" durumunu kapatır; PR'ın iş akışını ya da testi değiştirmesini kapatmaz.

## Dal stratejisi teslim biçimine göre seçilir

Bu akıştaki dalların sayısı ve ömrü ayrı bir karar. DORA'nın **trunk tabanlı geliştirme (trunk-based development)** tanımında her geliştirici işini küçük parçalara böler ve günde en az bir kez ana dala birleştirir; dallar genellikle birkaç saatten uzun yaşamaz. Sayfaya göre 2016 ve 2017 verilerinin analizi, üç ya da daha az etkin dal tutan, günde en az bir kez birleştiren ve kod dondurmayan ekiplerin teslim ve işletim performansının daha yüksek olduğunu gösteriyor. GitHub'ın kendi tarifi olan GitHub flow adımları verir: dal aç, değiştir, PR aç, yorumları karşıla, birleştir, dalı sil. Süreyi söylemez; üç hafta yaşayan bir dalla da uygulanır. Bunlar birer görüş ve araştırma özeti, standart değil.

Bu yazı için önemli olan süre. PR ne kadar kısa yaşarsa deneme birleştirmesindeki base ile birleştirme anındaki `main` arasındaki fark o kadar küçük kalır; ama #42 yalnızca bir buçuk saat yaşadı ve araya giren tek bir birleştirme `main`'i kırmaya yetti. Kısa ömür riski küçültür, birleşimi sınamanın yerini tutmaz.

DORA'nın sayfası birden çok onay isteyen ağır incelemeyi ve yanıtı sonraya kalan asenkron incelemeyi bu hızın engelleri arasında sayar. Zorunlu inceleme bu yüzden onay sayısını artırarak değil, onayın kimden ve hangi hâle verildiğini sıkılaştırarak kurulmalı: yolun sahibinden, son hâle, bir onay. Bunun yürümesi için PR küçük kalmalı ve inceleme bekletilmemeli.

GitFlow'un yazarı Vincent Driessen, 2010 tarihli modeline 2020'de bir not ekledi: model bir tür standart, ne yazık ki bir dogma gibi görülmeye başlamıştı. Sürekli teslim edilen yazılım için, örneğin web uygulamalarında, GitHub flow gibi çok daha basit bir akışı önerir; açıkça sürümlenen ya da sahada birden çok sürümü desteklenen yazılımda GitFlow'un hâlâ uygun olabileceğini söyler. `belge-servisi` sahada tek sürümü desteklenen, sık sürüm çıkaran bir servis: kısa ömürlü dal, PR ve `main` yeter. Yayımlanmış bir sürüme, `main`'e henüz yayımlanmamış iş girdikten sonra düzeltme gerektiğinde kısa ömürlü bir **sürüm dalı (release branch)** devreye girer.

## Dağıtım da ayrı bir karardır

Birleştirme yalnızca `main`'i ilerletir; kodu yayına alan ayrı bir iştir. O iş `main`'e push'u dinliyorsa ve önünde kapı yoksa birleştirme kararı aynı zamanda dağıtım kararıdır. Böyle bir depoda "Push ettim, demek ki yayında" diyen kişi PR dalı için yanılır, `main`'e giren commit için haklıdır. Dağıtımı ayrı bir karar yapan, araya konan kapıdır. GitHub Actions'ta kapı, işin başvurduğu **ortama (environment)** bağlanır:

```yaml
  deploy:
    needs: test
    if: ${{ github.ref == 'refs/heads/main' }}   # PR'da ve kuyrukta koşmasın
    runs-on: ubuntu-latest
    environment: uretim
```

`uretim` ortamının **dağıtım koruma kuralları (deployment protection rules)** geçilmeden iş çalıştırıcıya gönderilmez. Kurallar üç türlü: zorunlu incelemeciler (en çok altı kişi ya da takım; birinin onayı yeter ve istenirse dağıtımı başlatan kişi onaylayamaz), bekleme süresi ve o ortama hangi dalların ya da etiketlerin dağıtılabileceği. Kuralları organizasyon deposunda yönetici yetkisi olan kişi depo ayarlarında yazar, ama işi ortama bağlayan satır iş akışı dosyasındadır; o satırı silen bir PR kapıyı da siler. Dağıtımın parolası bu yüzden ortamın sırrı olarak saklanmalı: belgeye göre onu yalnızca ortama başvuran iş alır, ortam onay istiyorsa o iş de ancak onaydan sonra.

Aralık 2026 itibarıyla GitHub Free, Pro ve Team'de zorunlu incelemeci ve bekleme süresi yalnızca herkese açık depolarda var; özel ve iç depolarda GitHub Enterprise gerekir. Ortamlar ve dal ya da etiket kısıtı özel depolarda en az Pro ya da Team ister; GitHub Free'de özel depolarda ortam yok. Zorunlu incelemeci planında yoksa dağıtımı `main`'e push'la değil elle (`workflow_dispatch`) ya da etiketle başlat ve ortama yalnızca izin verdiğin dalı ya da etiketi kabul ettir. Böylece dağıtım ayrı bir karar olur, ama ayrı bir onaylayanı olmaz. Yöneticiler varsayılan olarak ortam kurallarından muaf tutulur; muafiyeti kaldırmak da Free, Pro ve Team'de yalnızca herkese açık depolarda mümkün.

Bu akış bile bazı yolları açık bırakıyor. Geri alma yazısında tanımladığımız dolaylı birleştirme burada da geçerli: bir PR'ın commit'leri base'e başka bir yoldan ulaşırsa GitHub PR'ı, koruma koşulları sağlanmamış olsa bile birleşmiş gösterir. Dal korumasının kısıtları varsayılan olarak depo yöneticilerine ve muafiyet izni taşıyan özel rollere uygulanmaz; yönetici onaysız ya da kırmızı bir PR'ı birleştirebilir, kuyruğu beklemeden de birleştirebilir. Kontrol yazılmış testler kadar konuşur; kuyruk birleşimi sınar, birleşimin testi olmayan davranışını sınamaz. İncelemenin kalitesini de kural değil kültür belirler: zorunlu onay, onaylayanın insan olduğunu da ne gördüğünü de kanıtlamaz.

> **Kendi organizasyonunda:** *Salt okunur denetim.* Üç komut da okuma izniyle çalışır ve hiçbir şeyi değiştirmez.
>
> - `gh api -X GET repos/<organizasyon>/<depo>/codeowners/errors` CODEOWNERS'taki hataları listeler; `ref` verilmezse varsayılan dalın dosyasına, `-f ref=<dal>` ile başka bir dalınkine bakar. Sıralama yüzünden yanlış sahibe geçen yolları göstermez; onları dosyayı okuyan biri görür.
> - `gh api repos/<organizasyon>/<depo>/rules/branches/main` yalnızca ruleset'lerden gelen etkin kuralları döndürür.
> - `gh api repos/<organizasyon>/<depo>/branches/main --jq '.protected, .protection.required_status_checks'` yalnızca klasik dal korumasının gerekli kontrollerini döndürür. Kuralı ruleset'le yazılmış depoda liste boş gelir; "kontrol yok" demeden önce ikisine de bak. Klasik korumanın bütün ayarları için `.../branches/main/protection` yönetim (Administration) okuma izni ister.
>
> *Öneri.* Sırayla:
>
> 1. `main`'e push eden, PR açan ya da onaylayan otomasyonları listele, kararı ekibe duyur.
> 2. `.github/` dizini ve CODEOWNERS'ın kendisi için bir sahip ata; her sahip takımda en az iki kişi olsun, yoksa takımın kendi değişikliğini onaylayacak kimse kalmaz.
> 3. Dal korumasında en az bir onayı, kod sahibi onayını, yeni push'ta onayın düşmesini ve son push'a başkasının onayını aç. Copilot'un onay, Actions'ın PR açma ve onaylama iznini kapat.
> 4. Gerekli kontrolün beklenen kaynağını sabitle. Plan izin veriyorsa kuyruğu aç ve iş akışına `merge_group` ekle; vermiyorsa sıkı gerekli kontrolü aç.
> 5. Dağıtım işini bir ortama bağla, parolasını o ortama taşı.
>
> Aralık 2026 itibarıyla dal koruması ve kod sahipleri herkese açık depolarda GitHub Free ile, herkese açık ve özel depolarda Pro, Team, Enterprise Cloud ve Enterprise Server ile kullanılabiliyor. Dal koruması kuralını ve ruleset'i depoda Admin rolü, Enterprise Cloud'da ayrıca "edit repository rules" izni verilmiş özel roller yönetir. Değişiklik PR birleştiren herkesi ve listelediğin otomasyonları etkiler. Geri dönüş, ayarı eski hâline almaktır.

## Karar kartı

- **Varsayım:** "Push ettim, demek ki yayında; PR yeşilse birleşince `main` de yeşil olur; CODEOWNERS tek başına onay zorunluluğu getirir."
- **Güven sınırı:** PR'ın head'i, yani yazarın kontrolündeki kod, test ve iş akışı dosyası ile base'i, yani ekibin kontrolündeki `main`, CODEOWNERS'ın geçerli hâli ve kural arasında; ayrıca kontrolün sınadığı birleşim ile birleştirmeden sonra `main`'de oluşan commit arasında.
- **Karar:** `main` yalnızca PR'la ilerler. Gerekli kontrol, PR'ın `main`'in son hâliyle birleşimini kuyrukta ya da sıkı kontrolle sınar. PR'ın son hâlini, yazarından başka bir insan ve değişen yolun kod sahibi onaylar; iş akışı ve CODEOWNERS platform ekibine aittir. Dağıtım bir ortam kapısından geçer; planda zorunlu incelemeci yoksa en azından ayrı bir eylemle başlar.
- **Somut risk:** Ayrı ayrı yeşil iki PR'ın birlikte `main`'i kırması; PR'ın kendi kontrolünü zayıflatması, örneğin koşulla atlanan işin başarılı sayılması ya da testin silinmesi; sıralama ya da yazım hatası yüzünden bir yolun yanlış sahibe geçmesi, yetki hatası yüzünden sahipsiz kalması; onaydan sonra eklenen commit'in onaylı görünmesi.
- **Doğrulanabilir özellik:** A03:2025'in insan gözetimi, CICD-SEC-1'in eksikliğini risk saydığı akış kontrolü ve SSDF v1.1 PS.1.1'in 4. örneği: `main`'e giren her değişiklik, yazarından başka bir insanın ve değişen yolun kod sahibinin onayından geçmiştir. Bizim eklediğimiz koşul: gerekli kontrol PR'ın birleştirme anındaki `main`'le birleşimini sınamıştır. Git'le karşılığı: birleştirmeden sonra `main`'in ağacı, kontrolün sınadığı deneme birleştirmesininkiyle aynıdır. Deney deposunda #43'te aynı (`fbeb0e5`), #42'de değil (`baeb685` ile `919ba76`).
- **Negatif test:** Deney deposunda iki deneme birleştirmesi 0 dönerken `main` + #41 + #42 birleşimi 1 döner; sıkı kontrolde güncellenmiş #42 ve kuyrukta ikinci grup da 1 döner. Koruma etkin bir test deposunda yalnızca iş akışının onaylamaya çalıştığı PR, kod sahibi onayı olmayan `.github/` değişikliği ve `merge_group` dinlemeyen iş akışıyla kuyruğa giren PR birleşemez.
- **Üretimde sinyal:** `main`'e push'ta koşan testin birleştirmeden sonra kırmızıya dönmesi; kuyruktan çıkarılan PR'lar ve nedenleri; `.github/` dizinine dokunan ya da test silen PR'lar; yöneticilerin muafiyetle yaptığı birleştirmeler (kural ruleset'le yazıldıysa deponun Rule Insights panosunda) ve dolaylı birleşmiş görünen PR'lar; CODEOWNERS hata listesinin boş olmaması.
- **Kalan risk:** Yönetici muafiyeti ve dolaylı birleştirme korumanın dışından geçer. Yeşil kuyruk, var olan testlerin kapsadığı; zorunlu onay, onaylayanın baktığı kadar kanıttır. Kuyruk her planda yoktur; çatışmalı PR'da deneme birleştirmesi hiç kurulmaz.

### Sırada ne var

PR'la gelen değişiklik artık `main`'e sınanmış ve onaylanmış birleşimiyle giriyor; yönetici muafiyeti hâlâ açık. Ama `main` bir sürüm değil: üretimde hangi commit'in çalıştığını dalın adı söylemez. Sıradaki yazı, bir commit'in sürüm adını nasıl aldığını ve o sürümden nasıl geri dönüldüğünü izliyor.

## Kaynakça

- Git projesi. *git-request-pull Documentation* (son güncelleme: Git 2.56.0). Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-request-pull)
- GitHub Docs. *About pull requests*. Erişim: 26 Ekim 2026. [Bağlantı](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- GitHub Docs. *GitHub glossary* — base branch, head branch, compare branch. Erişim: 26 Ekim 2026. [Bağlantı](https://docs.github.com/en/get-started/learning-about-github/github-glossary)
- GitHub Docs. *Branches* — Comparing branches in pull requests, three-dot diff. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/reference/branches)
- GitHub Docs. *About code owners*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
- GitHub Docs. *Events that trigger workflows* — `pull_request`, `merge_group`. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
- GitHub Changelog. *Changes to test merge commit generation for pull requests* (19 Şubat 2026) — deneme birleştirmesinin yeniden üretildiği üç durum. Erişim: 24 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-02-19-changes-to-test-merge-commit-generation-for-pull-requests/)
- GitHub Docs. *Re-running workflows and jobs* — yeniden çalıştırmanın ilk olayın `GITHUB_SHA` değerini kullanması. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)
- GitHub Docs. *Status checks*. Erişim: 26 Ekim 2026. [Bağlantı](https://docs.github.com/en/pull-requests/reference/status-checks)
- Git projesi. *git-merge-tree Documentation* (son güncelleme: Git 2.98.0) — `--write-tree`, çıkış kodları. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-merge-tree)
- GitHub Docs. *Troubleshooting required status checks* — en son commit, deneme birleştirmesi, atlanan ve kırmızı işe bağlı işler. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)
- GitHub Docs. *About protected branches* — required reviews, required status checks (strict, loose), iş adının tek olması, beklenen kaynak, yöneticiler. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- GitHub Docs. *Managing a merge queue*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)
- GitHub Docs (GitHub Enterprise Server 3.23). *Managing a merge queue* — plan koşulu. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/enterprise-server@3.23/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)
- GitHub Docs. *Merging a pull request with a merge queue*. Erişim: 26 Ekim 2026. [Bağlantı](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-a-pull-request-with-a-merge-queue)
- GitHub Docs. *Repository roles for an organization*. Erişim: 26 Ekim 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization)
- OWASP Top 10 ekibi. *A03:2025 Software Supply Chain Failures*. OWASP Top 10:2025. Erişim: 23 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/)
- OWASP. *CICD-SEC-1: Insufficient Flow Control Mechanisms*. OWASP Top 10 CI/CD Security Risks (lab projesi, v1.0, 2022). Erişim: 23 Aralık 2026. [Bağlantı](https://owasp.github.io/www-project-top-10-ci-cd-security-risks/CICD-SEC-01-Insufficient-Flow-Control-Mechanisms)
- GitHub Docs. *Approving a pull request with required reviews* — Copilot onayının sayılmadığını yazan notu 1 Eylül 2026 değişikliğinden öncesine ait. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews)
- GitHub Docs. *Configuring code review by GitHub Copilot* — onayın zorunlu onaya sayılması. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review)
- GitHub Changelog. *Copilot code review can now approve pull requests* (1 Eylül 2026) — plan koşulu ve kapalı varsayılan. Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests/)
- GitHub Docs. *Disabling or limiting GitHub Actions for your organization* — iş akışlarının PR açma ve onaylama izni, yeni organizasyondaki varsayılanı. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization)
- GitHub Changelog. *GitHub Actions: Prevent GitHub Actions from approving pull requests* (14 Ocak 2022) — iş akışı onayının zorunlu onayı karşılaması; izin o tarihte açık geliyordu. Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2022-01-14-github-actions-prevent-github-actions-from-approving-pull-requests/)
- GitHub Docs. *Risks and mitigations for GitHub Copilot cloud agent* — Copilot'un kendi kimliğiyle açtığı PR'da ek onay. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations)
- National Institute of Standards and Technology (2022). *SP 800-218: Secure Software Development Framework (SSDF) Version 1.1* — PS.1.1. [Bağlantı](https://csrc.nist.gov/pubs/sp/800/218/final)
- GitHub Docs. *Workflows* — iş akışı sürümünün olayın commit'inden alınması. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows)
- GitHub Docs (GitHub Enterprise Cloud). *Available rules for rulesets* — Require workflows to pass before merging; "edit repository rules" izni; ek onay. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- DORA. *Capabilities: Trunk-based development*. Erişim: 23 Aralık 2026. [Bağlantı](https://dora.dev/capabilities/trunk-based-development/)
- GitHub Docs. *GitHub flow*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/get-started/using-github/github-flow)
- Driessen, V. *A successful Git branching model* (5 Ocak 2010; "Note of reflection", 5 Mart 2020). Erişim: 23 Aralık 2026. [Bağlantı](https://nvie.com/posts/a-successful-git-branching-model/)
- GitHub Docs. *Continuous deployment* — varsayılan dala push'la başlayan dağıtım. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/get-started/continuous-deployment)
- GitHub Docs. *Deployment environments* — koruma kurallarının iş çalıştırıcıya gönderilmeden önce geçilmesi. Erişim: 26 Ekim 2026. [Bağlantı](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments)
- GitHub Docs. *Deployments and environments* — deployment protection rules, environment secrets. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)
- GitHub Docs. *Managing environments for deployment* — plan koşulu, yapılandırma yetkisi. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
- GitHub Docs. *Pull request merges* — Indirect merges. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/reference/pull-request-merges)
- GitHub Docs. *REST API endpoints for repositories* — List CODEOWNERS errors; *REST API endpoints for rules* — Get rules for a branch; *REST API endpoints for branches* — Get a branch. Erişim: 26 Ekim 2026. [Bağlantı](https://docs.github.com/en/rest/repos/repos#list-codeowners-errors)
- GitHub Changelog. *Rule insights dashboard generally available* (25 Ağustos 2026). Erişim: 24 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-08-25-rule-insights-dashboard-generally-available/)
