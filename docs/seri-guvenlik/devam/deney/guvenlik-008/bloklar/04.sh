# Nerede: a klonu · Önkoşul: yok · Değişen durum: HEAD; dalı olmayan yeni bir commit; sonra yeni bir dal
# Veri kaybı riski: dal açılmazsa commit, çöp toplama süresi dolunca silinir · Doğrulama: son satır
git switch -q --detach 31ad836
yaz test/xxe-kanarya.test.ts 'test("DOCTYPE taşıyan belge 400 alır", () => {});'
kaydet gelistirici-a 2026-10-22T08:45:00+03:00 "test: XXE kanaryası"
git switch main 2>&1
git branch kanarya-testi HEAD@{1} && git log --oneline -1 kanarya-testi
