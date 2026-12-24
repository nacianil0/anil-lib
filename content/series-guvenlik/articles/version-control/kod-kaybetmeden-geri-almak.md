---
article_id: article_af8ce546-7282-45b8-bba1-6fcc3aa02614
title: "Kod Kaybetmeden Geri Almak: Hangi Komut Neyi Değiştirir?"
slug: kod-kaybetmeden-geri-almak
category: version-control
level: advanced
reading_order: 8
summary: "Bir sabahta beş kaza: geri sarılan commit, dalı olmayan commit, silinen dal, arkadaşının işini düşüren zorla push ve main'e kaçan birleştirme. Hangi iş hangi komutla geri gelir, hangisi hiç gelmez ve paylaşılmış bir dalda geri almak neden başka bir iştir?"
tags:
  - git
  - geri-alma
  - reflog
  - zorla-push
  - revert
content_hash: sha256:91f067d7a8830c659c6c5259fb4e729eee7433f84b0cce43478f02af4ffbdd24
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Düzeldi: bazı Git sürümlerinde reflog 90 değil 30 gün tutar; git show birleştirme commit'indeki sızan anahtarı göstermez; stash izlenmeyen dosyayı saklamaz; geri döndürme her zaman geri alınmaz."
---
## Geri al, ama neyi?

22 Ekim sabahı `belge-servisi` deposunda kazalar birbirini izliyor. Fatura geliştiricisi KDV dalındaki commit mesajını düzeltip dalı zorla push ediyor; dalı inceleyen arkadaşının biraz önce eklediği test commit'i uzak daldan düşüyor. Aynı arkadaş dalı yerelde denemek için `main`'e birleştiriyor ve alışkanlıkla gönderiyor; incelenmemiş kod paylaşılmış `main`'de. Bir de dün squash ile birleşen eski dal temizlenirken silindi; öğleden sonra denetim için o dalın özgün commit'leri gerekiyor. Ekipte üç hazır cevap dolaşıyor: "`reset --hard` ile geri al", "`--force-with-lease` güvenlidir", "silinen dal gitmiştir".

Üçü de yarım doğru ve yarım kalan kısım kayıp üretiyor. Korunacak varlık paylaşılmış geçmişin bütünlüğü: kimsenin commit'i sessizce düşmemeli, incelenmemiş bir değişiklik de paylaşılmış dalın ucunda yürürlükte kalmamalı. Zararı, depoya yazabilen herhangi bir hesap verebilir. Ele geçirilmiş olması gerekmez; bu sabahki kazaların hepsini iyi niyetli iki kişi yapıyor. GitHub'ın belgesi zorla push'un neye yarayabileceğini açıkça yazar: bir dalı silmeye ya da dalı, bir PR'da onaylanmamış commit'lere taşımaya. Güven sınırı bu yazıda iki yerden geçiyor. İlki yerel geçmiş ile paylaşılmış geçmiş arasında. İkincisi, dal gibi bir ref'ten geriye yürüyünce varılan, yani ulaşılabilir commit'ler ile artık yalnızca yerel bir kayıtta duran ya da hiçbir yerde durmayan iş arasında. Kırılan varsayım: "Git hiçbir şeyi kaybetmez."

Deney deposu, birleştirme yazısının sonundaki durumdan sürüyor; kurulum o yazının adımlarını tek blokta tekrar ediyor. Önce `bash` yazıp yeni bir kabuk aç ve blokları orada sırayla çalıştır. Kurulumdaki `export` satırı sana ait Git ayarlarını o kabukta devre dışı bırakır; macOS'un varsayılan kabuğu zsh ise yapıştırdığın satırlardaki `#` açıklamalarını yorum saymaz. Deney bitince `exit` yazman yeter.

```bash
# Nerede: boş bir geçici klasör, yeni açtığın bash (Git Bash, Linux ya da macOS) · Önkoşul: Git 2.43 ya da sonrası
# Değişen durum: bu klasör (origin.git bare deposu, a ve b klonları) ve bu kabuğun Git ayar değişkenleri · Veri kaybı riski: yok
# Doğrulama: grafik, birleştirme yazısının sonundaki fatura-kdv-oran dalını gösterir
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
yaz import/xml.ts 'export const parseOptions = {};'
kaydet gelistirici-b 2026-10-12T10:00:00+03:00 "içe aktarma: XML uç noktası"
yaz import/xml.ts 'export const parseOptions = { noent: true };'
kaydet gelistirici-b 2026-10-15T14:20:00+03:00 "içe aktarma: müşteri varlıkları için noent"
yaz VERSION '1.4.0-rc.1' && kaydet gelistirici-b 2026-10-19T09:00:00+03:00 "sürüm: 1.4.0 adayı"
git push -q origin main && cd ..
git clone -q origin.git a && cd a && git switch -q -c feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";'
kaydet gelistirici-a 2026-10-19T16:45:00+03:00 "fatura: PDF şablonu"
cd ../b && yaz import/xml.ts 'export const parseOptions = {};' 'export const rejectDoctype = true;'
kaydet gelistirici-b 2026-10-20T11:30:00+03:00 "içe aktarma: DOCTYPE taşıyan belgeyi reddet"
git push -q origin main && cd ../a
git switch -q main && git pull -q && git push -q -u origin feature/fatura-pdf
cd ../b && yaz VERSION '1.4.0-rc.2' && kaydet gelistirici-b 2026-10-21T09:15:00+03:00 "sürüm: 1.4.0 adayı 2"
git push -q origin main && cd ../a
yaz docs/fatura.md '# Fatura' && kaydet gelistirici-a 2026-10-21T10:05:00+03:00 "belge: fatura notu"
git fetch -q && olarak gelistirici-a 2026-10-21T10:30:00+03:00 rebase -q origin/main && git push -q
git switch -q feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "toplam";'
kaydet gelistirici-a 2026-10-21T10:40:00+03:00 "fatura: KDV satırı"
olarak gelistirici-a 2026-10-21T11:10:00+03:00 merge -q --no-edit origin/main && git push -q
git switch -q main && git merge -q --squash feature/fatura-pdf > /dev/null
kaydet gelistirici-a 2026-10-21T14:00:00+03:00 "fatura: PDF şablonu ve KDV satırı" && git push -q
git switch -q feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "oran-bazinda";'
kaydet gelistirici-a 2026-10-21T14:30:00+03:00 "fatura: KDV'yi oran bazında göster" && git push -q
git switch -q -c feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-21T15:00:00+03:00 rebase -q --onto origin/main 3bfd1a1
git push -q -u origin feature/fatura-kdv-oran
git log --oneline --graph --decorate -3
```

```text
* b2dff87 (HEAD -> feature/fatura-kdv-oran, origin/feature/fatura-kdv-oran) fatura: KDV'yi oran bazında göster
* ac8d84d (origin/main, origin/HEAD, main) fatura: PDF şablonu ve KDV satırı
* 66098e2 belge: fatura notu
```

## Geri almanın üç fiili

