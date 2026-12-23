# Nerede: a klonu, main · Önkoşul: kurulum · Değişen durum: main ref'i, hazırlık alanı, çalışma ağacı
# Veri kaybı riski: VAR; son reset commit edilmemiş taslak satırı kalıcı olarak siler
# Doğrulama: her satırın başındaki iki harf ve son dosya içeriği
git switch -q main
yaz docs/fatura.md '# Fatura' 'KDV oran bazında gösterilir.' && kaydet gelistirici-a 2026-10-22T08:30:00+03:00 "belge: KDV notu"
echo 'taslak: e-arşiv' >> docs/fatura.md
git status --short
git reset -q --soft HEAD~1 && git status --short
git reset -q && git status --short
git reset -q --hard && git status --short && cat docs/fatura.md
