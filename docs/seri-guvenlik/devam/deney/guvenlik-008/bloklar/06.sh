# Nerede: a klonu · Önkoşul: önceki adımlar · Değişen durum: uzak depoda ve a'da feature/fatura-pdf silinir,
# sonra yeniden oluşturulur · Veri kaybı riski: -D, dalın tek kopyasıysa commit'leri ulaşılamaz bırakır
# Doğrulama: son satırda dal yeniden uzak depoda
git push -q origin --delete feature/fatura-pdf
git branch -d feature/fatura-pdf 2>&1 | head -1
git branch -D feature/fatura-pdf
git reflog exists refs/heads/feature/fatura-pdf || echo "dalın kendi günlüğü de silindi"
git reflog | grep -m1 "commit: fatura: KDV'yi oran"
git branch feature/fatura-pdf ec788df && git push -q origin feature/fatura-pdf && git ls-remote --heads origin feature/fatura-pdf
