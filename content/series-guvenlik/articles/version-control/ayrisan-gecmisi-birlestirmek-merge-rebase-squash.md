---
article_id: article_d744e106-9960-42fc-9d48-922c4a35e94c
title: "Ayrışan Geçmişi Birleştirmek: Merge, Rebase ve Squash Neyi Değiştirir?"
slug: ayrisan-gecmisi-birlestirmek-merge-rebase-squash
category: version-control
level: advanced
reading_order: 7
summary: "Merge, rebase ve squash aynı dosyaları bırakabiliyorsa hangisini seçtiğin neden önemli? Üçünü aynı deney deposunda yan yana koyar; bir güvenlik yamasının izini, paylaşılan dalı ve bir sonraki birleştirmeyi nasıl etkilediklerini gösterir."
tags:
  - git
  - birlestirme-tabani
  - rebase
  - squash
  - birlestirme-catismasi
content_hash: sha256:eba05e45e7d164f30ab1149d21fadb0d42f84be5c5155d37788867a9b455fb68
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Üç yöntemin hep aynı dosyaları verdiği izlenimi düzeldi: rebase bir yamayı çatışma çıkarmadan düşürebilir. Gönderilmiş ama kimsenin dayanmadığı kendi dalını yeniden yazabileceğin de eklendi."
---
## İki ret, iki karar

21 Ekim, saat 10.30. Fatura geliştiricisinin klonunda iki açık iş var. Yerelde yaptığı belge commit'i `eacea0f`, uzak `main`'e 09.15'te giren `120d7b5` ile ıraksadı: iki tarafta da öbüründe olmayan bir commit var ve Git iki yönde de ileri sarmayı reddetti. Fatura dalı `feature/fatura-pdf` ise uzak depoda, ama XXE yamasını, yani içe aktarılan XML belgesinin sunucudaki bir dosyayı çekmesini engelleyen `85fdda1`'i içermiyor. Geliştirici önce iki `main`'i bir araya getirecek, sonra yamayı dalına taşıyacak. Ekipte yaygın cevap tek cümle: "Merge de rebase de aynı kodu verir, rebase geçmişi yalnızca daha temiz gösterir; squash da değişikliği tek commit'e indirir, o kadar."

Aynı kodu verme kısmı bu deponun ilk deneyinde doğru çıkıyor: üç yöntem de bayt bayt aynı dosyaları üretiyor. "O kadar" kısmı ise yanlış, çünkü güvenlik kararları geçmişe de dayanıyor. "Yama bu yapıda mı?" sorusunu Git'in zihinsel modelini kurduğumuz yazıda ata ilişkisine bağladık: `git merge-base --is-ancestor <yama> <commit>` 0 dönerse yama o commit'in geçmişinde, 1 dönerse değil. Bir yöntem commit'lere yeni kimlik veriyor ya da ata bağı kurmuyorsa, dosyalar aynı kalsa da bu sorunun cevabı değişir. Tersi de olur: ata sorgusu "evet" derken yama dosyadan düşebilir. Bunun için kötü niyet gerekmez; yanlış çözülmüş bir çatışma, hatta hiç çatışma çıkarmayan bir rebase yeter. O yapıda içe aktarma yetkisi olan her kullanıcı, sunucudaki bir dosyayı yine belgeye çekebilir.

## Birleştirme tabanı: üç anlık görüntü

Önce durumu aynı kimliklerle yeniden kuralım. `bash` yazıp yeni bir kabuk aç ve blokları orada sırayla çalıştır; kurulumdaki `export` satırı kendi Git ayarlarını, imza ve kanca ayarların dahil, o kabukta kapatır. Deney bitince `exit` yazman yeter. `olarak` yardımcısı, rebase ve birleştirme sırasında yazılan yeni commit'lerin de adını ve tarihini sabitler; `atasi_mi` ata sorgusunun çıkış kodunu sözle yazar.

```bash
# Nerede: boş bir geçici klasör, yeni açtığın bash (Git Bash, Linux ya da macOS) · Önkoşul: Git 2.38 ya da sonrası
# Değişen durum: bu klasör (origin.git bare deposu, a ve b klonları) ve bu kabuğun Git ayar değişkenleri
# Veri kaybı riski: yok
# Doğrulama: grafikteki kimlikler aşağıdakilerle aynı olmalı
cd "$(mktemp -d)"
: > bos.gitconfig                      # kendi Git ayarların deneye karışmasın
export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
olarak() {  # olarak <kişi> <tarih> <git komutu…>: yazılan commit'ler her makinede aynı kimliği alsın
  k=$1 t=$2; shift 2
  GIT_AUTHOR_NAME="$k" GIT_AUTHOR_EMAIL="$k@example.test" GIT_AUTHOR_DATE="$t" \
  GIT_COMMITTER_NAME="$k" GIT_COMMITTER_EMAIL="$k@example.test" GIT_COMMITTER_DATE="$t" git "$@"
}
kaydet() { olarak "$1" "$2" commit -q -m "$3"; }
atasi_mi() {  # atasi_mi <commit> <uç>: commit, ucun atası mı?
  git merge-base --is-ancestor "$1" "$2"; rc=$?
  case $rc in 0) echo "evet (0)";; 1) echo "hayır (1)";; *) echo "karar alınamadı ($rc)";; esac
}
yaz() { f=$1; shift; mkdir -p "$(dirname "$f")"; printf '%s\n' "$@" > "$f"; git add "$f"; }
git init -q --bare -b main --object-format=sha1 origin.git
git clone -q origin.git b 2>/dev/null && cd b
yaz import/xml.ts 'export const parseOptions = {};'
kaydet gelistirici-b 2026-10-12T10:00:00+03:00 "içe aktarma: XML uç noktası"
yaz import/xml.ts 'export const parseOptions = { noent: true };'
kaydet gelistirici-b 2026-10-15T14:20:00+03:00 "içe aktarma: müşteri varlıkları için noent"
yaz VERSION '1.4.0-rc.1' && kaydet gelistirici-b 2026-10-19T09:00:00+03:00 "sürüm: 1.4.0 adayı"
git push -q origin main && cd ..
git clone -q origin.git a && cd a && git switch -q -c feature/fatura-pdf      # 19 Ekim
yaz fatura/pdf.ts 'export const template = "fatura-v1";'
kaydet gelistirici-a 2026-10-19T16:45:00+03:00 "fatura: PDF şablonu"
cd ../b && yaz import/xml.ts 'export const parseOptions = {};' 'export const rejectDoctype = true;'
kaydet gelistirici-b 2026-10-20T11:30:00+03:00 "içe aktarma: DOCTYPE taşıyan belgeyi reddet"
git push -q origin main && cd ../a                                            # 20 Ekim: yama
git switch -q main && git pull -q && git push -q -u origin feature/fatura-pdf # 21 Ekim sabahı
cd ../b && yaz VERSION '1.4.0-rc.2' && kaydet gelistirici-b 2026-10-21T09:15:00+03:00 "sürüm: 1.4.0 adayı 2"
git push -q origin main && cd ../a
yaz docs/fatura.md '# Fatura' && kaydet gelistirici-a 2026-10-21T10:05:00+03:00 "belge: fatura notu"
git fetch -q && git log --oneline --graph --all --decorate
```