Git'in kılavuzu benzer adlı üç komutu üç maddede ayırır. `git revert`, başka commit'lerin yaptığı değişiklikleri tersine çeviren yeni bir commit yazar: **geri döndürme (revert)** geçmişe ekleyerek geri alır. `git reset` dalın ucunu taşır, dala commit ekler ya da çıkarır: **geri sarma (reset)** dalın işaretçisini geriye taşıyarak geri alır ve commit geçmişini değiştirir. `git restore` ise dosyayı hazırlık alanından ya da başka bir commit'ten geri getirir, dalı güncellemez. Paylaşılmış geçmişte geri almanın güvenli yolu geri döndürmedir. Yeni commit'i herkes sıradan bir `pull` ile alır; geri sarılan commit'ler ise başkalarının klonunda kalır ve oradan geri dönebilir. Komutları neyi değiştirdiklerine göre sıralayınca tablo şöyle:

| Komut | Neyi değiştirir | Geri dönüş |
|---|---|---|
| `restore <dosya>` | Çalışma ağacındaki dosyayı hazırlık alanındaki hâline döndürür; dal ve geçmiş yerinde | Çalışma ağacındaki değişiklik geri gelmez |
| `restore --staged <dosya>` | Hazırlık alanını HEAD'deki hâle döndürür | Çalışma ağacındaki sürüm kalır; hazırlıkta ondan farklı bir sürüm varsa (`git status --short`'ta `MM`) o gider |
| `reset --soft <commit>` | Yalnızca dalı taşır | Eski uç reflog'da |
| `reset <commit>` | Dalı taşır, hazırlık alanını eşitler (`--mixed`, varsayılan) | Eski uç reflog'da; hazırlıktaki ayrı sürüm (`MM`) gider |
| `reset --hard <commit>` | Dalı, hazırlık alanını ve çalışma ağacını eşitler | Eski uç reflog'da; çalışma ağacındaki değişiklik geri gelmez |
| `revert <commit>` | Değişikliği tersine çeviren yeni bir commit ekler | Geri döndürme de geri döndürülebilir |
| `stash` | Değişiklikleri bir stash kaydına kaldırır, iki alanı HEAD'e döndürür; izlenmeyen dosyayı ancak `-u` ile alır | `stash pop` ile geri gelir; hazırlıktaki ayrı sürüm için `pop --index` |
| `cherry-pick <commit>` | Bir commit'in getirdiği değişikliği yeni bir commit olarak uygular | Yeni kimlik; geri almak için `revert` |
| `merge`, `rebase`, `cherry-pick` ile `--abort` | Yarıda kalan işlemi başladığı duruma döndürür | Öncesinde commit edilmemiş değişiklik varsa her zaman mümkün değil |
| `push --force-with-lease` | Uzak dalı ileri sarma olmadan taşır; başkasının commit'i düşebilir | Düşen commit, onu taşıyan bir klondan yeniden gönderilir |

`--abort` satırı, hata yolunu incelediğimiz yazıdaki kısmi başarısızlık kuralının Git'teki karşılığı: yarıda kalan bir birleştirme, rebase ya da cherry-pick `--abort` ile bütünüyle başladığı duruma döner. Kılavuz sınırını da yazar: birleştirme başladığında commit edilmemiş değişiklik varsa `git merge --abort` eski durumu her zaman kuramaz. Reset biçimlerinin üç alana etkisini Git'in zihinsel modelini kurduğumuz yazıdaki `git status --short`'un iki harfiyle izleyelim. Geliştirici sabah yerel `main`'de bir belge commit'i yapmış, dosyaya taslak bir satır daha eklemiş ve commit'i geri almak istiyor:

```bash
# Nerede: a klonu, main · Önkoşul: kurulum · Değişen durum: main ref'i, hazırlık alanı, çalışma ağacı
# Veri kaybı riski: VAR; son reset commit edilmemiş taslak satırı kalıcı olarak siler
# Doğrulama: her satırın başındaki iki harf ve son dosya içeriği
git switch -q main
yaz docs/fatura.md '# Fatura' 'KDV oran bazında gösterilir.' && kaydet gelistirici-a 2026-10-22T08:30:00+03:00 "belge: KDV notu"
echo 'taslak: e-arşiv' >> docs/fatura.md
git status --short
git reset -q --soft HEAD~1 && git status --short
git reset -q && git status --short
git reset -q --hard && git status --short && cat docs/fatura.md
```

```text
 M docs/fatura.md
MM docs/fatura.md
 M docs/fatura.md
# Fatura
```

Başta değişiklik yalnızca çalışma ağacında: taslak satır. `--soft` dalı bir commit geri aldı ama hazırlık alanına dokunmadı; commit'in getirdiği satır hazırlıkta, taslak çalışma ağacında, iki harf de `M`. Argümansız `reset`, yani `--mixed`, hazırlık alanını HEAD'e eşitledi; iki değişiklik de yalnızca çalışma ağacında. `--hard` ise çalışma ağacını da eşitledi ve dosyada başlıktan başka bir şey kalmadı. Pro Git bu biçimi reset'in tek tehlikeli biçimi sayar: ötekiler kolayca geri alınır, `--hard` ise çalışma ağacındaki dosyaların üzerine yazdığı için alınamaz. Kitabın atladığı küçük kayıp tablodaki `MM` durumu; argümansız `reset` hazırlıktaki ayrı sürümü attı, ama o sürüm burada zaten commit'teydi. Commit'in kendisi kaybolmadı; taslak satır kayboldu.

## Reflog: ulaşılamaz commit'in kaydı

Commit'in nereden geri geleceğini Git'in tuttuğu bir kayıt söyler:

```bash
# Nerede: a klonu, main · Önkoşul: önceki blok · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: commit'in kimliği kayıtta; içeriğinde taslak satır yok; dünkü eacea0f main'in kaydında
git reflog -4
git show HEAD@{3}:docs/fatura.md
git reflog show main | grep "belge: fatura notu"
```

```text
ac8d84d HEAD@{0}: reset: moving to HEAD
ac8d84d HEAD@{1}: reset: moving to HEAD
ac8d84d HEAD@{2}: reset: moving to HEAD~1
8820cfa HEAD@{3}: commit: belge: KDV notu
# Fatura
KDV oran bazında gösterilir.
eacea0f main@{4}: commit: belge: fatura notu
```

Kılavuz **reflog**'u, yani ref günlüğünü, dalların ve öteki ref'lerin uçlarının yerel depoda ne zaman güncellendiğinin kaydı diye tanımlar; HEAD'in günlüğü buna ek olarak dal değiştirmeleri de tutar. `HEAD@{3}`, HEAD'in üç hareket önce gösterdiği commit demek. Belge commit'i `8820cfa` hiçbir dalda değil ama kayıtta ve içeriği tam olarak commit edildiği hâliyle duruyor; taslak satır hiçbir girdide yok, çünkü hiçbir zaman bir commit'e girmedi. Commit'i geri istersen dalı eski ucuna taşırsın: `git reset --keep HEAD@{3}`. `--keep`, üzerine yazacağı bir dosyada commit edilmemiş değişikliğin varsa durur. (Deneyi sürdürüyorsan şimdi çalıştırma, sonraki çıktılar kayar.) Son satır birleştirme yazısının açık sorusunu da cevaplıyor: rebase'ten sonra hiçbir dalda kalmayan `eacea0f`, `main`'in günlüğünde dört hareket geride bekliyor.

