# Deney I: önerilecek tarifin sınanması; sır senaryosunda önerilen komutlar; revert sonrası uçta geriye ne kalıyor
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
LAB=$(cd ..; pwd)
rm -rf "$KOK/tmpdir/kopya-i1" "$KOK/tmpdir/kopya-i2"; for n in 1 2; do cp -r "$LAB" "$KOK/tmpdir/kopya-i$n"; done
export GIT_AUTHOR_NAME=d GIT_AUTHOR_EMAIL=d@example.test GIT_COMMITTER_NAME=d GIT_COMMITTER_EMAIL=d@example.test
echo "=== I1: önerilen tarif: switch main, fetch, log, branch yedek, stash -u, reset --keep"
cd "$KOK/tmpdir/kopya-i1/b"; git remote set-url origin ../origin.git; git switch -q main; git pull -q
yaz fatura/yuvarla.ts 'export const yuvarla = 2; // b'; kaydet gelistirici-b 2026-10-22T07:00:00+03:00 "fatura: yuvarlama"; git push -q
cd ../a; git remote set-url origin ../origin.git; git switch -q main
yaz docs/fatura.md '# Fatura' 'gönderilmemiş commit' ; kaydet gelistirici-a 2026-10-22T07:30:00+03:00 "belge: gönderilmemiş"
printf '# Fatura\ngönderilmemiş commit\nHAZIRLIK\n' > docs/fatura.md; git add docs/fatura.md; echo CALISMA >> docs/fatura.md
echo 'export const yuvarla = 0; // a, hiç eklenmedi' > fatura/yuvarla.ts
git status --short
git switch -q main && git fetch -q
echo "gönderilmemiş:"; git log --oneline origin/main..main
git branch yedek; git stash -u -q; echo "stash çıkış $?"; git reset -q --keep origin/main; echo "reset çıkış $?"
echo "uç: $(git log --oneline -1) · status: [$(git status --short)] · yedek: $(git log --oneline -1 yedek)"
echo "stash'taki dosyalar:"; git stash show --include-untracked --name-only
echo "stash'taki izlenmeyen sürüm: $(git show 'stash@{0}^3:fatura/yuvarla.ts')"
echo "stash'taki hazırlık sürümü: $(git show 'stash@{0}^2:docs/fatura.md' | tr '\n' '|')"
echo "=== I2: birleştirmeyi geri döndürdükten sonra sır"
cd "$KOK/tmpdir/kopya-i2/b"; git remote set-url origin ../origin.git; git switch -q main; git pull -q
git switch -q -c feature/ayar; yaz config/test.env 'ERISIM_ANAHTARI=ornek-deger'; git commit -q -m "ayar: test ortamı"; D=$(git rev-parse --short HEAD)
git switch -q main; git merge -q --no-ff --no-edit feature/ayar; M=$(git rev-parse --short HEAD); git revert --no-edit -m 1 HEAD >/dev/null; R=$(git rev-parse --short HEAD)
echo "main'de dosya: $(git ls-files config | wc -l)"
echo "git show <birleştirme>: $(git show $M | grep -c ornek-deger) eşleşme"
echo "git show <dalın commit'i>: $(git show $D | grep -c ornek-deger)"
echo "git show <birleştirme>:config/test.env: $(git show $M:config/test.env)"
echo "git show <geri döndürme>: $(git show $R | grep ornek-deger)"
echo "git log --all -p içinde anahtarı taşıyan commit'ler:"; git log --oneline -S ornek-deger -- config/test.env
echo "taze klonda: "; git push -q origin main; cd ..; git clone -q origin.git c; echo "$(git -C c show $D:config/test.env)"
echo BITTI
