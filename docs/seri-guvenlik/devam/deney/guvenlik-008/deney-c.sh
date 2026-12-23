# Deney C: zorla push çeşitleri. Her deney, blok 07'nin ilk altı satırından sonraki durumun kopyasında koşar.
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
LAB=$(cd ..; pwd); T="$KOK/tmpdir"
D=feature/fatura-kdv-oran
cd ../b && git fetch -q && git switch -q $D
yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});'
kaydet gelistirici-b 2026-10-22T09:00:00+03:00 "fatura: KDV için test" && git push -q
cd ../a && git switch -q $D
olarak gelistirici-a 2026-10-22T09:20:00+03:00 commit -q --amend -m "fatura: KDV satırını oran bazında göster"
cd "$LAB"
kopya() { rm -rf "$T/$1"; cp -r "$LAB" "$T/$1"; cd "$T/$1/a"; git remote set-url origin ../origin.git; (cd ../b; git remote set-url origin ../origin.git); }
uzak() { git -C ../origin.git log --oneline -1 $D; }
echo "başlangıç: a=$(git -C a log --oneline -1 $D) | b=$(git -C b log --oneline -1 $D) | uzak=$(git -C origin.git log --oneline -1 $D)"

echo "=== C1 yalnız --force-if-includes (kira yok), getirmeden sonra"; kopya c1; git fetch -q
git push --force-if-includes 2>&1 | sed -n '2p'; echo "çıkış ${PIPESTATUS[0]}; uzak: $(uzak)"
echo "=== C2 --force --force-if-includes, getirmeden sonra"
git push --force --force-if-includes 2>&1 | sed -n '2p'; echo "çıkış ${PIPESTATUS[0]}; uzak: $(uzak)"
echo "=== C3 push.useForceIfIncludes=true + --force"; kopya c3; git fetch -q; git config push.useForceIfIncludes true
git push --force 2>&1 | sed -n '2p'; echo "çıkış ${PIPESTATUS[0]}; uzak: $(uzak)"
echo "=== C4 push.useForceIfIncludes=true + --force-with-lease"; kopya c4; git fetch -q; git config push.useForceIfIncludes true
git push --force-with-lease 2>&1 | sed -n '2p'; echo "çıkış ${PIPESTATUS[0]}; uzak: $(uzak)"
echo "=== C5 açık beklenen değer: --force-with-lease=dal:b2dff87, getirmeden sonra"
git push --force-with-lease=$D:b2dff87 2>&1 | sed -n '2p'; echo "çıkış ${PIPESTATUS[0]}; uzak: $(uzak)"
echo "=== C6 getirmeden ÖNCE düz --force: a'nın günlüğünde düşen commit var mı"; kopya c6
git push --force 2>&1 | tail -1; echo "uzak: $(uzak)"
git reflog show origin/$D
git cat-file -t a578de5 2>&1; echo "cat-file çıkış: $?"
echo "--- b'nin klonu hâlâ taşıyor: $(git -C ../b log --oneline -1 $D)"
echo "=== C7 b'nin commit'i bir kez alınıp sonra düşürülürse (kira ve içerme birlikte)"; kopya c7
git fetch -q; git reset -q --hard origin/$D; git log --oneline -2
git reset -q --hard HEAD~1; git commit -q --amend -m "fatura: KDV satırı, mesaj düzeltmesi" 2>/dev/null || GIT_AUTHOR_NAME=x GIT_AUTHOR_EMAIL=x@example.test GIT_COMMITTER_NAME=x GIT_COMMITTER_EMAIL=x@example.test git commit -q --amend -m "fatura: KDV satırı, mesaj düzeltmesi"
git push --force-with-lease --force-if-includes 2>&1 | tail -1; echo "çıkış ${PIPESTATUS[0]}; uzak: $(uzak)"
echo "uzak dalda test dosyası: $(git -C ../origin.git ls-tree --name-only $D fatura/ | tr '\n' ' ')"
echo "BITTI"
