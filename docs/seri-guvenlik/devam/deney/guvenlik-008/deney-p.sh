# Deney P: sırrı yazmadan, dosya yoluyla arama; dal silinmişken
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
cd ../b; git switch -q main; git pull -q; git switch -q -c feature/ayar; yaz config/test.env 'ERISIM_ANAHTARI=ornek-deger'; kaydet gelistirici-b 2026-10-22T07:00:00+03:00 "ayar: test ortamı"
git switch -q main; olarak gelistirici-b 2026-10-22T07:05:00+03:00 merge -q --no-ff --no-edit feature/ayar; olarak gelistirici-b 2026-10-22T07:10:00+03:00 revert --no-edit -m 1 HEAD >/dev/null
git branch -q -D feature/ayar
echo "P1 git log --oneline -- <yol>"; git log --oneline -- config/test.env
echo "P2 git log --oneline --all --full-history -- <yol>"; git log --oneline --all --full-history -- config/test.env
echo BITTI
