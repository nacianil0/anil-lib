---
article_id: article_ccb3df5e-6de7-499a-a508-804b9719a1f4
title: "Kuralı Platforma Yazmak: Ruleset, Dal Koruması ve Bypass"
slug: kurali-platforma-yazmak-ruleset-dal-korumasi-bypass
category: organization-governance
level: advanced
reading_order: 12
summary: "Kural yazılıyken bir yöneticinin PR'sız push'u neden geçti? Reddi kimin verdiğini, bir kuralın hangi dalı ve etiketi gerçekten gördüğünü ve kuralın dışına çıkan push'un geride ne bıraktığını küçük bir deney deposunda gösterir."
tags:
  - github
  - ruleset
  - dal-korumasi
  - bypass
  - denetim-kaydi
content_hash: sha256:e36bf4c758b47a2d93e942d7aefac20c4c5925169f9116c0fc49376eee7c9ff3
classification_version: 1
classification_batch: 5
revised_at: "2026-12-24"
revision_note: "Düzeldi: zorunlu onay bir insanın baktığını kanıtlamaz; pull_request kuralı sıfır onayla da listede görünür, ayarı okunmalı; commit'in sürüm dalında olması incelendiğini göstermez."
---
## Kural vardı, push geçti

10 Kasım Salı, 09.20. `belge-servisi`'nde sabahtan beri açılan ya da yeni commit alan her PR aynı satırda bekliyor: gerekli kontrol `test` hiç başlamıyor. Nedeni `main`'in ucundaki commit. `platform-a` bir akşam önce, 9 Kasım'da, iş akışı dosyasıyla deneme yaparken kendi dalında olduğunu sanmış, `pull_request` ile `merge_group` tetikleyicilerini silip push etmiş. Bir PR'ın kontrolü, PR'ın `main` ile deneme birleştirmesindeki iş akışı dosyasına göre başlar; tetikleyiciler `main`'den silinince o dosyaya dokunmayan her PR'ın deneme birleştirmesinden de silinmiş olur. `platform-a`'nın commit'inin ne PR'ı var ne onayı; push da reddedilmemiş. Oysa `main` 22 Ekim akşamından beri yalnızca PR'la ilerliyor ve bunu bir toplantı notu değil, platformdaki dal koruması söylüyor. Kural yazılıydı ama `platform-a` için geçerli değildi: klasik dal korumasının kısıtları varsayılan olarak depoda Admin olanlara uygulanmaz.

Ekip bunun üzerine koruma ayarlarını ref ref okuyor ve iki boşluk daha buluyor. `release/1.4` için hiç kural yok, `v*` etiketleri için de. "Yayımlanmış etiket taşınmaz" ve "sürüm dalına da incelemeden girilmez" kararları alındı, ama yalnızca ekibin notlarında duruyor.

Korunacak varlık bu ref'ler: `main`, `release/1.4` ve yayımlanmış etiketler. Hangi kodun sürüm olduğunu onlar söylüyor. Saldırganın yeteneği, yazabilen sekiz hesaptan birini ya da yazma izinli deploy anahtarını ele geçirmek; yanlış dalda kalmış bir terminal aynı sonucu kötü niyet olmadan üretir. Güven sınırı, push isteğinin ref'i tutan platforma vardığı yerde. Kırılan varsayım şu: kural yazıldıysa herkese, her dala ve her etikete uygulanıyordur.

OWASP'ın CI/CD risk listesi bu boşluğu ilk maddesinde sayar: CICD-SEC-1, belirli kullanıcıların ya da dalların korumanın dışında bırakılmasını incelenmemiş kodun yolu olarak gösterir.

## Kararı ref'i tutan taraf verir

Push, uzak depodan bir ref'i oynatmasını istemektir; kararı, isteği yapan değil, ref'i tutan taraf verir. Git'in kendisinde bu kararı verebilen yerlerden biri `update` **kancası (hook)**: uzak depo güncelleyeceği her ref için bu betiği bir kez çağırır, sıfırdan farklı bir çıkış o ref'i yerinde bırakır. GitHub'ın kuralları içeride nasıl çalıştırdığını göremiyoruz, ama reddin geldiği yer aynı; bu yazının kurallarını o yüzden küçük bir kancaya yazıp deneyeceğiz. Deney deposu kısa ve yeniden kurulmuş; commit kimlikleri önceki yazılardakilerle aynı değil, iş akışı dosyası tek satıra indirilmiş. Çıktılar Git 2.55.0 (Windows için Git) ile alındı. Blokları yeni bir `bash` oturumunda sırayla çalıştır, bitince `exit` ile çık: ilk blok genel Git ayarlarını, yani imza ve kanca ayarların dahil, o oturum için devre dışı bırakıyor.

```bash
# Nerede: boş bir geçici klasör; bash (Windows'ta Git Bash, macOS'ta önce bash yaz) · Önkoşul: Git 2.38 ya da sonrası
# Değişen durum: bu klasör (origin.git bare deposu, a klonu) ve bu oturumun Git değişkenleri · Veri kaybı riski: yok
# Doğrulama: üç commit, bir sürüm dalı, bir etiket
cd "$(mktemp -d)"
: > bos.gitconfig                      # kendi Git ayarların deneye karışmasın
export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
olarak() {  # olarak <kişi> <tarih> <git komutu…>
  k=$1 t=$2; shift 2
  GIT_AUTHOR_NAME="$k" GIT_AUTHOR_EMAIL="$k@example.test" GIT_AUTHOR_DATE="$t" \
  GIT_COMMITTER_NAME="$k" GIT_COMMITTER_EMAIL="$k@example.test" GIT_COMMITTER_DATE="$t" git "$@"
}
kaydet() { olarak "$1" "$2" commit -q -m "$3"; }
yaz() { f=$1; shift; mkdir -p "$(dirname "$f")"; printf '%s\n' "$@" > "$f"; git add "$f"; }
git init -q --bare -b main --object-format=sha1 origin.git
git clone -q origin.git a 2>/dev/null && cd a
yaz .github/workflows/ci.yml 'on: {pull_request: {}, merge_group: {}, push: {branches: [main]}}'
yaz VERSION '1.4.0' && kaydet gelistirici-b 2026-10-23T14:00:00+03:00 "sürüm: 1.4.0"
olarak gelistirici-b 2026-10-23T14:05:00+03:00 tag -a v1.4.0 -m "1.4.0"
git switch -q -c release/1.4 && yaz VERSION '1.4.1' && kaydet gelistirici-b 2026-10-26T10:05:00+03:00 "sürüm: 1.4.1"
git switch -q main && yaz fatura/e-imza.ts 'export interface EImza { sertifika: string }'
kaydet gelistirici-a 2026-10-23T16:00:00+03:00 "fatura: e-imza arayüzü (1.5)"
git push -q origin main release/1.4 v1.4.0
git log --oneline --decorate --graph --all
```

```text
* 191503f (origin/release/1.4, release/1.4) sürüm: 1.4.1
| * 595fce9 (HEAD -> main, origin/main) fatura: e-imza arayüzü (1.5)
|/
* 38d71ef (tag: v1.4.0) sürüm: 1.4.0
```

Kanca, ruleset başına bir satır okuyor: adı, hedef örüntüsü, kuralların dışına çıkma izni (bypass) olan hesap, bu iznin modu ve kurallar. `KIM` değişkeni, platformun kimliğini doğruladığı hesabın yerini tutuyor. İlk push bilerek kural dosyasından önce:

