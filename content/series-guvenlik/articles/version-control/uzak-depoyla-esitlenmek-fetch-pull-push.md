---
article_id: article_8d22c85c-1e96-488e-844e-e5a38c854583
title: "Uzak Depoyla Eşitlenmek: fetch, pull, push ve origin/main Ne Zaman Değişir?"
slug: uzak-depoyla-esitlenmek-fetch-pull-push
category: version-control
level: advanced
reading_order: 6
summary: "Git, dalının güncel olduğunu söylediğinde neyi neyle karşılaştırır? İki klonlu bir deneyle fetch, pull ve push'un hangi dalı ne zaman taşıdığını izler; bir sürüm adayını bu cümleye dayanarak yapıp yapamayacağını sorar."
tags:
  - git
  - uzak-depo
  - uzak-izleme-dali
  - fetch-pull-push
  - ileri-sarma
content_hash: sha256:e46c1d8806345e15caa9ec0a3bff36e2511e80fd3e156c26845435c47e757ed1
classification_version: 1
classification_batch: 2
revised_at: "2026-12-24"
revision_note: "Yukarı akış dalının yönü düzeldi. İleri sarma olmayan push'u uzak deponun değil senin Git'inin reddettiği, Windows kurulumunda pull'un ıraksamada birleştirdiği eklendi. Aday kodu değişti."
---
## Sunucuda var, klonunda yok

20 Ekim'de güvenlik ekibi, içe aktarılan XML belgesinin sunucudaki dosyaları okuyabildiği açığın (XXE) yamasını kendi makinesinde commit etti ve ekibin paylaştığı uzak depoya, `origin`'e gönderdi. Ertesi sabahki sürüm toplantısında "yama `main`'de" dendi. Şimdi fatura ekibindeki geliştirici toplantının kararını uygulayacak: yeni sürüm adayı yamayı içeren bir commit'ten yapılacak. Kendi klonunda `main`'e geçip `git status` yazıyor ve Git "Your branch is up to date with 'origin/main'" diyor. Geliştirici iki sonuç çıkarıyor. Yama `main`'de ve benim `main`'im güncel, öyleyse adayı yerel `main`'den yapabilirim. Fatura dalım da birazdan `git pull` ile aynı yamayı alır.

İki sonuç da yanlış. Birincisi `origin/main`'i uzak depodaki `main`'in canlı görüntüsü sanıyor, ikincisi `pull`'u bütün dalları eşitleyen bir komut. Kırılan varsayım: "Git bana uzak deponun durumunu söylüyor." Söylemiyor; son öğrendiğini söylüyor. Güven sınırı bu yüzden senin klonunun son iletişimde öğrendiği ile uzak deponun şu an tuttuğu arasından geçer. Sınır atlandığında yamasız bir aday üretime gidebilir ve içe aktarma yetkisi olan herhangi bir kullanıcı açığı kullanmayı sürdürür. Paylaşılan `main`'de ise bir ekip arkadaşının commit'i, yamanın kendisi dahil, geçmişten düşebilir.

## Üç ayrı main

Deney paylaşılan bir uzak depo ve iki klon kuruyor. Uzak depo yerel diskte duran bir **bare depo (bare repository)**: Git'in sözlüğüne göre dosyaların çıkarılmış bir kopyasını taşımayan, adı çoğunlukla `.git` ile biten bir depo; yalnızca commit'leri ve ref'leri, yani dal adı gibi commit gösteren adları tutar. Ref'lerin nasıl taşındığı açısından yerel bir bare depo ile GitHub'daki bir depo aynı rolü oynar; değişen, kimin bağlanabildiği ve neyi yazabildiğidir. `b` güvenlik ekibinin, `a` fatura ekibinin klonu. Ad, e-posta ve tarihler sabit olduğu için kimlikler önceki yazının deneyiyle aynı çıkıyor.

Önce `bash` yazıp yeni bir kabuk aç ve blokları orada sırayla çalıştır. Kurulumdaki `export` satırı Git'in sana ait ayarları okumasını o kabukta durdurur; deney bitince `exit` ile çık ki kendi depolarında imza ve kanca ayarların yine geçerli olsun.

