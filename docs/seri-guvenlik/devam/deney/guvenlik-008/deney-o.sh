# Deney O: günlüğün yerelliği silinen dalda ne demek: aynı arama öbür klonda
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
echo "=== O1 silmeden önce b klonu"; ( cd ../b; git fetch -q; echo "b: origin/feature/fatura-pdf = $(git rev-parse --short origin/feature/fatura-pdf 2>&1 | head -1)" )
git switch -q main; git push -q origin --delete feature/fatura-pdf; git branch -q -D feature/fatura-pdf
echo "a'nın HEAD günlüğünde: $(git reflog | grep -c "commit: fatura: KDV'yi oran")"
cd ../b; echo "b'nin HEAD günlüğünde: $(git reflog | grep -c "commit: fatura: KDV'yi oran")"
echo "b'de nesne: $(git cat-file -t ec788df 2>&1 | head -1) · uzak izleme kaydı: $(git rev-parse --short -q --verify refs/remotes/origin/feature/fatura-pdf || echo yok)"
git fetch -q --prune; echo "fetch --prune sonrası kayıt: $(git rev-parse --short -q --verify refs/remotes/origin/feature/fatura-pdf || echo yok) · günlüğü: $(git reflog exists refs/remotes/origin/feature/fatura-pdf && echo var || echo yok) · nesne: $(git cat-file -t ec788df 2>&1 | head -1)"
git fsck --lost-found 2>/dev/null | head -3
echo BITTI