```bash
# Nerede: a klonu · Önkoşul: önceki blok · Değişen durum: origin.git'e bir kanca ve kural dosyası; deneme dalı
# Veri kaybı riski: yok · Doğrulama: aynı push kural dosyası yokken 1, varken 0 döner
cat > ../origin.git/hooks/update <<'KANCA'
#!/bin/bash
ref=$1 eski=$2 yeni=$3 yok=0000000000000000000000000000000000000000 sonuc=0 iz=
bozuyor() {
  case $1 in
    push-yok|tasima-yok) [ $eski != $yok ] && [ $yeni != $yok ] ;;   # var olan ref'i push ile değiştirmek
    silme-yok)           [ $yeni = $yok ] ;;
    zorla-yok)           [ $eski != $yok ] && [ $yeni != $yok ] && ! git merge-base --is-ancestor $eski $yeni ;;
  esac
}
[ -r kurallar ] && [ -s kurallar ] || { echo "kurallar okunamadı"; exit 1; }   # karar alınamadı: reddet
while read -r ruleset hedef bypass mod kurallar || [ -n "$ruleset" ]; do
  git for-each-ref --format='%(refname)' "$hedef" | grep -qxF "$ref" || continue   # örüntü bu ref'i yakalıyor mu?
  for kural in $kurallar; do
    bozuyor "$kural" || continue
    if [ "$bypass" = "$KIM" ] && [ "$mod" != pull_request ]; then   # PR modu doğrudan push'u açmaz
      [ "$mod" = always ] && iz+="$KIM $ref $ruleset/$kural"$'\n'
    else
      echo "$ruleset: $kural"; sonuc=1
    fi
  done
done < kurallar
[ $sonuc = 0 ] && printf '%s' "$iz" >> bypass-kaydi
exit $sonuc
KANCA
chmod +x ../origin.git/hooks/update
dene() {  # dene <kim> <git push argümanları>: yalnızca kuralın ve ref'in satırlarını gösterir
  export KIM=$1; shift
  git push "$@" 2>&1 | grep -vE '^(To |error: |remote: error: |branch )' | sed 's/ *$//'
  echo "$KIM: push ${PIPESTATUS[0]}"
}
dene gelistirici-a origin main:refs/heads/deneme      # kural dosyası henüz yok
cat > ../origin.git/kurallar <<'KURAL'
gecmis    refs/heads/main      -           -       zorla-yok silme-yok
inceleme  refs/heads/main      platform-a  always  push-yok
surum     refs/heads/release*  -           -       push-yok zorla-yok silme-yok
etiket    refs/tags/v*         -           -       tasima-yok silme-yok
KURAL
dene gelistirici-a origin main:refs/heads/deneme      # dosya var, deneme dalı için satır yok
```

```text
remote: kurallar okunamadı
 ! [remote rejected] main -> deneme (hook declined)
gelistirici-a: push 1
 * [new branch]      main -> deneme
gelistirici-a: push 0
```

Kural dosyası yokken kanca push'u geri çevirdi, hiçbir ref oynamadı. Hata yolunu incelediğimiz yazıdaki ayrım burada tek bir satır: karar alınamadığında `exit 1` fail-closed, `exit 0` fail-open olurdu.

Modelin dört sınırı var. PR yolu yok: GitHub'da birleştirme, koşullar sağlanınca ref'i platformun kendisinin oynatmasıdır; burada her doğrudan push PR'sız sayılıyor. Kimlik yalnızca bir ortam değişkeni. Kanca örüntüyü var olan ref'lerde arar; yeni açılan bir dal ya da etiket hiçbir satıra takılmaz, bu yüzden oluşturma kısıtı burada denenmez. Uzak depo aynı diskte durduğu için kanca da push edenin makinesinde koşuyor; isteyen betiği değiştirir. Platformda ise push eden hesap kimlik doğrulamasından geçer, kuralı çalıştıran süreç de onun elinde değildir.

Asıl depo 10 Kasım'da bir PR'la düzeldi; aşağıdaki 11 Kasım, deney deposunun günü. 9 Kasım'daki kaza burada kuralın uygulandığı bir hesapla yineleniyor: `gelistirici-a` 09.20'de şablon değişikliğini `main`'deyken commit edip push ediyor, ardından etiketi zorla taşımayı deniyor:

```bash
# Nerede: a klonu, main · Önkoşul: önceki blok · Değişen durum: yerel main bir commit ilerler; uzak depo aynı kalır
# Veri kaybı riski: yok; iki push da reddedilir · Doğrulama: iki ret, "ahead 1"
yaz fatura/pdf.ts 'export const template = "fatura-v3";'
kaydet gelistirici-a 2026-11-11T09:20:00+03:00 "fatura: şablon v3"
dene gelistirici-a origin main
dene gelistirici-a --force origin main:refs/tags/v1.4.0
git status -sb | sed -n 1p
```

```text
remote: inceleme: push-yok
 ! [remote rejected] main -> main (hook declined)
gelistirici-a: push 1
remote: etiket: tasima-yok
 ! [remote rejected] main -> v1.4.0 (hook declined)
gelistirici-a: push 1
## main...origin/main [ahead 1]
```

İki reddi de uzak depo verdi ve iki ref de yerinde. Commit kaybolmadı; yerel `main`, `origin/main`'in bir ilerisinde. Kuralı beş dakikalığına kapatmak ya da commit'i silip baştan yazmak gerekmiyor: önce commit'e kendi dalını verir, sonra yerel `main`'i geri sararsın. Sırayı ters çevirip önce `git reset --hard origin/main` deseydin commit'i hiçbir dal tutmazdı; ona ancak reflog'dan ya da bir sonraki `reset` veya `merge`'e kadar `ORIG_HEAD`'den ulaşırdın. Aşağıdaki `branch -f`'i ise Git, üzerinde durduğun dal için zaten reddeder:

```bash
# Nerede: a klonu, main · Önkoşul: önceki blok · Değişen durum: yeni dal a69be99'u tutar, yerel main geri gelir
# Veri kaybı riski: yok; ters sırada Git branch -f'i reddeder · Doğrulama: commit kendi dalında, main ile origin/main aynı yerde
git switch -q -c fatura/sablon-v3
git branch -q -f main origin/main
dene gelistirici-a -u origin fatura/sablon-v3
git log --oneline --decorate -2
```

```text
 * [new branch]      fatura/sablon-v3 -> fatura/sablon-v3
gelistirici-a: push 0
a69be99 (HEAD -> fatura/sablon-v3, origin/fatura/sablon-v3) fatura: şablon v3
595fce9 (origin/main, origin/deneme, main) fatura: e-imza arayüzü (1.5)
```

![Solda gelistirici-a'nın klonu, sağda uzak depo, aralarında kesikli sınır. Önce, reddedilen push'tan sonra: klonda 595fce9 e-imza ve üstünde vurgulu a69be99 şablon v3; main a69be99'da, kesikli origin/main 595fce9'da. Kesikli push main oku sınırı geçiyor ve uzak depodaki main'in önünde çarpıyla bitiyor: ret, push-yok. Orada main 595fce9'da. Sonra, aynı commit kendi dalında: klonda main 595fce9'da; a69be99'u fatura/sablon-v3 ve kesikli origin/fatura/sablon-v3 gösteriyor. push dal oku uzak depoya varıyor: kabul. Orada main 595fce9'da kaldı, fatura/sablon-v3 a69be99'da.](assets/yanlis-push-kurtarma.svg "Şekil 1 — Reddedilen push'tan sonra commit'i kendi dalına almak")

