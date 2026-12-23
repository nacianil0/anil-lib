# Deney G: stash, --keep, reset --hard sonrası hazırlık içeriği, ORIG_HEAD
KOK="$1"; export TMPDIR="$KOK/tmpdir"; T="$TMPDIR"
cd "$(mktemp -d)"; : > bos.gitconfig; export GIT_CONFIG_GLOBAL="$PWD/bos.gitconfig" GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=d GIT_AUTHOR_EMAIL=d@example.test GIT_COMMITTER_NAME=d GIT_COMMITTER_EMAIL=d@example.test
git init -q -b main r && cd r
printf 'bir\n' > f.txt; printf 'x\n' > g.txt; git add .; git commit -q -m ilk
printf 'bir\niki\n' > f.txt; git commit -q -am ikinci
echo "=== G1 stash: MM durumu ve izlenmeyen dosya"
printf 'bir\niki\nHAZIRLIK\n' > f.txt; git add f.txt; printf 'bir\niki\nCALISMA\n' > f.txt; echo yeni > izlenmeyen.txt
git status --short; git stash -q; echo "stash'tan sonra:"; git status --short; ls
git stash pop -q; echo "pop'tan sonra:"; git status --short; echo "hazırlıkta HAZIRLIK var mı: $(git diff --cached | grep -c HAZIRLIK) · çalışma ağacı: $(tr '\n' '|' < f.txt)"
echo "--- pop --index ile"
printf 'bir\niki\nHAZIRLIK\n' > f.txt; git add f.txt; printf 'bir\niki\nCALISMA\n' > f.txt
git stash -q; git stash pop -q --index; git status --short; echo "hazırlıkta HAZIRLIK var mı: $(git diff --cached | grep -c HAZIRLIK)"
echo "=== G2 --keep: yerel değişiklikli dosya hedefte farklı"
git reset -q --hard; printf 'bir\niki\ntaslak\n' > f.txt
git reset --keep HEAD~1; echo "çıkış $?"; git log --oneline -1; tr '\n' '|' < f.txt; echo
echo "--- değişiklik hedefte farklı olmayan dosyadaysa"
git checkout -q f.txt; printf 'x\ntaslak\n' > g.txt; git reset --keep HEAD~1; echo "çıkış $?"; git log --oneline -1; git status --short; tr '\n' '|' < g.txt; echo
echo "=== G3 reset --hard: hazırlıktaki içerik fsck ile, yalnız çalışma ağacındaki yok"
git reset -q --hard ORIG_HEAD; git log --oneline -1
printf 'bir\niki\nHAZIRLIKTAYDI\n' > f.txt; git add f.txt; printf 'x\nYALNIZCALISMA\n' > g.txt
git reset -q --hard HEAD~1; git status --short
git fsck --lost-found 2>/dev/null; for f in .git/lost-found/other/*; do echo "$(basename $f | cut -c1-7): $(tr '\n' '|' < $f)"; done
echo "HAZIRLIKTAYDI nesnelerde: $(git cat-file --batch-all-objects --batch-check='%(objectname) %(objecttype)' | awk '$2=="blob"{print $1}' | while read o; do git cat-file -p $o; done | grep -c HAZIRLIKTAYDI) · YALNIZCALISMA: $(git cat-file --batch-all-objects --batch-check='%(objectname) %(objecttype)' | awk '$2=="blob"{print $1}' | while read o; do git cat-file -p $o; done | grep -c YALNIZCALISMA)"
echo "=== G4 ORIG_HEAD ile reset'i geri almak"
echo "ORIG_HEAD: $(git log --oneline -1 ORIG_HEAD) · HEAD: $(git log --oneline -1)"
git reset -q --keep ORIG_HEAD; echo "geri alındı: $(git log --oneline -1)"
echo "=== G5 git clean: izlenmeyen dosya"
echo tek-kopya > izlenmeyen.txt; git clean -f 2>&1; ls izlenmeyen.txt 2>/dev/null || echo "izlenmeyen dosya yok"
echo BITTI