```bash
# Nerede: boş bir geçici klasör, yeni açtığın bash (Git Bash, Linux ya da macOS) · Önkoşul: Git 2.33.1 ya da sonrası
# Değişen durum: bu klasör (origin.git bare deposu, a ve b klonları) ve bu kabuğun Git ayar değişkenleri
# Veri kaybı riski: yok · Doğrulama: son iki satır, uzak depodaki main ile a klonundaki main'i ayrı commit'lerde gösterir
cd "$(mktemp -d)"
: > bos.gitconfig                      # kendi Git ayarların deneye karışmasın
export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
kaydet() {  # kaydet <yazar> <tarih> <mesaj>: kimlikler her makinede aynı çıksın diye sabit
  GIT_AUTHOR_NAME="$1" GIT_AUTHOR_EMAIL="$1@example.test" GIT_AUTHOR_DATE="$2" \
  GIT_COMMITTER_NAME="$1" GIT_COMMITTER_EMAIL="$1@example.test" GIT_COMMITTER_DATE="$2" \
  git commit -q -m "$3"
}
git init -q --bare -b main --object-format=sha1 origin.git   # paylaşılan uzak depo
git clone -q origin.git b 2>/dev/null && cd b                 # boş depo uyarısı susturuldu
mkdir import
echo 'export const parseOptions = {};' > import/xml.ts
git add import/xml.ts && kaydet gelistirici-b 2026-10-12T10:00:00+03:00 "içe aktarma: XML uç noktası"
echo 'export const parseOptions = { noent: true };' > import/xml.ts
git add import/xml.ts && kaydet gelistirici-b 2026-10-15T14:20:00+03:00 "içe aktarma: müşteri varlıkları için noent"
echo '1.4.0-rc.1' > VERSION
git add VERSION && kaydet gelistirici-b 2026-10-19T09:00:00+03:00 "sürüm: 1.4.0 adayı"
git push -q origin main && cd ..
git clone -q origin.git a && cd a                             # 19 Ekim: fatura klonu ve dalı
git switch -q -c feature/fatura-pdf
mkdir fatura && echo 'export const template = "fatura-v1";' > fatura/pdf.ts
git add fatura/pdf.ts && kaydet gelistirici-a 2026-10-19T16:45:00+03:00 "fatura: PDF şablonu"
git switch -q main && cd ../b
printf 'export const parseOptions = {};\nexport const rejectDoctype = true;\n' > import/xml.ts
git add import/xml.ts && kaydet gelistirici-b 2026-10-20T11:30:00+03:00 "içe aktarma: DOCTYPE taşıyan belgeyi reddet"
git push -q origin main && cd ../a                            # 20 Ekim: yama b'den gönderildi
git -C ../origin.git log -1 --format='uzak depodaki main: %h'
git log -1 --format='a klonundaki main:  %h'
```

```text
uzak depodaki main: 85fdda1
a klonundaki main:  31ad836
```

Yama uzak depoda, `a`'da değil. Geliştiricinin gözünden nasıl göründüğüne bakalım:

```bash
# Nerede: a klonu, main · Önkoşul: kurulum · Değişen durum: yok; ls-remote ağa çıkar ama yalnızca okur
# Veri kaybı riski: yok · Doğrulama: status'un "güncel" dediği commit ile ls-remote'un gösterdiği commit
git status | head -2
git branch -vv
git ls-remote origin
```

```text
On branch main
Your branch is up to date with 'origin/main'.
  feature/fatura-pdf f8db4cb fatura: PDF şablonu
* main               31ad836 [origin/main] sürüm: 1.4.0 adayı
85fdda1d575828f6e293fbbea1f2de3fbb269f37	HEAD
85fdda1d575828f6e293fbbea1f2de3fbb269f37	refs/heads/main
```

Çıktıda `main` adını taşıyan üç ayrı ref var. Birincisi `a`'nın kendi dalı, `refs/heads/main`: `31ad836`. İkincisi yine `a`'nın içinde duran `refs/remotes/origin/main`, yani bir **uzak izleme dalı (remote-tracking branch)**: `a`'nın uzak depodaki `main` hakkında en son öğrendiği, o da `31ad836`. Üçüncüsü `origin.git`'in içindeki `refs/heads/main`: gerçek uzak dal, `85fdda1`.

Ortadaki kayıt üç durumda değişir: onu kapsayan bir `fetch` çalıştığında; ilk işi aynı `fetch` olan `pull` çalıştığında; senin o dala gönderdiğin bir `push` kabul edildiğinde. Uzak depoyla konuşmak tek başına yetmez. Az önce `git ls-remote` ağa çıktı ve uzaktaki kimliği okudu, `origin/main` ise yine `31ad836`'da. Kayıt diskteki bir ref olduğu için elle de değiştirilebilir, ama Git'in sözlüğü doğrudan değiştirilmemesi, üzerine yerel commit yapılmaması gerektiğini söyler: elle taşınan bir kayıt, uzaktan öğrenilmiş bir bilgi olmaktan çıkar.

`git status`'un "güncel" cümlesi üç `main`'den yalnızca ilk ikisini karşılaştırır ve ikisi de `a`'nın diskinde. Pro Git, `git branch -vv`'nin önde ve geride sayıları için bunu açıkça yazar: sayılar her sunucudan en son getirdiğin ana göredir, komut sunucuya sormaz. Asıl `main`'in `85fdda1`'de olduğunu söyleyen, listede ağa çıkan tek komut olan `ls-remote`. Kanıt, kapsadığı kadar konuşur: "güncel" cevabı iki yerel kaydın birbirine eşit olduğunu kanıtlar; uzak depo hakkında hiçbir şey söylemez.

Hangi kaydın hangi uzak dalı izlediğini klonlama sırasında yazılan ayarlar belirler:

```bash
# Nerede: a klonu · Önkoşul: yok · Değişen durum: yok · Veri kaybı riski: yok · Doğrulama: üç satır
git config --get-regexp '^remote\.origin\.fetch|^branch\.'
```