Şekil 1'in alt satırında commit artık bir PR'a hazır. Ret ise kuralın uygulandığı hesaplar için geldi; aynı kaza, bypass izni olan birinin terminalinde hâlâ kabul edilir.

## Kurallar toplanır, en kısıtlayıcısı kalır

**Ruleset**, hedef örüntüsünü, kuralları ve bu kuralların dışına kimin çıkabileceğini tek bir ad altında tutar. Hedefi dal ya da etiket olur; push'un içeriğine, dosya yoluna ve boyutuna bakan üçüncü tür bu yazının dışında. Aynı dala birden çok ruleset denk gelebilir ve belgeye göre aralarında öncelik yoktur: kurallar toplanır, aynı kural iki yerde farklı tanımlanmışsa en kısıtlayıcı hâli uygulanır. Hâlâ duran klasik dal koruması da toplamın içindedir. Belgenin örneğinde bir ruleset imzalı commit ile üç onay, klasik kural iki onay ve dala birleştirme commit'i girmemesini, yani **doğrusal geçmişi (linear history)** istiyor; dalda geçerli olan imza, doğrusal geçmiş ve üç onay.

Erişim yazısında toplam ters yöne çalışıyordu: roller birikiyor, en yükseği kalıyordu. İzin veren kaynaklar genişletir, kısıtlayan kurallar daraltır. Bir hesabın bir dalda ne yapabildiğini bulmak bu yüzden iki soru: etkin rolü ne ve o dala denk gelen kuralların toplamı ne?

Üçüncü soru, toplamın dışına kimin çıkabildiği. Ekip akışı yazısında muafiyet dediğimiz şeyin ürün adı **bypass**; izin kurala değil, ruleset'e yazılır. Deneyde `gecmis` ile `inceleme`'nin ayrı durmasının nedeni bu; `platform-a` yalnızca ikincisinin listesinde:

```bash
# Nerede: a klonu · Önkoşul: önceki blok · Değişen durum: origin/main PR'sız bir commit ilerler; bypass-kaydi'na bir satır
# Veri kaybı riski: yok; geri sarma reddedilir · Doğrulama: ilk push 0, ikincisi 1, tek satır iz
git switch -q main
yaz .github/workflows/ci.yml 'on: {push: {branches: [main]}}'
kaydet platform-a 2026-11-11T09:40:00+03:00 "ci: yalnız main'de koş"
dene platform-a origin main
dene platform-a --force origin main~1:main
cat ../origin.git/bypass-kaydi
```

```text
   595fce9..956a919  main -> main
platform-a: push 0
remote: gecmis: zorla-yok
 ! [remote rejected] main~1 -> main (hook declined)
platform-a: push 1
platform-a refs/heads/main inceleme/push-yok
```

`platform-a` PR'sız push edebildi ve geride bir satır kaldı. `main`'i bir commit geri sarmak istediğinde ise `gecmis`'e takıldı, çünkü oradaki bypass listesi boş. Şekil 2, `main`'e yapılan üç denemeyi alt alta koyuyor.

![Solda üç deneme, ortada gecmis ve inceleme kutuları, sağda main. gecmis: zorla push, silme yok; bypass listesi boş. inceleme: main yalnızca PR'la; bypass listesi platform-a. gelistirici-a, doğrudan push: gecmis'te ileri, geçer; inceleme'nin kenarında çarpı, PR yok, ret. platform-a, doğrudan push, vurgulu ok: gecmis'te ileri, geçer; inceleme'de PR yok, bypass, iz kalır; ok main'e varıyor. platform-a, main'i geri sarma: gecmis'in kenarında çarpı, zorla, ret. İki ruleset de main'i hedefliyor; aralarında öncelik yok, ikisi de geçilmeli.](assets/iki-ruleset-uc-deneme.svg "Şekil 2 — Aynı dalı hedefleyen iki ruleset ve üç deneme")

Klasik dal korumasında aynı ayrım ruleset ruleset değil, ayar ayar kurulur: bir dala tek bir klasik kural uygulanır, PR şartının ve zorla push'un kendi izin listeleri vardır. Listeler boş olsa da kısıtlar, "Do not allow bypassing the above settings" seçilmedikçe depoda Admin olanlara uygulanmaz. (Zorla push'ta belge tutarlı değil: genel sayfa muafiyeti ayırmadan yazar, kurulum adımları bu ayarı yöneticiler dahil herkese uygulanan kurallar arasında sayar.) Ruleset'te Admin de owner da ancak listeye yazılırsa kuralın dışına çıkar. "Admin'im, kurala ihtiyacım yok" cümlesi hedefi karıştırıyor: kural Admin'in yetkisini değil, yanlış dalda kalmış terminalini ve çalınmış SSH anahtarını karşısına alıyor. Çalınmış bir yönetici oturumu ise kuralın kendisini de kapatabilir. GitHub ruleset düzenlerken yeniden kimlik doğrulaması ister, ama doğrulanan oturumda iki saat boyunca bir daha sormaz; bu hesaba karşı kalan önlem, kuralı onun değiştiremeyeceği bir düzeye yazmak ve değişikliğin kaydını okumaktır.

## Kural hangi ref'i görüyor?

Kurallar toplanır, ama yalnızca hedef örüntüsünün yakaladığı ref için.

Ekip sürüm dalını da korumak için `surum` ruleset'ini yazdı; durumu Active, bypass listesi boş. `gelistirici-d` denemek için `release/1.4`'e PR'sız push ediyor. Yanıtı okumadan tahmin et: push geçer mi?

```text
ruleset   hedef örüntüsü         kurallar
surum     refs/heads/release*    PR'sız push yok, zorla push yok, silme yok
```

Geçer. Örüntüdeki `*`, `/` karakterinde durur: `release*`, `release-1.4`'ü yakalar, `release/1.4`'ü yakalamaz. Kurallar doğru, bypass listesi boş, durum Active; hedefte ise hiçbir dal yok. Bu yüzden kuralın içeriğinden önce kapsamına bakılır ve örüntü gerçek dal adıyla denenir. Hedefe tek tek `release/1.4` yazmak bugünü kapatır, bir sonraki sürüm dalını yine açık bırakır. `gelistirici-d`'nin yetkisini kısmak da çözüm değil: Write bu dala yazmaya zaten yeter, eksik olan kuraldır. Kancada da sonuç aynı:

```bash
# Nerede: a klonu · Önkoşul: önceki blok · Değişen durum: origin/release/1.4 PR'sız bir commit ilerler
# Veri kaybı riski: yok · Doğrulama: push 0; ilk örüntü hiçbir dalı bulmaz
git switch -q release/1.4
yaz VERSION '1.4.2' && kaydet gelistirici-d 2026-11-11T11:00:00+03:00 "sürüm: 1.4.2"
dene gelistirici-d origin release/1.4
for oruntu in 'release*' 'release/*' 'release/**/*'; do
  echo "$oruntu: $(git for-each-ref "refs/heads/$oruntu" | grep -c .) dal"
done
```

```text
   191503f..ff3666e  release/1.4 -> release/1.4
gelistirici-d: push 0
release*: 0 dal
release/*: 1 dal
release/**/*: 1 dal
```