Aynı kayıt, hiçbir dalda yapılmamış bir commit'i de kurtarır. Geliştirici XXE açığını yakalayan bir test yazıyor ve onun, yamadan önceki ilk 1.4.0 adayında gerçekten başarısız olduğunu görmek istiyor. O commit'e geçiyor ve testi orada commit ediyor:

```bash
# Nerede: a klonu · Önkoşul: yok · Değişen durum: HEAD; dalı olmayan yeni bir commit; sonra yeni bir dal
# Veri kaybı riski: dal açılmazsa commit, çöp toplama süresi dolunca silinir · Doğrulama: son satır
git switch -q --detach 31ad836
yaz test/xxe-kanarya.test.ts 'test("DOCTYPE taşıyan belge 400 alır", () => {});'
kaydet gelistirici-a 2026-10-22T08:45:00+03:00 "test: XXE kanaryası"
git switch main 2>&1
git branch kanarya-testi HEAD@{1} && git log --oneline -1 kanarya-testi
```

```text
Warning: you are leaving 1 commit behind, not connected to
any of your branches:

  0594ea1 test: XXE kanaryası

If you want to keep it by creating a new branch, this may be a good time
to do so with:

 git branch <new-branch-name> 0594ea1

Switched to branch 'main'
Your branch is up to date with 'origin/main'.
0594ea1 test: XXE kanaryası
```

`git switch --detach` kılavuzun deyişiyle inceleme ve atılabilir denemeler içindir: HEAD bir dalı değil doğrudan bir commit'i gösterir. Bu duruma **ayrık HEAD (detached HEAD)** denir. Burada yapılan commit'i yalnızca HEAD gösterir; HEAD başka yere geçince onu hiçbir şey göstermez ve kılavuz böyle bir commit'in, bir ref oluşturulmadıkça rutin çöp toplamayla silineceğini yazar. Git uyarıyı kimliğiyle verdi; kimlik kaçırılsa bile `HEAD@{1}` aynı commit'i gösteriyor ve `kanarya-testi` dalı onu yeniden ulaşılabilir kıldı. Git'in zihinsel modelini kurduğumuz yazının cümlesi burada da geçerli: dal bir işaretçidir. Kurtarmak, kaybolan commit'e yeni bir işaretçi yazmaktan ibaret.

Kaydın iki sınırı var. Birincisi süre. Kılavuza göre `git gc`, varsayılan olarak günlük girdilerini 90 günde (`gc.reflogExpire`), dalın ucundan ulaşılamayanları daha erken, 30 günde (`gc.reflogExpireUnreachable`) siler; günlükte de bir ref'te de kalmayan nesneleri iki haftalık güvenlik süresinden sonra temizler (`gc.pruneExpire`). Çöp toplama elle çalıştırılmayı da beklemez; nesne yaratan sıradan komutlar onu kendiliğinden başlatabilir.

Süre Git'in sürümüne de bağlı. 2.50.0–2.56.1'in kodunda bu iki varsayılan birbirinin yerine yazılmış. `gc.reflogExpire` ulaşılabilirliğe bakmadan her girdiye uygulandığı için bu sürümlerde çöp toplama, HEAD'in ve dalların günlüğünde 30 günü geçen her girdiyi siliyor; hata bir sonraki sürüm olan 2.98.0'da düzeltildi. 2.55.0'da denedik: 45 gün önce yazılmış girdilerin ulaşılabilir olanı da ulaşılamayanı da gitti. Kaybolan bir commit'in süresi zaten 30 gündü; hatanın kısalttığı, hâlâ ulaşılabilir olan girdilerin süresi. Bu, dal silerken de önemli: son commit'i kırk gün önce atılmış bir dalı bugün silersen günlükte izini bulamayabilirsin. Kılavuzdaki süreleri geri getirmek için ikisini de kendin yaz; ikisi de yazılıyken hata devre dışı kalıyor:

```bash
# Nerede: kendi makinende ayrı bir bash penceresi, herhangi bir klasör; deney kabuğunda ayar geçici kalır
# Önkoşul: Git 2.50.0–2.56.1. Önce son satırı tek başına çalıştır: boş dönerse ikisini de yaz,
# çıkan değer seninse ezme. Yalnız gc.reflogexpireunreachable çıkarsa ilk satır yine gerekli:
# tek başına o, 30 günde silinmeyi önlemez
# Değişen durum: kullanıcı düzeyindeki Git ayarın, yani bütün depoların
# Veri kaybı riski: son satır boş döndüyse yok; daha uzun bir değeri ezersen eski girdiler silinir
# Doğrulama: son satır iki süreyi de birimiyle gösterir
git config --global gc.reflogExpire "90 days"
git config --global gc.reflogExpireUnreachable "30 days"
git config --global --get-regexp reflogexpire
```

```text
gc.reflogexpire 90 days
gc.reflogexpireunreachable 30 days
```

Bu ayar örnekteki dalın izini, dal silindikten sonraki ilk çöp toplamaya kadar korur. Daha fazlasını vermez: kaybolan commit'in 30 günü, günlük girdisinin yazıldığı günden işler. Daha uzun süre tanımak istersen ikinci değeri de `"90 days"` yap. Birimi atlama: tek başına `30`, ayın 30'u diye okunuyor; denediğimizde dün düşen commit'in girdisi bile ilk çöp toplamada silindi.

Kaydın ikinci sınırı yer. Reflog yerel depoda tutulur: uzak depoya gönderilmez, başkasının klonunda senin günlüğün yoktur. Silinen bir dalı ararken bu, hangi klona bakacağını belirler.

*Gözlem ve kanıt.* Dün squash ile birleşen eski fatura dalı bu sabah uzak depodan siliniyor; geliştirici yerel kopyayı da silmeye kalkıyor:

```bash
# Nerede: a klonu · Önkoşul: önceki adımlar · Değişen durum: uzak depoda ve a'da feature/fatura-pdf silinir,
# sonra yeniden oluşturulur · Veri kaybı riski: -D, dalın tek kopyasıysa commit'leri ulaşılamaz bırakır
# Doğrulama: son satırda dal yeniden uzak depoda
git push -q origin --delete feature/fatura-pdf
git branch -d feature/fatura-pdf 2>&1 | head -1
git branch -D feature/fatura-pdf
git reflog exists refs/heads/feature/fatura-pdf || echo "dalın kendi günlüğü de silindi"
git reflog | grep -m1 "commit: fatura: KDV'yi oran"
git branch feature/fatura-pdf ec788df && git push -q origin feature/fatura-pdf && git ls-remote --heads origin feature/fatura-pdf
```

```text
error: the branch 'feature/fatura-pdf' is not fully merged
Deleted branch feature/fatura-pdf (was ec788df).
dalın kendi günlüğü de silindi
ec788df HEAD@{12}: commit: fatura: KDV'yi oran bazında göster
ec788df3e4ad18a6df8282c62110f6844e33f08d	refs/heads/feature/fatura-pdf
```

