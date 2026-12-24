---
article_id: article_32c1b2f0-25e1-4e72-8ffe-306eb32edddf
title: "Git'in Zihinsel Modeli: Dal Bir Kopya Değil, Bir İşaretçidir"
slug: git-zihinsel-modeli-dal-bir-isaretcidir
category: version-control
level: advanced
reading_order: 5
summary: "Güvenlik yaması ana dala girdi; üretime gidecek imajda ve daha önce açılmış bir dalda da var mı? Dal adının bu soruya neden cevap veremediğini ve cevabın bir Git deposunda nasıl kanıtlandığını gösterir."
tags:
  - git
  - commit-grafigi
  - dal
  - koken-bilgisi
  - a03-2025
content_hash: sha256:7530546641ec9d5480f0d5f1fb5f317d1e089dbfbcddeafffd30693d96e26c90
classification_version: 1
classification_batch: 2
revised_at: "2026-12-23"
revision_note: "Sürüm kapısı revision alanında dal adı görünce yanlışlıkla geçiyordu, artık durduruyor. Kapının hayır cevabının anlamı ve git switch'in commit edilmemiş değişikliğe etkisi de düzeltildi."
---
## Yama ana dalda; peki nerede?

Güvenli varsayılanlar yazısındaki yapılandırma incelemesinin XXE bulgusu kapandı: `noent` seçeneği koddan çıktı ve `DOCTYPE` taşıyan içe aktarma belgesi artık içe aktarılmadan reddediliyor. Düzeltme 20 Ekim'de kurgusal `ornek-sirket` organizasyonunun `belge-servisi` deposunda `main` dalına girdi. Ertesi sabah sürüm toplantısında üç cümle kuruluyor. Güvenlik ekibi: "Yama `main`'de." Sürüm sorumlusu: "1.4.0 sürüm adayı `main`'den yapıldı; demek ki yamayı içeriyor." Fatura ekibinden bir geliştirici: "Dalımı `main`'den açtım; yama bende de var."

Son iki cümle aynı sezgiye yaslanıyor: bir dal, açıldığı dalın canlı bir kopyasıdır; koddan üretilen bir **yapı (build)** da adını taşıdığı dalın son hâlini içerir. Bu yazının deney deposunda ikisi de yanlış çıkıyor. Sürüm adayı 19 Ekim'de yapıldı ve yamayı içermiyor. Fatura dalı da 19 Ekim'de açıldı ve yamayı kendiliğinden hiçbir zaman almayacak; ne bugün ne de `main` yüz commit daha ilerlediğinde. Güvenlik ekibinin cümlesi doğru, ama ne aday ne de fatura dalı hakkında bir şey söylüyor.

Korunacak varlık, üretimde çalışan kodun düzeltmeyi gerçekten içermesi. Saldırganın yeteneği güvenli varsayılanlar yazısındakiyle aynı: içe aktarma yetkisi olan herhangi bir kullanıcı, düzeltmenin bulunmadığı her yapıda sunucudaki bir dosyayı içe aktarılan belgeye çekebilir. Güven sınırı bu kez bir ağ ya da süreç sınırı değil, bir durum sınırı, üstelik üç tane: bir dosyanın düzenlenmiş olması ile commit'e girmiş olması; bir commit'in senin dalında olması ile `main`'de olması; `main`'de olması ile üretime giden yapıda olması. Kırılan varsayım, bir dalın ya da bir yapının adının içeriğini söylediği.

Top 10:2025'te bu soru A03'ün, **yazılım tedarik zinciri hatalarının (Software Supply Chain Failures)**, içinde duruyor. Kategori, kuruluşun kod deposundaki değişikliklerin izlenmediği bir değişiklik yönetimini risk sayıyor; önleme listesi de yapı çıktılarının bütünlüğünü **köken bilgisi (provenance)**, imza ve zaman damgasıyla sağlamayı, her ortam için yeniden yapmak yerine aynı çıktıyı terfi ettirmeyi istiyor. Köken bilgisi, bir çıktının hangi kaynaktan, nerede ve nasıl üretildiğinin kaydıdır. Terfi, bir kez üretilen çıktıyı test ortamından üretime aynen taşımaktır. Köken kaydından bize gereken tek bilgi, çıktının hangi commit'ten üretildiği. Git bir değişikliği nasıl temsil ediyor ki "yama nerede?" sorusu bu bilgiye bakarak, bir kanıtla cevaplanabiliyor?

## Commit: anlık görüntü, ebeveyn ve üst veri

Deney deposu, hikâyenin beş commit'ini sabit ad, e-posta ve tarihle kuruyor. Ekip arkadaşının `main`'e yaptığı commit'i aynı depoda `main`'e geçip commit ederek canlandırıyoruz; gerçekte başka bir makineden, paylaşılan bir depo üzerinden gelirdi, ama bu fark yazının sorusunu değiştirmiyor.

Önce `bash` yazıp yeni bir kabuk aç ve blokları orada sırayla çalıştır. Kurulumdaki `export` satırı Git'in sana ait ayarları okumasını o kabukta durdurur. Aynı şeyi her günkü pencerende yapsaydın, kendi depona döndüğünde Git commit imzası ve kanca (hook) ayarlarını da görmezdi. Deney bitince `exit` yazman yeter.

```bash
# Nerede: boş bir geçici klasör, yeni açtığın bash (Git Bash, Linux ya da macOS) · Önkoşul: Git 2.32 ya da sonrası
# Değişen durum: bu klasör (yeni depo, beş commit) ve bu kabuğun Git ayar değişkenleri · Veri kaybı riski: yok
# Doğrulama: son komutun grafiği aşağıdaki çıktıyla aynı olmalı
cd "$(mktemp -d)"
: > bos.gitconfig                      # kendi Git ayarların deneye karışmasın
export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
git init -q -b main --object-format=sha1 belge-servisi && cd belge-servisi

kaydet() {  # kaydet <yazar> <tarih> <mesaj>: kimlikler her makinede aynı çıksın diye sabit
  GIT_AUTHOR_NAME="$1" GIT_AUTHOR_EMAIL="$1@example.test" GIT_AUTHOR_DATE="$2" \
  GIT_COMMITTER_NAME="$1" GIT_COMMITTER_EMAIL="$1@example.test" GIT_COMMITTER_DATE="$2" \
  git commit -q -m "$3"
}

mkdir import
echo 'export const parseOptions = {};' > import/xml.ts
git add import/xml.ts && kaydet gelistirici-b 2026-10-12T10:00:00+03:00 "içe aktarma: XML uç noktası"
echo 'export const parseOptions = { noent: true };' > import/xml.ts
git add import/xml.ts && kaydet gelistirici-b 2026-10-15T14:20:00+03:00 "içe aktarma: müşteri varlıkları için noent"
echo '1.4.0-rc.1' > VERSION
git add VERSION && kaydet gelistirici-b 2026-10-19T09:00:00+03:00 "sürüm: 1.4.0 adayı"

git switch -q -c feature/fatura-pdf    # 19 Ekim: fatura dalı main'den açılıyor
mkdir fatura && echo 'export const template = "fatura-v1";' > fatura/pdf.ts
git add fatura/pdf.ts && kaydet gelistirici-a 2026-10-19T16:45:00+03:00 "fatura: PDF şablonu"

git switch -q main                     # 20 Ekim: yama main'e giriyor
printf 'export const parseOptions = {};\nexport const rejectDoctype = true;\n' > import/xml.ts
git add import/xml.ts && kaydet gelistirici-b 2026-10-20T11:30:00+03:00 "içe aktarma: DOCTYPE taşıyan belgeyi reddet"
git switch -q feature/fatura-pdf       # geliştirici kendi dalına dönüyor

git log --oneline --graph --all --decorate
```