GitHub örüntüleri `fnmatch` kurallarıyla, `FNM_PATHNAME` bayrağı açıkken okur; `*`'ın `/`'te durması bu bayraktan gelir. `release/*` tek düzey iner, `release/**/*` ise `release/` ile başlayan bütün dalları kapsar. Git'in `for-each-ref` komutu bu üç örüntüde aynı sonucu veriyor; yerel deneme iyi bir ön eleme ama kanıt değil, çünkü Git `release/**` ile de her düzeye iner ve belge bu biçimi hiç anmaz. Tuzak dışlama örüntülerinde ve etiketlerde de var: `v*`, `pkg/v1.4.0` etiketini kapsamaz. Kaydettikten sonra soruyu platforma sor: `rules/branches/{dal}` uç noktası, dal henüz açılmamış olsa bile ona uygulanacak etkin kuralları döndürür; boş liste, etkin hiçbir ruleset'in o dalı görmediğini söyler.

Etiketlerde ise örüntüyü düzeltmek yetmez. Etiket ayrı bir ref ailesidir; dalı hedefleyen hiçbir kural onu görmez, hedefi etiket olan ayrı bir ruleset ister. Gerçek adla sorabileceğin uç nokta da yalnızca dallar için var. Etiket örüntüsünü test deposunda, gerçek biçimli bir etiketi açmayı ve taşımayı deneyerek sına.

## Tek başına yarım kalan kurallar

Bir kuralın adı, engellediğinden fazlasını çağrıştırır. Beşinin tek başına açık bıraktığı yer:

| Kural | Açık kalan | Tamamlayan |
|---|---|---|
| PR zorunlu | PR'ın açılması yeter; belgeye göre onaylanması gerekmez | En az bir onay, kod sahibi onayı |
| Onay zorunlu | Onaydan sonra gelen push | Yeni push'ta onayın düşmesi, son push'u başkasının onaylaması |
| Kontrol zorunlu | Base'in eski hâline karşı alınmış yeşil | Dalın base'le güncel olma şartı ya da birleştirme kuyruğu |
| Zorla push yok | Dalı silip aynı adla yeniden göndermek | Silme yok |
| Etikette zorla push ve silme yok | Etiketi ileriye taşımak (modelimizde; GitHub belgesi yazmıyor) | Güncellemeyi de kısıtlamak |

Onay satırının iki koşulu ruleset'te değil, organizasyon ve depo ayarlarında: Actions'ta izin verildiyse iş akışının, Copilot incelemesinde açıldıysa 1 Eylül 2026'dan beri Copilot'un onayı da sayılıyor. Aralık 2026'da yeni organizasyonlarda ikisi de kapalı gelir, eskilerde Actions izni açık olabilir. Top 10:2025'in A03 kategorisi ise hiç kimsenin, başka bir insanın gözetimi olmadan tek başına kod yazıp üretime kadar taşıyamamasını ister; "bir onay" şartı bunu tek başına göstermez.

Tabloda en kolay kaçanı son satır. Belgeye göre yeni ruleset'te silme kısıtı ile zorla push engeli önceden seçili gelir; güncelleme kısıtı için böyle bir not yok. `v1.4.0`'ı `main`'in ucuna taşımak ise geçmiş açısından ileri sarma. Modelde yalnızca o iki kural varken etiket yerinden oynuyor:

```bash
# Nerede: a klonu · Önkoşul: önceki blok · Değişen durum: yalnızca yarim.git kopyası; orada v1.4.0 başka bir commit'e geçer
# Veri kaybı riski: yok; asıl uzak depoya dokunulmaz · Doğrulama: zorla güncelleme kabul edilir
cp -r ../origin.git ../yarim.git
echo 'etiket  refs/tags/v*  -  -  zorla-yok silme-yok' > ../yarim.git/kurallar
dene gelistirici-a --force ../yarim.git main:refs/tags/v1.4.0
```

```text
 + f761009...956a919 main -> v1.4.0 (forced update)
gelistirici-a: push 0
```

`--force`, istemcinin etiket kuralını aşmak için gerekti; uzak taraf geçmişten bir commit düşmediği için zorla push görmedi. Bu bizim modelimiz. GitHub'ın belgesi zorla push engelinin etikette bu durumu nasıl değerlendirdiğini yazmıyor; varsayıma yaslanmak yerine "Restrict updates" seçilir ve test deposunda denenir.

İki kuralın etkisi önceki yazılara uzanıyor. Doğrusal geçmiş, depoda squash ya da rebase'in açık olmasını ister. Birleştirme yöntemi PR kuralının içinden de seçilebilir; aşağıdaki politika doğrusal geçmişi bu yoldan alıyor. Ruleset ile depo ayarı birbirini ezmez: kesişimleri boşsa hiçbir PR giremez.

İmzalı commit kuralı dala yalnızca imzalanmış ve doğrulanmış commit'leri alır. Git'in zihinsel modelini kurduğumuz yazıda yazar adının serbest metin olduğunu görmüştük; imza, commit'i doğrulanabilen bir anahtara bağlar. O anahtar yazarın olmayabilir: arayüzden yapılan squash birleştirmesini GitHub kendi anahtarıyla imzalar. Kodun doğru olduğunu ise hiçbir imza söylemez. Bedeli var: bot hesapları da imzalamak zorunda, PR'daki imzasız tek bir commit squash birleştirmesini bile durdurabilir. Anahtarları kurmak da yetmez: GitHub, "Rebase and merge" ile yeniden yazdığı commit'i imzalayamaz, yani imza kuralı açılınca bu birleştirme yolu kapanır. Aşağıdaki politika rebase'e yer bıraktığı için imzayı henüz şart koşmuyor; değişikliği kimin kabul ettiğini PR ve onay kaydı söylüyor.

## Bypass bir yetkidir, modu da izidir

*Gözlem ve kanıt.* `inceleme`'nin taslağında bypass listesinde üç satır var: `platform` takımı, `rapor-botu` ve `sema-esitleme` için eklenen "deploy anahtarı" türü. Son ikisi "gece işi durmasın" diye yazılmış. Oysa ikisi de `main`'e değil kendi dalına push ediyor; ruleset o dalları hedeflemiyor, yani izin, olmayan bir engel için istenmiş. Üstelik son satır tek bir anahtarı göstermiyor: REST belgesi bu türde kimliği boş bıraktırır; bundan çıkardığımız, iznin deponun yazabilen bütün deploy anahtarlarına açıldığı. İlk satır ise 9 Kasım'daki muafiyetin kendisi: takımın tek üyesi `platform-a`, her zaman.

*Seçenekler.* Takımı çıkarıp listeyi boş bırakmak ya da dar bir acil durum yolu yazmak; ikincisinde modu da seçmek gerekiyor. Üç mod da incelenmemiş bir değişikliği içeri alabilir. PR modu doğrudan push'u yine reddeder, yani 9 Kasım'daki kazayı olay anında durdururdu; öteki ikisinin farkı sonra elde kalan izde:

| Mod | Olay anında | Sonra elinde ne kalır? |
|---|---|---|
| Always allow (`always`) | Kural çalışır, hesap aşabilir; PR'sız push da geçer | Bypass kaydı |
| For pull requests only (`pull_request`) | Değişiklik PR'dan gelir; hesap PR'ı kurallar sağlanmadan birleştirebilir | PR'ın kendisi ve bypass kaydı |
| Exempt (`exempt`) | Kurallar bu hesap için çalışmaz | Bypass kaydı oluşmaz |

