# "Darboğaz: Bir Sistemi Ne Yavaşlatır, Ne Hızlandırır?" — Handoff

Yalnız güncel durum. Kurallar [ortak standart](../seri-ortak/STANDART.md) ile [SOZLESME.md](SOZLESME.md)'de, plan [YOL-HARITASI.md](YOL-HARITASI.md)'de, kaynak kanıtı ve
borçlar [ARASTIRMA.md](ARASTIRMA.md)'de, üretim adımları [TRIGGER.md](TRIGGER.md)'dedir. Bu dosyaya cevap yazılmaz.

Son güncelleme: 2026-12-24 · Durum: ilk 30 yazı yayında, seri tamam.

## Nerede kaldık

| Alan | Değer |
|---|---|
| Yayımlanan | 30 / 30 |
| Yayımlanan son yazı | 30. yazı, "Sınav: Hiç Görmediğin Bir Sistemin Darboğazı" |
| Sıradaki güvenli başlangıç | Yok; seri tamam |
| Sıradaki `classification_batch` | Yok; seri tamam |
| Kod kaydı | Yapıldı (24 Aralık 2026). Seri `/darbogaz` altında, hesabı olan herkese açık; sıfırlama kaydı `drizzle/0007_darbogaz_series_reset.sql` ile veritabanına girdi |
| Sınav | Problem seçildi, şartnameye uygun; konusu yalnız yazının kendisinde durur |

## Pilot

Freni depo sahibi 24 Aralık 2026'da kaldırdı (karar 13); kalan 25 yazı aynı gün akan bir hatla tamamlandı. Okurdan beklenen üç şey gelirse buraya
yazılır:

| Alan | Değer |
|---|---|
| Tahminleri ve yanıldığı yerler | Bekleniyor |
| Koptuğu ya da sıkıldığı yazı | Bekleniyor |
| Cevabını zaten bildiği sorular | Bekleniyor |

Geri bildirim, cevapları açık etmeyen sözlerle işlenir: "2. ve 4. yazıda yanıldı", yanlışın kendisi değil.

## Karar defteri

| No | Tarih | Karar | Gerekçe |
|---|---|---|---|
| 1 | 2026-12-23 | Seri konuya göre değil, bilinmeyen bir teknolojiye sorulan soruya göre kuruldu: ne kadara mal olur? | Konu bölümü bilgi verir ama beceri kurmaz; yalnız yöntem anlatmak soyut kalır |
| 2 | 2026-12-23 | Bellek yönetimi ve GPU, yalnız serinin becerisine hizmet ettikleri yerde birer yazıyla yer alır | Seri bir konu listesi değildir |
| 3 | 2026-12-23 | Sınav problemi hiçbir belgeye yazılmaz | Okur belgeyi görebilir; problem ilk kez görülmüş olmaktan çıkar |
| 4 | 2026-12-23 | "Tahmin et" kutusu yok, tahmin anı anlatının içinde | Aynı etiket ve aynı sıra yazıları kalıba soktu, okura sürekli sınanıyormuş hissi verdi. Yeni arayüz de gerekmez |
| 5 | 2026-12-23 | Her yazının bir öğretici özeti var | Okur seriyi yalnız öğretici özetlerle de bitirebilir |
| 6 | 2026-12-23 | Ad *Darboğaz*, rota `/darbogaz`, giriş yapan herkese açık | |
| 7 | 2026-12-23 | Tur başına iki yazı; ilk beş yazı pilot | Kurallar, kalan 25 yazıdan önce gerçek bir okurla sınanır |
| 8 | 2026-12-23 | Yazı uzunluğuna sınır yok | Konu belirler |
| 9 | 2026-12-23 | Faz başına bir kategori; bütün yazılar `intermediate` | Okur deneyimli, konunun kuramı onun için yeni |
| 10 | 2026-12-24 | Ölçümün ortamı metinde değil, Kaynakça'nın son maddesinde (*Kendi ölçümlerimiz*) | İlk taslaklarda parantez içindeki işlemci, sürüm ve komut listeleri okumayı bölüyordu |
| 11 | 2026-12-24 | Açılıştaki soru, cevabı değiştirebilecek bütün koşulları kendisi söyler | Bağımsız denetim, kayıttaki kısa açılışlarla birden çok cevabın savunulabildiğini gösterdi |
| 12 | 2026-12-24 | Deneme programları depoya girmez; okur metindeki küçük programı kendi verisiyle çalıştırır | Düzenekler tek bir makineye göre kuruldu, bakımı yazılara bir şey katmaz |
| 13 | 2026-12-24 | Pilot freni kalktı; 6-30 yol haritasının sırasıyla yazılır | Depo sahibinin kararı. Pilotta çıkan kusurlar beklemeden sözleşmenin 10. bölümüne işlendi |
| 14 | 2026-12-24 | Hazırlık iki kişiye bölündü: biri kaynağı, hesabı ve ölçüm düzeneğini kurar, ölçümler sırayla koşulur, öteki çürütmeye çalışır | İlk beş yazıda maliyetin beşte dördü, ajanların sakin makine beklemesiydi |

