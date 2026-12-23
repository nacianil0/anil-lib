# Nerede: a klonu, feature/fatura-kdv-oran · Önkoşul: önceki blok · Değişen durum: dalda yeni bir commit;
# uzak depodaki dal · Veri kaybı riski: yok (ileri sarma) · Doğrulama: b'nin commit'i yazarıyla geri geldi
git reflog show origin/feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-22T09:45:00+03:00 cherry-pick origin/feature/fatura-kdv-oran@{1} > /dev/null
git log --oneline -3 --format='%h %an: %s'
git push 2>&1