`git branch -d`, kılavuza göre dalı ancak yukarı akış dalına, o yoksa HEAD'e tamamen birleşmişse siler. Bir önceki `push --delete`, yereldeki `origin/feature/fatura-pdf` kaydını da kaldırdığı için burada ölçü HEAD, yani `main` oldu. Ret haklı: dalın ucundaki `ec788df` squash'tan yarım saat sonra yazıldı ve `main`'e hiç girmedi. `-D` verilebildi, çünkü geliştirici aynı değişikliğin yeni dalda `b2dff87` olarak durduğunu biliyordu.

`-d`'nin cevabı iki yönde de yanıltabilir. Dal squash'a giren son commit'te, `3bfd1a1`'de kalsaydı dosyaları `main`'le birebir aynı olurdu ama `-d` yine reddederdi, çünkü squash o commit'i `main`'in atası yapmaz. Yereldeki uzak dal kaydı dursaydı da `-d`, `main`'e hiç girmemiş bu dalı yalnızca bir uyarıyla silerdi. "`main`'e girdi mi?" sorusunu `git merge-base --is-ancestor <dal> main` sorar; squash'ta cevap PR kaydındadır.

`-D` son satırında dalın gösterdiği kimliği bıraktı. Dalın kendi günlüğü dalla birlikte gitti; HEAD'in günlüğü ise commit'i hâlâ tutuyor, çünkü o commit bu klonda yapıldı. Dalı yalnızca getirmiş bir klonda aynı arama boş döner; aramaya dalı yazan kişinin klonundan başla.

*Seçenekler.* Birincisi GitHub: kapanmış bir PR'ın dalı, sayfasındaki "Restore branch" ile geri yüklenir. GitHub PR'ın commit'lerini kendi tarafında da saklar; dalı taşıyan klon kalmadıysa onları `git fetch origin pull/<numara>/head:<dal>` ile alabilirsin. İkincisi dalı bir klondan yeniden göndermek: commit o klonda hâlâ duruyorsa ve kimliğini biliyorsan ona yeni bir işaretçi yazman yeter. Üçüncüsü dalı bırakmak; ama squash, denetimin aradığı yazar ve zaman bilgisini `main`'e taşımadı, o bilgi dalın commit'lerinde.

*Güvenli karar.* PR sayfası varsa oradan geri yüklemek, kimsenin klonuna bağlı kalmadığı için ilk seçenektir. Dal hangi yoldan gelirse gelsin `git log` ile ucun beklenen commit olduğuna bakılır; belge, düğmenin hangi commit'e döndüğünü yazmıyor ve burada aranan uç `ec788df`. Deneyde ikinci yol izlendi. Açık bir PR'ı da koruma sanma: GitHub'ın dal yönetimi belgesine göre böyle bir dal, uyarı geçilerek silinebilir ve PR kapanır. Silinmeyi önleyen, dal kuralıdır.

*Kalan risk.* Uzak depoya hiç gönderilmemiş commit'lerin tek kopyası bir klonun nesne veritabanıdır; klon gittiyse ya da süreler dolduysa geri dönüş yoktur.

Ekibin kılavuz sayfasında ise şu tarif duruyor: "yerel `main` bozulursa `git fetch && git reset --hard origin/main`; reflog her şeyi tutar." Reflog yalnızca ref'lerin geçmişini tutar, çalışma ağacının değil. Tarifin götürdüğü işlerin kaderi bu yüzden birbirinden farklı:

- Başka bir daldaysan `main` düzelmez. `reset` üzerinde durduğun dalı taşır ve o dalın gönderilmemiş commit'lerini düşürür.
- Gönderilmemiş commit'ler daldan düşer ama bu klonun günlüğünde kalır; süreler dolana kadar geri alınır.
- Hazırlık alanına eklenmiş içerik bir süre sahipsiz bir nesne olarak durur. `git fsck --lost-found` onu bulup bir dosyaya yazar, ama hangi dosyaya ait olduğunu söylemez.
- Yalnızca çalışma ağacında duran değişikliğin hiçbir kopyası yoktur.
- Hiç eklenmemiş yeni bir dosyanın yolunda `origin/main`'de de bir dosya varsa seninkinin üzerine uyarısız yazılır. Düz `git stash` de onu korumaz: izlenmeyen dosyayı almaz, başka değişikliğin de varsa onu dışarıda bıraktığını söylemez.

Beşini de ayrı yerel denemelerde gördük. Güvenli tarif önce her işi bir yere koyar, dalı sonra taşır:

```bash
# Nerede: main'i bozulan klon (deneyde a) · Önkoşul: yarıda kalmış bir birleştirme ya da rebase yok
# Değişen durum: main; commit edilmemiş iş stash kaydına, gönderilmemiş commit'ler yedek dalına geçer
# Veri kaybı riski: stash, .gitignore'daki dosyaları almaz; origin/main'de aynı yolda bir dosya varsa seninkinin
# üzerine yazılır, önce kopyala · Doğrulama: son satır iki ucu da aynı gösterir
git stash -u
git switch -q main && git fetch -q
git log --oneline origin/main..main
git branch yedek && git reset -q --keep origin/main
git log --oneline --decorate -1
```

```text
No local changes to save
ac8d84d (HEAD -> main, origin/main, origin/HEAD, yedek) fatura: PDF şablonu ve KDV satırı
```

Deney klonunda kurtarılacak iş yoktu, bu yüzden `git log` boş ve `yedek` aynı yerde. Gönderilmemiş bir commit, hazırlıkta ve çalışma ağacında iki ayrı sürüm ve izlenmeyen bir dosya varken de denedik; dördü de kurtuldu. Son `reset` için `--hard` yerine `--keep` yazmak ikinci bir emniyet: gözden kaçan bir değişikliğin üzerine yazacaksa durur; yalnızca .gitignore'daki dosyada durmaz.

## Zorla push: kira ve içerme

Saat 09.00'da dalı inceleyen `gelistirici-b` KDV dalına bir test commit'i gönderdi. 09.20'de fatura geliştiricisi, arkadaşının gönderiminden habersiz, kendi commit'inin mesajını `--amend` ile düzeltiyor. `--amend` dalın ucundaki commit'in yerine yenisini yazar: aynı değişiklik, yeni kimlik. Gönderim beklediği gibi reddediliyor; geliştirici de reddin nedenini okumadan onu aşmanın yollarını tek tek deniyor. Araya, editörünün arka planda yaptığı sıradan bir getirme giriyor:

```bash
# Nerede: önce b klonu, sonra a klonu, feature/fatura-kdv-oran · Önkoşul: kurulum
# Değişen durum: uzak depodaki fatura-kdv-oran dalı; son gönderim onu zorla taşır
# Veri kaybı riski: VAR; son satırda b'nin test commit'i uzak daldan düşer · Doğrulama: ret nedenleri ve çıkış kodları
cd ../b && git fetch -q && git switch -q feature/fatura-kdv-oran
yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});'
kaydet gelistirici-b 2026-10-22T09:00:00+03:00 "fatura: KDV için test" && git push -q
cd ../a && git switch -q feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-22T09:20:00+03:00 commit -q --amend -m "fatura: KDV satırını oran bazında göster"
git push 2>&1 | sed -n '2p'; echo "push: ${PIPESTATUS[0]}"
git push --force-with-lease 2>&1 | sed -n '2p'; echo "kira: ${PIPESTATUS[0]}"
git fetch -q                                                 # editörün arka planda yaptığı getirme
git push --force-with-lease --force-if-includes 2>&1 | sed -n '2p'; echo "kira ve içerme: ${PIPESTATUS[0]}"
git push --force-with-lease 2>&1 | sed -n '2p'; echo "yalnız kira: ${PIPESTATUS[0]}"
```

