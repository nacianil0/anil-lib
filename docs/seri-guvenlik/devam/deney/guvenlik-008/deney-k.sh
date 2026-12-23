# Deney K: taze klondaki yanlış ret 2.98.0'da düzeltilen hatadan mı? Denetim grupları.
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
export GIT_AUTHOR_NAME=d GIT_AUTHOR_EMAIL=d@example.test GIT_COMMITTER_NAME=d GIT_COMMITTER_EMAIL=d@example.test
D=feature/fatura-kdv-oran; cd ..; git --version
hazir() { git clone -q origin.git "$1"; cd "$1"; git switch -q $D; sleep 1; git commit -q --amend -m "fatura: başka mesaj $1"; }
dene() { git push --dry-run "$@" origin $D 2>&1 | grep -E "^ [!+]" | sed 's/feature\/fatura-kdv-oran -> feature\/fatura-kdv-oran/<dal>/'; }
echo "=== K1 taze klon, 5 deneme (uzakta b2dff87, yerel günlükte b2dff87 var)"
( hazir k1; echo "yerel günlük:"; git reflog show $D | cat; for i in 1 2 3 4 5; do dene --force-with-lease --force-if-includes; done )
echo "=== K2 aynı klon, uzak izleme günlüğüne eski tarihli bir girdi yazılınca"
( cd k1; O=$(git rev-parse refs/remotes/origin/$D); GIT_COMMITTER_DATE="2026-10-01T00:00:00+03:00" git reflog write refs/remotes/origin/$D 0000000000000000000000000000000000000000 $O "deney"; git reflog show origin/$D | cat; dene --force-with-lease --force-if-includes )
echo "=== K3 taze klon, düz kira ve açık beklenen değer"
( hazir k3; dene --force-with-lease; dene --force-with-lease=$D:b2dff87 )
echo "=== K4 taze klon, önce sıradan bir gönderim, sonra amend"
( git clone -q origin.git k4; cd k4; git switch -q $D; echo '// k4' >> fatura/pdf.ts; git commit -q -am "fatura: k4"; git push -q; echo "origin günlüğü: $(git reflog show origin/$D | wc -l) satır"; sleep 1; git commit -q --amend -m "fatura: k4 mesajı"; dene --force-with-lease --force-if-includes )
echo "=== K5 clone sonrası sıradan fetch günlük yazıyor mu (uzakta yeni şey yokken)"
( hazir k5; git fetch -q; echo "origin günlüğü: $(git reflog show origin/$D | wc -l) satır"; dene --force-with-lease --force-if-includes )
echo BITTI
