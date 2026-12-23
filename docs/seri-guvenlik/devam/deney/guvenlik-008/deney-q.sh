# Deney Q: uzak dal başka klondan silinmiş, a'daki origin/ kaydı duruyor; -d ne yapar
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
git switch -q main; ( cd ../b; git push -q origin --delete feature/fatura-pdf )
echo "uzakta: $(git ls-remote --heads origin feature/fatura-pdf | wc -l) · a'daki kayıt: $(git rev-parse --short -q --verify refs/remotes/origin/feature/fatura-pdf || echo yok)"
git branch -d feature/fatura-pdf; echo "çıkış $?"
echo "--- aynı durum, önce fetch --prune"
git branch feature/fatura-pdf ec788df; git branch -q --set-upstream-to=origin/feature/fatura-pdf feature/fatura-pdf; git fetch -q --prune
echo "a'daki kayıt: $(git rev-parse --short -q --verify refs/remotes/origin/feature/fatura-pdf || echo yok)"; git branch -d feature/fatura-pdf 2>&1 | head -1
echo BITTI