```text
 ! [rejected]        feature/fatura-kdv-oran -> feature/fatura-kdv-oran (fetch first)
push: 1
 ! [rejected]        feature/fatura-kdv-oran -> feature/fatura-kdv-oran (stale info)
kira: 1
 ! [rejected]        feature/fatura-kdv-oran -> feature/fatura-kdv-oran (remote ref updated since checkout)
kira ve içerme: 1
 + a578de5...8023fd7 feature/fatura-kdv-oran -> feature/fatura-kdv-oran (forced update)
yalnız kira: 0
```

İlk ret, nedenini tek sözcükle söylüyordu. Geliştirici yalnızca kendi commit'ini yeniden yazmış olsaydı parantezde "non-fast-forward" yazardı. Gelen "fetch first" ise uzak dalda, onun klonuna hiç inmemiş bir commit bulunduğunu bildirir. Bundan "non-fast-forward zararsızdır" sonucu çıkmaz: arka planda bir getirme o commit'i klona indirdikten sonra aynı ret bu sözcükle gelir, arkadaşının commit'i de düşme tehlikesindedir. Ayrımı, birazdan bakacağımız `git log` listesi gösterir. `--force` bu denetimi ve ötekilerin hepsini kapatır; kılavuz onun uzak depoya commit kaybettirebileceğini açıkça yazar. `--force-with-lease` bir **kira** ister: uzak dal hâlâ beklenen commit'i gösteriyorsa güncelle, yoksa reddet. Beklenen değer belirtilmezse kira, yerel uzak izleme dalının gösterdiği commit'tir. İlk denemede `origin/feature/fatura-kdv-oran` hâlâ `b2dff87`'yi, uzak dal ise `a578de5`'i gösterdiği için koşul tutmadı ve gönderim "stale info" ile reddedildi. Sonra arka plandaki getirme uzak izleme dalını `a578de5`'e taşıdı. Artık yerel kayıt da uzak dal da aynı commit'i gösteriyordu; geliştirici ona hiç bakmadığı hâlde koşul tuttu ve son satırda `a578de5` uzak daldan düştü. Kılavuz bu tuzağa karşı uyarır: beklenen değer verilmeyen `--force-with-lease`, arka planda `git fetch` çalıştıran her şeyle çok kötü etkileşir.

Bu boşluğu **içerme** denetimi, yani `--force-if-includes` kapatır. Kılavuza göre uzak izleme dalının ucu, yeniden yazılan yerel dalın günlük girdilerinden birinden ulaşılabilir değilse zorla güncellemeyi reddeder; "bu commit'i gördün mü?" sorusunu uzak izleme dalına değil, kendi dalının günlüğüne sorar. `a578de5` geliştiricinin dalında hiçbir zaman olmadığı için deneme "remote ref updated since checkout" ile reddedildi. İki bayrak birlikte, uzak dalın son getirdiğin yerde olduğunu ve o ucun senin dalından en az bir kez geçtiğini şart koşar. İçeriğe bakmazlar: arkadaşının commit'ini dalına alıp sonra düşürdüysen gönderim geçer, değişikliği `cherry-pick` ile aldıysan kimliği farklı olduğu için reddedilir. `push.useForceIfIncludes` ayarı açıkken `--force-with-lease` yazman iki denetimi birden çalıştırır; `--force` yazarsan ikisi de çalışmaz.

Ret geldiğinde önce neyin düşeceğine bak: `git fetch`, ardından `git log --format='%h %an: %s' HEAD..origin/<dal>`. Burada liste iki satır: geliştiricinin kendi eski commit'i `b2dff87` ve `gelistirici-b`'nin `a578de5`'i. Başkasının commit'i varsa önce onu dalına al. Bu örnekte `git pull --rebase` yeter: aynı değişiklik uzakta zaten bulunduğu için Git düzeltilmiş commit'i atlar, test commit'i kalır, zorlamak gerekmez; vazgeçilen yalnızca yeni mesajdır. Listede yalnız kendi eski commit'lerin varsa gördüğün ucu beklenen değer olarak yaz: `git push --force-with-lease=<dal>:<commit>`. Arka plandaki getirme bu değeri değiştiremez. İçerme denetimi bu biçimde devreye girmez, onun sorusunu listeye bakarak sen cevaplamış olursun. Aynı biçim, Git 2.98.0'dan önceki bir hatada da işe yarar: yeni klonlanmış depoda uzak izleme dalının günlüğü boştur ve `--force-if-includes`, uzakta hiçbir şey değişmemişken de reddedebilir.

![İki panel; commit konumları sabit, oklar Git'in yönünde, kesikli çerçeve uzak izleme dalı. Önce, a'nın arka planda getirmesinden sonra, 09.25: ac8d84d squash'ın üstünde b2dff87 KDV oran, onun üstünde a578de5 b'nin testi; vurgulu 8023fd7 --amend doğrudan ac8d84d'nin üstünde. uzak: feature/fatura-kdv-oran, kesikli a: origin/feature/fatura-kdv-oran ve b: feature/fatura-kdv-oran a578de5'i, a: feature/fatura-kdv-oran 8023fd7'yi gösteriyor. Notlar: getirmeden önce push fetch first, --force-with-lease stale info, kira b2dff87'deydi; getirmeden sonra kira ve içerme birlikte reddetti, a578de5 a'nın dalında hiç olmadı. Sonra, yalnız --force-with-lease ile zorla push: uzak dal, a'nın dalı ve kesikli kaydı 8023fd7'yi gösteriyor; b2dff87 ve a578de5 uzak depoda ulaşılamaz, b'nin dalı hâlâ a578de5'te. İzler: a'nın günlüğünde origin/feature/fatura-kdv-oran@{1} = a578de5.](assets/zorla-push-kira.svg "Şekil 1 — Zorla push uzak dalı taşır; düşen commit yalnızca yerel kayıtlarda kalır")

Şekil 1 düşen commit'in nerede kaldığını gösteriyor. Uzak depoda artık onu hiçbir dal göstermiyor. `b`'nin klonunda dal hâlâ onu gösteriyor, ama bu kopya da kolay kaybolur. `b` alışkanlıkla `git pull --rebase` derse Git, bir zamanlar uzak dalda bulunan ve artık bulunmayan commit'i yukarı akışın bıraktığı bir iş sayar ve yeniden uygulamaz. Denedik: komut başarıyla bitti, test dosyası gitti. Önce `git fetch` çalıştırıp "(forced update)" satırını gördükten sonra `git rebase origin/<dal>` dediğimizde ise commit korundu. Kurtarma için en yakın iz ise geliştiricinin kendi klonundaki uzak izleme dalının günlüğü:

