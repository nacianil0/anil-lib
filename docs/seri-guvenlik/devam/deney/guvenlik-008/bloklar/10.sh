# Nerede: b klonu (yöneticinin klonu da olabilir) · Önkoşul: yok · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: birleştirme commit'inin iki ebeveyni ve getirdiği iki dosya
git log --oneline --first-parent -2 origin/main
git log -1 --format='%h ebeveynler: %p' origin/main
git diff --stat origin/main^1 origin/main