*Güvenli karar.* İki otomasyon listeden çıkar. `platform`'un yerine iki kişilik, görünür bir `acil-durum` takımı yalnızca PR modunda yazılır (gizli takım bypass listesine eklenemez); `gecmis`'in ve etiketi taşımayı, silmeyi yasaklayan kuralın listesi boş kalır. Listedeki her satırın bir sahibi ve bir gözden geçirme tarihi olur; tarihi platform değil, erişim listesindeki bitiş koşulu gibi sen tutarsın. *Kalan risk.* `acil-durum`'daki bir hesabı ele geçiren, PR'ını tek başına birleştirebilir. Mod onu durdurmaz, görünür kılar.

11 Kasım 17.45, deney deposunda gün sonu. `platform-a` bypass kayıtlarını sayıyor: "`main`'e bugün bir kez PR'sız yazılmış." Aynı günün iki satırı aşağıda. Bu cümleyi bu kayıttan kurabilir mi?

```text
09.40  bypass kaydı         platform-a, main, inceleme: PR'sız push
17.20  ruleset değişikliği  platform-a, inceleme: bypass modu always -> exempt
```

Kuramaz; kayıt yalnızca 17.20'ye kadarını anlatıyor. O dakikadan sonra kural `platform-a` için çalışmıyor ve çalışmayan kural bypass kaydı da bırakmıyor. Sıfır kayıt, sıfır push demek değil. Kalan aralığı kuraldan bağımsız bir kaynak, dalın kendi geçmişi doldurur. Mod değişikliği de başlı başına bir olaydır: kaydı kapatan işlem, kayıttan daha önemlidir. Aradaki yirmi beş dakikada olan:

```bash
# Nerede: a klonu · Önkoşul: önceki bloklar · Değişen durum: inceleme'nin bypass modu; origin/main PR'sız bir commit daha ilerler
# Veri kaybı riski: yok · Doğrulama: push 0, bypass-kaydi hâlâ sabahki tek satır
git switch -q main
sed 's/always/exempt/' ../origin.git/kurallar > ../k && mv ../k ../origin.git/kurallar
yaz .github/workflows/ci.yml 'on: {pull_request: {}, merge_group: {}, push: {branches: [main]}}'
kaydet platform-a 2026-11-11T17:30:00+03:00 "ci: PR tetikleyicileri geri"
dene platform-a origin main
cat ../origin.git/bypass-kaydi
```

```text
   956a919..09795a0  main -> main
platform-a: push 0
platform-a refs/heads/main inceleme/push-yok
```

GitHub bu modu duyururken muaf hesap için kuralların sessizce atlandığını yazdı ve güvenilen, yüksek hacimli otomasyonu örnek verdi. İnsan hesabına `exempt` verilmez; otomasyona da ancak sınırı ve sahibi yazılıysa verilir.

Asıl depodaki onarım bypass istemedi: `main` 10 Kasım'da `gelistirici-b`'nin açtığı bir PR'la düzeldi. Tetikleyicileri geri getiren PR'ın deneme birleştirmesinde iş akışı yeniden `pull_request`'i dinlediği için `test` onda koştu; onayı `.github/`'ın kod sahibi `platform-a` verdi. Bekleyen PR'ların dalları `main`'le güncellenince kontrol onlarda da başladı.

Bypass'ın bir gerekçesi daha var: acil düzeltme. 1.4.1'de gece yarısı bir hata çıktığını ve onaylayabilecek kimsenin uyanık olmadığını düşün. İlk yol önceki yapı çıktısına dönmek; kuralı kapatmak ya da `release/1.4`'e bypass'la push etmek gerekmez. Sürüm yazısındaki geri dönüş yeni kod istemediği için bu yazının dal ve etiket kurallarına çarpmaz. Hedef sürüm yine güvenlik kapısından geçer; düzeltme sabah, base'i `release/1.4` olan bir PR'la gelir.

Geri dönülemiyorsa, örneğin veri şeması ilerlediyse, `acil-durum` takımı PR'ı onaysız birleştirir, inceleme ertesi iş günü yapılır. Nöbet listesinde iki kişi daha olmalı: yeni `v*` etiketini açabilen bir sürüm sorumlusu ve üretim ortamı onay istiyorsa dağıtımı onaylayacak biri. `test` onayla aynı ruleset'te olduğu için PR modundaki bypass onu da aşar. Aşağıdaki politika bunu bilerek kabul ediyor: test altyapısı bozuksa gece düzeltmesi beklemesin. `test` yine koşar, kırmızı kalırsa ertesi günün incelemesine girer. Acilde de geçmesi şart olsun istiyorsan `test`'i bypass listesi boş ayrı bir ruleset'e yaz.

Acil durum yolu bir riski açık bırakır. CICD-SEC-1, incelenmemiş kod push edebilen hesabın o deponun dağıtım hattını tetikleyememesini ister. İki yetki aynı kişideyse bypass tek başına üretime giden bir yoldur; bu yüzden etiketi, PR'ı birleştirenden başka biri açar.

## Kural o gece de açık mıydı?

Kuralın bugün açık olması, olay anında açık olduğunu göstermez. Yazılım tedarik zinciri için açık bir çerçeve olan SLSA (v1.2) bunu bir tehdit örneği olarak yazar: deponun yöneticisi korumayı kaldırır, değişikliğini push eder ve izini örtmek için korumayı geri açar. Güvenli varsayılanlar yazısındaki kayma denetimi bunu yakalayamaz, çünkü karşılaştırma günü geldiğinde iki değer yine aynıdır. Aranacak olan fark değil, değişikliğin kendisi:

| Soru | Nerede | Kim okur | Sınırı |
|---|---|---|---|
| Bu dalda şimdi ne geçerli? | Rulesets sayfası, `rules/branches` | Depoyu okuyan | Yalnızca etkin ruleset; klasik koruma ayrı sorulur |
| Hangi push kuralı aştı? | Rule Insights, rule suites API'si | Depoda Admin; organizasyon panosunda owner | API en çok son bir ay; `exempt` geçişi için belge sessiz |
| Dalı kim oynattı? | Activity görünümü | Depoyu okuyan | Kural aşıldı mı, söylemez; belgesinde etiket geçmiyor |
| Kural o an ne hâldeydi? | Ruleset geçmişi (`rulesets/<id>/history`) | Depoda Admin | Yalnızca ruleset, son 180 gün; arayüzünü Enterprise Cloud belgesi anlatıyor, öteki planda önce dene |
| Kuralı kim değiştirdi? | Denetim kaydı | Owner | Son 180 gün; açılışta yalnızca son üç ay görünür |

İkinci satırdaki rule suite, bir push'un kurallara karşı değerlendirme kaydıdır; Rule Insights sayfası bu kayıtları sıralar. Son satırda aranacak olaylar `repository_ruleset.create`, `.update` ve `.destroy`. `update` kaydı ruleset'in eski durumunu (Active, Disabled) ve hedef örüntüsünde, kurallarda, bypass listesinde eklenen, silinen, değişen satırları ayrı alanlarda taşır; gerçek bir depoda 17.20'deki mod değişikliğinin izi burada kalırdı. Yalnızca duruma bakmak yetmez: hedefi `release/*`'dan `release*`'a çevrilen ruleset de Active görünür.

