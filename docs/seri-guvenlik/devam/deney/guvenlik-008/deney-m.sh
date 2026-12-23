# Deney M: iki reddin ipucu metinleri ve geri döndürme sonrası main geçmişi
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
git switch -q feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-22T09:20:00+03:00 commit -q --amend -m "fatura: KDV satırını oran bazında göster"
echo "=== M1 uzakta yeni bir şey yok"; git push 2>&1 | tail -n +2
cd ../b && git fetch -q && git switch -q feature/fatura-kdv-oran && yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});' && kaydet gelistirici-b 2026-10-22T09:00:00+03:00 "fatura: KDV için test" && git push -q; cd ../a
echo "=== M2 uzakta görülmemiş commit var"; git push 2>&1 | tail -n +2
echo "=== M3 geri döndürmeden sonra main'in geçmişi"
git push -q --force; cd ../b; git switch -q main; git pull -q; git merge -q --no-ff --no-edit feature/fatura-kdv-oran 2>/dev/null || olarak gelistirici-b 2026-10-22T10:00:00+03:00 merge -q --no-ff --no-edit feature/fatura-kdv-oran
olarak gelistirici-b 2026-10-22T10:15:00+03:00 revert --no-edit -m 1 HEAD >/dev/null
git log --oneline -6; echo "uçta test dosyası: $(git ls-files fatura | tr '\n' ' ')"
echo BITTI