## Terim defteri

Bir yazı yayımlanınca açtığı terimler buraya eklenir: ilk geçişteki Türkçe ve İngilizce adıyla.

| Yazı | Terim | İngilizcesi |
|---|---|---|
| 1 | pay | fraction |
| 1 | üst sınır | upper bound |
| 1 | kritik yol | critical path |
| 2 | iş ve bekleme | on-CPU, off-CPU |
| 2 | gidiş dönüş | round trip |
| 2 | kartezyen çoğalma | cartesian explosion |
| 3 | yüzdelik (kısaca p90) | percentile |
| 3 | kuyruk gecikmesi | tail latency |
| 3 | yedek istek | hedged request |
| 4 | birim maliyet | unit cost |
| 4 | büyüklük mertebesi | order of magnitude |
| 4 | tepe/ortalama oranı | peak-to-average ratio |
| 5 | silinen iş | dead code elimination |
| 5 | ısınma | warmup |
| 5 | eşgüdümlü atlama | coordinated omission |
| 6 | önbellek satırı | cache line |
| 6 | uzamsal yerellik | spatial locality |
| 6 | ön getirme | prefetching |
| 7 | bellek hiyerarşisi | memory hierarchy |
| 7 | zamansal yerellik | temporal locality |
| 7 | bellek duvarı | memory wall |
| 8 | ıska oranı | miss ratio |
| 8 | çalışma kümesi | working set |
| 8 | soğuk başlangıç | cold start |
| 9 | başabaş noktası | break-even point |
| 9 | yer kirası | storage rent |
| 9 | erişim ücreti | access cost |
| 9 | son GiB'ın getirisi | marginal benefit |
| 10 | canlı küme | live set |
| 10 | duraklama | stop-the-world pause |
| 10 | kuşak varsayımı | generational hypothesis |
| 11 | dallanma tahmini | branch prediction |
| 11 | tahmini çalıştırma | speculative execution |
| 11 | yanlış tahminin bedeli | misprediction penalty |
| 12 | önbellek tutarlılığı | cache coherence |
| 12 | yanlış paylaşım | false sharing |
| 12 | satır sahipliği | line ownership |
| 13 | sıralı bölüm | serial section |
| 13 | kilit tutma süresi | lock hold time |
| 13 | performans aracı olarak iş kuralı | business rule as a performance lever |
| 14 | çekişme | contention |
| 14 | eşgüdüm bedeli | coherency |
| 14 | tepe noktası | peak |
| 15 | bölümleme anahtarı | partition key |
| 15 | yük çarpıklığı | skew |
| 15 | geride kalan görev | straggler |
| 16 | Little yasası | Little's law |
| 16 | eşzamanlılık ve paralellik | concurrency, parallelism |
| 16 | havuz | pool |
| 17 | doluluk | utilization |
| 17 | değişkenlik | variability |
| 17 | bekleme eğrisi | waiting curve |
| 18 | iki seçeneğin gücü | the power of two choices |
| 18 | bayat bilgi ve sürü davranışı | stale information, herd behavior |
| 18 | yakınlık | affinity |
| 19 | faydalı iş hacmi | goodput |
| 19 | büyütme çarpanı | amplification factor |
| 19 | metastabil arıza | metastable failure |
| 20 | geri basınç | backpressure |
| 20 | sınırlı kuyruk | bounded queue |
| 20 | geçici dalga ile kalıcı fazlalık | transient burst, standing overload |
| 21 | sabit ve değişken bedel | fixed and variable cost |
| 21 | grup kesinleştirme | group commit |
| 21 | uyarlamalı yığın | adaptive batching |
| 22 | sayfa bölünmesi | page split |
| 22 | yazma yerelliği | write locality |
| 22 | LSM ağacı | LSM-tree |
| 23 | seçicilik | selectivity |
| 23 | satır araması | key lookup |
| 23 | kapsayan indeks | covering index |
| 23 | geçiş noktası | tipping point |
| 24 | satır sayısı tahmini | cardinality estimation |
| 24 | parametreye göre saklanan plan | parameter sniffing |
| 24 | sağlam seçim | robust plan choice |
| 25 | bant genişliği ile gecikme | bandwidth, latency |
| 25 | yavaş başlangıç | slow start |
| 25 | bant ile gecikmenin çarpımı | bandwidth-delay product |
| 26 | gecikme odaklı ve iş hacmi odaklı işlemci | latency-oriented and throughput-oriented processor |
| 26 | boşaltma başabaşı | offload break-even |
| 26 | dallanma ayrışması | branch divergence |
| 27 | işlem yoğunluğu | operational intensity |
| 27 | çatı çizgisi | roofline |
| 27 | bellekle ve hesapla sınırlı iş | memory-bound, compute-bound |
| 28 | işlem başına enerji | energy per operation |
| 28 | güç duvarı | power wall |
| 28 | özelleşmenin başabaşı | specialization break-even |
| 29 | bellek içinde işlem | processing-in-memory |
| 29 | değişen maliyet terimi | changed cost term |
| 29 | yer değiştiren darboğaz | shifting bottleneck |