```bash
# Nerede: a klonu, feature/fatura-kdv-oran · Önkoşul: önceki blok · Değişen durum: dalda yeni bir commit;
# uzak depodaki dal · Veri kaybı riski: yok (ileri sarma) · Doğrulama: b'nin commit'i yazarıyla geri geldi
git reflog show origin/feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-22T09:45:00+03:00 cherry-pick origin/feature/fatura-kdv-oran@{1} > /dev/null
git log --oneline -3 --format='%h %an: %s'
git push 2>&1
```

```text
8023fd7 refs/remotes/origin/feature/fatura-kdv-oran@{0}: update by push
a578de5 refs/remotes/origin/feature/fatura-kdv-oran@{1}: fetch -q: fast-forward
b2dff87 refs/remotes/origin/feature/fatura-kdv-oran@{2}: update by push
49e55e1 gelistirici-b: fatura: KDV için test
8023fd7 gelistirici-a: fatura: KDV satırını oran bazında göster
ac8d84d gelistirici-a: fatura: PDF şablonu ve KDV satırı
To …/origin.git
   8023fd7..49e55e1  feature/fatura-kdv-oran -> feature/fatura-kdv-oran
```

Günlük, uzak izleme dalının üç hareketini sırayla veriyor: `b2dff87`'den getirmeyle `a578de5`'e, gönderimle `8023fd7`'ye. Ortadaki iz, arka plandaki getirme commit'i indirdiği için var; kirayı boşa düşüren adım kurtarmayı da mümkün kıldı. Getirmeden önce `--force` denseydi geliştiricinin klonunda ne bu satır ne de commit'in kendisi olurdu; `b`'den dalını yeniden göndermesini istemek gerekirdi. `cherry-pick`, kılavuzun tanımıyla var olan bir commit'in getirdiği değişikliği uygulayıp yeni bir commit olarak kaydeder. Yeni commit `49e55e1`'in kimliği yeni, yazarı hâlâ `gelistirici-b`; gönderim bu kez bir ileri sarma.

Kural kısa: zorla push yalnızca kendi dalında ve `--force-with-lease --force-if-includes` ile yapılır; paylaşılmış bir dalda, hele `main`'de, hiç yapılmaz. Kendi dalın, senden başka kimsenin göndermediği ve üzerine iş kurmadığı daldır. KDV dalı 09.00'da arkadaşının commit'iyle paylaşılmış oldu; o andan sonra düzeltme yeni bir commit olarak eklenir ya da dal birlikte kararlaştırılıp yeniden yazılır. GitHub'da korunan bir dalda zorla push ve silme varsayılan olarak engellidir; Aralık 2026 itibarıyla korunan dallar herkese açık depolarda GitHub Free ile, özel depolarda Pro, Team ve Enterprise planlarıyla kullanılabiliyor.

## Paylaşılmış geçmişte geri almak

Saat 10.00'da `gelistirici-b` dalı yerelde denemek için `main`'ine birleştiriyor ve alışkanlıkla gönderiyor. İnceleme bitmemişti; bundan sonrası depoyu yöneten kişinin kararı.

```bash
# Nerede: b klonu, main · Önkoşul: önceki adımlar · Değişen durum: b'nin main'i ve uzak depodaki main
# Veri kaybı riski: yok; ama incelenmemiş iki commit paylaşılmış main'e girer · Doğrulama: ok satırı
cd ../b && git switch -q main && git pull -q
olarak gelistirici-b 2026-10-22T10:00:00+03:00 merge -q --no-ff --no-edit origin/feature/fatura-kdv-oran
git push 2>&1
```

```text
To …/origin.git
   ac8d84d..4021fbd  main -> main
```

*Gözlem ve kanıt.* Depoyu yöneten kişi `main`'in son adımına bakıyor; `--first-parent`, birleştirme commit'lerinde yalnızca ilk ebeveyni, yani `main`'in kendi çizgisini izler:

```bash
# Nerede: b klonu (yöneticinin klonu da olabilir) · Önkoşul: yok · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: birleştirme commit'inin iki ebeveyni ve getirdiği iki dosya
git log --oneline --first-parent -2 origin/main
git log -1 --format='%h ebeveynler: %p' origin/main
git diff --stat origin/main^1 origin/main
```

```text
4021fbd Merge remote-tracking branch 'origin/feature/fatura-kdv-oran'
ac8d84d fatura: PDF şablonu ve KDV satırı
4021fbd ebeveynler: ac8d84d 49e55e1
 fatura/kdv.test.ts | 1 +
 fatura/pdf.ts      | 2 +-
 2 files changed, 2 insertions(+), 1 deletion(-)
```

GitHub tarafında bir iz daha var: PR'ın commit'leri artık tabandan ulaşılabilir olduğu için GitHub PR'ı birleşmiş gösterir. Belgesi buna **dolaylı birleştirme (indirect merge)** der ve PR'ın koruma koşulları sağlanmamış olsa bile böyle işaretlendiğini yazar.

*Seçenekler.* Birincisi `main`'i `reset` ile `ac8d84d`'ye geri sarıp zorla push etmek. Bu yol paylaşılmış geçmişi yeniden yazar, üstelik sonucu kalıcı olmaz. Aradaki on beş dakikada `main`'i çeken birinin klonunda birleştirme durur. O kişi `git pull` dediğinde "Already up to date" görür; sonraki commit'ini gönderdiğinde bu, uzak depo için sıradan bir ileri sarmadır ve geri sarılan birleştirme hiçbir ret görmeden `main`'e döner. Yerel denemede de böyle oldu. Korunan bir dalda zorla push zaten engellenir. İkincisi `revert`: birleştirmeyi tersine çeviren yeni bir commit. `main` yalnızca ileri gider; eski klonla çalışan kişi göndermeden önce bu commit'i almak zorunda kalır, değişiklik de onun gönderimiyle geri dönmez. Üçüncüsü birleştirmeyi yerinde bırakıp incelemeyi sonradan yapmak; incelenmemiş kodun ilk sürüm adayına girmesi demek.

*Güvenli karar.* Paylaşılmış dalda geri döndürme. Bir birleştirme commit'inin iki ebeveyni olduğu için Git hangisine göre tersine çevireceğini bilemez; `-m 1`, ilk ebeveyni, yani birleştirmeden önceki `main`'i ana çizgi seçer:

```bash
# Nerede: b klonu, main · Önkoşul: önceki adımlar · Değişen durum: main'de yeni bir commit, uzak depoda da
# Veri kaybı riski: yok · Doğrulama: test dosyası yok, kdv yeniden "toplam"; ikinci birleştirme hiçbir şey getirmiyor
olarak gelistirici-b 2026-10-22T10:15:00+03:00 revert --no-edit -m 1 HEAD
git push 2>&1
ls fatura; cat fatura/pdf.ts
olarak gelistirici-b 2026-10-22T10:20:00+03:00 merge --no-edit origin/feature/fatura-kdv-oran
git merge-base --is-ancestor origin/feature/fatura-kdv-oran HEAD; echo "dalın ucu main'in atası mı: $?"
```

```text
[main a87a8cd] Revert "Merge remote-tracking branch 'origin/feature/fatura-kdv-oran'"
 Date: Thu Oct 22 10:15:00 2026 +0300
 2 files changed, 1 insertion(+), 2 deletions(-)
 delete mode 100644 fatura/kdv.test.ts
To …/origin.git
   4021fbd..a87a8cd  main -> main
pdf.ts
export const template = "fatura-v1";
export const kdv = "toplam";
Already up to date.
dalın ucu main'in atası mı: 0
```

