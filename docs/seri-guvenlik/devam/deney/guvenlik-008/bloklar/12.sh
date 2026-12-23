# Nerede: b klonu, main · Önkoşul: PR'ın onaylanması · Değişen durum: main'de yeni bir commit, uzak depoda da
# Veri kaybı riski: yok · Doğrulama: test dosyası ve oran bazlı kdv geri geldi
olarak gelistirici-b 2026-10-22T14:00:00+03:00 revert --no-edit HEAD
git push 2>&1
ls fatura; cat fatura/pdf.ts