```text
* eacea0f (HEAD -> main) belge: fatura notu
| * 120d7b5 (origin/main, origin/HEAD) sürüm: 1.4.0 adayı 2
|/
* 85fdda1 içe aktarma: DOCTYPE taşıyan belgeyi reddet
| * f8db4cb (origin/feature/fatura-pdf, feature/fatura-pdf) fatura: PDF şablonu
|/
* 31ad836 sürüm: 1.4.0 adayı
* 8a819d8 içe aktarma: müşteri varlıkları için noent
* 825fed9 içe aktarma: XML uç noktası
```

Yalnız bu iki uca bakarak birleştirmeyi dene. `main`'deki `VERSION` dosyası `1.4.0-rc.1`, `origin/main`'deki `1.4.0-rc.2` diyor; hangisi kalmalı? `docs/fatura.md` birinde var, öbüründe yok; eklenmeli mi, silinmeli mi? İki uç bunu söyleyemez. Güvenlik ekibi sürümü ilerletmiş de olabilir, sen bilerek geri almış da. Cevap, iki ucun ayrıldığı noktada duruyor:

```bash
# Nerede: a klonu, main · Önkoşul: kurulum · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: ilk satır iki ucun ortak atası; iki diff, her ucun o atadan beri değiştirdiği dosya
git merge-base main origin/main
git diff --stat 85fdda1 main
git diff --stat 85fdda1 origin/main
```

```text
85fdda1d575828f6e293fbbea1f2de3fbb269f37
 docs/fatura.md | 1 +
 1 file changed, 1 insertion(+)
 VERSION | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Kılavuz `git merge-base`'i iki commit arasında, üç yollu bir birleştirmede kullanılacak en iyi ortak atayı bulan komut diye tanımlar. Bu ortak ata **birleştirme tabanıdır (merge base)**; burada yamanın kendisi, `85fdda1`. Tabandaki `VERSION` `1.4.0-rc.1` diyor: sen dokunmadın, onlar değiştirdi, sonuca `rc.2` girer. `docs/fatura.md` tabanda yok: onlar silmedi, sen ekledin, sonuca o da girer.

**Üç yollu birleştirme (three-way merge)** adını bu üç anlık görüntüden, iki uçtan ve tabandan alır. Karşılaştırılan şey iki uç değil, her ucun tabandan bu yana yaptığı değişikliktir. Bir tarafın değiştirip öbürünün dokunmadığı yer sonuca olduğu gibi girer. İki taraf aynı yeri farklı biçimde değiştirdiyse taban da karar veremez; Git birini seçmez, kararı sana bırakır. Bu duruma **birleştirme çatışması (merge conflict)** denir. Buradaki iki değişiklik ayrı dosyalarda, çatışma yok.

İki ucu bir araya getirmenin iki yolu var. Birincisi bir **birleştirme commit'i (merge commit)**: ebeveynleri iki dalın uçları olan yeni bir commit. Var olan commit'lere dokunulmaz, hepsi kimliğini korur. İkincisi **rebase**, bir dizi commit'i başka bir başlangıç noktasının üstüne taşımak. Taşınan commit'lerin kimliği değiştiği için seçimi tek bir soru belirler: o kimliklere kim dayanıyor?

- *Hiç göndermediğin commit:* Yalnız sende duruyor, rebase serbest. Gönderimi reddedilen `eacea0f` böyle.
- *Gönderdiğin, ama kimsenin üzerine iş kurmadığı kendi dalın:* Rebase edebilirsin. Bedeli, uzak dalı zorla taşımak ve eski kimliğe bağlı kalan inceleme ve yapı kayıtlarıdır.
- *Başkasının üzerine iş kurduğu dal:* Yeniden yazılmaz, birleştirme commit'iyle güncellenir. Bundan emin değilsen dalı bu durumda say.

Pro Git'in rebase kuralı da iki koşulu birlikte arar: commit deponun dışında var olacak ve başkaları üzerine iş kurmuş olabilecek.

## Rebase: aynı değişiklik, yeni commit

```bash
# Nerede: a klonu, main · Önkoşul: main'de commit edilmemiş değişiklik yok
# Değişen durum: main ref'i, hazırlık alanı ve çalışma ağacı · Veri kaybı riski: yok; eski commit artık
# hiçbir dalda değil ama klonda duruyor · Doğrulama: grafikte tek çizgi ve yeni bir kimlik
olarak gelistirici-a 2026-10-21T10:30:00+03:00 rebase -q origin/main
git log --oneline --graph --decorate -3
```

```text
* 66098e2 (HEAD -> main) belge: fatura notu
* 120d7b5 (origin/main, origin/HEAD) sürüm: 1.4.0 adayı 2
* 85fdda1 içe aktarma: DOCTYPE taşıyan belgeyi reddet
```

Grafik artık tek çizgi ve belge commit'i `120d7b5`'in üstünde. Ama oradaki commit `eacea0f` değil; mesajı aynı, kimliği `66098e2` olan yeni bir commit. Kılavuza göre rebase önce dalda olup hedefte olmayan commit'leri listeler; hedefte aynı farkı getiren bir commit varsa onun eşini atlar. Sonra hedefe geçer, kalanları sırayla yeniden uygular ve dalı en son yazılan commit'e taşır. Her yeniden uygulama küçük bir üç yollu birleştirmedir: taban, commit'in eski ebeveyni; iki uç, o ana kadar kurulan yeni çizgi ile commit'in kendisi. Böylece yalnız o commit'in getirdiği fark taşınır; rebase bu yüzden her commit'te ayrı ayrı çatışabilir. Yazılan her commit de yenidir:

```bash
# Nerede: a klonu, main · Önkoşul: rebase · Değişen durum: uzak depodaki main ve origin/main
# Veri kaybı riski: yok (gönderim bir ileri sarma) · Doğrulama: tree, parent ve committer satırları farklı,
# iki patch-id aynı; son satırda uzak main 120d7b5'ten 66098e2'ye ilerler
git cat-file -p eacea0f | head -4
git cat-file -p HEAD | head -4
git show eacea0f | git patch-id
git show HEAD | git patch-id
echo "eacea0f'i içeren dal sayısı: $(git branch -a --contains eacea0f | wc -l)"
git push 2>&1
```

```text
tree 6227413e26d10d2320423e2fa0fd3212488fb708
parent 85fdda1d575828f6e293fbbea1f2de3fbb269f37
author gelistirici-a <gelistirici-a@example.test> 1792566300 +0300
committer gelistirici-a <gelistirici-a@example.test> 1792566300 +0300
tree 9cb252b3b54c54f4837214a0a3f0a7f79d7112e5
parent 120d7b5e15ba0cba3df3d4a96ee998cff81a34ce
author gelistirici-a <gelistirici-a@example.test> 1792566300 +0300
committer gelistirici-a <gelistirici-a@example.test> 1792567800 +0300
3ad660dc0ae8b6050a78fa3913bdea5997181726 eacea0f57b10df193187520b339919f1c0818b03
3ad660dc0ae8b6050a78fa3913bdea5997181726 66098e202e28612ef9749ba76cb8422f0e121d25
eacea0f'i içeren dal sayısı: 0
To …/origin.git
   120d7b5..66098e2  main -> main