```text
* 85fdda1 (main) içe aktarma: DOCTYPE taşıyan belgeyi reddet
| * f8db4cb (HEAD -> feature/fatura-pdf) fatura: PDF şablonu
|/
* 31ad836 sürüm: 1.4.0 adayı
* 8a819d8 içe aktarma: müşteri varlıkları için noent
* 825fed9 içe aktarma: XML uç noktası
```

Yazıdaki her kimlik bu kurulumdan geliyor. Ad, e-posta, tarih ve dosya içerikleri sabit olduğu için senin makinende de aynı beş kimlik çıkmalı; bizde Git 2.53 ve 2.55 ile yapılan kurulumlar aynı beşini verdi. Farklı çıkıyorsa bir bayt farklıdır: kabuğun karakter kodlaması, bir satır sonu, elle değişmiş bir tarih ya da `GIT_CONFIG_GLOBAL`'i henüz tanımayan 2.32 öncesi bir Git'in deneye karıştırdığı kendi ayarın. Git'in iletileri yerel ayarına göre Türkçe çıkabilir; kimlikler ve çıkış kodları değişmez. Kimliklerin neden sabit olduğunu commit'in içeriği gösteriyor:

```bash
# Nerede: belge-servisi, feature/fatura-pdf dalı · Önkoşul: kurulum · Değişen durum: yok (yalnızca okur)
# Veri kaybı riski: yok · Doğrulama: parent satırı, grafikte f8db4cb'nin altındaki commit
git cat-file -p HEAD
```

```text
tree f9b20ffd87c2421bfd9da0368cb9f44ed62e1c8b
parent 31ad8365c94a74ada11e6bdc544e0b5ecb06d091
author gelistirici-a <gelistirici-a@example.test> 1792417500 +0300
committer gelistirici-a <gelistirici-a@example.test> 1792417500 +0300

fatura: PDF şablonu
```

Commit üç şeyden oluşur. `tree` satırı, commit anındaki bütün dosya ağacının, yani projenin **anlık görüntüsünün (snapshot)** kimliğidir: Git her commit'te bütün dosyaların o anki hâlini kaydeder; Pro Git bunu "farklar değil, anlık görüntüler" diye anlatır. Değişmeyen dosya yeniden yazılmaz, yeni ağaç daha önce kaydedilmiş aynı içeriği gösterir. `parent` satırı bir önceki commit'in, **ebeveynin (parent)**, kimliğidir; ilk commit'te bulunmaz, iki geçmişi birleştiren bir commit'te birden çoktur. Kalanı üst veridir: yazar, commit'i yapan, Unix zamanı, saat dilimi ve mesaj. Git'in sözlüğü de commit nesnesini bu öğelerle tanımlar.

İki şey dikkat istiyor. Birincisi, commit dalını bilmez: nesnenin içinde `main` ya da `feature/fatura-pdf` diye bir alan yok; onu geçmişe bağlayan tek şey ebeveynin kimliği. İkincisi, **commit kimliği (object id)** bu içerikten hesaplanan bir **içerik özetidir (hash)**: aynı içerik her makinede aynı kimliği, farklı içerik başka bir kimliği verir. Git'in sözlüğü bundan bir nesnenin değiştirilemeyeceği sonucunu çıkarır: içeriğini değiştirdiğin anda elinde başka kimlikli başka bir nesne olur. Kendin hesaplayabilirsin:

```bash
# Nerede: belge-servisi · Önkoşul: yok · Değişen durum: yok (hash-object, -w verilmezse depoya yazmaz)
# Veri kaybı riski: yok · Doğrulama: ilk iki satır aynı, üçüncüsü farklı olmalı
git rev-parse HEAD
git cat-file commit HEAD | git hash-object -t commit --stdin
git cat-file commit HEAD | sed '/^author /s/gelistirici-a /gelistirici-c /' | git hash-object -t commit --stdin
```

```text
f8db4cb96db9f2e8ce9e5b054ced73782a0b6f81
f8db4cb96db9f2e8ce9e5b054ced73782a0b6f81
66620b45f203e98fdd9ee74c635012f407d1b01c
```

İlk iki satır aynı. Kimlik, `cat-file`'ın gösterdiği metnin, önüne türü ve bayt uzunluğu eklenerek alınmış özetidir; bu başlığı `hash-object -t commit` kendisi ekler. Metni doğrudan `sha1sum`'a verirsen başlık eksik kalır ve başka bir sayı bulursun. Üçüncü satırda yazarın adındaki tek bir harfi değiştirdik ve bambaşka bir kimlik çıktı. Ağaçtaki tek bir bayt, tarih ya da ebeveyn değişse de aynısı olur. Ebeveynin kimliği metnin içinde durduğu için bir commit'in kimliği ona varan bütün geçmişi sabitler: geçmişteki bir commit'in yerine değiştirilmiş bir kopyasını koyarsan ondan sonraki her commit'in `parent` satırı, dolayısıyla kimliği de değişir. Geçmişi yeniden yazan işlemlerin neden yeni kimlikler ürettiği buradan çıkıyor; ayrışan geçmişleri birleştirmeyi işlerken buna döneceğiz.

Kimliğin neyi kanıtlamadığı da aynı deneyde görünüyor. Yazar alanı serbest metin; beş commit'in yazarını ortam değişkenleriyle biz yazdık ve Git hiçbirini sorgulamadı. Commit kimliği içeriğin ne olduğunu sabitler, onu kimin yazdığını değil. SSDF v1.1'in PS.1.1 görevi kodun en az yetki ilkesiyle saklanmasını ister ve örnek olarak depodaki her değişikliğin hangi hesaptan geldiği belli olacak biçimde izlenmesini gösterir; yazar alanı bunu tek başına sağlamaz. Bu iş değişikliği kabul eden platformun kimlik kaydına ve commit imzasına düşer; imzayı zorunlu kılan kuralı, kuralların platforma yazılmasını işlerken göreceğiz.

