# Nerede: b klonu, main · Önkoşul: önceki adımlar · Değişen durum: b'nin main'i ve uzak depodaki main
# Veri kaybı riski: yok; ama incelenmemiş iki commit paylaşılmış main'e girer · Doğrulama: ok satırı
cd ../b && git switch -q main && git pull -q
olarak gelistirici-b 2026-10-22T10:00:00+03:00 merge -q --no-ff --no-edit origin/feature/fatura-kdv-oran
git push 2>&1
