# Deney N: main günlüğünün hareketleri; -S aramasının yol vermeden bulduğu commit'ler; taze stash durumunda tarifin boş geçmesi
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1; source "$KOK/bloklar/02.sh" >/dev/null 2>&1
echo "=== N1 main günlüğü"; git reflog show main | cat
echo "=== N2 HEAD günlüğü (ilk 5)"; git reflog -5 | cat
echo "=== N3 yapacak iş yokken önerilen tarif"
git switch -q main; git fetch -q; git log --oneline origin/main..main; git stash -u; echo "stash çıkış $?"; git reset -q --keep origin/main; echo "reset çıkış $?"
echo "=== N4 -S, yol vermeden"
cd ../b; git switch -q main; git pull -q; git switch -q -c feature/ayar; yaz config/test.env 'ERISIM_ANAHTARI=ornek-deger'; kaydet gelistirici-b 2026-10-22T07:00:00+03:00 "ayar: test ortamı"
git switch -q main; olarak gelistirici-b 2026-10-22T07:05:00+03:00 merge -q --no-ff --no-edit feature/ayar; olarak gelistirici-b 2026-10-22T07:10:00+03:00 revert --no-edit -m 1 HEAD >/dev/null
git branch -q -D feature/ayar; git log --oneline -S 'ornek-deg'
echo BITTI