```

Commit kimliği, `cat-file`'ın gösterdiği metinden hesaplanır; tek bir harf değişse başka bir kimlik çıkar. Burada metnin üç satırı birden değişti. `parent` artık `120d7b5`. `tree` da değişti, çünkü yeni anlık görüntü eski değişikliği yeni tabanın üstünde taşıyor ve o tabanda `VERSION` dosyası `1.4.0-rc.2` diyor. `committer` satırındaki zaman rebase anı, 10.30; `author` satırı 10.05'teki hâliyle kaldı. Rebase yazarı korur, commit'i yapanı yeniler.

`git patch-id`'nin iki satırı ise aynı. Komut bir commit'in getirdiği farkın, satır numaraları ve boşluklar dışarıda bırakılarak hesaplanan özetini verir; rebase'in "bunun eşi hedefte var" demesi de bu karşılaştırmaya dayanır. Değişiklik aynı, commit başka. Boşluklar atıldığı için bu eşitliğe Python ya da YAML gibi girintinin anlam taşıdığı dosyalarda güvenme: yalnız girintisi farklı iki değişiklik de aynı özeti alır.

`eacea0f` hiçbir dalda kalmadı ama yok da olmadı: `a`'nın nesne veritabanında, yani klonun commit'leri ve dosya içeriklerini tuttuğu yerde duruyor. Gönderim bu kez kabul edildi, çünkü yeni commit uzak dalın gösterdiği `120d7b5`'in torunu ve uzak `main` yalnızca ileri sarıldı.

Gündelik işte aynı adım `git pull --rebase` ile yapılır: önce getirir, sonra yukarı akışta olmayan yerel commit'lerini yukarı akış dalının üstüne yeniden yazar. `pull.rebase` ayarı bunu varsayılan kılar. Yalnız sende duran birkaç commit için güvenlidir; dalına `main`'i birleştirdiysen değildir ve nedenini fatura dalında göreceğiz.

## Üç birleştirme yöntemi, tek ağaç

Fatura geliştiricisi dalına bir commit daha ekliyor: KDV satırı. Dalın üzerinde bir **PR (pull request)** açık; PR, bir daldaki değişikliklerin başka bir dala birleştirilmesini önerir, inceleme ve otomatik kontroller onun üzerinde yürür. GitHub sonundaki birleştirme düğmesinde üç yöntem sunar. "Create a merge commit" dalın bütün commit'lerini `--no-ff` ile, yani ileri sarma mümkün olsa bile bir birleştirme commit'iyle tabana ekler. "Squash and merge" PR'ın bütün commit'lerini tabanda tek bir commit'e indirir. "Rebase and merge" her commit'i tek tek tabanın üstüne ekler. Son ikisinde birleştirme commit'i oluşmaz, `main` tek çizgi kalır. Üçünün yerel karşılığını aynı başlangıçtan, `main`'in ucunda açılan üç deneme dalında üretelim. Dal bir işaretçi olduğu için bunlar kopya değil, üç ayrı son için üç yer imi.

```bash
# Nerede: a klonu · Önkoşul: önceki adımlar · Değişen durum: fatura dalında yeni bir commit (uzak depoya da
# gönderilir); yalnızca a'da üç deneme dalı ve dört yeni commit · Veri kaybı riski: yok
# Doğrulama: üç sonun ağacı aynı; fatura dalının ucu yalnızca birinde ata
git switch -q feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "toplam";'
kaydet gelistirici-a 2026-10-21T10:40:00+03:00 "fatura: KDV satırı" && git push -q
git switch -q -c son/merge origin/main          # GitHub: Create a merge commit
olarak gelistirici-a 2026-10-21T11:00:00+03:00 merge -q --no-ff --no-edit feature/fatura-pdf
git switch -q -c son/squash origin/main         # GitHub: Squash and merge
git merge -q --squash feature/fatura-pdf
kaydet gelistirici-a 2026-10-21T11:00:00+03:00 "fatura: PDF şablonu ve KDV satırı"
git switch -q -c son/rebase feature/fatura-pdf  # GitHub: Rebase and merge
olarak gelistirici-a 2026-10-21T11:00:00+03:00 rebase -q origin/main
for son in son/merge son/squash son/rebase; do
  echo "$son: ağaç $(git rev-parse --short "$son^{tree}") · fatura dalının ucu ata: $(atasi_mi feature/fatura-pdf "$son")"
