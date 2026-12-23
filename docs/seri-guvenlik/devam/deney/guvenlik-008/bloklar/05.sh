# Nerede: kendi makinende, herhangi bir klasör; deney kabuğunda değil, orada ayar geçicidir
# Önkoşul: Git 2.50.0–2.56.1. Önce son satırı tek başına çalıştır: boş dönerse ikisini de yaz,
# çıkan değer seninse ezme. Yalnız gc.reflogexpireunreachable çıkarsa ilk satır yine gerekli:
# tek başına o, 30 günde silinmeyi önlemez
# Değişen durum: kullanıcı düzeyindeki Git ayarın, yani bütün depoların
# Veri kaybı riski: son satır boş döndüyse yok; daha uzun bir değeri ezersen eski girdiler silinir
# Doğrulama: son satır iki süreyi de birimiyle gösterir
git config --global gc.reflogExpire "90 days"
git config --global gc.reflogExpireUnreachable "30 days"
git config --global --get-regexp reflogexpire
