# Deney L: ORIG_HEAD laboratuvarda; etkileşimli kabukta yorum kapalıyken getirme satırı; revert sonrası geçmiş
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
source "$KOK/bloklar/02.sh" >/dev/null 2>&1
echo "=== L1 blok 2'den sonra: ORIG_HEAD=$(git rev-parse --short ORIG_HEAD) · HEAD@{3}=$(git rev-parse --short 'HEAD@{3}')"
git reset -q --keep 'HEAD@{3}'; echo "reset --keep HEAD@{3} çıkış $? · uç: $(git log --oneline -1)"; git reset -q --keep ORIG_HEAD; echo "geri: $(git log --oneline -1)"
source "$KOK/bloklar/03.sh" >/dev/null 2>&1; source "$KOK/bloklar/04.sh" >/dev/null 2>&1; source "$KOK/bloklar/05.sh" >/dev/null 2>&1 || true
echo "=== L2 blok 7, yorum kabuğa argüman olarak giderse (zsh'nin varsayılanı; burada elle canlandırıldı)"
cd ../b && git fetch -q && git switch -q feature/fatura-kdv-oran
yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});'; kaydet gelistirici-b 2026-10-22T09:00:00+03:00 "fatura: KDV için test" && git push -q
cd ../a && git switch -q feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-22T09:20:00+03:00 commit -q --amend -m "fatura: KDV satırını oran bazında göster"
git push --force-with-lease 2>&1 | sed -n '2p'
git fetch -q '#' editörün arka planda yaptığı getirme; echo "getirme çıkış $?"
git push --force-with-lease --force-if-includes 2>&1 | sed -n '2p'
git push --force-with-lease 2>&1 | sed -n '2p'
echo "uzak: $(git -C ../origin.git log --oneline -1 feature/fatura-kdv-oran)"
echo BITTI
