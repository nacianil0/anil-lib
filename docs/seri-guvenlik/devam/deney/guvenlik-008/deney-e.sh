# Deney E: D4 gerçek saatle; D5 ayrıntılı (arkadaşın commit'i kendi klonundan da düşüyor mu)
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
LAB=$(cd ..; pwd); T="$KOK/tmpdir"
D=feature/fatura-kdv-oran
simdi() { k=$1; shift; GIT_AUTHOR_NAME=$k GIT_AUTHOR_EMAIL=$k@example.test GIT_COMMITTER_NAME=$k GIT_COMMITTER_EMAIL=$k@example.test git "$@"; }
cd ../b && git fetch -q && git switch -q $D
yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});'
simdi gelistirici-b commit -q -m "fatura: KDV için test" && git push -q
TEST=$(git rev-parse --short HEAD)
cd ../a && git switch -q $D
simdi gelistirici-a commit -q --amend -m "fatura: KDV satırını oran bazında göster"
sleep 1; git fetch -q
cd "$LAB"
kopya() { rm -rf "$T/$1"; cp -r "$LAB" "$T/$1"; cd "$T/$1/a"; git remote set-url origin ../origin.git; (cd ../b; git remote set-url origin ../origin.git); }
uzak() { git -C ../origin.git log --oneline -3 --format='%h %an: %s' $D; }
echo "b'nin test commit'i: $TEST"
echo "=== E1 (D4, gerçek saat) uzak ucu dalına al, mesajı yeniden yaz, iki bayrakla gönder"; kopya e1
simdi gelistirici-a reset -q --hard origin/$D
GIT_SEQUENCE_EDITOR="$T/ed-seq.sh" GIT_EDITOR="$T/ed-msg.sh" simdi gelistirici-a rebase -q -i HEAD~2 >/dev/null 2>&1
git log --oneline -3 --format='%h %an: %s'
git push --force-with-lease --force-if-includes 2>&1 | grep -E '^ [!+]'; echo "iki bayrak: ${PIPESTATUS[0]}"; uzak
echo "=== E2 (D2, gerçek saat) cherry-pick ile al, iki bayrakla gönder"; kopya e2
simdi gelistirici-a cherry-pick origin/$D >/dev/null
git push --force-with-lease --force-if-includes 2>&1 | grep -E '^ [!+]'; echo "iki bayrak: ${PIPESTATUS[0]}"
echo "=== E3 zorla push'tan sonra b: pull --rebase"; kopya e3
git push -q --force-with-lease; cd ../b
echo "önce b: $(git log --oneline -1)"
simdi gelistirici-b pull --rebase; echo "çıkış $?"
echo "sonra b:"; git log --oneline -3 --format='%h %an: %s'
echo "test dosyası: $(ls fatura/kdv.test.ts 2>/dev/null || echo YOK)"
git reflog -5
echo "=== E4 aynı, ama önce fetch sonra ayrıca rebase origin/dal"; kopya e4
git push -q --force-with-lease; cd ../b; git fetch -q
simdi gelistirici-b rebase origin/$D; echo "çıkış $?"; git log --oneline -3 --format='%h %an: %s'
echo "=== E5 b'nin üstüne gönderilmemiş yeni commit'i varken pull --rebase"; kopya e5
git push -q --force-with-lease; cd ../b
yaz fatura/kdv2.test.ts 'test("ikinci", () => {});'; simdi gelistirici-b commit -q -m "fatura: ikinci test"
simdi gelistirici-b pull -q --rebase; git log --oneline -4 --format='%h %an: %s'; echo "dosyalar: $(ls fatura | tr '\n' ' ')"
echo "BITTI"
