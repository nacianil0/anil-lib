# Deney J: taze klonda uzak izleme günlüğü boş mu; içerme denetimi o durumda ne diyor; fetch'ten önce ve sonra
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
export GIT_AUTHOR_NAME=d GIT_AUTHOR_EMAIL=d@example.test GIT_COMMITTER_NAME=d GIT_COMMITTER_EMAIL=d@example.test
cd ..; git clone -q origin.git taze; cd taze
echo "taze klonda origin/feature/fatura-kdv-oran günlüğü: [$(git reflog show origin/feature/fatura-kdv-oran 2>/dev/null | wc -l) satır]"
git switch -q feature/fatura-kdv-oran; echo "yerel dalın günlüğü: $(git reflog show feature/fatura-kdv-oran)"
sleep 1; git commit -q --amend -m "fatura: başka mesaj"
for i in 1 2 3; do git push --dry-run --force-with-lease --force-if-includes 2>&1 | grep -E "rejected|forced" ; done
echo BITTI
