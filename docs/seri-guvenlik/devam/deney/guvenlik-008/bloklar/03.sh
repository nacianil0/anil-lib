# Nerede: a klonu, main · Önkoşul: önceki blok · Değişen durum: yok · Veri kaybı riski: yok
# Doğrulama: commit'in kimliği kayıtta; içeriğinde taslak satır yok; dünkü eacea0f main'in kaydında
git reflog -4
git show HEAD@{3}:docs/fatura.md
git reflog show main | grep "belge: fatura notu"