Geri döndürme işini yaptı: test dosyası gitti, `kdv` yeniden `"toplam"`, gönderim bir ileri sarma. İncelenmemiş commit'ler geçmişte duruyor, ama dalın ucunda etkileri kalmadı; bir sonraki sürüm o kodu içermez. Son iki satır ise *kalan riski* gösteriyor. Kılavuz `-m`'yi anlatırken uyarır: bir birleştirme commit'ini geri döndürmek, o birleştirmenin getirdiği ağaç değişikliklerini bir daha istemeyeceğini beyan etmektir; sonraki birleştirmeler yalnızca geri döndürülen birleştirmenin atası olmayan commit'lerin değişikliklerini getirir. Dalın ucu `main`'in atası, Git onu zaten birleşmiş sayıyor ve "Already up to date" diyor; değişiklikler ise `main`'de yok. İnceleme bittiğinde dalı yeniden birleştirmek bu yüzden hiçbir şey getirmez.

Çareyi, dalın commit'lerinin hâlâ `main`'in atası olup olmadığı belirler. Git projesinin bu durum için yazdığı belgeden iki yol çıkar:

- **Eski commit'lerin hepsi ya da bir bölümü duruyor**: üstlerine düzeltme eklendi ya da yalnızca sonuncular yeniden yazıldı. Önce geri döndürme geri döndürülür, sonra dal birleştirilir; yeniden yazılan commit'ler eski hâlleriyle çatışabilir. Doğrudan birleştirirsen duran commit'lerin değişikliği gelmez ve düzeltme başka satırlardaysa Git eksik kalanı haber vermez.
- **Dalın bütün commit'leri baştan yazıldı**, örneğin belgenin önerdiği `git rebase --no-ff` ile. Kimlikler yeni olduğu için Git onları birleşmemiş sayar ve düz birleştirme değişikliğin tamamını getirir. Geri döndürmeyi geri alman gerekmez; alırsan, yeniden yazarken değiştirdiğin satırlar eski hâlleriyle çatışabilir.

Hangisinde olduğunu `git log --oneline main..<dal>` gösterir. `main`'in atası olan commit bu listeye girmez; dalın bir commit'i bile eksikse birinci, hepsi listedeyse ikinci durumdasın. KDV dalı değişmedi, yani birinci durum. Eski PR birleşmiş göründüğü için onay da oradan geçemez; geri döndürmeyi geri döndüren commit ayrı bir dalda yapılıp yeni bir PR olarak incelenir. Yerel deney PR adımını atlıyor:

```bash
# Nerede: b klonu, main · Önkoşul: gerçek depoda yeni PR'ın onayı · Değişen durum: main'de yeni bir commit, uzak depoda da
# Veri kaybı riski: yok · Doğrulama: test dosyası ve oran bazlı kdv geri geldi
olarak gelistirici-b 2026-10-22T14:00:00+03:00 revert --no-edit HEAD
git push 2>&1
ls fatura; cat fatura/pdf.ts
```

```text
[main b921466] Reapply "Merge remote-tracking branch 'origin/feature/fatura-kdv-oran'"
 Date: Thu Oct 22 14:00:00 2026 +0300
 2 files changed, 2 insertions(+), 1 deletion(-)
 create mode 100644 fatura/kdv.test.ts
To …/origin.git
   a87a8cd..b921466  main -> main
kdv.test.ts
pdf.ts
export const template = "fatura-v1";
export const kdv = "oran-bazinda";
```

Git 2.43'ten beri, bir geri döndürmeyi geri döndüren commit'e varsayılan olarak "Reapply" adını veriyor; mesaj kimliğe girdiği için önkoşul bu sürüm. GitHub'da birleştirilmiş bir PR'ın sayfasındaki "Revert" düğmesi aynı ilk adımı bir PR olarak açar: belgesine göre birleştirme commit'ini geri döndüren yeni bir PR oluşturur ve yazma yetkisi ister. Aynı belge, PR GitHub'da birleştirilmediyse tek tek commit'leri geri döndürmen gerekebileceğini yazar; buradaki birleştirme GitHub dışından geldi.

> **Teşhis et:** Aynı yanlış birleştirme bir test ortamının gerçek erişim anahtarını taşıyan bir yapılandırma dosyası da getirmiş olsaydı ve ekip "revert ettik, anahtar `main`'den çıktı, olay kapandı" deseydi, bu cümlede ne eksik?

Geri döndürme anahtarı yalnızca `main`'in son hâlinden çıkardı, geçmişten çıkarmadı. Depoyu okuyabilen herkes onu dosyanın birleştirmedeki hâlinde (`git show 4021fbd:<yol>`) ya da onu getiren commit'te görebilir. Geri döndürme commit'inin farkı da anahtarı eksi satır olarak bir kez daha yazar. `git show 4021fbd` ise burada yalnız başlık basar, çünkü Git bir birleştirme commit'inde ancak iki ebeveynden de farklı olan satırları gösterir; bu boş çıktı anahtarın geçmişte olmadığı anlamına gelmez. Dosyaya dokunan commit'leri `git log --oneline -- <yol>` listeler.

Birleştirmeyi çeken her klonda da bir kopya var. Geçmişi yeniden yazmak bile yetmez: GitHub'ın hassas veri belgesi, verinin klonlarda, çatallarda, önbelleğe alınmış görünümlerde ve ona gönderme yapan PR'larda erişilebilir kalabileceğini, yeniden yazmanın da commit kimliklerini, imzaları ve kapalı PR'ların farklarını bozduğunu yazar. Belgenin ilk adımı başka: sızan bir sır önce iptal edilir ya da yenisiyle değiştirilir; erişim sağlayamaz hâle gelince geçmişi yeniden yazmak çoğu durumda gerekmez. Olayı kapatan adım iptaldir, geri döndürme yalnızca dosyayı ortadan kaldırır.

## Karar kartı