done
git log --oneline --graph son/merge -4
git log --oneline son/squash -2
git log --oneline son/rebase -3
```

```text
Automatic merge went well; stopped before committing as requested
Squash commit -- not updating HEAD
son/merge: ağaç 90c95de · fatura dalının ucu ata: evet (0)
son/squash: ağaç 90c95de · fatura dalının ucu ata: hayır (1)
son/rebase: ağaç 90c95de · fatura dalının ucu ata: hayır (1)
*   08bfade Merge branch 'feature/fatura-pdf' into son/merge
|\
| * ad2634c fatura: KDV satırı
| * f8db4cb fatura: PDF şablonu
* | 66098e2 belge: fatura notu
4f3df21 fatura: PDF şablonu ve KDV satırı
66098e2 belge: fatura notu
b1ba17d fatura: KDV satırı
9f65d7a fatura: PDF şablonu
66098e2 belge: fatura notu
```

![Üç panel, aynı başlangıç: taban 31ad836; ondan main 66098e2 (arada 2 commit) ve fatura dalının f8db4cb ile ad2634c commit'leri ayrılıyor. Oklar ebeveyni gösterir, vurgulu kutu yöntemin yazdığı commit. 1, birleştirme commit'i: 08bfade hem 66098e2'yi hem ad2634c'yi gösteriyor; dal ucu ata: evet (0), commit'ler kendi kimlikleriyle geçmişte. 2, squash: 4f3df21 yalnız 66098e2'yi gösteriyor; dal ucu ata: hayır (1), iki commit'in değişikliği tek commit'te. 3, rebase: 9f65d7a ve b1ba17d 66098e2'nin üstünde; dal ucu ata: hayır (1), aynı değişiklik yeni kimlikle. Üçünün de ağacı 90c95de: bu deneyde dosyalar aynı, geçmiş farklı.](assets/uc-son-tek-agac.svg "Şekil 1 — Bu deneyde üç birleştirme yöntemi aynı ağacı üç ayrı geçmişle üretiyor")

Üç sonun ağacı da `90c95de`: bu deneyde üç yöntem bayt bayt aynı dosyaları üretti. Fark geçmişte ve Şekil 1 onu gösteriyor. Birleştirme commit'i `08bfade`, fatura dalının commit'lerine kendi kimlikleriyle ebeveyn bağı kurdu; dalın ucu `ad2634c` sonun atası oldu. Squash commit'i `4f3df21` tek ebeveynli; iki commit'in bütün değişikliğini taşıyor ama ikisine de bağı yok. Kılavuza göre `--squash` çalışma ağacını ve hazırlık alanını gerçek bir birleştirme olmuş gibi hazırlar, ama commit yapmaz, HEAD'i taşımaz ve birleştirme bilgisini kaydetmez; çıktıdaki "Squash commit -- not updating HEAD" satırı bunu söylüyor, commit'i biz yaptık. Rebase sonu iki yeni commit yazdı: `9f65d7a` ve `b1ba17d` fatura commit'leriyle aynı değişikliği taşıyor, kimlikleri farklı.

Fatura dalı `main`'in şimdiki ucundan değil, üç commit gerideki `31ad836`'dan açılmıştı; yerel rebase commit'leri bu yüzden yeniden yazdı. Dal zaten `main`'in ucunda dursaydı `git rebase` onlara dokunmazdı. GitHub'ın "Rebase and merge" düğmesi o durumda bile commit'i yapan bilgisini günceller ve her zaman yeni kimlikler üretir.

Ağaçların aynı çıkması ise genel bir kural değil. Fatura geliştiricisi yamayı bir ara dalına tek başına almış (`cherry-pick`, bir commit'in farkını başka bir dala uygular), sonra vazgeçip geri almış olsun (`revert`, bir commit'in farkını tersine çeviren yeni bir commit yazar):

```bash
# Nerede: a klonu · Önkoşul: önceki adımlar · Değişen durum: yalnızca a'da üç deneme dalı · Veri kaybı riski: yok
# Doğrulama: ata sorgusu ikisinde de evet; yama yalnızca geri/merge'teki dosyada
git switch -q -c dene/geri feature/fatura-pdf
olarak gelistirici-a 2026-10-21T11:02:00+03:00 cherry-pick 85fdda1 > /dev/null
olarak gelistirici-a 2026-10-21T11:03:00+03:00 revert --no-edit HEAD > /dev/null
git switch -q -c geri/merge origin/main
olarak gelistirici-a 2026-10-21T11:05:00+03:00 merge -q --no-ff --no-edit dene/geri
git switch -q -c geri/rebase dene/geri
olarak gelistirici-a 2026-10-21T11:05:00+03:00 rebase origin/main 2>&1 | grep warning
for son in geri/merge geri/rebase; do
  echo "$son · yama ata: $(atasi_mi 85fdda1 "$son")"; git show "$son:import/xml.ts"
done
```

```text
warning: skipped previously applied commit 7363428
geri/merge · yama ata: evet (0)
export const parseOptions = {};
export const rejectDoctype = true;
geri/rebase · yama ata: evet (0)
export const parseOptions = { noent: true };
```

İki yöntem de çatışma bildirmedi, ama rebase'in sonunda XXE açığı geri geldi. Tek iz, atlanan commit'in uyarı satırı; `-q` ile çalıştırsaydık o da görünmezdi. Birleştirme commit'i, dalın tabandan beri yaptığı net değişikliğe bir kez bakar. Yamayı alıp geri veren dalın bu dosyadaki net değişikliği sıfırdır, `main`'in yaması kalır. Rebase adım adım yürür: yamayı getiren commit'in eşi `main`'de olduğu için onu atlar, yamayı geri alan commit'i ise `main`'in yamalı dosyasına uygular. Squash, birleştirme commit'iyle aynı hesabı yaptığı için onunla aynı ağacı verir. Rebase ise dalın commit'leri hedefteki değişikliklerle örtüşüyorsa başka bir ağaca varabilir. Bunu yerel `git rebase` ile gördük; GitHub'ın düğmesinde denemedik.

Geçmişteki fark üç pratik sonuç doğuruyor. Birincisi, "bu dal birleşti mi?" sorusuna ata sorgusu yalnızca birleştirme commit'inde evet der. Rebase ile giren commit'leri `git cherry` içeriklerinden tanıyabilir; `git cherry son/rebase feature/fatura-pdf` ikisini de `-` ile, yani "eşi zaten var" diye işaretliyor. Squash'ta iki commit'in farkı tek commit'te toplandığı için onları o da tanımıyor. Dalın birleştirildiğini ve kararı kimin verdiğini PR kaydı söyler.

İkincisi, bir kimliğe bağlanmış kanıt yönteme göre anlam değiştirir. Dalı denemek için ucundan yapılmış bir imajın `org.opencontainers.image.revision` ek açıklaması `ad2634c` diyorsa, squash'tan sonra "bu commit `main`'in atası mı?" sorusu, içerik `main`'de olduğu hâlde hayır alır. Yama kendi dalından squash ile girseydi aynı tuzak sürüm kapısında kurulurdu: kapıya o dalın ucunu verdiğinde yamalı imaja "yama yok" derdi. Kapıya yamanın `main`'de aldığı kimlik verilir.

Üçüncüsü, her yöntem farklı bilgi kaybeder. GitHub'ın belgesine göre squash'ta değişikliklerin ilk ne zaman yapıldığı ve squash edilen commit'leri kimin yazdığı bilgisi kaybolur. "Rebase and merge" ile eklenen commit'ler ise, commit'i yazanın anahtarına bağlayan commit imzası doğrulanmadan eklenir; GitHub onları yeniden yazar ama yazanın imza anahtarına sahip değildir. Yöntemi seçerken en kullanışlı ölçüt dalın sonrası: birleştikten sonra yaşayacaksa birleştirme commit'i, kapanacaksa squash ya da rebase de olur. Nedeni, fatura dalı birleştikten sonra ortaya çıkıyor.

## Paylaşılmış dalı güncellemek

Geliştiricinin ikinci işi yamayı fatura dalına taşımaktı. Yama `main`'de var, dalda yok; dalın ucundan yapılan imajlar ve geliştiricinin kendi klonunda koştuğu testler yamasız kod üzerinde. Dal sabahtan beri uzak depoda ve ekipten biri onu incelemek için klonuna çekip üstüne bir test yazmaya başladı. Yani üçüncü durumdayız: başkasının üzerine iş kurduğu bir dal.

GitHub bu güncellemeyi PR sayfasında iki biçimde sunar: "Update branch" taban dalı PR'ın dalına birleştirir, "Update with rebase" değişiklikleri tabanın son hâlinin üstüne rebase eder. Düğme, PR'ın dalının bulunduğu depoda yazma yetkisi ister ve çatışma varken kullanılamaz; dal korumalıysa da kullanılamayabilir. GitHub CLI'da aynı iş `gh pr update-branch` ile yapılır, varsayılan olarak birleştirme commit'iyle, `--rebase` verilirse rebase ederek. Rebase'li güncellemenin sonucu `son/rebase` dalında hazır duruyor; önce onu fatura dalının adına göndermeyi deneyelim:

```bash
# Nerede: a klonu · Önkoşul: önceki adımlar · Değişen durum: fatura dalında bir birleştirme commit'i;
# uzak depodaki fatura dalı ve origin/feature/fatura-pdf · Veri kaybı riski: yok (reddedilen gönderim
# hiçbir şeyi değiştirmez) · Doğrulama: ilk gönderim reddedilir; yeni commit'in iki ebeveyni var, yama dalda
git push origin son/rebase:feature/fatura-pdf 2>&1 | sed -n '1,2p'; echo "push çıkış: ${PIPESTATUS[0]}"
git switch -q feature/fatura-pdf && git merge-base HEAD origin/main
olarak gelistirici-a 2026-10-21T11:10:00+03:00 merge --no-edit origin/main
git log -1 --format='%h ebeveynler: %p'
echo "yama ata: $(atasi_mi 85fdda1 HEAD)"
git push 2>&1
```

```text
To …/origin.git
 ! [rejected]        son/rebase -> feature/fatura-pdf (non-fast-forward)
