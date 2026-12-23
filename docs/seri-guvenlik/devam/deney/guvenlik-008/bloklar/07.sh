# Nerede: önce b klonu, sonra a klonu, feature/fatura-kdv-oran · Önkoşul: kurulum
# Değişen durum: uzak depodaki fatura-kdv-oran dalı; son gönderim onu zorla taşır
# Veri kaybı riski: VAR; son satırda b'nin test commit'i uzak daldan düşer · Doğrulama: ret nedenleri ve çıkış kodları
cd ../b && git fetch -q && git switch -q feature/fatura-kdv-oran
yaz fatura/kdv.test.ts 'test("KDV oran bazında", () => {});'
kaydet gelistirici-b 2026-10-22T09:00:00+03:00 "fatura: KDV için test" && git push -q
cd ../a && git switch -q feature/fatura-kdv-oran
olarak gelistirici-a 2026-10-22T09:20:00+03:00 commit -q --amend -m "fatura: KDV satırını oran bazında göster"
git push 2>&1 | sed -n '2p'; echo "push: ${PIPESTATUS[0]}"
git push --force-with-lease 2>&1 | sed -n '2p'; echo "kira: ${PIPESTATUS[0]}"
git fetch -q                                                 # editörün arka planda yaptığı getirme
git push --force-with-lease --force-if-includes 2>&1 | sed -n '2p'; echo "kira ve içerme: ${PIPESTATUS[0]}"
git push --force-with-lease 2>&1 | sed -n '2p'; echo "yalnız kira: ${PIPESTATUS[0]}"
