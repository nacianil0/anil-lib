# Özet akışı

Bir yazının tam metnini elden geçiren ve öğretici özetini yazan akış. Kurallar
[STANDART.md](../../../docs/seri-ortak/STANDART.md) dosyasında, yazarın ve denetçinin iş tarifi
`rehber.md` ile `denetci.md` dosyalarında.

| Dosya | İşi |
|---|---|
| `kopya.cjs` | Yazarların düzenlediği yazım kopyasını kurar (`--sil`: kaldırır). |
| `paket.py` | Bir yazının girdisini tek dosyada toplar: harita, bulgular, terimler, göndermeler. `--denetim`: denetçi paketi. |
| `uret.cjs` | Bir grubun workflow betiğini üretir (`kalip.txt`): yazar → iki bağımsız sınama → düzeltici → yeniden sınama. |
| `denetle.cjs` | Tek yazının kapısı. Yazar ve denetçi çalıştırır. |
| `harita-denetle.cjs` | Haritaların biçimini ve alıntılarını sınar. |
| `svg-png.mjs` | Şekli sitenin renkleriyle PNG'ye çizer. |
| `denetim.py` | Denetçinin ve yalnız özeti gören okurun kararını, modelini, açık bulgu sayısını ve baktıkları metnin karmasını `yazim/<seri>-<NNN>-denetim.json` dosyasına yazar. |
| `al.py` | Denetim kaydı onaylı olan yazıları bu depoya alır: metin, şekil, özet, karmalar, onay, durum kaydı. |
| `kapi.sh` | Grubun `main`'e gitmeden önceki bütün denetimleri. |
| `canli-kontrol.mjs` | Dağıtımdan sonra canlı siteye ziyaretçi gözüyle bakar. |
| `devam.py` | Serinin `DEVAM.md` dosyasındaki yazı yazı durum tablosunu yeniler. |

## Bir grup nasıl yürür

```bash
node tools/series/ozet-akisi/kopya.cjs
node tools/series/ozet-akisi/uret.cjs boun-1 "BOUN 3-12" boun:3-12
# basılan yol Workflow aracına scriptPath olarak verilir; onaylanmayan yazıyı al.py nedenini söyleyip atlar
python -X utf8 tools/series/ozet-akisi/al.py boun:3-12
bash tools/series/ozet-akisi/kapi.sh
```

`al.py`, son alımdan sonra depoda düzeltilmiş yazıyı da ezmez: adını söyler, ötekileri alır, hata koduyla
biter. Düzeltme önce yazım kopyasına taşınır, yeniden denetletilir, sonra yalnız o yazı `--uzerine-yaz` ile
alınır. Denetimden sonra elle değişen yazıya denetçi yeniden bakar; özetin gövdesi değiştiyse yalnız özeti
gören okur da. Akışın geri çevirdiği denetim (bulgusu açıkken verilen onay, beklenmeyen model) `al.py`'den de
geçmez; beklenen model `yollar.cjs` ile `yollar.py`'deki `MODEL`'dir. Bulgu sayısını kayda denetçinin kendisi
yazar: akış bir yazıya "onaylandı" demediyse `al.py`'nin onu alması yetmez, bulgularına bakılır. `al.py` sonunda "düşen adım var" derse
yazılar alınmıştır: basılan uyuşmazlık durum kaydında düzeltilir.

Paketler, yazar raporları ve geçici dosyalar `artifacts/ozet-akisi/` altındadır ve depoya girmez;
yeri `artifacts/ozet-akisi/ayar.json` ile değişir (`{"calisma": "…", "kopya": "…"}`). Harita, terim
defteri ve rapor önce orada, sonra serinin `docs/<seri>/devam/` klasöründe aranır.

Ölçülen maliyet (2026-12-23, üç yazı): yazı başına yaklaşık 1,6 milyon ağırlıklı token; yarısı yazar,
üçte biri iki denetim, kalanı düzeltici ile yalnız özeti gören okur.