- **Varsayım:** "Git hiçbir şeyi kaybetmez; `--force-with-lease` her zaman güvenlidir; geri döndürülen birleştirme, dal yeniden birleştirilince geri gelir."
- **Güven sınırı:** Yerel geçmiş ile paylaşılmış geçmiş arası; ayrıca bir ref'ten ulaşılabilen commit'ler ile yalnızca yerel günlükte kalan ya da hiçbir yerde durmayan iş arası.
- **Karar:** Paylaşılmış geçmişte geri döndürme (birleştirme için `revert -m 1`), yerel geçmişte geri sarma. Reset'ten önce `git status`; commit edilmemiş iş `git stash -u` ile kaldırılır, .gitignore'daki dosya ayrıca kopyalanır, dal `--hard` yerine `--keep` ile taşınır. Zorla push yalnızca senden başka kimsenin göndermediği dalda, `git log HEAD..origin/<dal>` listesine bakılıp `--force-with-lease --force-if-includes` ile yapılır. Kurtarma önce günlükten, silinen dal önce PR sayfasından denenir ve ucu doğrulanır. Geri döndürülen birleştirme yeniden istenirse: eski commit'lerden duran varsa geri döndürme geri döndürülür, dal bütünüyle baştan yazıldıysa düz birleştirilir.
- **Somut risk:** Arka planda tazelenen kiranın arkadaşının commit'ini sessizce düşürmesi; geri sarılan `main`'e eski bir klondan incelenmemiş kodun geri gelmesi; commit edilmemiş işin `reset --hard` ile kaybolması.
- **Doğrulanabilir özellik:** Paylaşılmış bir dalın her güncellemesi bir ileri sarmadır: `git merge-base --is-ancestor <eski uç> <yeni uç>` 0 döner. Kendi dalındaki zorla push yalnızca uzak dalın ucu senin dalından en az bir kez geçtiyse kabul edilir; `--force-if-includes` bunu yerel dalın günlüğüne bakarak denetler. Geri döndürülen değişikliğin yeniden geldiği içerikte, `git grep` ile doğrulanır.
- **Negatif test:** Bir deneme deposunda arkadaşının gönderdiği commit'i almadan zorla göndermeyi dene: getirmeden önce kira "stale info", getirmeden sonra kira ve içerme birlikte "remote ref updated since checkout" ile reddetmeli.
- **Üretimde sinyal:** GitHub'da deponun etkinlik görünümü (Activity) zorla push'ları ve dal değişikliklerini hesabıyla listeler; beklenmeyen satır sahibine sorulur. `main`'e PR dışından gelen birleştirmeler ve dolaylı birleşmiş görünen PR'lar ayrıca sayılır; geri döndürme ve "Reapply" commit'leri inceleme kaydıyla eşleştirilir.
- **Kalan risk:** `reset --hard`'ın ya da izlenmeyen dosyaları silen `git clean`'in götürdüğü, hiç eklenmemiş değişiklik geri gelmez. Günlük yereldir ve sürelidir: kılavuza göre varsayılan 90 gün, ulaşılamaz girdiler için 30 gün; Git 2.50.0–2.56.1'de ikisi için de 30 gün. Günlükte de kalmayan nesneler iki haftalık sürenin ardından temizlenir. Başkasının klonundaki kopya senin kontrolünde değildir ve geri döndürme içeriği geçmişten silmez. Zorla push'u ve silmeyi engellemek komutun değil, platformun işidir.

### Sırada ne var

Kendi klonundaki kazaları sık commit ve günlük karşılar. Paylaşılmış dala dokunan iki kaza, zorla push ile incelenmeden giren birleştirme, başka bir önlem istiyor; ikisini de tek bir kişi kimseye sormadan yapabildi. Sıradaki yazı, bir değişikliğin `main`'e hangi kanıtla gireceğini GitHub'daki akışın kendisine yazıyor.

## Kaynakça

- GitHub Docs. *About protected branches* — Allow force pushes, Allow deletions. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- Zsh projesi. *Zsh Manual* — Options, `INTERACTIVE_COMMENTS`. Erişim: 23 Aralık 2026. [Bağlantı](https://zsh.sourceforge.io/Doc/Release/Options.html)
- Git projesi. *git Documentation* (son güncelleme: Git 2.98.0) — Reset, restore and revert. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git)
- Git projesi. *git-restore Documentation* (son güncelleme: Git 2.55.0) — `--staged`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-restore)
- Git projesi. *git-stash Documentation* (son güncelleme: Git 2.98.0) — `--include-untracked`, `--index`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-stash)
- Git projesi. *git-merge Documentation* (son güncelleme: Git 2.98.0) — `--abort`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-merge)
- Chacon, S. & Straub, B. *Pro Git* (2. baskı) — 7.7 Reset Demystified. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/book/en/v2)
- Git projesi. *git-reflog Documentation* (son güncelleme: Git 2.51.1). Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-reflog)
- Git projesi. *git-reset Documentation* (son güncelleme: Git 2.54.0) — `--soft`, `--mixed`, `--hard`, `--keep`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-reset)
- Git projesi. *git-switch Documentation* (son güncelleme: Git 2.55.0) — `--detach`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-switch)
- Git projesi. *git-checkout Documentation* (son güncelleme: Git 2.98.0) — Detached HEAD. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-checkout)
- Git projesi. *git-gc Documentation* (son güncelleme: Git 2.98.0) — `gc.reflogExpire`, `gc.reflogExpireUnreachable`, `gc.pruneExpire`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-gc)
- Git projesi. *reflog.h* (Git 2.50.0) — `REFLOG_EXPIRE_OPTIONS_INIT`, yer değiştirmiş varsayılanlar. [Bağlantı](https://github.com/git/git/blob/v2.50.0/reflog.h)
- Git projesi. *Git 2.98.0 Release Notes* — yer değiştirmiş günlük sürelerinin ve günlük boşken yanlış davranabilen `--force-if-includes` denetiminin düzeltilmesi. [Bağlantı](https://github.com/git/git/blob/v2.98.0/Documentation/RelNotes/2.98.0.adoc)
- Git projesi. *git-branch Documentation* (son güncelleme: Git 2.98.0) — `-d`, `-D`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-branch)
- GitHub Docs. *Deleting and restoring branches in a pull request*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/deleting-and-restoring-branches-in-a-pull-request)
- GitHub Docs. *Checking out pull requests locally*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/checking-out-pull-requests-locally)
- GitHub Docs. *Managing branches within your repository*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/how-tos/commit-changes/managing-branches-within-your-repository)
- Git projesi. *git-fsck Documentation* (son güncelleme: Git 2.53.0) — `--lost-found`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-fsck)
- Git projesi. *git-push Documentation* (son güncelleme: Git 2.98.0) — `--force`, `--force-with-lease`, `--force-if-includes`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-push)
- Git projesi. *git-config Documentation* (son güncelleme: Git 2.98.0) — `push.useForceIfIncludes`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-config)
- Git projesi. *git-pull Documentation* — `--rebase`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-pull)
- Git projesi. *git-cherry-pick Documentation* (son güncelleme: Git 2.98.0). Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-cherry-pick)
- GitHub Docs. *Pull request merges* — Indirect merges. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/reference/pull-request-merges)
- Git projesi. *git-revert Documentation* (son güncelleme: Git 2.98.0) — `-m`. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-revert)
- Git projesi. *How to revert a faulty merge* (Linus Torvalds ve Junio C Hamano, 2008; Git 2.56.0 belgeleri). [Bağlantı](https://github.com/git/git/blob/v2.56.0/Documentation/howto/revert-a-faulty-merge.adoc)
- Git projesi. *Git 2.43.0 Release Notes* — `git revert`'ün bir geri döndürmeyi geri döndürürken yazdığı varsayılan mesaj. [Bağlantı](https://github.com/git/git/blob/v2.56.0/Documentation/RelNotes/2.43.0.adoc)
- GitHub Docs. *Reverting a pull request*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/reverting-a-pull-request)
- Git projesi. *git-show Documentation* — birleştirme commit'lerinin gösterimi. Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-show)
- GitHub Docs. *Removing sensitive data from a repository*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
- GitHub Docs. *Using the activity view to see changes to a repository*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/using-the-activity-view-to-see-changes-to-a-repository)