"Bu kimlik, bu içerik" eşleşmesi kullanılan özet işlevinin sağlamlığına dayanır ve Git bu işlevi değiştirmeye hazırlanıyor. Aralık 2026 itibarıyla yeni bir depo varsayılan olarak SHA-1 ile kurulur ve kimlik 40 onaltılık karakterdir; SHA-256 ile kurulan depoda 64 karakterdir. GitHub SHA-256 depoları 3 Aralık 2026'da önizleme olarak açtı. Git projesinin kırıcı değişiklikler belgesi de Git 3.0'da varsayılanın SHA-256 olacağını yazıyor, henüz bir yayım tarihi vermeden. Gerekçelerinden biri, SHA-1'de aynı özeti veren iki ayrı dosyanın üretilmiş olması. Git bilinen saldırılara karşı koruma taşıyor, ama böyle bir çift bir depoya girebilseydi tek kimlik iki içeriği birden gösterir, eşleşme kanıt olmaktan çıkardı. Kimliğin hep 40 karakter olduğunu varsayan bir denetim, SHA-256 deposunun doğru kaydını reddeder; aşağıda kuracağımız kapı bu yüzden iki uzunluğu da tanıyacak. Kurulumdaki `--object-format=sha1`, varsayılan değiştiğinde de aynı kimlikleri görmen için.

Bütün bu nesneler senin makinende duruyor. Bir depoyu **klonladığında (clone)** dosyaların son hâliyle birlikte bütün geçmişini de alırsın; Pro Git dağıtık sürüm kontrolünü merkezî olandan bu farkla ayırır ve neredeyse her işlem bu yüzden yereldir. Commit'ler ve aralarındaki ebeveyn bağları birlikte **commit grafiğini** oluşturur. Yazının bundan sonraki soruları bu grafiğe sorulacak ve ağsız cevaplanacak; ama her cevap yalnızca senin klonundaki grafik hakkında olacak.

## Dal ve HEAD yalnızca birer işaretçidir

Commit dalını bilmiyorsa dal nerede duruyor?

```bash
# Nerede: belge-servisi · Önkoşul: varsayılan ref biçimi (files) · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: ikinci ve üçüncü satır, grafikteki 85fdda1 ile f8db4cb'nin tam kimlikleri
cat .git/HEAD .git/refs/heads/main .git/refs/heads/feature/fatura-pdf
```

```text
ref: refs/heads/feature/fatura-pdf
85fdda1d575828f6e293fbbea1f2de3fbb269f37
f8db4cb96db9f2e8ce9e5b054ced73782a0b6f81
```

SHA-1 kullanan bu depoda dal, 40 karakterlik bir kimlik ve bir satır sonundan ibaret, 41 baytlık bir dosya. Pro Git'in tanımı da bu: Git'te dal, commit'lerden birine işaret eden hafif, taşınabilir bir işaretçidir. Dal açmak projenin dosyalarını kopyalamaz, bu 41 baytı yazar. Fatura dalının dosyasında hangi daldan ya da ne zaman açıldığı yazmıyor; `main`'e yapılan bir commit de bu dosyaya dokunmaz. Böyle kayıtların genel adı **ref**: her ref bir ada karşılık bir nesne kimliğini ya da başka bir ref'in adını tutar. HEAD ikinci türdendir; bir dalın adını tutarak şu an hangi dalda olduğunu söyler. Bazen de araya dal girmez ve HEAD doğrudan bir commit'i gösterir. O sırada atılan commit hiçbir dalı ilerletmez, yani hiçbir dala girmez; bu durumun adını ve çıkış yolunu kod kaybetmeden geri almayı işlerken göreceğiz.

Dalın bir dosya olması ise bir saklama ayrıntısıdır ve değişebilir. Aralık 2026 itibarıyla varsayılan ref biçimi `files`: her ref ayrı bir dosyadır ve zamanla `packed-refs` adlı tek bir dosyaya toplanabilir. Aynı kırıcı değişiklikler belgesi, Git 3.0'da yeni depoların varsayılan biçiminin `reftable` olacağını yazar; o biçimde `.git/refs/heads/` altında dal dosyası görmezsin, `.git/HEAD` de gerçek dalı göstermez. Model değişmez: bir ad, bir kimliğe karşılık gelir. Betiklerde dosyayı okumak yerine biçimden bağımsız çalışan `git rev-parse main`, `git symbolic-ref HEAD` ve `git show-ref` komutlarını kullan.

Şekil 1 modelin asıl sonucunu gösteriyor: commit yapıldığında yalnızca HEAD'in gösterdiği dal ilerler.