push çıkış: 1
31ad8365c94a74ada11e6bdc544e0b5ecb06d091
Merge made by the 'ort' strategy.
 VERSION        | 2 +-
 docs/fatura.md | 1 +
 import/xml.ts  | 3 ++-
 3 files changed, 4 insertions(+), 2 deletions(-)
 create mode 100644 docs/fatura.md
3bfd1a1 ebeveynler: ad2634c 66098e2
yama ata: evet (0)
To …/origin.git
   ad2634c..3bfd1a1  feature/fatura-pdf -> feature/fatura-pdf
```

Rebase edilmiş dal eski dalın torunu değil, ondan ayrılan yeni bir çizgi. Uzak depodaki `ad2634c` yeni ucun atası olmadığı için gönderim bir ileri sarma değil ve reddediliyor. Reddi aşmanın yolu bir **zorla push (force push)**, yani uzak dalı ileri sarma olmadan taşıyan bir gönderim. Ama ret sorunun yalnızca görünen kısmı. Git'in kılavuzu, başkalarının üzerine iş kurduğu bir dalı yeniden yazmayı açıkça kötü bir fikir sayar: o dalın aşağısındaki herkes kendi geçmişini elle düzeltmek zorunda kalır. Pro Git nasıl olduğunu anlatır: test yazan arkadaşının işi eski commit'lerin üstünde durur; yeniden yazılmış dalı çektiğinde aynı yazarı, tarihi ve mesajı taşıyan ikişer commit görür ve eskilerini geri gönderebilir. Kimlikler başka kayıtlarda da durur: dal uçlarına bağlanmış yapılar, test sonuçları, inceleme yorumları. Kayıtlar eski commit'i göstermeye devam eder, o commit ise artık dalda değildir. Fatura dalı bu yüzden birleştirme commit'iyle güncelleniyor.

Birleştirme commit'i `3bfd1a1`'in iki ebeveyni var: dalın önceki ucu `ad2634c` ve `main`'in ucu `66098e2`. Taban `31ad836`'ydı ve o günden beri fatura dalı yalnızca `fatura/` altına, `main` başka dosyalara dokunduğu için çatışma çıkmadı. Dal yamayı kendiliğinden almadı; onu bir birleştirme commit'i getirdi ve ata sorgusu artık evet diyor.

Bu evet, düz bir `git pull --rebase` ile kaybolabilir. Diyelim ki `main`'i dalına birleştirdin, ama göndermeden önce arkadaşın dala yeni bir commit itti. Gönderimin reddedilir, sen de `git pull --rebase` yazarsın. Yukarı akışta olmayan commit'lerinin içinde artık `main`'den gelenler de var; rebase birleştirme commit'ini atar ve yamayı dalın üstüne yeni bir kimlikle yazar. Ayrı bir yerel denemede dosya yamalı kaldı, ama `--is-ancestor 85fdda1 HEAD` 0'dan 1'e döndü. `git pull --rebase=merges` ya da `pull.rebase` ayarının `merges` değeri yerel birleştirme commit'ini korur; aynı denemede sorgu 0 kaldı.

Ata bağının yerinde durması da yamanın dosyada olduğunu göstermez. İçe aktarma ekibinden bir geliştiricinin dalı 19 Ekim'de `main`'den açılmış ve aynı satıra `noblanks: true` eklemiş. Çatışma yüzünden sayfadaki düğme kapalı; geliştirici dalını kendi klonunda `origin/main` ile birleştiriyor ve Git `import/xml.ts`'te şu bölümü gösteriyor:

```text
<<<<<<< HEAD
export const parseOptions = { noent: true, noblanks: true };
=======
export const parseOptions = {};
export const rejectDoctype = true;
>>>>>>> origin/main
```

"Son değişiklik benimki" diyerek kendi tarafını seçiyor (`git checkout --ours import/xml.ts`), birleştirmeyi tamamlıyor ve kanıt olarak `git merge-base --is-ancestor 85fdda1 HEAD`'in 0 döndüğünü yazıyor. Yama bu dalda mı?

Geçmişte evet, dosyada hayır. Birleştirme commit'inin ikinci ebeveyni `origin/main`'in ucu ve `85fdda1` onun atası; `--is-ancestor` doğruyu söylüyor. Ama birleştirmenin anlık görüntüsünde `noent: true` geri geldi ve `rejectDoctype` satırı yok: `git grep -n -e noent -e rejectDoctype HEAD -- import/xml.ts` yalnızca ilk satırı buluyor.

Onu yanıltan, Git'in varsayılan çatışma biçimi. İki tarafı gösterir, tabanı göstermez; bu yüzden "hangisi daha yeni?" doğru soru gibi görünür. `merge.conflictStyle` ayarı `zdiff3` olduğunda aynı bölüme tabanın satırı da eklenir: `||||||| 31ad836` altında `{ noent: true }`. O zaman iki değişiklik ayrı ayrı okunur: `main` `noent`'i kaldırıp `rejectDoctype`'ı ekledi, dal yalnızca `noblanks`'ı ekledi. Doğru çözüm ikisini birden taşır: `{ noblanks: true }` ve `rejectDoctype = true`. `origin/main` tarafını olduğu gibi seçmek de yanlış olurdu; yama gelir, dalın kendi değişikliği sessizce düşerdi.

Çözümün kanıtı ata sorgusu değil, birleşmiş sonuca karşı koşan testtir. Güvenli varsayılanlar yazısındaki kanarya testi `DOCTYPE` taşıyan belgenin 400 almasını bekliyor; geliştiricinin çözümüyle kurulan yapıda başarısız olur. Aynı çatışma rebase sırasında çıksaydı yönler ters dönerdi: commit'lerin `main`'in üstüne uygulandığı için orada `--ours` `main`'in hâli, `--theirs` senin commit'indir.

## Squash'tan sonra yaşayan dal

Ekip PR'ı saat 14.00'te squash ile birleştirdi. Geliştirici aynı dalda çalışmaya devam etti, KDV satırını oran bazına çevirdi, gönderdi ve aynı daldan yeni bir PR açtı. GitHub'ın squash'ını burada yerelde `merge --squash` ile canlandırıyoruz:

```bash
# Nerede: a klonu · Önkoşul: önceki adımlar · Değişen durum: main'de bir squash commit'i ve fatura dalında
# yeni bir commit; ikisi de uzak depoya gönderilir · Veri kaybı riski: yok
# Doğrulama: main'de dalın commit'lerinden hiçbiri yok, yalnızca tek yeni commit
git switch -q main && git merge -q --squash feature/fatura-pdf
kaydet gelistirici-a 2026-10-21T14:00:00+03:00 "fatura: PDF şablonu ve KDV satırı" && git push -q
git switch -q feature/fatura-pdf
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "oran-bazinda";'
kaydet gelistirici-a 2026-10-21T14:30:00+03:00 "fatura: KDV'yi oran bazında göster" && git push -q
git log --oneline --graph --decorate -2 main
```

```text
Squash commit -- not updating HEAD
* ac8d84d (origin/main, origin/HEAD, main) fatura: PDF şablonu ve KDV satırı
* 66098e2 belge: fatura notu
```

Saat 15.00'te depoyu yöneten kişi, tek satırlık bir değişiklik beklerken yeni PR'da dört commit ve bir çatışma görüyor. Yeni açtığı bir klonda, hiçbir dalı ve dosyayı değiştirmeyen üç komut çalıştırıyor:

```bash
# Nerede: yöneticinin yeni klonu y · Önkoşul: uzak depoya okuma erişimi · Değişen durum: yalnızca y;
# merge-tree nesne veritabanına bir ağaç yazar, ref'lere ve çalışma ağacına dokunmaz · Veri kaybı riski: yok
# Doğrulama: merge-tree çıkışı (0 temiz, 1 çatışma, başka bir değer: birleştirme yapılamadı)
cd .. && git clone -q origin.git y && cd y
git merge-base origin/main origin/feature/fatura-pdf
git log --oneline origin/main..origin/feature/fatura-pdf
git merge-tree --write-tree --name-only origin/main origin/feature/fatura-pdf; echo "merge-tree çıkış: $?"
```

```text
66098e202e28612ef9749ba76cb8422f0e121d25
ec788df fatura: KDV'yi oran bazında göster
3bfd1a1 Merge remote-tracking branch 'origin/main' into feature/fatura-pdf
ad2634c fatura: KDV satırı
f8db4cb fatura: PDF şablonu
56bd93187783b100c9963869a553886fd8564bdf
fatura/pdf.ts

