# Deney B: silme, hazırlık alanı, tarif, izlenmeyen dosya
KOK="$1"; export TMPDIR="$KOK/tmpdir"
source "$KOK/bloklar/01.sh" >/dev/null 2>&1
LAB=$(cd ..; pwd); echo "LAB=$LAB" > "$KOK/lab-b.txt"
cp -r "$LAB" "$KOK/tmpdir/kopya-b1"; cp -r "$LAB" "$KOK/tmpdir/kopya-b2"; cp -r "$LAB" "$KOK/tmpdir/kopya-b3"
echo "=== B1: yukarı akış dururken branch -d (uzak dal önce silinmeden)"
cd "$KOK/tmpdir/kopya-b1/a"; git remote set-url origin ../origin.git
git switch -q main
echo "feature/fatura-pdf ata mı main'e: $(git merge-base --is-ancestor feature/fatura-pdf main; echo $?)"
git branch -d feature/fatura-pdf; echo "çıkış: $?"
echo "dal kaldı mı: $(git branch --list feature/fatura-pdf | wc -l)"
echo "=== B2: hazırlık alanı sürümü çalışma ağacındakinden farklıyken restore --staged ve reset"
cd "$KOK/tmpdir/kopya-b2/a"; git switch -q main
printf '# Fatura\nHAZIRLIK surumu\n' > docs/fatura.md; git add docs/fatura.md
printf '# Fatura\nCALISMA surumu\n' > docs/fatura.md
git status --short
git restore --staged docs/fatura.md; git status --short
echo "çalışma ağacı:"; cat docs/fatura.md
echo "HAZIRLIK dosyada mı: $(grep -c HAZIRLIK docs/fatura.md) · günlükte: $(git log -g --all -p -SHAZIRLIK --oneline | wc -l) · fsck: "; git fsck --lost-found 2>/dev/null
for f in .git/lost-found/other/*; do echo "$f: $(cat "$f" | tr '\n' '|')"; done
echo "--- aynı şey argümansız reset ile"
printf '# Fatura\nHAZIRLIK2 surumu\n' > docs/fatura.md; git add docs/fatura.md
printf '# Fatura\nCALISMA2 surumu\n' > docs/fatura.md
git status --short; git reset -q; git status --short; cat docs/fatura.md
echo "=== B3: tarif başka bir daldayken; izlenmeyen ve yeni eklenmiş dosya"
cd "$KOK/tmpdir/kopya-b3/a"; git remote set-url origin ../origin.git
git switch -q feature/fatura-kdv-oran
yaz fatura/yerel.ts 'export const yerel = 1;'; kaydet gelistirici-a 2026-10-22T08:00:00+03:00 "fatura: gönderilmemiş iş"
echo izlenmeyen > izlenmeyen.txt; echo eklenmis > eklenmis.txt; git add eklenmis.txt
echo "önce: $(git branch --show-current) $(git log --oneline -1)"
git fetch -q && git reset -q --hard origin/main
echo "sonra: $(git branch --show-current) $(git log --oneline -1)"
echo "izlenmeyen.txt: $(ls izlenmeyen.txt 2>/dev/null || echo yok) · eklenmis.txt: $(ls eklenmis.txt 2>/dev/null || echo yok) · fatura/yerel.ts: $(ls fatura/yerel.ts 2>/dev/null || echo yok)"
echo "main nerede: $(git log --oneline -1 main)"
echo "BITTI"
