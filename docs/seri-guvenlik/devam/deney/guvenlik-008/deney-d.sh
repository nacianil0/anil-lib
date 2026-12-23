# Deney D: reddedilince doğru yol ne; zorla push'tan sonra arkadaşın klonu
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
LAB=$(cd ..; pwd); T="$KOK/tmpdir"
D=feature/fatura-kdv-oran
cd ../b && git fetch -q && git switch -q $D
yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});'
kaydet gelistirici-b 2026-10-22T09:00:00+03:00 "fatura: KDV için test" && git push -q
cd ../a && git switch -q $D
olarak gelistirici-a 2026-10-22T09:20:00+03:00 commit -q --amend -m "fatura: KDV satırını oran bazında göster"
git fetch -q
cd "$LAB"
kopya() { rm -rf "$T/$1"; cp -r "$LAB" "$T/$1"; cd "$T/$1/a"; git remote set-url origin ../origin.git; (cd ../b; git remote set-url origin ../origin.git); }
uzak() { git -C ../origin.git log --oneline -3 --format='%h %an: %s' $D; }
echo "=== D1 ne düşecek: HEAD..origin/dal"; kopya d1
git log --oneline --format='%h %an: %s' HEAD..origin/$D
git log --oneline --format='%m %h %an: %s' --left-right --cherry-pick HEAD...origin/$D
echo "=== D2 cherry-pick ile al, sonra iki bayrakla gönder"
olarak gelistirici-a 2026-10-22T09:45:00+03:00 cherry-pick origin/$D > /dev/null
git log --oneline -2 --format='%h %an: %s'
git push --force-with-lease --force-if-includes 2>&1 | sed -n '2p'; echo "iki bayrak: ${PIPESTATUS[0]}"
git push --force-with-lease=$D:a578de5 2>&1 | tail -1; echo "açık beklenen değer: ${PIPESTATUS[0]}"; uzak
echo "=== D3 pull --rebase (gelen commit'in üstüne)"; kopya d3
olarak gelistirici-a 2026-10-22T09:45:00+03:00 pull --rebase 2>&1 | tail -4
git log --oneline -3 --format='%h %an: %s'
echo "=== D4 arkadaşın dalını kendi dalına al, sonra mesajı yeniden yaz (rebase -i reword), iki bayrak"; kopya d4
git reset -q --hard origin/$D
cat > "$T/ed-seq.sh" <<'E'
#!/bin/sh
sed -i -e '1s/^pick/reword/' "$1"
E
cat > "$T/ed-msg.sh" <<'E'
#!/bin/sh
printf 'fatura: KDV satırını oran bazında göster\n' > "$1"
E
chmod +x "$T/ed-seq.sh" "$T/ed-msg.sh"
GIT_SEQUENCE_EDITOR="$T/ed-seq.sh" GIT_EDITOR="$T/ed-msg.sh" olarak gelistirici-a 2026-10-22T09:45:00+03:00 rebase -q -i HEAD~2 2>&1 | tail -2
git log --oneline -3 --format='%h %an: %s'
git push --force-with-lease --force-if-includes 2>&1 | tail -1; echo "iki bayrak: ${PIPESTATUS[0]}"; uzak
echo "=== D5 zorla push'tan sonra arkadaşın klonu"; kopya d5
git push -q --force-with-lease
cd ../b
git fetch 2>&1 | tail -1
git status -sb | head -1
git pull 2>&1 | tail -3; echo "pull: ${PIPESTATUS[0]}"
git push 2>&1 | sed -n '2p'; echo "push: ${PIPESTATUS[0]}"
cp -r ../b ../b2
olarak gelistirici-b 2026-10-22T09:50:00+03:00 pull -q --rebase 2>&1 | tail -3; echo "rebase'li pull sonrası:"; git log --oneline -4 --format='%h %an: %s'
cd ../b2
olarak gelistirici-b 2026-10-22T09:50:00+03:00 pull -q --no-rebase --no-edit 2>&1 | tail -3; echo "birleştirmeli pull sonrası:"; git log --oneline -6 --format='%h %an: %s'
echo "BITTI"