9 Kasım'ın izi aynı tabloda dört adım. Activity görünümü `main`'e giden push'u, hesabı ve saati verir. Rule suite kaydı hangi kuralın aşıldığını söyler; belgenin örneğinde klasik koruma da bu kayıtta bir kural kaynağıdır. Owner, denetim kaydında `protected_branch.policy_override` olayını bulur; klasik korumanın bir yönetici tarafından aşılması bu adla yazılır. Dördüncü adım kolay atlanır: o saatlerde kuralın kendisi değişmiş mi? O gün duran klasik korumaydı; ondaki değişiklikler `repository_ruleset` değil `protected_branch` kategorisindedir, örneğin `.destroy` ve `.update_admin_enforced`. Ruleset bypass'ının denetim kaydındaki adını ise okuduğumuz belgeler söylemiyor; bir ruleset'i kimin aştığını Rule Insights'tan oku.

9 Kasım'ın kaydı ertesi sabah oradaydı, bakan yoktu. CICD-SEC-10 kayıtların açılmasıyla yetinmez; tek yerde toplanmasını ve olağan dışı etkinlik için uyarı üretilmesini de ister. Aralık 2026 itibarıyla denetim kaydının API'si yalnızca Enterprise Cloud'da. Öteki planlarda kural değişikliğini `repository_ruleset` ve `branch_protection_rule` webhook'ları (olay anında adresine gelen HTTP istekleri) bildirir, bypass'ları rule suites uç noktasını düzenli okuyan bir iş yakalar. Burada 17.20 türü bir değişiklik gözden kaçabilir: `repository_ruleset` olayının `changes` alanında bypass listesi yok. Alıcı, olayla gelen `bypass_actors`'ı son gördüğüyle karşılaştırmalı. Uyarı kurulana kadar owner her hafta iki yeri okur: bypass'lar için organizasyondaki Rule Insights panosunu, kural değişiklikleri için denetim kaydındaki `repository_ruleset` ve `protected_branch` olaylarını. Her satırın nedeni sorulur. O günkü bypass listesine bakmak bunun yerini tutmaz; hafta içinde değiştirilip geri alınan mod orada görünmez.

## Dört ruleset, iki katman

Kararın iki ilkesi var. İstisnası olmayan kural organizasyon düzeyine, ekibin yönettiği kural depoya yazılır. Bypass listesi farklı olan kurallar ayrı ruleset'te durur.

| Ruleset, düzeyi ve hedefi | Kurallar | Bypass |
|---|---|---|
| `gecmis`: organizasyon; varsayılan dal, `release/**/*` | Zorla push yok, silme yok | Boş |
| `etiket-sabit`: organizasyon, sürüm yayımlayan depolar; `v*` etiketleri | Güncelleme yok, silme yok | Boş |
| `inceleme`: depo; `main`, `release/**/*` | PR, bir onay, kod sahibi onayı, yeni push'ta onayın düşmesi, son push'a başkasının onayı, kaynağı sabit ve base'le güncel `test`, squash ya da rebase | `acil-durum` (yalnızca PR'da) |
| `etiket-ac`: depo; `v*` etiketleri | Oluşturma kısıtlı | Sürüm sorumluları (`always`) |

Ruleset'in dışındaki iki ayar da politikanın parçası: Actions'ın PR onaylama izni ve Copilot onayı kapalı. Açık kalırlarsa tablodaki "bir onay" bir insandan gelmeyebilir. Actions izni iş akışlarının PR açmasını da birlikte yönetir; kapatmadan önce PR açan otomasyonları listele.

Organizasyon düzeyindeki ruleset'i owner düzenler (Enterprise Cloud'da bu izin özel bir organizasyon rolüne de verilebilir) ve depodaki bir kural onu gevşetemez. Depoda Admin olan biri bu yüzden `gecmis`'i kapatamaz; `inceleme` ile `etiket-ac`'ı ise kapatabilir ve geriye yalnızca iz kalır. `platform-a` 28 Ekim'den beri owner da; organizasyon düzeyi onun kazasını durdurur, hesabını ele geçireni durdurmaz. Hedef depolar da seçilir: `etiket-sabit` bütün depolara yazılsaydı, Actions depolarında bilerek taşınan `v1` etiketi de donardı. Aralık 2026 itibarıyla bu düzey Team ya da Enterprise planı ister; özel depoda ruleset'in kendisi de en az Pro ya da Team. Planın yetmiyorsa dördü de depoda durur ve her Admin onları değiştirebilir.

Etiket kuralının ikiye bölünmesi, bypass'ın ruleset'e yazılmasının sonucu: oluşturma ile güncelleme aynı yerde dursaydı sürüm sorumluları etiketi açma izniyle birlikte taşıma iznini de alırdı. Listedeki mod `always`, çünkü PR modu yalnızca dal ruleset'lerinde var. Kural etiketin adına bakar, gösterdiği commit'e bakmaz; incelenmemiş bir commit de etiketlenebilir. Etiketle başlayan iş akışı da o commit'ten okunduğu için bu denetim aynı iş akışına bırakılamaz; dağıtımı onaylayan bakar. Baktığı şey commit'in bir sürüm dalında olması değildir: tabloda dal oluşturma kısıtı yok, `release/…` dalını biri o commit'le az önce açmış olabilir. Onaylayan, commit'i getiren PR'ı ve onayını arar. Bu yolu baştan kapatmak istersen dal oluşturmayı da `etiket-ac`'taki gibi ayrı bir ruleset'le kısıtlarsın. Sürüm yazısındaki değişmez sürüm bu kuralın yerini tutmaz: oradaki kilit Release yayımlanınca başlar ve yalnızca o Release'in etiketini korur, ruleset etiketi atıldığı andan korur.

Hedefler bilerek dar: `gecmis` bütün dalları kapsasaydı, geri alma yazısında kendi dalın için önerdiğimiz kiralı zorla push'u da, birleşmiş dalı silmeyi de durdururdu.

Dar hedefin de yan etkisi var. `rapor-botu` ile `sema-esitleme` kendi dallarında kaldığı için etkilenmez; etiketi açan sürüm betiği ise artık `etiket-ac`'ın listesindeki bir hesapla koşmak zorunda. `release/1.5` açılırken, dayandığı commit'te `test` henüz koşmadıysa dalın oluşturulması reddedilebilir; REST'teki `do_not_enforce_on_create` alanı bu durum için var. Desteği biten sürüm dalı da silinemez: ya dal kalır ya da owner silmeyi nedeni yazılı bir kural değişikliğiyle yapar. Varsayılan dalı değiştirmek de `gecmis`'e takılır; depodaki Admin bunu varsayılan ayarda tek başına yapamaz. Owner'ın bypass izni olmadan yapıp yapamayacağında belgenin sayfaları çelişiyor; önce test deposunda dene.

İnsanlara dokunan iki yan etki bypass'ı olağan yola dönüştürebilir. İlki kod sahibi onayında: yazar kendi PR'ını onaylayamaz, CODEOWNERS'taki her takımda en az iki kişi gerekir. `platform` bugün tek kişilik; `platform-a`'nın `.github/` PR'ını onaylayacak kimse yok. O yüzden kural açılmadan takıma ikinci bir üye girer; bu `kurucu` olursa kimseye yeni yetki verilmiş olmaz, owner zaten Admin. İkincisi, güncel dal şartı ile onayın düşmesinin birleşmesi: `main` ilerleyince açık PR güncellenir, güncelleme onayı düşürebilir ve onaylayan yeniden bakar. Sık birleşen depoda bunu birleştirme kuyruğu hafifletir, çünkü yazarın dalını güncellemesini istemez; Team planındaki özel depoda ise kuyruk yok.