```text
remote.origin.fetch +refs/heads/*:refs/remotes/origin/*
branch.main.remote origin
branch.main.merge refs/heads/main
```

İlk satır bir **refspec**, yani getirme ve gönderme sırasında uzak ref ile yerel ref arasındaki eşleme kuralı: uzak depodaki her `refs/heads/<ad>`, yerelde `refs/remotes/origin/<ad>` olarak yazılır. Baştaki `+`, uzak dal geri alınmış olsa bile kaydın ona uydurulacağını söyler. Biri uzaktaki `main`'i zorla eski bir commit'e çekerse `origin/main` de geri gider; `fetch` bunu hata saymaz, yalnızca satırın sonuna `(forced update)` yazar.

`origin` özel bir ad değil; Pro Git'e göre Git'in klonlanan sunucuya verdiği varsayılan addır. Klonu asıl depodan değil de sunucudaki kendi çatalından (fork) aldıysan `origin/main` çatalının `main`'ini anlatır: kayıt taze, `status` "güncel", yama ise yalnızca asıl depoda olabilir. `git remote -v` hangi adresle konuştuğunu gösterir.

Son iki satır `main`'in **yukarı akış dalını (upstream branch)** tanımlar: `pull` dediğinde `main`'e varsayılan olarak katılan dal, burada `origin`'deki `main`. `git status` da önde ve geride karşılaştırmasını ona göre yapar. `feature/fatura-pdf` için satır yok; o dal henüz uzak depoda bulunmuyor ve bir yukarı akış dalı yok.

## fetch yalnızca uzak izleme dalını taşır

```bash
# Nerede: a klonu, main · Önkoşul: uzak depoya erişim · Değişen durum: nesne veritabanı ve origin/main
# Veri kaybı riski: yok · Doğrulama: son satır hangi ref'in nereden nereye kaydığını yazar
git fetch
```

```text
From …/origin
   31ad836..85fdda1  main       -> origin/main
```

Çıktının ikinci satırı olan biteni tek başına söylüyor: uzak depodaki `main`, `a`'nın `origin/main` kaydına yazıldı ve kayıt `31ad836`'dan `85fdda1`'e kaydı. Git'in kılavuzu `fetch`'i, ref'lerle birlikte geçmişlerini tamamlamak için gereken nesneleri getiren ve uzak izleme dallarını güncelleyen komut diye tanımlar. İndirdiği commit'leri gösteren yeni etiketleri (tag) de yazar. Senin dallarına ve çalışma ağacına ise dokunmaz:

```bash
# Nerede: a klonu, main · Önkoşul: fetch · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: sol sayı yalnızca main'de, sağ sayı yalnızca origin/main'de olan commit'ler; son satır feature
git status | head -2
git rev-list --left-right --count main...origin/main
git merge-base --is-ancestor origin/main feature/fatura-pdf; echo "çıkış: $?"
```

```text
On branch main
Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.
0	1
çıkış: 1
```

Üç noktalı `main...origin/main`, iki uçtan yalnızca birinden ulaşılabilen commit'leri verir. `--left-right --count` onları iki tarafa ayırıp sayar: `main`'de olup `origin/main`'de olmayan 0, tersi 1. `git status`'un yeni cümlesi bu sayının sözcüklerle söylenişi, ama yine diskteki kayda bakıyor; doğru olmasının tek nedeni az önce `fetch` yapmış olmamız. Son satırdaki 1 ise yamanın fatura dalında hâlâ bulunmadığını söylüyor.

`fetch` ile bütünleştirme arasındaki bu an, gelen değişikliği okumanın en güvenli zamanıdır. Yeni dosyalar nesne veritabanında duruyor ama çalışma ağacına çıkarılmadı; editörün, kancaların ve yapı betiklerin henüz hiçbirini çalıştırmadı:

```bash
# Nerede: a klonu, main · Önkoşul: fetch · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: gelen commit ve getirdiği fark listeleniyor; ikisi de henüz main'de değil
git log --oneline main..origin/main
git diff main...origin/main
```

```text
85fdda1 içe aktarma: DOCTYPE taşıyan belgeyi reddet
diff --git a/import/xml.ts b/import/xml.ts
index c796422..1f52f78 100644
--- a/import/xml.ts
+++ b/import/xml.ts
@@ -1 +1,2 @@
-export const parseOptions = { noent: true };
+export const parseOptions = {};
+export const rejectDoctype = true;
```

İki noktalı `main..origin/main`, `origin/main`'den ulaşılabilen ama `main`'den ulaşılamayan commit'leri verir. `diff`'te üç nokta `rev-list`'tekinden başka iş görür: ortak atadan bu yana yalnızca `origin/main` tarafında değişeni gösterir, senin tarafındakini göstermez. Bu commit'leri paylaşılan depoya yazma yetkisi olan herhangi biri göndermiş olabilir; bütünleştirdiğinde, içlerindeki yapı betikleri ve testler bir sonraki adımda senin makinende çalışır.

