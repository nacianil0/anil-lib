# Deney F: paylaşılmış main'de reset + zorla push; revert'ten sonra dalın iki kaderi
KOK="$1"; export TMPDIR="$KOK/tmpdir"; T="$TMPDIR"
for id in 01 07 08 09; do source "$KOK/bloklar/$id.sh" >/dev/null 2>&1; done
LAB=$(cd ..; pwd); D=feature/fatura-kdv-oran
kopya() { rm -rf "$T/$1"; cp -r "$LAB" "$T/$1"; cd "$T/$1"; for k in a b; do git -C $k remote set-url origin ../origin.git; done; }
echo "başlangıç main: $(git -C ../origin.git log --oneline -1 main)"
echo "=== F1 main geri sarılıp zorla gönderilir; bu arada a main'i çekmiştir"; kopya f1
cd a; git switch -q main; git pull -q; echo "a main: $(git log --oneline -1)"
cd ../b; git reset -q --hard ac8d84d; git push --force 2>&1 | tail -1
echo "uzak main: $(git -C ../origin.git log --oneline -1 main)"
cd ../a; git pull 2>&1 | tail -2; git status -sb | head -1
yaz docs/baska.md '# Başka iş'; olarak gelistirici-a 2026-10-22T11:00:00+03:00 commit -q -m "belge: başka iş"
git push 2>&1 | tail -1; echo "push: ${PIPESTATUS[0]}"
echo "uzak main'de: $(git -C ../origin.git log --oneline --first-parent -3 main | tr '\n' '|')"
echo "kdv testi uzak main'de mi: $(git -C ../origin.git ls-tree --name-only main fatura/ | tr '\n' ' ')"
echo "=== F2 aynı durumda revert ile: a çekmiş, sonra gönderiyor"; kopya f2
cd a; git switch -q main; git pull -q; cd ../b
olarak gelistirici-b 2026-10-22T10:15:00+03:00 revert --no-edit -m 1 HEAD >/dev/null; git push -q
cd ../a; git pull 2>&1 | tail -1; yaz docs/baska.md '# Başka iş'; olarak gelistirici-a 2026-10-22T11:00:00+03:00 commit -q -m "belge: başka iş"; git push 2>&1 | tail -1
echo "uzak main fatura/: $(git -C ../origin.git ls-tree --name-only main fatura/ | tr '\n' ' ')"
echo "=== F3 -m vermeden revert"; kopya f3; cd b
git revert --no-edit HEAD; echo "çıkış $?"
echo "=== F4 revert commit'inin kendi farkı"
olarak gelistirici-b 2026-10-22T10:15:00+03:00 revert --no-edit -m 1 HEAD >/dev/null; git show HEAD | grep -E '^[-+]' 
echo "=== F5 dal üstüne düzeltme eklenir, revert geri alınmadan birleştirilir"; kopya f5; cd b
olarak gelistirici-b 2026-10-22T10:15:00+03:00 revert --no-edit -m 1 HEAD >/dev/null
git switch -q -c duzeltme origin/$D
yaz fatura/yuvarla.ts 'export const yuvarla = (x) => Math.round(x * 100) / 100;'; olarak gelistirici-a 2026-10-22T12:00:00+03:00 commit -q -m "fatura: yuvarlama düzeltmesi"
git switch -q main; olarak gelistirici-b 2026-10-22T12:05:00+03:00 merge --no-edit duzeltme 2>&1 | tail -3
echo "main'de fatura/: $(ls fatura | tr '\n' ' ') | kdv: $(grep -o '"[a-z-]*"' fatura/pdf.ts | tail -1)"
echo "=== F6 dal baştan yazılır (rebase --no-ff), revert geri alınmadan birleştirilir"; kopya f6; cd b
olarak gelistirici-b 2026-10-22T10:15:00+03:00 revert --no-edit -m 1 HEAD >/dev/null
git switch -q -c yeniden origin/$D
olarak gelistirici-a 2026-10-22T12:00:00+03:00 rebase -q --no-ff ac8d84d; git log --oneline -3
git switch -q main; olarak gelistirici-b 2026-10-22T12:05:00+03:00 merge --no-edit yeniden 2>&1 | tail -4
echo "main'de fatura/: $(ls fatura | tr '\n' ' ') | kdv: $(grep -o '"[a-z-]*"' fatura/pdf.ts | tail -1)"
echo "=== F7 dal güncel main'in üstünde baştan yazılıp düzeltilir; ayrıca revert'ün revert'ü yapılır"; kopya f7; cd b
olarak gelistirici-b 2026-10-22T10:15:00+03:00 revert --no-edit -m 1 HEAD >/dev/null; W=$(git rev-parse HEAD)
git switch -q -c yeniden2 main
yaz fatura/pdf.ts 'export const template = "fatura-v1";' 'export const kdv = "oran-bazinda-yuvarlanmis";'
yaz fatura/kdv.test.ts 'test("KDV oran bazında, yuvarlanmış", () => {});'
olarak gelistirici-a 2026-10-22T12:00:00+03:00 commit -q -m "fatura: KDV oran bazında, düzeltilmiş"
git switch -q main; cp -r ../b ../b-dogru
olarak gelistirici-b 2026-10-22T12:02:00+03:00 revert --no-edit $W | head -1
olarak gelistirici-b 2026-10-22T12:05:00+03:00 merge --no-edit yeniden2 2>&1 | tail -4; echo "çıkış ${PIPESTATUS[0]}"
cd ../b-dogru; echo "--- revert'ün revert'ü olmadan:"; olarak gelistirici-b 2026-10-22T12:05:00+03:00 merge --no-edit yeniden2 2>&1 | tail -3
echo "BITTI"