Sürüm dalında rebase'e yer bırakmamızın nedeni ise sürüm yazısındaki `git cherry` denetimi: squash, düzeltme ile sürüm commit'ini tek commit'e katarsa düzeltme `main`'de yokmuş gibi görünür. İkisini ayrı PR'larla squash etmek bu sorunu da, imza kuralının önündeki rebase engelini de kaldırır.

Geçiş sırası da toplanmaya yaslanıyor: yeni ruleset'ler klasik kural dururken Active yapılır, sıradan bir hesapla ve Admin hesabıyla denenir, klasik kural en son silinir. Arada ikisi birden geçerlidir, kısıt hiç gevşemez. Kanıt sayılan deneme, bypass listesinde olmayan Admin hesabınınki: sıradan hesabın `main`'e push'unu klasik kural da reddeder, o ret yeni ruleset hakkında bir şey söylemez. Arayüzde sıfırdan kurulan ruleset varsayılan olarak Disabled başlar. Tek bir klasik kuralı dönüştürürsen ruleset Active başlar; toplu içe aktarmada durumu sen seçersin. İkisinde de yöneticinin varsayılan muafiyetine ne olduğunu belge yazmıyor: kaydetmeden önce önizlemeyi ("New behavior") ve bypass listesini oku, eski kuralı silme seçeneğini denemeler bitene kadar işaretleme.

Şu an ne geçerli olduğunu değiştirmeden görmek için:

```bash
# Nerede: bash (Windows'ta Git Bash) · Önkoşul: gh ile giriş yapılmış; R ve ID'ye kendi değerlerini yaz
# Değişen durum: yok, hepsi yalnızca okur; -f kullanılan çağrıda -X GET şart · Veri kaybı riski: yok
R=organizasyon/depo ID=123456
# 1. Dala uygulanan etkin ruleset kuralları, ayarları ve kaynağı; klasik koruma bu listede yok
gh ruleset check release/1.4 --repo "$R"
# 2. Etiketi hedefleyen ruleset'ler; boş dönerse etiketlerin kuralı yok
gh api -X GET --paginate "repos/$R/rulesets" -f targets=tag --jq '.[] | [.id, .name, .enforcement] | @tsv'
# 3. Bypass listesi; yalnızca ruleset'i düzenleyebilene döner, yokluğu "kimse aşamaz" demek değil
gh api "repos/$R/rulesets/$ID" --jq 'if has("bypass_actors") then .bypass_actors else "liste bana gösterilmiyor" end'
# 4. Son bir ayın bypass'ları
gh api -X GET --paginate "repos/$R/rulesets/rule-suites" -f rule_suite_result=bypass -f time_period=month --jq '.[] | [.pushed_at, .actor_name, .ref] | @tsv'
# 5. main'i kim, nasıl oynattı; kurala bağlı değil, exempt'in bıraktığı boşluk buradan dolar
gh api -X GET --paginate "repos/$R/activity" -f ref=main -f time_period=month --jq '.[] | [.timestamp, .actor.login, .activity_type] | @tsv'
# 6. İş akışları PR onaylayabiliyor mu? Bu politikada cevap false olmalı
gh api "repos/$R/actions/permissions/workflow" --jq .can_approve_pull_request_reviews
```

Kural değişikliklerini owner, denetim kaydında `action:repository_ruleset.update` arayarak bulur; üç aydan eskisi için aramaya `created` ile tarih aralığı ekler. Copilot onayının ayarı deponun ve organizasyonun Copilot inceleme sayfasında.

> **Kendi organizasyonunda:** Önce hedeflenecek dallara ve etiketlere son bir ayda yazan hesapları, anahtarları ve uygulamaları listele; botlar ve gece işleri orada görünür. Kuralı bir test deposunda sıradan ve yönetici hesabıyla dene, değişikliği duyur, tek bir depoda Active yap, sonra organizasyon düzeyine geç. Engellemeden denemek için "Evaluate" durumu var; Aralık 2026 itibarıyla REST belgesine göre yalnızca Enterprise'da. Depo düzeyini Admin, organizasyon düzeyini owner değiştirir. Geri dönüş yolu ruleset'i silmek değil, Disabled yapmaktır; tanım durur, değişiklik denetim kaydına yazılır.

## Karar kartı

- **Varsayım:** Kural yazıldıysa herkese, her dala ve her etikete uygulanır.
- **Güven sınırı:** Push isteği ile ref'i tutan platform arasındaki durum sınırı. Klondaki commit ve etiket yalnızca yereldir; push bir istektir ve ref, platform kabul ettiğinde oynar. Bypass listesi bu sınırın yan kapısıdır.
- **Karar:** `main` ve `release/**/*` yalnızca PR ve onayla ilerler, geri sarılmaz, silinmez. `v*` etiketini sürüm sorumluları açar, kimse taşımaz ve silmez. İstisnasız kurallar organizasyon düzeyinde, bypass listesi boş durur. Acil durum yolu iki kişilik bir takım ve yalnızca PR modu; `exempt` insan hesabına verilmez. Onay bir insandan gelir: Copilot'un ve Actions'ın onayı kapalı.
- **Somut risk:** İncelenmemiş kodun kazayla ya da ele geçirilmiş bir hesapla `main`'e, sürüm dalına veya yayımlanmış bir etikete girmesi ve kuralın Active görünmesi yüzünden bunun fark edilmemesi.
- **Doğrulanabilir özellik:** SLSA v1.2 kaynak gereksinimlerinden biri, etiketlerin taşınmasının ve silinmesinin engellenmesi: `git ls-remote origin 'refs/tags/v1.4.0^{}'` dağıtım kaydındaki commit kimliğini verir (`^{}` olmadan etiket nesnesinin kimliği döner; boş cevap da alarmdır, zorla taşınan etiket açıklamalı olmaktan çıkmış olabilir). CICD-SEC-1 için koyduğumuz ölçüt: `gh ruleset check`, `main` ve her sürüm dalı için `pull_request`, `required_status_checks`, `non_fast_forward` ve `deletion` türlerinin dördünü de gösterir. Tür adı yetmez, `pull_request` sıfır onayla da listede görünür; ayarlarda en az bir onay, kod sahibi onayı, yeni push'ta düşen onay, son push'a başkasının onayı ve base'le güncel `test` okunur. `v*` etiketlerini hedefleyen ruleset'ler etkin ve bypass listesindeki her satırın sahibi, modu ve gözden geçirme tarihi yazılı.
- **Negatif test:** Deney deposunda `release/1.4`'e yeni bir commit ekle. Kural dosyasının adını değiştirince push `kurallar okunamadı`, dosyayı geri koyup `release*`'ı `release/*` yapınca `surum: push-yok` diye reddedilmeli. Yalnızca kendi test deponda, bypass listesinde olmayan bir Admin hesabıyla `main`'e push, `release/` altındaki bir deneme dalını silme, etiketi taşıma ve onaysız birleştirme denemelerinin dördü de reddedilmeli; varsayılan dalı silmek kural olmadan da reddedildiği için bir şey sınamaz.
- **Üretimde sinyal:** Rule Insights'ta bypass sayısı ve bypass eden; denetim kaydında `repository_ruleset.update`, `repository_ruleset.destroy` ve `protected_branch.policy_override`; Activity görünümünde `main` ve sürüm dallarına doğrudan push ya da zorla push; etiketlerin gösterdiği commit'in dağıtım kaydıyla karşılaştırılması.
- **Kalan risk:** Kuralı değiştirebilen hesap kuralın kendisidir; depodaki iki ruleset'i her Admin, dördünü birden owner kapatabilir ve geriye yalnızca 180 günlük iz kalır. Etiket kuralı, etiketlenen commit'in incelendiğini söylemez. Onay zorunluluğu incelemenin iyi yapıldığını da onaylayanın insan olduğunu da söylemez. Commit'leri başka bir yoldan dala giren PR, kuralları sağlamadan da birleşmiş görünebilir (dolaylı birleştirme).