Getirme okuma erişimini de daraltmaz. Git'in kılavuzu, bu protokolün paylaşılmak istenmeyen veriyi kötü niyetli bir karşı taraftan korumak için tasarlanmadığını, gizli kalması gereken verinin başka bir depoda durması gerektiğini yazar. Bir dal erişim sınırı değildir; depoyu okuyabilen, bütün dallarını okuyabilir varsay.

## pull: fetch artı yalnızca geçerli dalın bütünleştirilmesi

`pull` önce aynı argümanlarla `git fetch` çalıştırır. Sonra hangi uzak dalı bütünleştireceğine karar verir; argüman verilmemişse bu, geçerli dalın yukarı akış dalıdır. En son o dalı geçerli dala bütünleştirir.

```bash
# Nerede: a klonu, main · Önkoşul: main'de commit edilmemiş değişiklik yok
# Değişen durum: main ref'i, hazırlık alanı ve çalışma ağacı · Veri kaybı riski: yok (yalnızca ileri sarar)
# Doğrulama: "Fast-forward" satırı ve grafikte main ile origin/main'in aynı commit'te olması
git pull
git log --oneline --graph --all --decorate
```

```text
Updating 31ad836..85fdda1
Fast-forward
 import/xml.ts | 3 ++-
 1 file changed, 2 insertions(+), 1 deletion(-)
* 85fdda1 (HEAD -> main, origin/main, origin/HEAD) içe aktarma: DOCTYPE taşıyan belgeyi reddet
| * f8db4cb (feature/fatura-pdf) fatura: PDF şablonu
|/
* 31ad836 sürüm: 1.4.0 adayı
* 8a819d8 içe aktarma: müşteri varlıkları için noent
* 825fed9 içe aktarma: XML uç noktası
```

`main`, yukarı akış dalının bir atası olduğu için **ileri sarıldı (fast-forward)**. Git'in sözlüğü ileri sarmayı özel bir birleştirme diye tanımlar: bütünleştirilen dal seninkinin bir torunuysa yeni bir commit yapılmaz, dalın yalnızca aynı commit'i gösterecek biçimde güncellenir. Grafikte yeni commit yok; `main` işaretçisi `31ad836`'dan `85fdda1`'e kaydı ve çalışma ağacı o commit'in anlık görüntüsüne geçti. `origin/HEAD`, uzak deponun varsayılan dalını gösteren yerel bir kayıttır; burada `origin/main`'i gösteriyor. `feature/fatura-pdf` yine `f8db4cb`'de. Şekil 1 üç anı aynı commit konumlarıyla karşılaştırıyor.

