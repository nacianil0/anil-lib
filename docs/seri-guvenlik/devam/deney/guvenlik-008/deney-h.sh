# Deney H: -d reddinin nedeni, izlenmeyen dosyanın ezilmesi, yalnız --amend'in ret nedeni, --keep ve MM
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
LAB=$(cd ..; pwd)
rm -rf "$KOK/tmpdir/kopya-h1" "$KOK/tmpdir/kopya-h2" "$KOK/tmpdir/kopya-h3" "$KOK/tmpdir/kopya-h4"
for n in 1 2 3 4; do cp -r "$LAB" "$KOK/tmpdir/kopya-h$n"; done
echo "=== H1: eski dalın ucu squash'a girmiş miydi?"
cd "$KOK/tmpdir/kopya-h1/a"; git remote set-url origin ../origin.git; git switch -q main
echo "main ağacı $(git rev-parse --short main^{tree}) · 3bfd1a1 ağacı $(git rev-parse --short 3bfd1a1^{tree}) · ec788df ağacı $(git rev-parse --short ec788df^{tree})"
echo "main..feature/fatura-pdf:"; git log --oneline main..feature/fatura-pdf
echo "içerik farkı main -> dal ucu:"; git diff main feature/fatura-pdf | tail -n +5
echo "--- uzak dal silinmiş, dal ucu ec788df"
git push -q origin --delete feature/fatura-pdf; git branch -d feature/fatura-pdf 2>&1 | head -1
echo "--- aynı squash, ama uç squash'a giren son commit (3bfd1a1), yukarı akış yok"
git branch --no-track eski-uc 3bfd1a1; git diff --quiet main eski-uc; echo "main ile içerik farkı (0=yok): $?"
git merge-base --is-ancestor eski-uc main; echo "ata mı (0=evet): $?"
git branch -d eski-uc 2>&1 | head -1
echo "=== H2: izlenmeyen dosya hedefte izlenen bir yolla çakışırsa"
cd "$KOK/tmpdir/kopya-h2/b"; git remote set-url origin ../origin.git; git switch -q main; git pull -q
yaz fatura/yuvarla.ts 'export const yuvarla = 2; // b'; kaydet gelistirici-b 2026-10-22T07:00:00+03:00 "fatura: yuvarlama"; git push -q
cd ../a; git remote set-url origin ../origin.git; git switch -q main
echo 'export const yuvarla = 0; // a, hiç eklenmedi' > fatura/yuvarla.ts
echo "status: $(git status --short)"; echo "stash: $(git stash 2>&1)"
git fetch -q
echo "--- --keep"; git reset --keep origin/main; echo "çıkış $? · uç $(git log --oneline -1) · dosya: $(cat fatura/yuvarla.ts)"
git reset -q --keep ac8d84d 2>/dev/null; echo "şimdi: $(git log --oneline -1) · $(ls fatura)"
echo 'export const yuvarla = 0; // a, hiç eklenmedi' > fatura/yuvarla.ts
echo "--- --hard"; git reset --hard origin/main; echo "çıkış $? · dosya: $(cat fatura/yuvarla.ts)"
echo "a'nın sürümü nesnelerde: $(git cat-file --batch-all-objects --batch-check='%(objectname) %(objecttype)' | awk '$2=="blob"{print $1}' | while read o; do git cat-file -p $o; done | grep -c 'hiç eklenmedi')"
echo "=== H3: yalnız --amend, uzakta kimse bir şey göndermemişken"
cd "$KOK/tmpdir/kopya-h3/a"; git remote set-url origin ../origin.git; git switch -q feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-22T09:20:00+03:00 commit -q --amend -m "fatura: KDV satırını oran bazında göster"
git push 2>&1 | sed -n '2p'
echo "=== H4: --keep ve --mixed, MM durumunda hazırlıktaki sürüm"
cd "$KOK/tmpdir/kopya-h4/a"; git switch -q main
printf '# Fatura\nHAZIRLIK\n' > docs/fatura.md; git add docs/fatura.md; printf '# Fatura\nCALISMA\n' > docs/fatura.md
echo "önce: $(git status --short)"; git reset --keep HEAD; echo "çıkış $? · sonra: $(git status --short) · dosya: $(tr '\n' '|' < docs/fatura.md) · hazırlıkta HAZIRLIK: $(git diff --cached | grep -c HAZIRLIK)"
echo BITTI