Yazılar arasında aynı kalan söyleyişler: hızlanma *kat* ile (eski süre / yeni süre), kısalma *ms* ile; "sıfıra indir"
sorusu; tek sorgu ve bölünmüş sorgu; tipik süre ve yavaş çağrıların eklediği. 3. yazıda *kuyruk* dağılımın uzun ucudur,
sırada bekleme anlamı ilk kez 16. yazıda kurulur. *Tavan*, bir makinenin kaldırabildiği en yüksek hızdır; *kâğıttaki* hesap,
*ölçülen* denemedir.

## Son çalışma raporu

**24 Aralık 2026, 1-30. yazılar.** Her yazıyı bir ajan yazdı; tam metni ilk kez gören bir okur, cevabı bilmeden tahmin yapan
bir okur, yalnız öğretici özeti gören bir okur ve kaynaklarla hesapları yeniden yapan bir denetçi üç tur sınadı. Son tur
bulgularını ana oturum elle kapattı.

| Yazı | Kelime | Öğretici özet | Şekil | Denetlenen bulgu | Ayakta / düzeltilen / düşen |
|---|---|---|---|---|---|
| 1 | 1.885 | 345 | 3 | 53 | 33 / 15 / 5 |
| 2 | 2.058 | 433 | 3 | 61 | 42 / 14 / 5 |
| 3 | 1.948 | 429 | 3 | 84 | 60 / 20 / 4 |
| 4 | 2.124 | 494 | 2 | 100 | 68 / 27 / 5 |
| 5 | 2.497 | 571 | 2 | 38 | 31 / 6 / 1 |
| 6 | 2.178 | 510 | 2 | 24 | 11 / 13 / 0 |
| 7 | 2.181 | 524 | 1 | 30 | 15 / 13 / 2 |
| 8 | 2.042 | 513 | 2 | 36 | 22 / 11 / 3 |
| 9 | 1.986 | 529 | 2 | 22 | 11 / 10 / 1 |
| 10 | 1.965 | 526 | 1 | 32 | 18 / 12 / 2 |
| 11 | 2.545 | 527 | 2 | 28 | 19 / 7 / 2 |
| 12 | 1.403 | 469 | 2 | 28 | 16 / 9 / 3 |
| 13 | 2.005 | 527 | 2 | 29 | 12 / 15 / 2 |
| 14 | 1.918 | 428 | 2 | 32 | 18 / 11 / 3 |
| 15 | 1.862 | 466 | 1 | 27 | 12 / 14 / 1 |
| 16 | 2.407 | 471 | 2 | 31 | 20 / 9 / 2 |
| 17 | 1.895 | 494 | 2 | 25 | 19 / 5 / 1 |
| 18 | 2.188 | 463 | 2 | 43 | 29 / 13 / 1 |
| 19 | 2.092 | 488 | 2 | 28 | 16 / 9 / 3 |
| 20 | 1.967 | 434 | 2 | 34 | 21 / 12 / 1 |
| 21 | 2.446 | 450 | 2 | 26 | 15 / 10 / 1 |
| 22 | 1.945 | 521 | 2 | 34 | 18 / 14 / 2 |
| 23 | 1.880 | 457 | 2 | 29 | 14 / 13 / 2 |
| 24 | 2.057 | 510 | 1 | 30 | 18 / 11 / 1 |
| 25 | 2.429 | 475 | 2 | 43 | 28 / 14 / 1 |
| 26 | 2.113 | 434 | 2 | 29 | 18 / 10 / 1 |
| 27 | 2.239 | 469 | 2 | 23 | 14 / 6 / 3 |
| 28 | 1.989 | 423 | 2 | 28 | 14 / 13 / 1 |
| 29 | 2.610 | 477 | 2 | 24 | 12 / 11 / 1 |
| 30 | 2.290 | 425 | 1 | 7 | 4 / 0 / 3 |

- **Açılış soruları:** dördü de yerinde kaldı. Eksik koşullar eklendi; 3. ve 4. yazıda cevabın yönünü sezdiren cümleler çıkarıldı.
- **Köprüler:** her yazının son sorusu bir sonrakinin açılışına çıkar; zincir 30. yazıda kapandı.
- **Doğrulanamayan:** soruların zorluğu ve yarım saatlik denemeler gerçek bir okurla sınanmadı; pilotun üç sorusu bunun için.
  Kaynak ve ölçüm sınırları [ARASTIRMA.md](ARASTIRMA.md)'dedir.
- **Sonraki tur:** yok; seri tamam.