Bu yazıdaki bütün kurallar, push edenin kim olduğunu platformun bildiğini varsayar. `rapor-botu`, `sema-esitleme` anahtarı ve iş akışlarının kendisi ise insan değil: sırlarını ele geçiren, platformun gözünde o kimliğin kendisidir. Ref'e yazabilen her otomasyon için bu yüzden sırrının neye ve ne kadar süre yettiği de sorulur.

## Kaynakça

- OWASP. *CICD-SEC-1: Insufficient Flow Control Mechanisms*. OWASP Top 10 CI/CD Security Risks (lab projesi, v1.0, 2022). Erişim: 23 Aralık 2026. [Bağlantı](https://owasp.github.io/www-project-top-10-ci-cd-security-risks/CICD-SEC-01-Insufficient-Flow-Control-Mechanisms)
- GitHub Docs. *About protected branches* — klasik korumanın varsayılanları ve yönetici. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- GitHub Docs. *Workflows* — iş akışı sürümünün olayın commit'inden alınması. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows)
- Git projesi. *githooks Documentation* (son güncelleme: Git 2.98.0) — `update`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/githooks)
- GitHub Docs. *About rulesets* — katmanlanma, ruleset durumları, ruleset'i kim görür. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- GitHub Docs. *Managing a branch protection rule* — ayar başına izin listeleri, yöneticiler dahil herkese uygulanan ayarlar. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)
- GitHub Docs. *Sudo mode* — ruleset düzenlerken yeniden doğrulama, iki saatlik süre. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/sudo-mode)
- GitHub Docs. *Creating rulesets for a repository* — bypass izni, `fnmatch` örüntüleri. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- GitHub Docs. *REST API endpoints for rules* — dala uygulanan kurallar, `bypass_mode`, `bypass_actors`. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/repos/rules)
- GitHub Docs. *Available rules for rulesets* — PR, onay, birleştirme yöntemi, imza, zorla push, güncelleme ve silme kuralları. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- GitHub Docs. *Disabling or limiting GitHub Actions for your organization* — iş akışlarının PR açma ve onaylama izni, yeni organizasyondaki varsayılanı. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization)
- GitHub Changelog. *GitHub Actions: Prevent GitHub Actions from approving pull requests* (14 Ocak 2022) — iş akışı onayının zorunlu onayı karşılaması; izin o tarihte açık geliyordu. Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2022-01-14-github-actions-prevent-github-actions-from-approving-pull-requests/)
- GitHub Docs. *Configuring code review by GitHub Copilot* — onayın zorunlu onaya sayılması. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review)
- GitHub Changelog. *Copilot code review can now approve pull requests* (1 Eylül 2026). Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests/)
- OWASP Top 10 ekibi. *A03:2025 Software Supply Chain Failures*. OWASP Top 10:2025. Erişim: 23 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/)
- GitHub Docs. *About merge methods on GitHub* — rebase ile yeniden yazılan commit'in imzalanmaması. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github)
- GitHub Docs. *About commit signature verification* — arayüzden birleştirmenin GitHub'ın anahtarıyla imzalanması. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification)
- GitHub Changelog. *GitHub ruleset exemptions and repository insights updates* (10 Eylül 2025). Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2025-09-10-github-ruleset-exemptions-and-repository-insights-updates/)
- SLSA projesi (OpenSSF). *Threats & mitigations*. SLSA v1.2 — korumanın kaldırılıp geri açılması. Erişim: 23 Aralık 2026. [Bağlantı](https://slsa.dev/spec/v1.2/threats)
- GitHub Docs. *Managing rulesets for a repository* — Rule Insights. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository)
- GitHub Docs. *REST API endpoints for rule suites*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/repos/rule-suites)
- GitHub Changelog. *Rule insights dashboard generally available* (25 Ağustos 2026) — organizasyon panosu. Erişim: 24 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-08-25-rule-insights-dashboard-generally-available/)
- GitHub Docs. *Using the activity view to see changes to a repository*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/using-the-activity-view-to-see-changes-to-a-repository)
- GitHub Docs. *Managing rulesets for a repository (Enterprise Cloud)* — ruleset geçmişi, 180 gün. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository)
- GitHub Docs. *Reviewing the audit log for your organization* — 180 gün, üç aylık görünüm, API'nin planı. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization)
- GitHub Docs. *Audit log events for your organization* — `repository_ruleset`, `protected_branch`. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/audit-log-events-for-your-organization)
- OWASP. *CICD-SEC-10: Insufficient Logging and Visibility*. OWASP Top 10 CI/CD Security Risks (lab projesi, v1.0, 2022). Erişim: 23 Aralık 2026. [Bağlantı](https://owasp.github.io/www-project-top-10-ci-cd-security-risks/CICD-SEC-10-Insufficient-Logging-And-Visibility)
- GitHub Docs. *Webhook events and payloads* — `repository_ruleset`, `branch_protection_rule`. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/webhooks/webhook-events-and-payloads)
- GitHub Docs. *Creating rulesets for repositories in your organization* — plan koşulu, kim düzenler. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-organization-settings/creating-rulesets-for-repositories-in-your-organization)
- GitHub Docs. *Permissions of custom organization roles* — organizasyon ruleset'lerini yönetme izni (Enterprise Cloud). Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-peoples-access-to-your-organization-with-roles/permissions-of-custom-organization-roles)
- GitHub Changelog. *Organization rulesets now available for GitHub Team plans* (16 Haziran 2025). Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2025-06-16-organization-rulesets-now-available-for-github-team-plans/)
- GitHub Docs. *Changing the default branch* — organizasyon ruleset'i altındaki varsayılan dal. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/changing-the-default-branch)
- GitHub Docs. *Converting branch protections to rulesets*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/converting-branch-protections-to-rulesets)
- GitHub Changelog. *Bulk migrate branch protections to rulesets for a repository* (20 Ekim 2026) — önizleme, başlangıç durumunun seçilmesi. Erişim: 24 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-10-20-bulk-migrate-branch-protections-to-rulesets-for-a-repository/)
- GitHub CLI kılavuzu. *gh ruleset check*. Erişim: 24 Aralık 2026. [Bağlantı](https://cli.github.com/manual/gh_ruleset_check)
- GitHub CLI kılavuzu. *gh api* — `-f` ile istek yöntemi. Erişim: 23 Aralık 2026. [Bağlantı](https://cli.github.com/manual/gh_api)
- GitHub Docs. *REST API endpoints for repositories* — `activity`: dalın push geçmişi. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/repos/repos)
- GitHub Docs. *REST API endpoints for GitHub Actions permissions* — `can_approve_pull_request_reviews`. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/rest/actions/permissions)
- SLSA projesi (OpenSSF). *Source: Requirements for producing source*. SLSA v1.2 — etiketlerin korunması. Erişim: 23 Aralık 2026. [Bağlantı](https://slsa.dev/spec/v1.2/source-requirements)
- GitHub Docs. *Pull request merges* — dolaylı birleştirme. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/reference/pull-request-merges)