![Üç panel, yalnızca a klonunun ref'leri; sağda her panelde uzak depo, origin.git, main: 85fdda1. Oklar Git'in yönünde, her commit ebeveynini gösterir; kesikli çerçeve uzak izleme dalı. Panel 1, b push etti, a henüz fetch etmedi: 8a819d8 ve 31ad836, üstte f8db4cb; main ve kesikli origin/main 31ad836'yı, feature/fatura-pdf f8db4cb'yi gösteriyor, HEAD main'de; not: a'da status: up to date, origin/main bayat. Panel 2, a'da git fetch: vurgulu yeni commit 85fdda1 XXE yaması indirildi, vurgulu origin/main 85fdda1'e kaydı; main 31ad836'da kaldı; not: status: behind 1, main ve feature yerinde. Panel 3, git pull, main'de: vurgulu main 85fdda1'e ileri sarıldı, origin/main da orada; not: feature yine yerinde.](assets/uc-an-uc-ref.svg "Şekil 1 — fetch yalnız kaydı, pull kaydı ve bulunduğun dalı taşır; öteki dallar yerinde kalır")

Geriye girişteki ikinci beklenti kalıyor: `pull` fatura dalına yamayı getirir mi? Geliştirici kendi dalına geçiyor, onu uzak depoya gönderiyor, `pull` yapıyor ve ekibe "pull yaptım, dalım güncel" yazıyor.

```bash
# Nerede: a klonu, feature/fatura-pdf · Önkoşul: yok
# Değişen durum: uzak depoda yeni feature/fatura-pdf dalı; a'da origin/feature/fatura-pdf ve yukarı akış ayarı
# Veri kaybı riski: yok · Doğrulama: son satırın çıkış kodu
git switch -q feature/fatura-pdf && git push -q -u origin feature/fatura-pdf
git pull
git merge-base --is-ancestor 85fdda1 HEAD; echo "çıkış: $?"
```

```text
Already up to date.
çıkış: 1
```

Yama dalda yok, "Already up to date" ise doğru. `push -u` dalı uzak depoya gönderdi ve yukarı akış dalını `origin/feature/fatura-pdf` olarak kurdu. `pull` önce getirdi, sonra bu yukarı akış dalını katmak istedi; orada yeni bir commit yoktu. Yama başka bir dalın, `main`'in geçmişinde duruyor ve `pull`'un oraya bakması için bir neden yok.

Sonucu komut değil, bu ayar belirler. Dal `git switch -c <ad> origin/main` ile açılmış olsaydı Git olağan ayarla yukarı akışı `origin/main` yapardı ve `push -u` bunu değiştirene kadar `pull` yamanın durduğu dala bakardı. Üzerinde henüz kendi commit'in olmayan bir dal yamayı o zaman ileri sararak alır. Fatura dalının ise kendi commit'i var; onu `origin/main`'e bağlayıp denediğimizde `pull` yamayı getirmeden durdu, nedenini bir sonraki bölümde göreceğiz. "Dalım güncel" cümlesini duyduğunda sorulacak soru şu: hangi dala göre? `git rev-parse --abbrev-ref @{u}` bulunduğun dalın yukarı akışını yazar, yamanın yerini ise `--is-ancestor` kanıtlar. Fatura dalı yamayı ancak `main`'i ona bilerek kattığında alır.

## push: Git kendiliğinden yalnızca ileri sarmayı gönderir

`push` ters yönde çalışır: eksik nesneleri gönderir ve uzak depodaki ref'leri seninkilerle günceller. Hedef bir dalsa Git kendiliğinden yalnızca ileri sarmaya izin verir: uzak dalın gösterdiği commit, gönderilen commit'in atası olmalıdır. Kılavuz kuralın amacını uzak depoda yanlışlıkla veri kaybını önlemek diye açıklar. Ata değilse uzak dal yeni commit'e taşındığında eskisi dalın geçmişinden düşerdi. Argümansız `push`, `push.default=simple` varsayılanıyla geçerli dalı aynı adlı yukarı akış dalına gönderir; yukarı akışı olmayan yeni bir dalda durur ve `-u` ister.

Kuralı çalışırken görmek için iki klonun aynı daldan ayrı yönlere ilerlemesi yeter. Güvenlik ekibi sürüm numarasını artırıp gönderiyor. Adayı yapacak olan fatura geliştiricisi ise `main`'i güncel sanarak üzerine küçük bir belge commit'i koyuyor:

```bash
# Nerede: önce b klonu, sonra a klonu · Önkoşul: yok
# Değişen durum: b'de ve uzak depoda yeni bir commit; a'nın main'inde yerel bir commit; a'da origin/main
# Veri kaybı riski: yok (a'nın push'u reddedilir, commit'i yalnızca a'da kalır) · Doğrulama: çıkış kodları ve sayılar
cd ../b && echo '1.4.0-rc.2' > VERSION && git add VERSION \
  && kaydet gelistirici-b 2026-10-21T09:15:00+03:00 "sürüm: 1.4.0 adayı 2" && git push -q origin main
cd ../a && git switch -q main && mkdir -p docs && echo '# Fatura' > docs/fatura.md && git add docs/fatura.md \
  && kaydet gelistirici-a 2026-10-21T10:05:00+03:00 "belge: fatura notu"
git push 2>&1 | sed -n '1,2p'; echo "push çıkış: ${PIPESTATUS[0]}"
git fetch -q && git rev-list --left-right --count main...origin/main
git push 2>&1 | sed -n '2p'
git pull 2>&1 | tail -1; echo "pull çıkış: ${PIPESTATUS[0]}"
git log --oneline --graph --decorate main origin/main -3
```

```text
To …/origin.git
 ! [rejected]        main -> main (fetch first)
push çıkış: 1
1	1
 ! [rejected]        main -> main (non-fast-forward)
fatal: Need to specify how to reconcile divergent branches.
pull çıkış: 128
* eacea0f (HEAD -> main) belge: fatura notu
| * 120d7b5 (origin/main, origin/HEAD) sürüm: 1.4.0 adayı 2
|/
* 85fdda1 içe aktarma: DOCTYPE taşıyan belgeyi reddet
```

İki dal **ıraksadı (divergence)**: her birinde öbüründe olmayan bir commit var ve sayılar bunu `1 1` diye söylüyor. Aynı `push`'un iki kez başka sözle reddedilmesi de bu yazının ayrımını gösteriyor. "fetch first", uzak dalda klonunun hiç görmediği bir commit olduğunu söyler. `fetch`'ten sonraki "non-fast-forward" ise commit'i artık gördüğünü, ama seninkinin onun üzerine kurulmadığını.

![a klonu, git fetch sonrası: main ile origin/main ıraksadı. Oklar Git'in yönünde. 31ad836 1.4.0 adayı ve 85fdda1 XXE yaması ortak geçmiş; 85fdda1'in iki çocuğu var. Üstte vurgulu eacea0f fatura notu: main ve HEAD onu gösteriyor, uzak depoda yok. Altta vurgulu 120d7b5 1.4.0-rc.2: kesikli origin/main onu gösteriyor, a'nın main'inde yok. Sağda sayım: main...origin/main, sol 1 · sağ 1. Altta iki ret: git push, uzaktaki main'i eacea0f'e taşımak 120d7b5'i düşürürdü (non-fast-forward); git pull (--ff-only), main'i 120d7b5'e taşımak eacea0f'i düşürürdü (çıkış 128). Son satır: ileri sarma ancak dalın şu anki commit'i yenisinin atasıysa mümkün; ıraksamada ikisi de değil.](assets/iraksama-iki-ret.svg "Şekil 2 — Iraksamada iki yön de reddedilir: ne push ne pull bir commit'i düşürür")

Şekil 2'deki iki ret aynı ilkeden geliyor. İleri sarma ancak dalın şu an gösterdiği commit, yeni commit'in atasıysa mümkündür. `push` uzaktaki `main`'i `eacea0f`'e taşısaydı güvenlik ekibinin `120d7b5` commit'i dalın geçmişinden düşerdi; başka bir gün düşen, yamanın kendisi olabilir. `pull` da senin `main`'ini `120d7b5`'e sarsaydı `eacea0f` düşerdi.

İlk reddi uzak depo vermedi, senin Git'in verdi: `push` önce uzak dalın o anki kimliğini uzak depodan öğrenir, ileri sarma olup olmadığına kendisi bakar. Paket izinde reddedilen `push`'un uzak depoya hiçbir güncelleme isteği göndermediğini gördük. Aynı commit'i `git push --force` ile gönderdiğimizde deney deposu kabul etti ve `120d7b5` uzak `main`'den düştü. Kılavuz `--force`'u geçmiş kaybetmeyi bilerek istediğin durumlara ayırır, ama buna senin yerine bir ekip arkadaşın karar verebilir. Paylaşılan `main`'i ancak uzak depodaki bir kural korur: yalın Git'te `receive.denyNonFastForwards`, GitHub'da dalın kendi koruma kuralı.

İkinci ret de her makinede aynı değil. Git'in kendi varsayılanı ıraksamada durmaktır, ama 2.33.1'den önceki sürümler durmuyor, en çok uyarıp devam ediyor, iki geçmişi birden ebeveyn gösteren yeni bir commit, yani **birleştirme commit'i (merge commit)** üretiyordu. Windows için Git'in kurulum sihirbazında da "Merge" seçili gelir ve sistem ayarına `pull.rebase=false` yazar. Seçimi değiştirmediysen aynı `pull` durmaz, birleştirme commit'ini üretip 0 ile döner. Deneyde bunu görmedin, çünkü kurulum bloğu sistem ayarını kapatıyor. Kendi makinendeki durumu, deney kabuğunun dışında `git config --show-origin --get-regexp '^pull\.'` söyler.

Iraksamada durmayı sürüme ve kuruluma bırakmak istemiyorsan `pull.ff=only` ayarla; kurulumun yazdığı `pull.rebase=false` ile birlikte denediğimizde de `pull` 128 ile durdu. Adı ona benzeyen `pull.ff=true` durmaz, birleştirir. `pull.rebase=true` da durmaz; yerel commit'lerini uzak dalın üzerine yeniden yazar.

## "Güncelim" ne zaman bir kanıttır?

Önce hangi komutun neyi tazelediği:

| Komut | Taşıdığı ref | Ağ ve çalışma ağacı |
|---|---|---|
| `git status`, `git branch -vv` | Hiçbiri; iki yerel ref'i karşılaştırır | Ağa çıkmaz, çalışma ağacını değiştirmez |
| `git ls-remote origin` | Hiçbiri; uzak ref'leri listeler | Ağa çıkar, yalnızca okur |
| `git fetch` | Uzak izleme dalları (`origin/*`); yeni etiketleri de yazar | Ağa çıkar, çalışma ağacına dokunmaz |
| `git pull` | Önce `fetch`'in taşıdıkları, sonra yalnızca geçerli dal | Ağa çıkar, çalışma ağacını değiştirir |
| `git push` | Uzak depodaki dal ve senin `origin/<dal>` kaydın | Ağa çıkar, çalışma ağacını değiştirmez |

Bir sürüm betiği şu iki satırla başlıyor ve ekip onu "güncel `main`'den aday yap" diye özetliyor:

```bash
git fetch origin || true
if [ "$(git rev-list --count main..origin/main)" -eq 0 ]; then ./aday-yap.sh main; fi
```

Bu iki satır iki ayrı durumda yanlış aday üretir. İlki, uzak depoya ulaşılamamasıdır. `|| true` başarısız `fetch`'i yutar, `origin/main` son başarılı getirme anında kalır ve karşılaştırma eskimiş bir kayda karşı yapılır. `a` klonunun kurulumdan hemen sonraki hâlinde uzak depoyu erişilemez kıldığımızda betik `31ad836` için "geride değil" dedi ve yamasız adayı yaptı. Hata yolunu incelediğimiz yazının diliyle bu, karar alınamadığında izin vermek, yani fail-open. Başarısız getirme için sunucunun çökmesi de gerekmez: GitHub, Ekim 2026'daki duyurusuna göre, olağandışı trafikte herkese açık depolardan kimliksiz HTTPS getirmeyi geçici olarak geri çevirebiliyor.

`|| true`'yu silmek sorunu tek başına çözmez. Betik hatada durmaya ayarlı değilse (`set -e`) kabuk başarısız `fetch`'ten sonra ikinci satıra geçer ve aynı adayı yapar; denediğimizde öyle oldu.

İkinci durum yerel `main`'in önde olmasıdır. `main..origin/main` yalnızca "geride miyim" diye sorar. `main`'i uzakla eşitleyip üstüne gönderilmemiş bir commit koyduğumuzda sayı yine sıfır çıktı ve aday, kimsenin incelemediği o commit'i de içerdi.

İkisini birden kapatmak için yerel `main`'i karardan çıkar. Karar verdiğin uzak dalı adıyla getir, başarısızlığı ayrı bir sonuç say ve adayı o anda okunan tam commit kimliğinden yap. Taze bir kimlik yamayı içeren bir kimlik demek değildir; uzak `main` zorla geri alınmışsa tazesi de yamasızdır. Bu yüzden işlev, kimliği vermeden önce geçmişinde yamayı arıyor:

```bash
# Nerede: a klonu (sürüm hattında: kaynak deposunun klonu) · Önkoşul: uzak depoya okuma erişimi
# Değişen durum: origin/main kaydı; deneme için uzak depo iki kez bozulup eski hâline getirilir
# Veri kaybı riski: yok · Doğrulama: olağan durumda kimlik ve 0; uzak depo yokken 2; yama uzak main'den düşmüşken 1
yama=85fdda1d575828f6e293fbbea1f2de3fbb269f37
aday_kimligi() {  # uzak main'in yamayı içeren tam kimliği; aday bu kimlikten yapılır
  local kimlik sonuc=0
  git fetch -q origin '+refs/heads/main:refs/remotes/origin/main' \
    || { echo "karar alınamadı: uzak main getirilemedi" >&2; return 2; }
  kimlik=$(git rev-parse --verify 'refs/remotes/origin/main^{commit}') || return 2
  git merge-base --is-ancestor "$yama" "$kimlik" || sonuc=$?
  case $sonuc in
    0) echo "$kimlik" ;;
    1) echo "dur: $kimlik yamayı içermiyor" >&2; return 1 ;;
    *) echo "karar alınamadı: geçmiş sorgulanamadı" >&2; return 2 ;;
  esac
}
aday_kimligi; echo "dönüş: $?"
mv ../origin.git ../yok.git; aday_kimligi; echo "dönüş: $?"; mv ../yok.git ../origin.git
git -C ../origin.git update-ref refs/heads/main 31ad836        # uzak main yamadan öncesine çekildi
aday_kimligi; echo "dönüş: $?"
git -C ../origin.git update-ref refs/heads/main 120d7b5 && git fetch -q    # eski hâline döndü
```

```text
120d7b5e15ba0cba3df3d4a96ee998cff81a34ce
dönüş: 0
fatal: '…/origin.git' does not appear to be a git repository
…
karar alınamadı: uzak main getirilemedi
dönüş: 2
dur: 31ad8365c94a74ada11e6bdc544e0b5ecb06d091 yamayı içermiyor
dönüş: 1
```

Dalı adıyla istemek ilk koşulun parçası. Düz `git fetch origin`'in 0 dönmesi yalnızca ayardaki eşlemelerin getirildiğini söyler. Uzakta `main`'in adını `trunk` yapıp denediğimizde düz komut 0 döndü ve `origin/main` eski yerinde kaldı; uzakta silinen dalın kaydını ancak `git fetch --prune` temizler. Adıyla istenen dal bulunamayınca ise `fetch` hata verdi.

Uyarılar standart hataya yazılıyor, çünkü standart çıktı kimliğin yolu. İkisi karışsaydı `aday-yap.sh "$(aday_kimligi)"` diyen bir betik hata cümlesini commit kimliği sanıp devam ederdi. Çağıran taraf da dönüş koduna bakmalı: `kimlik=$(aday_kimligi) || exit $?`.

Demek ki "güncelim" üç koşulla bir karara dayanak olur. Getirme, karar verdiğin dalı adıyla istemiş ve az önce başarıyla dönmüş olmalı. Yerel `main` karara girecekse karşılaştırma iki yönü de saymalı ve 0 0 vermeli. Karar bir dal adına değil, o anda çözümlenmiş bir commit kimliğine bağlanmalı. Bu koşullarla bile görüntü bir andır; getirmeden bir saniye sonra başka biri gönderebilir. Bu yüzden önceki yazıda kurduğumuz sürüm kapısı uzak depodaki dalı değil, imajın kaydettiği commit'i sorgular.

## Karar kartı

- **Varsayım:** "`origin/main`, uzak depodaki `main`'in canlı görüntüsüdür ve `pull` bütün dalları günceller."
- **Güven sınırı:** Klonunun son iletişimde öğrendiği ile uzak deponun şu an tuttuğu arasındaki durum sınırı; ayrıca her yerel dal ile onun yukarı akış dalı arasındaki sınır.
- **Karar:** Önce hangi depodaki hangi dala göre karar verildiği yazılır. O dal adıyla getirilir; başarısız getirme "karar alınamadı"dır, "güncel" değil. Sürüm adayı, getirilen `main`'in tam commit kimliğinden ve yamayı içerdiği denetlendikten sonra yapılır. Ekip `pull.ff=only` ile ıraksamada durmayı sabitler; başka bir yol seçecekse onu bilerek seçer. Reddedilen `push` zorlanmaz, önce getirilir ve incelenir.
- **Somut risk:** Eskimiş `origin/main`'e bakılarak yamasız bir `main`'den aday yapılması; `pull`'un fatura dalını güncellediğinin sanılması; zorlanan bir gönderimin başkasının commit'ini, yamanın kendisi dahil, uzak `main`'den düşürmesi.
- **Doğrulanabilir özellik:** Aday kaydındaki kimlik, o anda uzak depodan başarıyla getirilmiş `main`'dir ve `git merge-base --is-ancestor <yama> <kimlik>` 0 döner. Yerel `main` kullanılacaksa `git rev-list --left-right --count main...origin/main` ayrıca 0 0 verir. Uzak depo, `main`'e zorla gönderimi geri çevirir.
- **Negatif test:** Deney deposunda `fetch`'siz `git status` "up to date" derken `git ls-remote` başka bir commit gösterir. Iraksamış `main`'in `push`'u getirmeden önce "fetch first", sonra "non-fast-forward" ile reddedilir. Kullanıcı ve sistem ayarı kapalıyken `pull` 128 ile durur. Uzak depo erişilemezken işlev kimlik vermez ve 2 döner.
- **Üretimde sinyal:** Sürüm betiklerinde başarısız getirme ayrı bir "karar alınamadı" sonucu olarak sayılır. Uzak `main`'e yapılan zorla güncelleme uyarı üretir; klonda `-q`'suz çalışan `fetch`'in yazdığı `(forced update)` satırı soruşturulur. Uzak depodaki kuralın geri çevirdiği zorla gönderim de orada izlenir, çünkü reddi uzak depo verir. Gönderenin kendi Git'inin reddettiği `push` ise oraya güncelleme isteği göndermez, orada aranmaz. Aday kaydında kimlik ve çözümlendiği an birlikte yazılır.
- **Kalan risk:** Getirilmiş görüntü bile bir andır; hemen ardından başka bir gönderim gelebilir. İleri sarma geçmişi korur, gelen commit'in doğru ya da güvenli olduğunu söylemez. `origin` kendi çatalınsa taze kayıt da asıl depoyu anlatmaz.

### Sırada ne var

İki iş açık kaldı: `a`'nın `main`'i ile uzaktaki `main` ıraksamış durumda ve fatura dalında yama hâlâ yok. Sıradaki yazı ikisini de bir araya getiriyor ve bunu yapmanın farklı yollarının geçmişte neyi değiştirdiğine bakıyor.

## Kaynakça

- Git projesi. *gitglossary Documentation* (son güncelleme: Git 2.98.0) — bare repository, fast-forward, refspec, remote-tracking branch, upstream branch. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/gitglossary)
- Git projesi. *git-ls-remote Documentation* (son güncelleme: Git 2.98.0). Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-ls-remote)
- Chacon, S. & Straub, B. *Pro Git* (2. baskı) — 2.5 Working with Remotes, 3.5 Remote Branches, 10.6 The Refspec. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/book/en/v2)
- Git projesi. *git-fetch Documentation* (son güncelleme: Git 2.98.0) — Description, Security, `--prune`. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-fetch)
- Git projesi. *gitrevisions Documentation* (son güncelleme: Git 2.98.0) — iki ve üç noktalı yazım. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/gitrevisions)
- Git projesi. *git-rev-list Documentation* (son güncelleme: Git 2.98.0) — `--left-right`, `--count`. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-rev-list)
- Git projesi. *git-diff Documentation* — üç noktalı yazımın `diff`'teki anlamı. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-diff)
- Git projesi. *git-pull Documentation* (son güncelleme: Git 2.98.0). Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-pull)
- Git projesi. *git-remote Documentation* (son güncelleme: Git 2.98.0) — `set-head`. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-remote)
- Git projesi. *git-config Documentation* (son güncelleme: Git 2.98.0) — `branch.autoSetupMerge`, `push.default`, `pull.ff`, `pull.rebase`, `receive.denyNonFastForwards`. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-config)
- Git projesi. *git-push Documentation* (son güncelleme: Git 2.98.0) — Push Rules, Note about Fast-Forwards. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-push)
- Git projesi. *builtin/pull.c*, v2.33.1 — ıraksamada durma; v2.33.0'da aynı dal yalnızca uyarıyor. Erişim: 24 Aralık 2026. [Bağlantı](https://github.com/git/git/blob/v2.33.1/builtin/pull.c)
- Git for Windows. *Choosing the default behavior of git pull*. Kurulumda seçili gelen değer kurulum betiğinde: *installer/install.iss*. Erişim: 24 Aralık 2026. [Bağlantı](https://gitforwindows.org/choosing-the-default-behavior-of-git-pull.html) · [Kurulum betiği](https://github.com/git-for-windows/build-extra/blob/main/installer/install.iss)
- GitHub. *Some Git over HTTPS may temporarily require authentication*. GitHub Changelog, 19 Ekim 2026. Erişim: 24 Aralık 2026. [Bağlantı](https://github.blog/changelog/2026-10-19-some-git-over-https-may-temporarily-require-authentication/)
