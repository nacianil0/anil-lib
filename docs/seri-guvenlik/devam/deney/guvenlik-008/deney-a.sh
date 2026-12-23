# Deney A: birleştirme commit'inde git show ne gösterir (yanlış iddia denetimi)
KOK="$1"; export TMPDIR="$KOK/tmpdir"
for id in 01 02 03 04 05 06 07 08 09 10; do source "$KOK/bloklar/$id.sh" >/dev/null 2>&1; done
echo "konum: $(pwd | sed 's/.*tmpdir/…/')"
echo "--- git show 4021fbd (yazının dediği komut)"
git show 4021fbd
echo "--- satır sayısı: $(git show 4021fbd | wc -l); 'oran-bazinda' geçiyor mu: $(git show 4021fbd | grep -c oran-bazinda)"
echo "--- git show -m 4021fbd | grep"
git show -m 4021fbd | grep -n "oran-bazinda"
echo "--- git show --first-parent 4021fbd | grep"
git show --first-parent 4021fbd | grep -n "oran-bazinda"
echo "--- git show 4021fbd:fatura/pdf.ts"
git show 4021fbd:fatura/pdf.ts
echo "--- dal commit'inin kendisi"
git show 8023fd7 | grep -n "oran-bazinda"
# gerçek senaryo: sır taşıyan yapılandırma dosyası
echo "=== sır senaryosu"
cd .. && git clone -q origin.git s && cd s
git switch -q -c deneme origin/main^1
yaz config/test.env 'ERISIM_ANAHTARI=ornek-deger-1234'
kaydet gelistirici-b 2026-10-22T11:00:00+03:00 "deneme: test ortamı ayarı"
git switch -q main
olarak gelistirici-b 2026-10-22T11:05:00+03:00 merge -q --no-ff --no-edit deneme
M=$(git rev-parse --short HEAD)
olarak gelistirici-b 2026-10-22T11:10:00+03:00 revert --no-edit -m 1 HEAD >/dev/null
echo "birleştirme: $M"
echo "git show $M içinde anahtar: $(git show $M | grep -c ornek-deger)"
echo "git show -m $M içinde anahtar: $(git show -m $M | grep -c ornek-deger)"
echo "git show --first-parent $M içinde anahtar: $(git show --first-parent $M | grep -c ornek-deger)"
echo "git show $M:config/test.env: $(git show $M:config/test.env)"
echo "git log -p --all -S: $(git log --all --oneline -S'ornek-deger-1234' -- config/test.env)"
echo "git log --oneline -S (dal silinse de main'den): $(git log --oneline -S'ornek-deger-1234')"
echo "git grep HEAD: $(git grep -c ornek-deger HEAD || echo yok)"