Auto-merging fatura/pdf.ts
CONFLICT (add/add): Merge conflict in fatura/pdf.ts
merge-tree çıkış: 1
```

Birleştirme tabanı `66098e2`, yani squash'tan önceki `main`. Dalın dört commit'i `main`'den ulaşılamıyor; üçünün içeriği zaten `ac8d84d`'de. `git merge-tree --write-tree` bir birleştirmeyi çalışma ağacına ve hazırlık alanına dokunmadan yapar, commit üretmez. Çıktısının ilk satırı, çatışma işaretleriyle yazılmış sonuç ağacının kimliği; ardından çatışan dosyalar ve Git'in iletisi geliyor. Kılavuza göre çıkış 0 temiz, 1 çatışmalı bir birleştirmedir; başka bir değer birleştirmenin hiç yapılamadığını söyler. Hata yolunu incelediğimiz yazının diliyle o üçüncü cevap "karar alınamadı"dır; denetim onu "temiz" saymaz.

![İki panel; oklar ebeveyni gösterir. Panel 1, y klonunda squash'tan sonra: 31ad836'dan üstte fatura dalı f8db4cb, ad2634c, 3bfd1a1 ve devam commit'i ec788df; altta main, birleştirme tabanı 66098e2 ve squash commit'i ac8d84d. 3bfd1a1'in ikinci ebeveyni 66098e2. fatura/pdf.ts tabanda yok; main kdv toplam, dal kdv oran-bazinda ekledi: add/add çatışması, merge-tree çıkışı 1. PR birleştirme commit'iyle girseydi taban 3bfd1a1 olurdu: tek commit, çıkış 0. Panel 2, düzeltme: git rebase --onto origin/main 3bfd1a1 yalnız 3bfd1a1'den sonraki commit'i ac8d84d'nin üstüne taşıdı; yeni commit b2dff87, dalı feature/fatura-kdv-oran. Eski dal ec788df'de, kapanacak.](assets/squash-sonrasi-taban.svg "Şekil 2 — Squash'tan sonra birleştirme tabanı geride kalır")

Çatışmanın nedeni Şekil 2'de. Squash, dalın commit'lerinin `main`'e girdiğini kaydetmedi; Git'in gözünde iki ucun ortak atası hâlâ `66098e2` ve o commit'te `fatura/pdf.ts` yok. Git ilk bölümdeki soruyu yine tabana soruyor ve bu kez taban, iki tarafın da dosyayı eklediğini söylüyor: `main` squash commit'iyle `kdv = "toplam"` satırını, dal ise `kdv = "oran-bazinda"` satırını taşıyor. Aynı alanda iki farklı ekleme, `add/add` çatışması. "toplam"ın aslında dalın eski hâli olduğu hiçbir yerde yazmıyor.

Aynı PR birleştirme commit'iyle girseydi yazacaktı. Bunu `y`'de bir deneme dalında görebilirsin:

```bash
# Nerede: y klonu · Önkoşul: önceki blok · Değişen durum: yalnızca y'de bir deneme dalı · Veri kaybı riski: yok
# Doğrulama: taban 3bfd1a1, listede tek commit, merge-tree çıkışı 0
git switch -q -c dene/merge 66098e2
olarak gelistirici-a 2026-10-21T14:00:00+03:00 merge -q --no-ff --no-edit 3bfd1a1
git merge-base HEAD origin/feature/fatura-pdf
git log --oneline HEAD..origin/feature/fatura-pdf
git merge-tree --write-tree --name-only HEAD origin/feature/fatura-pdf; echo "merge-tree çıkış: $?"
```

```text
3bfd1a1e6e14012605c91f8de5828f806e7bdf74
ec788df fatura: KDV'yi oran bazında göster
427ec0076b2c73d2a344c1c7c06fc82a0035cb15
merge-tree çıkış: 0
```

Dosyalar aynı, tek fark ata bağı: taban dalın son birleşen ucuna ilerledi, geriye karşılaştırılacak tek bir commit kaldı.

Squash'tan sonraki çatışma her zaman çıkmaz; devam eden iş, squash'lanan satırlara ya da hemen bitişiğine dokunduğunda çıkar. Buradaki gibi dosyayı dalın kendisi eklediyse neresine dokunduğun fark etmez: tabanda dosya yoktur, iki taraf da onu baştan eklemiş görünür. Çatışma çıkmadığında belirti daha sessizdir. Yalnız yeni bir belge ekleyen bir devam commit'iyle denediğimizde `merge-tree` 0 döndü, ama eski commit'ler yine listelendi ve dalın tabana göre farkı `main`'de zaten olan `fatura/pdf.ts`'yi yeni eklenmiş gibi gösterdi. Devam eden iş squash'lanan bir değişikliği geri alıyorsa daha da sessizdir: Git dalı tabanla aynı görür, `main`'deki hâli tutar ve geri alma sonuca hiç girmez.

Çatışmayı bu PR'da çözüp aynı dalda devam etmek sorunu ertelemek olur: GitHub'ın belgesi de böyle bir dalda aynı çatışmaları her PR'da yeniden çözmen gerekebileceğini yazar ve her çözüm, `noblanks` dalındaki gibi bir değişikliği düşürme fırsatıdır. Dal uzun yaşayacaksa aynı belge iki yol önerir: PR'ları birleştirme commit'iyle almak ya da bir sonraki PR'dan önce dalı rebase etmek. İkincisi bir yeniden yazmadır, dalı başkası da kullanıyorsa seçenek değildir. Düz `git rebase origin/main` de burada işe yaramaz; squash'lanmış commit'leri de yeniden uygulamaya kalkar ve denediğimizde daha ilkinde çatıştı.

Squash kullanan bir depoda en sade düzen, dalı birleşince kapatmak ve yeni işi güncel `main`'den açılan yeni bir dalda yapmaktır. Devam commit'i eski dalda kaldıysa yalnızca o commit taşınır. `git rebase --onto <yeni taban> <eski taban>`, eski tabandan sonraki commit'leri yeni tabanın üstüne yeniden uygular. Buradaki eski taban, PR'a giren son commit `3bfd1a1`; böylece yalnız KDV satırının son değişikliği taşınır:

```bash
# Nerede: a klonu · Önkoşul: önceki adımlar · Değişen durum: yeni feature/fatura-kdv-oran dalı, uzak depoda da;
# eski dal yerinde kalır · Veri kaybı riski: yok · Doğrulama: yeni dalda squash commit'inin üstünde tek commit
cd ../a && git switch -q -c feature/fatura-kdv-oran feature/fatura-pdf
olarak gelistirici-a 2026-10-21T15:00:00+03:00 rebase -q --onto origin/main 3bfd1a1
git log --oneline --graph --decorate -2
git push -q -u origin feature/fatura-kdv-oran && git ls-remote --heads origin
```

```text
* b2dff87 (HEAD -> feature/fatura-kdv-oran) fatura: KDV'yi oran bazında göster
* ac8d84d (origin/main, origin/HEAD, main) fatura: PDF şablonu ve KDV satırı
b2dff878928b4dcd9c20cc85d7b6f581b8f25529	refs/heads/feature/fatura-kdv-oran
ec788df3e4ad18a6df8282c62110f6844e33f08d	refs/heads/feature/fatura-pdf
ac8d84dab0db3bed3d5b51f94e180ed0e0c8e356	refs/heads/main
```

Yeni dalın tek commit'i `b2dff87` ve tabanı squash commit'i; yeni PR yalnızca KDV değişikliğini gösterir. Bu da bir yeniden yazma, ama kimsenin dayandığı bir commit yerinden oynamıyor: eski dal yerinde duruyor, yeni commit yeni bir adla ilk kez gönderiliyor. GitHub'da depo ayarlarındaki "Automatically delete head branches", PR birleşince dalı uzak depodan siler. Geliştiricinin klonundaki dal da `origin/feature/fatura-pdf` kaydı da yerinde kalır, kayıt `fetch --prune`'a kadar silinmez; aynı adla yapılan bir sonraki gönderim dalı uzak depoda yeniden yaratır. Bunu ayrı bir yerel denemede, uzak dalı başka bir klondan silerek gördük.

Temiz birleşme, doğru birleşme demek değildir. **Anlamsal çatışma (semantic conflict)**, metinde çatışmadan birleşen iki değişikliğin birlikte yanlış davranmasıdır: ikisi ayrı ayrı doğru, birleşimleri yanlış. Ortak `xmlOku()` işlevi `DOCTYPE` taşıyan belgeyi kendisi reddediyor olsun. `main`'de biri bu reddi işlevden çıkarıp uç noktaya taşıyor ve işlevi çağıran tek yeri güncelliyor. Aynı günlerde fatura dalı, `xmlOku()`'yu doğrudan çağıran bir e-fatura girişi ve testini ekliyor. Küçük bir depoda denedik: iki dalın testleri de ayrı ayrı geçti, `merge-tree` 0 döndü, birleşmiş sonuçta e-fatura testi başarısız oldu, çünkü yeni girişi artık kimse korumuyor. Bunu dallardaki testler göremez; birleşmiş sonuca karşı koşan test görür.

Yama, yazıldığı gün var olmayan kodu da düzeltemez. Fatura dalı e-fatura için yeni bir XML girişini o günün kalıbıyla, `{ noent: true }` ile eklemiş olsaydı Git çatışma görmez, `--is-ancestor 85fdda1` yine 0 döner ve XXE yeni bir kapıdan geri gelirdi. Bu bir anlamsal çatışma değil; kusur dalda tek başına da var. Bu yüzden `noent: true` arayan bir kural onu birleşmeden önce, dalda da bulur.

> **Kendi organizasyonunda:** *Salt okunur denetim:* `gh repo list <organizasyon> --limit 1000 --json name,mergeCommitAllowed,squashMergeAllowed,rebaseMergeAllowed,deleteBranchOnMerge` her deponun hangi birleştirme yöntemlerine izin verdiğini ve dalların birleşince silinip silinmediğini listeler; yalnızca senin görebildiğin depoları gösterir. Aynı ayarlar depo ayarlarında, "General" sayfasının "Pull Requests" bölümündedir. *Öneri:* Kısa ömürlü dallarla çalışan depolarda izin verilen yöntemleri ekipçe seçilmiş bir ya da ikiyle sınırlamak ve "Automatically delete head branches"ı açmak. Yöntemleri değiştirmek depoda Maintain ya da Admin, otomatik silmeyi açmak Admin rolü ister; Aralık 2026 itibarıyla GitHub Docs bir plan koşulu yazmıyor. Geçmişte birleştirme commit'i arayan betikleri önceden listele. Bir yöntemi belirli bir dala bağlayan kurallar da var; depo ayarıyla çelişen bir kural birleştirmeyi engeller.

## Karar kartı

- **Varsayım:** "Merge, rebase ve squash aynı sonucu farklı görünümle verir; squash edilen dal birleşmiş sayılır ve üzerinde devam edilebilir."
- **Güven sınırı:** Yalnız senin dayandığın commit'ler ile başkasının üzerine iş kurduğu geçmiş arasındaki durum sınırı; ayrıca geçmişin kanıtı olan ata ilişkisi ile içeriğin kanıtı olan anlık görüntü arasındaki sınır.
- **Karar:** Gönderilmemiş commit'ler rebase edilir. Gönderilmiş ama kimsenin dayanmadığı kendi dalın, bedeli bilinerek yeniden yazılabilir. Başkasının dayandığı dal birleştirme commit'iyle güncellenir. Birleştirme yöntemi ekipçe seçilir ve depo ayarıyla sınırlanır; squash kullanılan depoda dal birleşince kapanır, eski dalda kalan commit `rebase --onto` ile yeni dala taşınır. Çatışma tabanı görerek (`zdiff3`) çözülür ve çözüm birleşmiş sonuca karşı testle doğrulanır.
- **Somut risk:** Kendi tarafını seçen bir çatışma çözümünün ya da yamayı alıp geri vermiş bir dalda rebase'in, `--is-ancestor` 0 derken XXE yamasını dosyadan düşürmesi; zorla push edilen bir dalın başkasının işini ve eski kimliğe bağlı kayıtları dalın dışında bırakması; squash'tan sonra yaşayan dalda aynı satırların yeniden çatışması.
- **Doğrulanabilir özellik:** Dal güncellendikten sonra `git merge-base --is-ancestor <yama> <dal>` 0 döner ve birleşmiş anlık görüntüde yamanın satırı durur (`git grep`); başkasının dayandığı dalın her güncellemesi bir ileri sarmadır; yeni bir PR'ın dalı için `git merge-tree --write-tree origin/main <dal>` 0 döner.
- **Negatif test:** Deney deposunda rebase edilmiş dalın aynı ada gönderimi "non-fast-forward" ile reddedilir; squash'tan sonra aynı satıra dokunan iş için `merge-tree` 1 ve `add/add` çatışması verir; kendi tarafını seçen çözümde `--is-ancestor` 0 dönerken `git grep` `noent: true` satırını bulur ve kanarya testi başarısız olur.
- **Üretimde sinyal:** Zorla push'lar depo etkinliğindeki "Force pushes" süzgecinden, korunan dalda reddedilen güncellemeler organizasyonun denetim kaydındaki `protected_branch.rejected_ref_update` olayından izlenir. Geliştiricinin kendi Git'inin reddettiği gönderim sunucuya hiç ulaşmaz, orada iz aranmaz. Uzun yaşayan dallar için düzenli `merge-tree` denetimi sonucunu 0, 1 ve "karar alınamadı" diye ayrı sayar.
- **Kalan risk:** Temiz birleşme anlamsal çatışmayı yakalamaz; onu ancak birleşmiş sonucu sınayan bir test bulur, o da yalnız sınadığı yolu görür. Squash ile giren commit'leri Git tek tek tanımaz; dalın birleştiğini PR kaydı söyler. "Rebase and merge" commit'leri imza doğrulaması olmadan yeniden yazar.

### Sırada ne var

`eacea0f` hiçbir dalda değil ama kaybolmadı; rebase edilmiş dalı aynı ada göndermenin yolu zorla push; squash'lanan eski dal da silinecek. Bu adımlardan biri yanlış atıldığında hangi iş geri gelir, hangi komutla?

## Kaynakça

- Git projesi. *Git 2.38.0 Release Notes* — `git merge-tree`'nin iki commit'ten birleştirme ağacı hesaplayan yeni kipi. [Bağlantı](https://github.com/git/git/blob/v2.56.0/Documentation/RelNotes/2.38.0.adoc)
- Git projesi. *git-merge-base Documentation* (son güncelleme: Git 2.43.0). Git başvuru kılavuzu. Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-merge-base)
- Chacon, S. & Straub, B. *Pro Git* (2. baskı) — 3.2 Basic Branching and Merging, 3.6 Rebasing (The Perils of Rebasing). Erişim: 23 Aralık 2026. [Bağlantı](https://git-scm.com/book/en/v2)
- Git projesi. *gitmergeconflicts Documentation* (son güncelleme: Git 2.98.0) — çatışmanın ne zaman çıktığı ve anlamsal çatışma. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/gitmergeconflicts)
- Git projesi. *gitglossary Documentation* (son güncelleme: Git 2.98.0) — merge, rebase. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/gitglossary)
- Git projesi. *git-rebase Documentation* (son güncelleme: Git 2.98.0) — `--onto`, Recovering from Upstream Rebase. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-rebase)
- Git projesi. *git-patch-id Documentation* (son güncelleme: Git 2.54.0) — `--stable`, `--verbatim`. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-patch-id)
- Git projesi. *git-pull Documentation* (son güncelleme: Git 2.98.0) — `--rebase`, `merges` değeri. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-pull)
- GitHub Docs. *About pull requests*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- GitHub Docs. *Pull request merges* — Squashing and merging a long-running branch, Rebase and merge your commits. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/reference/pull-request-merges)
- Git projesi. *git-merge Documentation* (son güncelleme: Git 2.98.0) — True Merge, `--squash`. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-merge)
- Git projesi. *git-cherry Documentation* (son güncelleme: Git 2.0.5). Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-cherry)
- GitHub Docs. *About merge methods on GitHub*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github)
- GitHub Docs. *Keeping your pull request in sync with the base branch*. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/keeping-your-pull-request-in-sync-with-the-base-branch)
- GitHub CLI. *gh pr update-branch* — kılavuz sayfası. Erişim: 23 Aralık 2026. [Bağlantı](https://cli.github.com/manual/gh_pr_update-branch)
- Git projesi. *git-push Documentation* (son güncelleme: Git 2.98.0) — Note about Fast-Forwards, Output. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-push)
- Git projesi. *git-config Documentation* (son güncelleme: Git 2.98.0) — `pull.rebase`, `merge.conflictStyle`. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-config)
- Git projesi. *git-merge-tree Documentation* (son güncelleme: Git 2.98.0) — `--write-tree`, `--name-only`, Output, Exit Status. Git başvuru kılavuzu. Erişim: 24 Aralık 2026. [Bağlantı](https://git-scm.com/docs/git-merge-tree)
- GitHub Docs. *Managing the automatic deletion of branches*. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches)
- GitHub CLI. *gh repo list* — JSON alanları (gh 2.103.0 ile denetlendi). Erişim: 23 Aralık 2026. [Bağlantı](https://cli.github.com/manual/gh_repo_list)
- GitHub Docs. *Repository roles for an organization* — Configure pull request merges. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization)
- GitHub Docs. *Using the activity view to see changes to a repository*. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/using-the-activity-view-to-see-changes-to-a-repository)
- GitHub Docs. *Audit log events for your organization* — `protected_branch.rejected_ref_update`. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/audit-log-events-for-your-organization)