![İki panel, aynı commit konumları; oklar Git'in yönünde, her commit ebeveynini gösterir, zaman soldan sağa akar. Önce: HEAD main'de, yama commit edilmeden hemen önce. Ana çizgide 825fed9 XML ucu, 8a819d8 noent: true, 31ad836 1.4.0 adayı; üst sırada f8db4cb PDF şablonu, ebeveyni 31ad836. feature/fatura-pdf f8db4cb'yi, main 31ad836'yı, HEAD main'i gösteriyor. İmaj 1.4.0-rc.1, revision: 31ad836; noktalı ok 31ad836'ya. Sonra: yama commit edildi; yalnızca HEAD'in gösterdiği main ilerledi. Vurgulu yeni commit 85fdda1 XXE yaması, ebeveyni 31ad836; vurgulu main 85fdda1'i gösteriyor, HEAD yine main'de. feature/fatura-pdf değişmedi: f8db4cb; imaj kaydı değişmez.](assets/dal-yalnizca-isaretci.svg "Şekil 1 — Commit yapılınca yalnızca HEAD'in gösterdiği dal ilerler")

Üst panelde iki dal aynı geçmişi paylaşıyor: `main` `31ad836`'yı, `feature/fatura-pdf` onun üstündeki `f8db4cb`'yi gösteriyor ve HEAD, yama commit'inden hemen önce `main`'de. Commit yapıldığında yeni commit `85fdda1`'in ebeveyni `31ad836` oldu ve Git yeni kimliği yalnızca HEAD'in gösterdiği dal dosyasına yazdı. `feature/fatura-pdf`'in dosyasına kimse dokunmadı; dal hâlâ `f8db4cb`'yi gösteriyor ve `f8db4cb`'den ebeveyn bağlarını izleyerek `85fdda1`'e varan bir yol yok. Git'in sözlüğü bunu dalın tanımına koyar: dalın ucu, o dalda geliştirme yapıldıkça ileri gider. Bir dal, başka bir dal ilerlediği için ilerlemez; ya üzerine commit yapılır ya da bir komutla bilerek taşınır.

Geliştiricinin gözünden fark dosyanın kendisinde görünür:

```bash
# Nerede: belge-servisi, feature/fatura-pdf · Önkoşul: yok · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: ilk çıktı çalışma ağacındaki dosya, ikincisi main'in gösterdiği commit'teki dosya
cat import/xml.ts
git show main:import/xml.ts
```

```text
export const parseOptions = { noent: true };
export const parseOptions = {};
export const rejectDoctype = true;
```

Geliştiricinin editöründe açık dosyada `noent` hâlâ duruyor. Yama bir yerden kaybolmadı: HEAD, yamayı içermeyen bir commit'i gösteren dalda ve diskteki dosyalar o commit'in anlık görüntüsünden çıkarıldı. `git switch main` yazsa dosya yamalı hâline döner; dalına geri geçince yine `noent` görünür. Dosyanın içeriği "hangi daldan açıldım?" sorusunun değil, "HEAD şu an hangi commit'e varıyor?" sorusunun cevabıdır.

Dallara bir de yerinde duran işaretçiler eşlik eder. `refs/tags/` altındaki **etiketler (tag)** de ref'tir; Git'in sözlüğüne göre daldan farkları, commit komutunun onları güncellememesidir. Sürümleri işaretlemek için kullanılmalarının nedeni bu; ayrıntısı sürüm ve dağıtım konusuna kalıyor.

Adın dal hakkında bir şey söylemediği, `main` ile `master` arasında bir rol farkı aranınca da görünür. Git için ikisi de sıradan birer dal adıdır; Pro Git `master` için "özel bir dal değildir" der. İlk dalın hangi adı alacağını bir ayar belirler:

```bash
# Nerede: belge-servisi içinden, yanına yeni bir depo · Önkoşul: init.defaultBranch tanımsız (yalıtılmış ayar)
# Değişen durum: yeni boş "deneme" deposu · Veri kaybı riski: yok · Doğrulama: son satır
git init ../deneme 2>&1 | head -3; git -C ../deneme symbolic-ref HEAD
```

```text
hint: Using 'master' as the name for the initial branch. This default branch name
hint: will change to "main" in Git 3.0. To configure the initial branch name
hint: to use in all of your new repositories, which will suppress this warning,
refs/heads/master
```

`init.defaultBranch` tanımsızken Git ilk dala Aralık 2026 itibarıyla `master` adını veriyor ve bunun Git 3.0'da `main` olacağını kendisi söylüyor; kurulumda `-b main`'i bu yüzden açıkça yazdık. GitHub ise yeni bir deponun **varsayılan dalını (default branch)** `main` diye adlandırır: depoyu ziyaret edenin gördüğü, klonlayanın ilk çıkardığı ve başka bir dal belirtilmedikçe yeni değişikliklerin tabanı olan dal. Bu rol bir ayardır ve başka bir dala verilebilir; bunun için depo yöneticisi, dalları hedefleyen bir organizasyon ya da kurum kuralı varsa o düzeyin yöneticisi gerekir. Bir betik ya da yapılandırma "varsayılan dal" yerine `master` veya `main` adını sabit yazıyorsa, ad değiştiği gün sessizce başka bir dalı ya da hiçbir dalı hedefler.

> **Kendi organizasyonunda:** *Salt okunur denetim:* `gh repo list <organizasyon> --limit 1000 --json name,defaultBranchRef --jq '.[] | [.name, .defaultBranchRef.name] | @tsv'` depoların varsayılan dallarını listeler. Komut yalnızca senin görebildiğin depoları gösterir ve `--limit` verilmezse ilk 30'da durur. *Öneri:* Organizasyon ayarlarındaki "Repository default branch" alanını tek bir ada sabitlemek yalnızca bundan sonra açılacak depoları etkiler. Var olan bir varsayılan dalı yeniden adlandırmak ise duyuru ister: GitHub dosya bağlantılarını yönlendirir ve koruma kurallarını taşır, ama ham dosya adreslerini ve eski adla yapılan `git pull`'u yönlendirmez; depo bir GitHub Actions action'ı yayımlıyorsa onu eski dal adıyla çağıran iş akışları (workflow) kırılır. Önce eski adı sabit yazan yerleri bul, klon sahiplerine GitHub'ın verdiği yerel güncelleme adımlarını duyur. Geri dönüş aynı adımın tersidir ve aynı etkileri taşır.

## Üç alan: commit'ten önceki iki durak

Toplantıdaki geliştirici yamanın dalında olmadığını öğrenince satırı elle kopyalamayı düşünebilir. Bu da bir "nerede" sorusu doğurur: düzenlenmiş ama commit edilmemiş bir değişiklik nerededir? Pro Git bir Git projesini üç bölümle anlatır: **çalışma ağacı (working tree)**, yani diskteki çıkarılmış dosyalar; **hazırlık alanı (staging area)**, bir sonraki commit'e girecek hâlin kaydı, Git'teki teknik adıyla index; ve commit'lerin durduğu depo, yani `.git` dizini. Git'in sözlüğü çalışma ağacını, HEAD'in gösterdiği commit'in ağacı ile henüz commit edilmemiş yerel değişikliklerin toplamı diye tanımlar.

```bash
# Nerede: belge-servisi, feature/fatura-pdf · Önkoşul: yok · Değişen durum: çalışma ağacı ve hazırlık alanı
# Veri kaybı riski: yok, satırlar deneme için; ama git add edilmemiş bir satırın Git'te kopyası yoktur
# Doğrulama: her satırın başındaki iki harf
echo '// TODO: sayfa altlığı' >> fatura/pdf.ts && git status --short
git add fatura/pdf.ts && git status --short
echo '// ikinci düzenleme' >> fatura/pdf.ts && git status --short
```

```text
 M fatura/pdf.ts
M  fatura/pdf.ts
MM fatura/pdf.ts
```

`git status --short`'un iki harfi iki sınırı ayrı ayrı gösterir. Birinci harf hazırlık alanının HEAD'in commit'ine göre, ikinci harf çalışma ağacının hazırlık alanına göre farkıdır. İlk satırda değişiklik yalnızca çalışma ağacında; `git add`'den sonra hazırlık alanında; son satırda dosyanın iki ayrı hâli var: biri bir sonraki commit'e girecek olan, öbürü yalnızca diskte duran. `git diff --staged` birinci sınırı, `git diff` ikinci sınırı gösterir. İki hâli kaybetmek de aynı şey değildir: `git add` içeriği Git'in nesneleri arasına yazar ve o kopya bir süre daha bulunabilir, yalnızca diskte duran satır ise silinince gider. Şekil 2 bu durakları ve aralarındaki komutları sırayla diziyor; son durak depo değil, yapı.

![Dört kutu soldan sağa. Çalışma ağacı: diskteki dosyalar, pdf.ts +2 satır, Git'te kayıt yok. Hazırlık alanı: index, pdf.ts +1 satır, sonraki commit. Depo (.git): commit ve ref'ler, commit f8db4cb, pdf.ts eski hâl. İmaj: temiz klondan, revision, commit kimliği. Üstte git add çalışma ağacından hazırlık alanına, git commit hazırlık alanından depoya; depodan imaja yapı oku. Altta depodan iki alana dönen ok: git switch, dal adıyla; HEAD'i taşır, iki alanı hedef commit'e geçirir; commit edilmemiş değişikliği ezmez, ya seninle getirir ya da durur. En altta git status --short çıktısı: MM fatura/pdf.ts; 1. harf hazırlık alanı ile HEAD'in commit'i farkı, 2. harf çalışma ağacı ile hazırlık alanı farkı.](assets/degisikligin-duraklari.svg "Şekil 2 — Bir değişikliğin durakları: üç alan ve yapı")

İlk iki alan bir dala ait değildir ve bunu `git switch` gösterir. Commit edilmemiş değişikliğin varken `git switch main` yazarsan Git onu ezmez. Değiştirdiğin dosya iki dalda aynıysa değişiklik seninle birlikte `main`'e gelir. Dosya iki dalda farklıysa ya da buradaki `fatura/pdf.ts` gibi `main`'de hiç bulunmuyorsa Git değişikliğin ezileceğini söyler ve dal değiştirmeden durur. Elle kopyaladığın yamada ise Git hiç durmayabilir. `git add` ile hazırlık alanına koyduğun `import/xml.ts`, `main`'dekinin aynısıysa Git ezilecek bir şey görmez ve `main`'e geçer; dalına döndüğünde dosyada yine `noent` vardır, `git status` da boştur. Üç durumda da değişiklik, düzenlediğin sırada üzerinde olduğun dala yazılmış değildir.

Bu ayrımın güvenlik tarafı, commit edilmemiş bir değişikliğin hiçbir dala ve commit'ten üretilen hiçbir yapıya girmemesidir. Geliştirici yamayı elle kopyalayıp yerelde test etse bile, ondan bir commit yapılmadıkça paylaşılan hiçbir yapı değişmez. Ters yön daha tehlikeli: kirli bir çalışma ağacından yapılan bir imaj, üzerine yazılan commit kimliğinin anlattığından farklı bir içerik taşır. Yapıyı temiz bir klondan, kaydedilmiş bir commit'ten üretmek bu yüzden bir yapı kuralıdır. Yapıyı yerinde üretmek zorundaysan önce `git status --porcelain --ignored` çalıştır ve listede yalnızca tanıdığın dosyalara izin ver. `--ignored` olmadan gelen boş çıktı yanıltır: `.gitignore`'un gizlediği yerel ayar dosyaları ve eski yapı artıkları listede görünmez, ama imaja girebilir. Yapıyı kimin, hangi makinede ürettiği ve bu kaydın neden kanıt sayılabileceği ise tedarik zinciri ve yapı bütünlüğü konusunun sorusu.

## Değişikliğin yeri ulaşılabilirlikle kanıtlanır

Toplantının üç cümlesini artık sınayabiliriz. Git'in sözlüğü **ulaşılabilirliği (reachability)** şöyle tanımlar: bir commit'in bütün ataları o commit'ten ulaşılabilirdir. "Yama `feature/fatura-pdf`'te" cümlesinin Git'teki karşılığı, yama commit'ine dalın gösterdiği commit'ten ebeveyn bağları izlenerek varılabilmesidir; yani yamanın, dalın ucunun bir **atası (ancestor)** olması. `git merge-base --is-ancestor` tam bunu sorar ve cevabı çıkış koduyla verir: ataysa 0, değilse 1; hata, 1 dışındaki sıfırdan farklı bir koddur. Bir commit bu soruda kendisinin de atası sayılır.

```bash
# Nerede: belge-servisi · Önkoşul: yok · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: çıkış kodları; --contains yamayı içeren yerel dalları listeler
git merge-base --is-ancestor 85fdda1 feature/fatura-pdf; echo "çıkış: $?"
git merge-base --is-ancestor 85fdda1 main; echo "çıkış: $?"
git branch --contains 85fdda1
```

```text
çıkış: 1
çıkış: 0
  main
```

Üçüncü cümle düştü: yama `main`'de, `feature/fatura-pdf`'te değil ve yamayı içeren tek yerel dal `main`. Geliştiricinin yamaya ihtiyacı varsa dalını `main`'in yeni hâliyle bilerek bütünleştirmesi gerekir. Bu, yeni bir commit ya da yeni bir geçmiş üreten ayrı bir karardır: ya bir **birleştirme (merge)** ya da geçmişi yeniden yazan bir alternatifi. Yolları ve bedelleri, ayrışan geçmişleri birleştirme konusunun içeriği. Dalda `noent`'in durması, dal ileride `main`'e birleşince yamanın silineceği anlamına da gelmez; birleştirmenin neyi neyle karşılaştırdığı aynı konunun sorusu. Tehlikeli olan, yamayı aldığı sanılan bu daldan doğrudan bir sürüm çıkarmak.

İkinci cümle, "1.4.0 adayı `main`'den yapıldı", daha öğretici, çünkü doğru bir önermeden yanlış bir sonuca varıyor. Aday gerçekten `main`'den yapıldı, ama 19 Ekim sabahı. Bir yapı bir daldan değil, o anda dalın gösterdiği commit'ten yapılır; dal adı ise sonradan kayan bir işaretçidir. Adayın yamayı içerip içermediğini sormak için o commit'in kimliği gerekir ve bu kimliği imajın kendisi taşımalıdır.

Konteyner imajları için bunun standart bir yolu var: imajların ortak biçimini tanımlayan OCI imaj belirtimi (v1.1.1) `org.opencontainers.image.revision` **ek açıklamasını (annotation)**, paketlenen yazılımın kaynak denetimindeki revizyon tanımlayıcısı diye tanımlar. Aynı ad imajın birkaç yerinde durabilir: imajın parçalarını listeleyen manifestin ek açıklamalarında, varsa farklı platformların manifestlerini bir araya getiren üst kaydın (image index) ek açıklamalarında ya da imaj yapılandırmasının `Labels` alanında. Değeri ararken hepsine bak. Hiçbirinde yoksa commit, yapı aracının imaja iliştirdiği bir köken kaydında yazıyor olabilir. Orada da yoksa imaj hangi commit'ten yapıldığını söylemiyor demektir ve aşağıdaki soru sorulamaz. Deneyde gerçek bir imaj yok: adayın kaydında `31ad836…` yazdığını varsayıyor ve kimliği elle veriyoruz.

```bash
# Nerede: belge-servisi · Önkoşul: yok · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: çıkış kodları; ikinci satırda kimlik bilerek yanlış yazıldı
git merge-base --is-ancestor 85fdda1 31ad836; echo "çıkış: $?"
git merge-base --is-ancestor 85fdda2 31ad836; echo "çıkış: $?"
```

```text
çıkış: 1
fatal: Not a valid object name 85fdda2
çıkış: 128
```

Yama adayın geçmişinde yok; yamalı bir aday için yeni bir yapı gerekir. O yapı `main`'den üretilirse kaydettiği kimlik `85fdda1` ya da onun bir torunu olur ve aynı soru 0 döner. Bu soruyu sürüm hattına, yani kodu imaja çevirip ortamlara taşıyan otomasyona bir kapı olarak koyacaksan ikinci satır belirleyici: yazım hatalı bir kimlik "hayır" değil, hata döndürüyor. Hata yolunu incelediğimiz yazıda politika servisinin üç cevabını ayırmıştık: izin, ret ve karar alınamadı. Burada da üç cevap var ve ikisini birleştiren bir kapı yanlış sinyal üretir. SSDF v1.1'in PS.3.2 görevi, her sürümün bütün bileşenleri için köken bilgisinin toplanmasını, korunmasını, sürdürülmesini ve paylaşılmasını ister. Aşağıdaki kapı bu bilginin en küçük parçasını, imajın commit kimliğini, bir karara çeviriyor:

```bash
# Nerede: burada belge-servisi, gerçekte sürüm hattında imajın kaynak deposunun tam klonu
# Önkoşul: bash, iki tam commit kimliği
# Değişen durum: yok (yalnızca okur) · Veri kaybı riski: yok · Doğrulama: dönüş kodu ve mesaj
yama_yapida_mi() {  # $1: yamanın commit kimliği, $2: imajın revision alanındaki kimlik
  [ "$(git rev-parse --is-shallow-repository 2>/dev/null)" = "false" ] ||
    { echo "karar alınamadı: sığ klon ya da depo yok"; return 2; }
  for kimlik in "$1" "$2"; do
    [[ $kimlik =~ ^([0-9a-f]{40}|[0-9a-f]{64})$ ]] ||
      { echo "karar alınamadı: tam commit kimliği değil: '$kimlik'"; return 2; }
  done
  git merge-base --is-ancestor "$1" "$2" && rc=0 || rc=$?
  case $rc in
    0) echo "geçer: yama commit'i yapının geçmişinde" ;;
    1) echo "durdur: yama commit'i yapının geçmişinde değil"; return 1 ;;
    *) echo "karar alınamadı: kimlik çözülemedi (çıkış $rc)"; return 2 ;;
  esac
}
YAMA=85fdda1d575828f6e293fbbea1f2de3fbb269f37
yama_yapida_mi "$YAMA" 31ad8365c94a74ada11e6bdc544e0b5ecb06d091; echo "dönüş: $?"
yama_yapida_mi "$YAMA" 85fdda1d575828f6e293fbbea1f2de3fbb269f37; echo "dönüş: $?"
yama_yapida_mi "$YAMA" 0000000000000000000000000000000000000000; echo "dönüş: $?"
yama_yapida_mi "$YAMA" main; echo "dönüş: $?"
```

```text
durdur: yama commit'i yapının geçmişinde değil
dönüş: 1
geçer: yama commit'i yapının geçmişinde
dönüş: 0
fatal: Not a valid commit name 0000000000000000000000000000000000000000
karar alınamadı: kimlik çözülemedi (çıkış 128)
dönüş: 2
karar alınamadı: tam commit kimliği değil: 'main'
dönüş: 2
```

Kapı iki olumsuz durumu da durduruyor, ama ayrı dönüş kodlarıyla. 1, yama commit'inin yapının geçmişinde olmadığını söylüyor; 2, sorunun cevaplanamadığını. İkisi de fail-closed: açık bir "evet" yoksa imaj ilerlemez. Fark, uyarının kime ve neyle gittiğinde. Birincisi sürüm sorumlusuna adayın yama kanıtı taşımadığını söyler, ikincisi hattın sahibine kapının kör olduğunu. `&& rc=0 || rc=$?` kalıbı da bilerek orada. O olmasaydı, `set -e` ile çalışan bir betik komut 1 döndüğü anda o satırda biterdi; hiçbir mesaj yazılmaz, "yama geçmişte yok" ile "betik çöktü" yine aynı görünürdü.

Dördüncü çağrı, sürüm sorumlusunun toplantıdaki cümlesinin kayda geçmiş hâli: hat, imajın revision alanına commit kimliği yerine `main` yazmış. Biçim denetimi olmasaydı Git adı kendisi çözer, `main`'in kapı çalıştığı anda gösterdiği commit'e bakar ve bu bölümün ilk bloğundaki gibi 0 dönerdi. 19 Ekim'deki yamasız aday da 21 Ekim'de yapılacak imaj da aynı kaydı taşıdığı için ikisi birden geçerdi: cevap yapının değil, dalın o anki hâlinin cevabı olurdu. Kayıt yalan da söylemiyor, imaj gerçekten `main`'den yapıldı. Doğru bir cümle, karar için yeterli bir kanıt değildir. Dalın adını bilgi olarak tutmak istersen ona ayrı bir alan aç; revision alanı tam commit kimliğini taşısın. Kısa kimlik de geri çevriliyor, çünkü bugün tek bir commit'e uyan yedi karakter depo büyüdükçe ikincisine de uyabilir.

Kapının ilk satırının nedeni, sürüm hatlarının kodu nasıl indirdiğinde. GitHub Actions'ın resmî checkout action'ı (v7.0.1) varsayılan olarak yalnızca iş akışını tetikleyen tek commit'i indirir; bütün geçmiş için `fetch-depth: 0` gerekir. Böyle bir **sığ klonda (shallow clone)** geçmiş eksiktir ve `--is-ancestor` aynı soruya tam klondakinden başka cevaplar verir:

```bash
# Nerede: belge-servisi'nin yanında yeni bir sığ klon (file:// olmadan --depth yok sayılır) · Önkoşul: yok
# Değişen durum: yeni "sig" klasörü · Veri kaybı riski: yok · Doğrulama: çıkış kodları
cd .. && git clone -q --depth 1 --branch main "file://$PWD/belge-servisi" sig && cd sig
git rev-parse --is-shallow-repository
git merge-base --is-ancestor 31ad8365c94a74ada11e6bdc544e0b5ecb06d091 HEAD; echo "çıkış: $?"
git fetch -q --depth 1 origin 31ad8365c94a74ada11e6bdc544e0b5ecb06d091
git merge-base --is-ancestor 31ad8365c94a74ada11e6bdc544e0b5ecb06d091 HEAD; echo "çıkış: $?"
git -C ../belge-servisi merge-base --is-ancestor 31ad836 85fdda1; echo "tam klonda çıkış: $?"
```

```text
true
fatal: Not a valid commit name 31ad8365c94a74ada11e6bdc544e0b5ecb06d091
çıkış: 128
çıkış: 1
tam klonda çıkış: 0
```

Sorduğumuz şey basit: `31ad836`, yamalı commit'in ebeveyni; cevap "evet" olmalı. İlk denemede ata commit klonda hiç yok ve komut hata veriyor; bu dürüst bir "bilemiyorum". İkincisinde commit sonradan indirildi, ama aradaki bağ sığ klonun sınırında kesik; komut "hayır" diyor, oysa tam klonda aynı sorunun cevabı "evet". Sığ klonda 1, "yok" değil "bulamadım" demektir. Kapının ilk satırı bu yüzden sığ klonu kararın dışında tutuyor. Deneyin çalıştırılacak blokları burada bitti; `exit` ile kendi kabuğuna dönebilirsin.

> **Teşhis et:** Başka bir ekip sürüm hattına şu denetimi eklemiş: `noent`'i getiren kırılgan commit imajın geçmişinde yoksa imaj temiz sayılıyor. Hat, checkout action'ının varsayılanlarıyla çalışıyor. Bu denetim 1.4.0 adayı için ne söyler, yamalı yapı için ne söyler?

```bash
if ! git merge-base --is-ancestor 8a819d8 "$REVISION"; then echo "temiz"; else echo "kırılgan"; fi
```

İki ortamda iki ayrı yanlış verir. Varsayılan checkout tek commit indirdiği için `8a819d8` klonda yoktur, komut 128 döner, `!` hatayı da "yok" sayar ve hat yamasız aday için bile "temiz" yazar: fail-open. Tam geçmişte sonuç tersine döner. `8a819d8` yamalı yapının da atasıdır, çünkü bir hatayı getiren commit geçmişten çıkmaz; düzeltme ondan sonra gelen başka bir commit'tir. Denetim bu kez yamalı yapıya "kırılgan" der. İyi bir cevap soruyu çevirir: kanıtlanacak şey kırılgan commit'in yokluğu değil, düzelten commit'in varlığı ve davranışın kendisidir; 1 dışındaki her sıfırdan farklı çıkışı karar alınamadı sayar ve "yok" iddiasının yalnızca tam geçmişte sorulabileceğini bilir. Zayıf cevap `fetch-depth: 0` eklemeyi yeterli görür. Tam geçmiş yalnızca eksik klondan gelen yanlış "temiz"i kaldırır; `!`, boş ya da yazım hatalı bir `REVISION`'ı yine "temiz" sayar ve denetim yanlış soruyu sormayı sürdürür.

Kapının iki kesin cevabı da yalnızca o kimlikli commit hakkındadır. 0, yamayı getiren commit'in yapının geçmişinde olduğunu kanıtlar; yamanın etkisinin yapının anlık görüntüsünde durduğunu kanıtlamaz. Sonradan gelen bir commit yamayı geri almış ya da bir birleştirmede çatışma yanlış çözülüp yama dosyadan düşmüş olabilir; commit yine atadır.

1 de "bu imajda açık var" demek değildir. Aynı düzeltme bir sürüm dalına `git cherry-pick` ile alınmışsa Git onu orada yeni bir commit olarak yazar. Dosyalar aynı olsa bile commit'in metninde en azından tarih, çoğu zaman ebeveyn de değişir; kimlik bu yüzden başkadır. `31ad836`'dan açtığımız bir sürüm dalında denedik: bütün dosyalar `main`'dekiyle bayt bayt aynıydı, kapı yine 1 döndü. `noent` eklenmeden önceki `825fed9`'dan yapılmış bir imaj için de cevap 1'dir, oysa orada bu açık henüz yoktur. Kapının durması yine doğru, çünkü elindeki kanıt geçirmeye yetmiyor.

Hangi durumda olduğunu dosya söyler. Commit bir anlık görüntü olduğu için `git show <revision>:import/xml.ts`, dosyanın o yapıdaki hâlini tek başına gösterir; adayda `noent: true` yazar. Kapıya bu bakışı koymadık, çünkü her yamada aranacak dosya ve satır başkadır; atalık sorusunda ise yalnızca kimlik değişir. Yanlış alarmı azaltmak için kapıya `main`'e giren commit'in kimliğini ver. Yamanın geliştirildiği daldaki kimlik bundan farklı olabilir, nedenini birleştirmeyi işlerken göreceğiz.

Hata yolunu incelediğimiz yazıdaki kural burada da geçerli: kanıt, kapsadığı kadar konuşur. Grafik geçmişi kanıtlar, davranışı test kanıtlar. Güvenli varsayılanlar yazısındaki kanarya testi sunucuya bir deneme dosyası koyar, onu `DOCTYPE` ile çekmeye çalışan belgeyi gönderir ve üç şey bekler: 400 yanıtı, dosyanın içeriğinin bu yanıtta bulunmaması ve belgeden hiçbir kaydın oluşmaması. Aynı test terfi ettirilecek imajın kendisine karşı koşulduğunda iki kanıt birlikte karar vermeye yeter. Editördeki düzeltmeyi de eklersek toplantının cümleleri dört kanıt basamağı ediyor:

| İddia | Kanıtlayan | Kanıtlamadığı |
|---|---|---|
| "Düzelttim" | `git status --short`: değişiklik çalışma ağacında ya da hazırlık alanında | Herhangi bir commit'te olduğunu |
| "Dalımda" | `git merge-base --is-ancestor <commit> <dal>` | `main`'de ya da bir yapıda olduğunu |
| "`main`'de" | `git merge-base --is-ancestor <commit> main` | Daha önce yapılmış imajlarda olduğunu |
| "Yapıda" | Tam klonda `--is-ancestor <commit> <imajın revision kimliği>` | Etkisinin hâlâ yerinde olduğunu; onu kanarya testi kanıtlar |

## Karar kartı

- **Varsayım:** "Bir dalın ya da yapının adı, içinde ne olduğunu söyler."
- **Güven sınırı:** Üç durum sınırı: düzenlenmiş dosya ile commit, senin dalın ile `main`, `main` ile üretime giden yapı.
- **Karar:** "Değişiklik nerede?" sorusu dal adıyla değil ulaşılabilirlikle cevaplanır. Yapı temiz bir klondan, kaydedilmiş bir commit'ten üretilir ve imaj o commit'in tam kimliğini taşır. Sürüm kapısı yamanın bu kimliğin atası olmasını tam geçmişte sorar; "geçmişte yok" ile "karar alınamadı"yı ayrı kodla durdurur. Varsayılan dal adı bir ayar olarak yönetilir, betiklere sabit yazılmaz.
- **Somut risk:** Yamasız bir sürüm adayının "`main`'den yapıldı" diye terfi etmesi; yamayı aldığı sanılan uzun ömürlü bir daldan doğrudan çıkarılan sürümün XXE'ye açık kodla üretime gitmesi; sığ klonda çalışan bir denetimin "yok" ya da "temiz" demesi.
- **Doğrulanabilir özellik:** SSDF v1.1 PS.3.2 (her sürüm için köken bilgisi): imajın `org.opencontainers.image.revision` değeri tam bir commit kimliğidir ve tam klonda `git merge-base --is-ancestor <yama> <revision>` 0 döner.
- **Negatif test:** Deney deposunda 1.4.0 adayının kimliğiyle kapı 1 döner ve durdurur; dal adıyla, kısa ya da çözülemeyen kimlikle ve sığ klonda 2 döner ve durdurur; kanarya testi terfi ettirilecek imaja karşı koşar ve `DOCTYPE` taşıyan belge 400 alır.
- **Üretimde sinyal:** Sürüm kapısının "geçmişte yok" ve "karar alınamadı" sonuçları ayrı sayılır; çalışan imajın revision değeri dağıtım kaydına yazılır; revision alanı boş, kısa ya da bir dal adı olan imaj hatta reddedilir.
- **Kalan risk:** Atalık geçmişi kanıtlar, davranışı değil: etkisi geri alınmış yama kapıdan geçer, aynı düzeltmeyi başka bir kimlikle taşıyan yapı kapıda kalır. Commit kimliği içeriği sabitler, yazarı kanıtlamaz. İmajdaki commit kaydı, onu yazan yapı sistemine güvendiğin kadar doğrudur. Grafik yalnızca senin klonundaki geçmiş hakkında konuşur; paylaşılan depodaki son durumu bilmez.

### Sırada ne var

Gerçekte yama başka bir makinede commit edilir ve paylaşılan bir **uzak depo (remote)** üzerinden gelir; senin klonundaki grafik ise ancak sen onu güncellediğinde değişir. Sıradaki yazı bu grafiğin uzak depodaki kopyasını ele alıyor: `fetch`, `pull` ve `push` hangi ref'i taşır, `origin/main` ne zaman değişir ve "dalım güncel" demek ne zaman bir kanıttır?

## Kaynakça

- van der Stock, A., Glas, B., Smithline, N., Janca, T. & Gigler, T. (2025). *A03:2025 – Software Supply Chain Failures*. OWASP Top 10:2025. OWASP Foundation. Erişim: 23 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/)
- Git projesi. *Git 2.32.0 Release Notes* — `GIT_CONFIG_GLOBAL`. [Bağlantı](https://github.com/git/git/blob/v2.32.0/Documentation/RelNotes/2.32.0.txt)
- Chacon, S. & Straub, B. *Pro Git* (2. baskı) — 1.1 About Version Control, 1.3 What is Git?, 3.1 Branches in a Nutshell, 10.2 Git Objects, 10.3 Git References. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/book/en/v2)
- Git projesi. *gitglossary Documentation* (son güncelleme: Git 2.98.0) — branch, commit object, HEAD, object, reachable, ref, tag, working tree. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/gitglossary)
- Souppaya, M., Scarfone, K. & Dodson, D. (2022). *Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities* (NIST SP 800-218) — PS.1.1, PS.3.2. NIST. [Bağlantı](https://doi.org/10.6028/NIST.SP.800-218)
- Git projesi. *git-init Documentation* (son güncelleme: Git 2.98.0) — nesne ve ref biçimi, ilk dalın adı. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-init)
- GitHub Changelog. *SHA-256 Git repositories are now in public preview* (3 Aralık 2026) — 40 ve 64 karakterlik kimlikler. Erişim: 23 Aralık 2026. [Bağlantı](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/)
- Git projesi. *BreakingChanges* (son güncelleme: Git 2.98.0) — Git 3.0: SHA-256, reftable, `main`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/BreakingChanges)
- GitHub Docs. *Branches* — About the default branch. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/reference/branches)
- GitHub Docs. *Changing the default branch*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/changing-the-default-branch)
- GitHub CLI. *gh repo list* — kılavuz sayfası (gh 2.103.0 ile denetlendi). Erişim: 23 Aralık 2026. [Bağlantı](https://cli.github.com/manual/gh_repo_list)
- GitHub Docs. *Managing the default branch name for repositories in your organization*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-organization-settings/managing-the-default-branch-name-for-repositories-in-your-organization)
- GitHub Docs. *Renaming a branch*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/renaming-a-branch)
- Git projesi. *git-status Documentation* (son güncelleme: Git 2.53.0) — Short Format, `--ignored`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-status)
- Git projesi. *git-switch Documentation* (son güncelleme: Git 2.55.0) — commit edilmemiş değişiklik. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-switch)
- Git projesi. *git-read-tree Documentation* (son güncelleme: Git 2.52.0) — Two Tree Merge: hazırlık alanı hedef commit'le aynıyken dal değiştirme. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-read-tree)
- Git projesi. *git-merge-base Documentation* (son güncelleme: Git 2.43.0) — `--is-ancestor`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-merge-base)
- Git projesi. *git-branch Documentation* (son güncelleme: Git 2.98.0) — `--contains`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-branch)
- Open Container Initiative (2025). *Image Format Specification* v1.1.1 — Annotations, `org.opencontainers.image.revision`; Image Index; Image Configuration, `Labels`. [Bağlantı](https://github.com/opencontainers/image-spec/blob/v1.1.1/annotations.md)
- Docker Docs. *Provenance attestations* — köken kaydında kaynak deposu ve revizyon. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.docker.com/build/metadata/attestations/slsa-provenance/)
- GitHub. *actions/checkout* v7.0.1 — README, `fetch-depth`. [Bağlantı](https://github.com/actions/checkout/blob/v7.0.1/README.md)
