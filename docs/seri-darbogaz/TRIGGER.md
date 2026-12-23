# "Darboğaz: Bir Sistemi Ne Yavaşlatır, Ne Hızlandırır?" — Üretim Trigger'ı

BATCH=2+1

Turu depo sahibi başlatır; zamanlanmış çalışma yoktur. Her çağrı aynı adımları yayımlanmış durumdan sürdürür. Kurallar
[SOZLESME.md](SOZLESME.md)'de, güncel durum [HANDOFF.md](HANDOFF.md)'dedir.

## Pilot freni

Önce katalogdaki yazı sayısına bak:

| Yayımlanan | Bu tur |
|---|---|
| 4'ten az | Olağan tur, ama 4. yazıyı geçmez |
| 4 | Yalnız 5. yazı |
| 5, geri bildirim HANDOFF'ta yok | Yeni yazı üretilmez. Tur bunu söyler, aşağıdaki üç şeyi ister ve durur |
| 5, geri bildirim kayıtlı | Önce ölçüt değerlendirilir ve sözleşme düzeltilir, sonra 6. yazıdan olağan tur |
| 5'ten çok | Olağan tur |

Okurdan istenen üç şey: beş tahmini ve yanıldığı yerler; koptuğu ya da sıkıldığı yazı; cevabını zaten bildiği sorular.

**Geçme ölçütü:** okur en az iki tahminde yanılmış ve yanıldığı yeri kendi cümlesiyle yazabilmiş olmalı. Hiç yanılmadıysa
kalan açılışlar sertleştirilir.

`BATCH` satırını çağrıda değiştirmek freni kaldırmaz.

## Adımlar

1. **Oku:** [ortak standart](../seri-ortak/STANDART.md) → [SOZLESME.md](SOZLESME.md) → [HANDOFF.md](HANDOFF.md) →
   [YOL-HARITASI.md](YOL-HARITASI.md) (sıradaki yazıların kaydı, bir sonraki yazının köprüsü, durum tablosu, kavram
   sahipliği) → [ARASTIRMA.md](ARASTIRMA.md) (o yazıların bulguları ve borçları).
2. **Karşılaştır:** `catalog.json`, frontmatter ve `roadmap.json` ile HANDOFF'u karşılaştır. Uyuşmazlıkta yayımlanmış dosyalar
   kazanır; HANDOFF düzeltilir.
3. **Çalışma alanına bak:** `git status`, açık portlar, başka oturum. Kirliyse derlemeyi yalıtılmış kopyada al.
4. **N yazı ve N öğretici özet üret.** N, yukarıdaki `BATCH=N+1` satırından gelir; depo sahibi çağrıda başka bir `BATCH=N+1`
   satırı verirse o tur için o geçerlidir. Sıradaki her `planlandi` yazı için: iddiaları kaynağından doğrula, ölçümü yap,
   yaz, şekli çiz; öğretici özeti metnin son hâlinden yaz. Sonra kapılar:

   ```bash
   node tools/series/check-series-content.cjs --series=darbogaz
   node tools/series/check-series-svg.cjs content/series-darbogaz/assets
   node tools/series/sync-series-hashes.cjs --series=darbogaz --write
   node tools/series/ozet-onayla.cjs --series=darbogaz <slug> --write   # öğretici özeti metinle birlikte okuduktan sonra
   node tools/series/entegre-batch.cjs --series=darbogaz                # önce kuru
   node tools/series/entegre-batch.cjs --series=darbogaz --write
   node tools/series/check-series-ozet.cjs --series=darbogaz
   pnpm check
   ```

   Ardından sayfaları iki görünümde de gerçek render'da incele. Kapıdan geçmeyen yazı kataloğa girmez; engeli HANDOFF'a yaz.
5. **+1, yalnız kayıt:** HANDOFF (durum, terimler, tur raporu), ARASTIRMA (bulgular, borçlar) ve gerekiyorsa yol haritasının
   değişiklik kaydı. Sonraki yazının metni yazılmaz. Sonra dur.

## Yarıda kalan tur

Aynı trigger yeniden verilir. Katalogdaki yazı ve onaylı öğretici özeti yeniden yazılmaz. Diskte olup katalogda olmayan
taslak kendi kimliğiyle sürdürülür, yeni kimlikle çoğaltılmaz. Öğretici özeti eksik yazının yalnız öğretici özeti yazılır.
Yazılar katalogda ama kayıtlar eski ise yalnız 5. adım yapılır.

## Sınırlar

- Cevaplar sohbete, commit mesajına ve PR'a yazılmaz; rapor yazının başlığını ve sayılarını verir.
- Commit, push, dağıtım ve canlı sistemlere yazma bu trigger'ın yetkisi değildir; depo sahibine sorulur.
- 30. yazıdan sonra `planlandi` kalmaz: trigger bakım kipine alınır ve yeni yazı üretmez.
