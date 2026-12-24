# "Sıfırdan Yüze: Yapay Zekâ" — Handoff

> Yaşayan devir dosyası: **yalnızca güncel operasyonel state** tutar. Kalıcı kurallar ve üretim
> ritmi `docs/seri/SOZLESME.md`'de (batch semantiği: §7), plan/prerequisite/tekrar/vaat defterleri
> `docs/seri/YOL-HARITASI.md`'de, UI listesi `content/series/roadmap.json`'dadır. Yeni oturum
> SIRASIYLA okur: (1) SOZLESME, (2) bu dosya, (3) YOL-HARITASI'nın sıradaki batch'le ilgili
> bölümleri. Üretim trigger'ı: `docs/seri/TRIGGER.md`. Tam metin ve öğretici özet nasıl yazılır:
> [ortak standart](../seri-ortak/STANDART.md); yazı bazında durum: [DURUM.md](../seri-ortak/DURUM.md).

Son güncelleme: 2026-12-24 · **118 yazının tam metni elden geçti, hepsinin öğretici özeti var;** ne değiştiği yazı yazı
[DURUM.md](../seri-ortak/DURUM.md)'de, sürdürmek için [TRIGGER.md](../seri-ortak/TRIGGER.md). Aşağıdaki metin ondan önceki son bakım
run'ını (2026-11-13) anlatır. Durum: **SERİ TAMAMLANDI — 1–118 yayında (kohort Batch 0 → Batch 28) · roadmap'te `planlandi` satırı yok · trigger bakım kipinde · bakım run'ı 8 tamamlandı (kararlar #308–#314; §4'ün üç katmanlı durum taraması yenilendi: yeni hakemli kalem, yeni düzeltme ilişkisi ve ölü bağlantı yok; 49'da bir künye düzeltildi) · kapsamın uzatılması kullanıcı kararıdır**

## Cursor ve güvenli başlangıç

| Alan | Değer |
|---|---|
| Yayımlanan son makale | 118 — `son-adim-haritayi-yeniden-cizmek` (yol haritasının son başlığı) |
| Sıradaki güvenli başlangıç | **Yok — üretilecek makale kalmadı.** `docs/seri/TRIGGER.md` bakım kipindedir: yeni makale üretmez, yeni başlık icat etmez (SOZLESME §7). Bir bakım run'ı yalnızca aşağıdaki "Açık borçlar"dan, SOZLESME §4'ün ön baskı durum kontrolünden ya da §5/§12 düzeltmelerinden iş alır. **Bağlayıcı numaralı koordinat yok; numarasız işaret yok; devrolan planlı tekrar yok** (Batch 28 hepsini kapattı ya da seriyle birlikte kapattı; bkz. YOL-HARITASI "Batch 28'de gerçekleşen tekrarlar") |
| Kapsamın uzatılması | **Kullanıcı kararıdır ve verilmedi.** Uzatma istenirse önce yol haritasına yeni faz ve başlıklar yazılır (SOZLESME §7), kategori ve level kararları verilir; ancak ondan sonra trigger üretim kipine döner. Sıradaki kohort o durumda `classification_batch: 29`, `readingOrder` 119 olur |
| Sıradaki kohort | Yok (uzatma kararı verilirse `classification_batch: 29`) |
| Rotalar | `/seri` (giriş + yol haritası), `/seri/[slug]` (okuyucu). **BOUN serisi `/boun` altındadır, `/seri-boun` değil** |
| İçerik sözleşmesi | `content/series/catalog.json` + `content/series/articles/**` + `content/series/assets/<slug>/*.svg` |
| Kod dokunuş noktaları | `src/lib/content/series.ts`, `series-roadmap.ts`, `rehype-inline-svg.ts`; ReaderShell `basePath/listTitle/listSubtitle/homeHref`; dashboard seri kartı; `validArticleIds` kataloglardan **kendiliğinden** türer |
| Araçlar | `tools/series/check-series-content.cjs`, `check-series-svg.cjs`, `sync-series-hashes.cjs`, `entegre-batch.cjs`. **Batch 27–28'in ek ölçerleri oturum scratchpad'indeydi ve kalıcı değil** (bilerek; bkz. Açık borçlar). Yeniden yazılması gerekenler "Ölçer betikleri" bölümünde |
| Level bandı | 1–10 `beginner`; 11–90 `intermediate`; **91'den itibaren `advanced`** (kararlar #19, #201) |
| Kategori bandı | 1–5 `foundations`; 6–20 `models-and-training`; 21–28, 30, 31–40 `reasoning-and-memory`; 29 ve 41–60 `agents-and-retrieval`; 61–80 `safety-and-evaluation`; 81–90 `multimodal-and-future`; 91–102 `foundations`; 103–109 `models-and-training`; 110–113 ve 116–118 `multimodal-and-future`; **114–115 `case-studies`** (kararlar #50, #65, #85, #98, #107, #122, #128, #135, #142, #148, #160, #168, #176, #192, #200, #209, #219, #225, #233). **`case-studies` klasörü Batch 27'de açıldı ve kod değişikliği gerekmedi (karar #241); kontrollü sözlükteki yedi kategorinin tamamı artık kullanımda.** Okuma listesinde Batch 27 kohortu iki öbeğe bölünüyor (111–113 `multimodal-and-future`, 114 `case-studies`) ve render'da doğrulandı; `reading-list-groups.test.ts` çalıştırıldı ve geçti |

## Editoryal yenileme turu (2026-09-25) — kararlar #247–#253

Kullanıcının açık talebiyle 1–114'ün **tamamı** gerçek gövdeleri, şekilleri ve kaynaklarıyla
yeniden okundu; düzeltmeler uygulandı ve kalıcı kurallar SOZLESME v2.2'ye yazıldı. Yöntem: faz
başına bir denetim ajanı (AI'da 12 küme) okudu, gerekli yerde doğruladı ve düzeltti; kabul ana
oturumda diff üzerinden verildi; kalan slogan kalıpları tek bir üslup ajanıyla temizlendi.
Tur cursor'ı değiştirmedi; 115–118 ondan sonra Batch 28'de yayımlandı ve bu turun kuralları altında yazıldı.

- **Sonuç:** 43 yazı anlamlı biçimde revize edildi ve "gözden geçirildi" işareti aldı
  (2, 3, 9, 13, 14, 16, 17, 18, 19, 28, 30, 33, 34, 40, 42, 43, 54, 57, 63, 67, 69, 71, 72, 73, 74,
  75, 81, 83, 86, 89, 92, 94, 95, 96, 97, 101, 103, 104, 105, 106, 107, 109, 112); 69 yazıda yerel
  düzeltme (kalıp, terim, tek sayı/künye, köprü), 64 ve 66'da değişiklik yok. İlk 10'un
  değerlendirmesi: bugünkü seride "sezgi katmanı" işini görüyorlar ve 91–97, 100, 103 onların
  sayılarını girdi olarak kullanıyor; eksik köprüler (1'in seri tanıtımı v2 eksenlerini anmıyordu,
  2'nin eşik kurulumu 95'e bağlanmıyordu, geriye yayılım seride hiç sayılarla işlenmemişti)
  kapatıldı; kalıp cümleler (makale başına 6–10) temizlendi; numaralı sözlerinin tamamı ödenmiş.
- **#247 Revizyon işareti:** `revised_at` + `revision_note` frontmatter alanları, katalog kopyası
  `sync-series-hashes.cjs --write` ile; okuyucuda metnin üstünde sakin satır, revizyondan önce
  okumuş okura "Sen okuduktan sonra…" ve listede "yenilendi"; ilerleme verisine yazmaz
  (SOZLESME §12; kod `src/lib/content/revision.ts`, `src/components/reader/revision-notice.tsx`;
  e2e `tests/e2e/series-revision.spec.ts`).
- **#248 Hash tanımı:** `content_hash` artık satır sonları LF'ye normalleştirilerek hesaplanır;
  eski hash'ler çalışma kopyasının CRLF'sine bağlıydı. Bütün hash'ler bu turda yeniden yazıldı.
- **#249 Şekil tabanı 2 → 1:** kota kaldırıldı (şekillerin ~üçte ikisi SVG'ye çizilmiş tablo ya da
  düzyazıydı). Tablo–şekil tekrarı yasak; kavramın biçimi varsa şekil onu çizer (SOZLESME §6).
- **#250 Mekanik kapılar:** `check-series-content.cjs` kalıp listesi, ondalık eki, okura sızan
  üretim dili ve alt metin uyarısı; `check-series-svg.cjs` alt kenar payı 8 (17 SVG'nin viewBox'ı
  bu yüzden birkaç birim uzatıldı, hiçbir öğe yer değiştirmedi).
- **#251 Terim kararları:** kavram "hibrit arama"dır (29), 44'teki "melez getirme" ve şekil etiketi
  buna çekildi; "konfabülasyon" ilk kez 17'de, 65 yeniden gloss'lamaz; "kalibrasyon"un
  Kalai–Vempala'daki dar anlamı 17'de ayrıca adlandırılır; "hoşgörülü bulma oranı" (43) deftere
  girdi.
- **#252 Başlık istisnası:** 78'in ilk başlığı "Beş makale önce açık bırakılan soru" olgusal olarak
  yanlıştı (soru 5. makalede bırakılmıştı) → "Beşinci makalenin açık bıraktığı soru". Bu başlıkta
  kayıtlı okuma konumu olan okur metin çıpasıyla geri döner. Başka başlık değişmedi.
- **#253 Özet hizalaması:** gövdesi düzeltilen yazılarda özet gövdeyle çelişiyordu ve frontmatter +
  katalogda birlikte güncellendi: 34, 60 (olgu hatası: "en pahalı üçüncü" → ajansız hattın iki
  katı), 67, 69, 73, 75, 77, 92, 94, 95, 105. YOL-HARITASI'nın bağlayıcı olgu kayıtlarında
  (LaMDA 17,8; 558 deneme; Thakur; özellik başına boyut) ve terim defterinde düzeltmeler işlendi.
- **Önemli olgu düzeltmeleri (örnek):** Eckart–Young hatasının normu (92), en iyi-n KL'nin üst sınır
  olduğu (94), EO 14110'u kaldıran belge EO 14148 ve Kaliforniya SB 53 (69), hizalama taklidinin
  25 modellik tekrarı (67), Whisper karşılaştırmasının yönü (82), çatı çizgisi ilişkisinin yönü
  (89), OPT'nin 35 yeniden başlatmasının donanım arızasına ait olması (8, 109), A-Lab düzeltmesi
  (113), Dijkstra'nın negatif kenar örneği ve Master teoreminin baskı farkı (BOUN).

## Serinin tamamlanmış state'i (Batch 28, 2026-09-26) — kararlar #254–#264

118 yol haritasının son başlığıydı ve yayımlandı; `roadmap.json`'da `planlandi` satırı kalmadı. Seri
"tamamlanmış / yeniden planlama gerektirir" state'indedir (karar #254):

- **Trigger bakım kipinde.** `docs/seri/TRIGGER.md` BOUN'un 2026-09-12 emsaliyle yeniden yazıldı; `BATCH`
  satırı tarihsel olarak duruyor ama yeni makale üretmiyor. Bir bakım run'ının iş kaynakları: (1) aşağıdaki
  "Açık borçlar", (2) SOZLESME §4'ün ön baskı durum kontrolü — özellikle 115–117'nin dokuz hakemsiz kalemi
  (karar #263) ve daha eski batch'lerin hakemsiz kalemleri, (3) okurdan ya da denetimden gelen olgu hataları
  (§5; anlamlı revizyonsa §12 işareti). Bakım run'ı yeni başlık **icat etmez**.
- **Tek kod dokunuşu `/seri` giriş sayfasının `footerNote`'u oldu** (`src/app/seri/page.tsx`): "Seri
  tamamlandı; bundan sonrası düzeltme ve güncellemedir. Gözden geçirilen yazılar metnin üstünde işaretlenir."
  Seri sayısı dili kullanılmadı.
- **Kapsamın uzatılması kullanıcı kararıdır; verilmedi.** Uzatma istenirse sıra: yol haritasına faz ve
  başlıklar (SOZLESME §7), kategori ve level kararları, HANDOFF'un cursor'ı, TRIGGER'ın üretim kipine dönmesi.
- **Sonraki bağlayıcı karar numarası #315'tir** (bakım run'ı 8 #308–#314'ü; bakım run'ı 7 #302–#307'yi; bakım run'ı 6
  #295–#301'i; bakım run'ı 5 #289–#294'ü; bakım run'ı 4 #282–#288'i; bakım run'ı 1 #265–#269'u, bakım run'ı 2 #270–#274'ü,
  bakım run'ı 3 #275–#281'i kullandı).
- **Batch 28'in yayımlanmış makalelere dokunuşu (karar #257, revizyon işaretsiz):** 58 (CaMeL → IEEE SaTML
  2026), 71 (HLE → Nature 649), 108:81 (atıf 101 → 96), 1 (Turing künyesine cilt/sayfa), 80 (Mökander yılı
  69 ile hizalandı). **49 bilerek değiştirilmedi** (karar #256).

## Bakım run'ı 1 (2026-09-26) — kararlar #265–#269

TRIGGER bakım kipinde ilk kez çalıştırıldı. Yeni makale ya da başlık üretilmedi; iş yalnızca aşağıdaki eski "Açık
borçlar" listesinden ve SOZLESME §4'ün ön baskı durum kontrolünden alındı. Ayrıntı YOL-HARITASI kararları #265–#269'da.

- **Ön baskı durum taraması (#265):** 211 benzersiz hakemsiz/ön baskı kalemi tarandı. **21'i hakemli çıktı** ve
  künyeleriyle gövdedeki niteleme cümleleri değişti. 13'ü yalnızca hakemli çalıştay, 7'sinin etiketi başka nedenle
  yanlıştı. Hepsi düzeltildi.
- **Etiket, bağlantı ve bir yazar düzeltmesi (#266):**
  - RAND raporlarının etiketi değişti, 1'in Samuel kaynağı özgün sayfaya taşındı.
  - Jamba künyesi ICLR 2025 imzasına çekildi, 70'in ölü METR bağlantısı onarıldı.
  - **Salvi ve ark.'nın 2026-09-03 yazar düzeltmesi 68'in sonucunu değiştirdi.**
- **Sayı doğrulaması (#267):** 30 makale–kaynak çifti tarandı.
  - 205 bulgunun 115'i doğru çıktı; 10 BLOCKER, 39 MAJOR, 37 MINOR düzeltildi.
  - BLOCKER'lar ana oturumda birincil metinden yeniden doğrulandı.
- **Revizyon işareti (#268):** 19, 41, 68, 81, 105, 109, 111, 112.
- **Öteki kapanışlar:**
  - 79–82 prerequisite satırları eklendi.
  - 200 kelimeyi aşan dört alt metin ≤ 120'ye indi.
  - 67'nin Şekil 3'ünde yayımlandığından beri eksik olan yedinci satır çizildi.
  - 101'deki "110 bildirinin 3'ü" cümlesi kaynağına (ACL 2018, ACL 2017 bildirileri) bağlandı.
  - 102'nin Gundersen–Kjensmo sayfa aralığı ve 37'nin Bellman sayı numarası tamamlandı.
  - 12, 73 ve 87'deki Gudibande ve ark. bağlantısı tek kimliğe (ICLR proceedings) indi.
- **Süreç (#269):** iki sınırlı workflow kullanıldı (10 + 4 salt okunur ajan). Kararlar ve düzeltmeler ana oturumda
  verildi.
  - İkinci workflow ana oturumun diff'inde 38 bulgu buldu (2 BLOCKER); çoğu eksik yayılımdı, hepsi uygulandı.
  - **Kapılar:** iki repo kapısı temiz; `pnpm typecheck` 0; 764/764 test; `pnpm build` exit 0 (izole kopyada).
  - **Render:** 21 şekil light/dark PNG; 20 sayfa × 3 genişlik × 3 temada DOM ölçümü sorunsuz.
  - Commit yapılmadı; commit kullanıcıya ait.

## Bakım run'ı 2 (2026-09-27) — kararlar #270–#274

TRIGGER bakım kipinde ikinci kez çalıştırıldı; yeni makale ya da başlık üretilmedi. Kullanıcı ultracode demedi:
workflow ve yardımcı ajan kullanılmadı, bütün taramalar, kararlar ve düzeltmeler ana oturumda. Ayrıntı YOL-HARITASI
kararları #270–#274'te.

- **Tarihe bağlı borçlar ve ön baskı durumu (#270):** NeurIPS 2026'nın kabul dökümü yayımlanmıştı. 1.499 künyenin
  tamamı onunla ve ICLR, ICML, COLM, ECCV, CVPR 2026 listeleriyle eşleştirildi.
  - Tek yeni hakemli kalem: **66'daki Persona Vectors → "NeurIPS 2026'ya kabul edilmiş bildiri"**.
  - (a)'daki altı kalemin hiçbiri kabul edilmemiş; etiketleri doğru.
  - ICML 2026'nın PMLR cildi (numarası 306) hâlâ yok; COLM 2026 6–9 Ekim'de.
- **Crossref `updated-by` taraması (#271):** 327 DOI'nin tamamı sorgulandı; 325'inin başlığı künyeyle tutuyor.
  - Yedi düzeltme ilişkisinin altısı ya işlenmişti ya da seriye dokunmuyor (Shumailov, H-ARC, Armstrong–Sotala,
    Ioannidis).
  - **Yeni:** Science'ın Costello ve ark. için 11 Haziran 2026 tarihli **endişe notu** 68'e işlendi.
  - 68'e revizyon işareti kondu (kanıt sınırı, §12).
- **Bağlantı hedefi taraması (#272):** DOI'siz 1.012 bağlantının hedefi künyeyle karşılaştırıldı.
  - Beş NeurIPS 2024 adresi 404 veriyordu (73, 76, 78).
  - 76'daki CAST bağlantısı başka bir OpenReview forumuna gidiyordu.
  - 77'deki OLMoTrace DOI'si hiç yoktu ve yazar listesi arXiv sürümündendi.
  - 77'deki Datamodels künyesi ön baskının başlığını taşıyordu.
  - Hepsi düzeltildi, işaretsiz (bağlantı/künye onarımı).
  - ICLR 2017'nin üç OpenReview kimliği için bağımsız kanal yok.
- **Borç (d) ve (e) bilgi notuna indi (#273):**
  - (d) Mikro-GPT'nin kodu hiçbir yerde yok ve şartname başlatmayı sabitlemiyor; yeniden koşmak soruyu çözemez.
  - (e) LASER'in bildiri PDF'i ve arXiv sürümü aynı tutarsızlığı taşıyor.
- **Kapılar (#274):** iki repo kapısı temiz; `pnpm typecheck` 0; 764/764 test; `pnpm build` exit 0 (izole kopyada).
  Değişen altı sayfa × 3 genişlik × 3 temada Playwright ölçümü sorunsuz; 68'in revizyon satırı render ediliyor.
  Commit yapılmadı.

## Bakım run'ı 3 (2026-10-26) — kararlar #275–#281

TRIGGER bakım kipinde üçüncü kez çalıştırıldı; yeni makale ya da başlık üretilmedi. Aynı sabah bir oturum taramayı
bitirip 68'i düzeltmiş, doğrulama sürerken kapanmıştı; bu run onun verisini yeniden kullandı, kararları baştan verdi.
Ultracode açıktı: iki sınırlı, salt okunur workflow (9 doğrulama + 3 diff denetimi ajanı); kararlar ve düzeltmeler ana
oturumda. Ayrıntı YOL-HARITASI kararları #275–#281'de.

- **Sabah oturumu ve 68 (#275):** Science, Costello ve ark. için 22 Ekim 2026'da düzeltme yayımladı ve endişe notunu geri
  aldı.
  - 68'in paragrafı erratum metniyle yeniden yazıldı: eleme hatası iki deneyin örneklemini etkiledi; birinci deneyden
    ayrıca 15 satır çıktı; etkiler 16,76 → 16,55 ve 12,30 → 12,84; MK Ultra alt grubu farkı anlamsız.
  - Disiplin maddesi, özet ("yaklaşık yüzde 20"), katalog kopyası ve künye de güncellendi.
  - **Revizyon işareti `2026-10-26`.** Sabah değişikliği hash senkronu olmadan commit edilmişti (bug-926); senkronlandı.
- **Borçlar (#276):**
  - (b) PMLR 306 (18, 57, 59, 60, 77) ve (c) COLM 2026 (72, 73; bağlantı `proceedings.colm.cc`) kapandı.
  - (h) EMNLP 2026'da eşleşme yok; kapandı.
  - (f) Persona Vectors ve Min-p (TMLR kararı bekliyor) açık.
- **Ön baskı durumu (#277):** iki yeni hakemli kalem çıktı.
  - PowerInfer-2 → **NeuronInfer**, IEEE TC erken erişim (88; künye ve gövde).
  - Das ve ark. → DLSP 2025 / IEEE SPW (72; çalıştay etiketi).
  - "SuperIntelligence – Robotics – Safety & Alignment" dergisi yeniden yayımdır; hakem kanıtı değildir.
- **Crossref (#278):** 330 DOI tarandı; yeni olan yalnız Costello. İki yazar listesi düzeltildi: 68 Biorisk, 73 Wang
  ve ark.
- **Bağlantı ve kimlik (#279):**
  - İki ölü ve bir kırılgan Llama adresi `dev.meta.ai`'ye taşındı.
  - Samuel 1959 bağlantısı 1967 tarihli II. bölüme gidiyordu; Minsky–Papert bağlantısı bir arama sayfası, Rosenblatt
    bağlantısı 1988 yeniden basımıydı. Üçü de düzeltildi.
  - **İki kimlikle bağlanan 19 çalışma tek resmî kayda birleştirildi.**
  - 16 künyede yazar, 9'unda başlık bağlanan sürüme getirildi. Takma adlar ve klasik eserlerin ücretsiz kopyaları
    değişmedi.
- **Olgu (#280):** 69'daki "aynı on dört geliştirici" yanlıştı: ilk turda 10, ikinci turda 14 geliştirici puanlandı,
  "aynı" olan 100 gösterge. İşaretsiz düzeltildi.
- **Kapılar (#281):**
  - `sync-series-hashes`, `check-series-content --warnings` ve `check-series-svg` temiz.
  - `pnpm typecheck` 0; 841/841 test; `pnpm build` exit 0 (`/seri/[slug]` 118 yol, izole kopyada).
  - 44 sayfa × 3 genişlik × 3 temada 396 ölçüm sorunsuz; iki yanlış alarm açıklandı (#281).
  - Commit yapılmadı; kullanıcı aynı gün `e323271` olarak commit etti.

## Bakım run'ı 4 (2026-10-26, öğleden sonra) — kararlar #282–#288

TRIGGER bakım kipinde dördüncü kez çalıştırıldı; yeni makale ya da başlık üretilmedi. Run 3 sabah bitip commit edildiği için
üç katmanlı tarama tekrarlanmadı; run **dördüncü bir katman** açtı: birincil kaynakla olgu denetimi. Ultracode açıktı: üç
sınırlı, salt okunur workflow (10 denetim + 10 şüpheci + 3 diff denetimi ajanı); kararlar ve düzenlemeler ana oturumda. Run
ortasında bilgisayar kapandı; diff denetimi yeniden koşuldu, öteki işler kayıpsızdı. Ayrıntı YOL-HARITASI #282–#288'de.

- **Borçlar (#282):** (f), (i), (j) öğleden sonra yeniden denendi, değişmedi.
- **Olgu denetimi (#282, #283):** 61–80'den 16 makale (61, 63, 68, 76 hariç), 1.316 iddia; 186 bulgu → şüpheci 172'sini
  doğruladı ya da düzeltti, 14'ünü reddetti → ana oturum 257 düzenleme. Ağır olanlar:
  - 62'de iki sütun başlığı yer değiştirmişti, tablonun sonucu tersine dönüyordu.
  - 66'da Fanous'un bulgusu ters aktarılmıştı; 71'de "harfi kaldırmak yanlılığı siler" disiplini yanlıştı.
  - 64'te elli iki bin örnek insan değil öğretmen model yazımıydı; sandviç kazancı yirmi değil yaklaşık on puan.
  - 73, 80, 67, 69, 70'te koşul, niceleyici ve atıf düzeltmeleri; 110'daki "77. makalede" geri göndermesi 74 oldu.
- **Zamana bağlı iddialar (#284):** 611 cümle tarandı, 18 bulgu.
  - 68'in "bugünkü siber sınır" cümlesi eskimişti (AIxCC 2025, sağlayıcı raporları 2026).
  - 54'te masaüstü farkı (83,4 ↔ insan 72,4), 69 ve 20'de şeffaflık endeksinin 2025 turu (58 → 40).
  - 70'te iki çerçevenin 2026 sürümleri not edildi.
- **Ön baskı durumu (#285):** OpenAlex + Crossref bibliyografik arama, 198 çalışma; yeni hakemli kalem yok.
- **Revizyon işareti (#286):** 54, 62, 64, 66, 67, 68, 69, 71, 73, 80 → `2026-10-26`. Üzerine yazılan eski notlar
  (§12 geçmiş kaydı):
  - 54 (2026-09-25): "İnsan ile ajan arasındaki farkın ölçüm tarihine bağlı olduğu eklendi; Şekil 3 masaüstünde Eylül
    2025'te bildirilen 61,4'ü koşuluyla gösteriyor."
  - 67 (2026-09-25): "Hizalama taklidinin 25 modellik tekrarı ve entrika araştırmasına yöneltilen yöntem eleştirisi
    eklendi; kaynakların kökeni ve kanıt gücü açıkça yazıldı."
  - 68 (2026-10-26, run 3): "Komplo inancı deneyinin Ekim 2026 düzeltmesi işlendi: dergi endişe notunu geri aldı, ana sonuç
    değişmedi; anlamlılığını yitiren tek yan bulgu yazıldı." (yeni not bunu ve siber güncellemeyi birlikte taşıyor)
  - 69 (2026-09-25): "AB Yasası takvimine para cezası yetkisinin 2026'da başladığı eklendi; 'tek bağlayıcı metin' iddiası
    Kaliforniya'nın 2026 yasasıyla düzeltildi."
  - 71 (2026-09-25): "Standart hata sezgiyle kuruldu (neden √(p(1−p)), neden √n); sayı yığınları sadeleşti; 0,4 puanın
    ±0,8'i aştığını söyleyen hatalı cümle düzeltildi."
  - 73 (2026-09-25): "Kappa'nın şans düzeltmesi aynı yüzde 80'in iki zıt sonucunu veren bir hesapla anlatıldı; 'iki kat
    veri' sınırının koşulu doğru yazıldı."
- **Katalog, şekil, kelime bandı (#287):**
  - 115–118'in katalog özetleri Batch 28'den beri taslaktı ve okura o gösteriliyordu (bug-932). 19 özet kataloğa senkronlandı.
  - 15 şeklin `aria-label`'ı eşitlendi.
  - 67, 71 ve 72 düzeltmelerle 3.500'ü aşmıştı; düzeltme geri alınmadan kısaltıldı.
- **Kapılar (#288):** üç repo kapısı temiz; `pnpm typecheck` 0; 841/841 test; `pnpm build` exit 0 (`/seri/[slug]`
  118 yol, izole kopyada). Render sonucu #288'de. Commit yapılmadı.

## Bakım run'ı 5 (2026-11-02) — kararlar #289–#294

TRIGGER bakım kipinde beşinci kez çalıştırıldı; yeni makale ya da başlık üretilmedi. Kullanıcı ultracode demedi: run 2'nin
emsaliyle workflow ve yardımcı ajan kullanılmadı, taramalar, okumalar, kararlar ve düzenlemeler ana oturumda. Run 4'ten bir
hafta sonra üç katmanlı tarama yenilendi, borçlar yeniden denendi ve olgu denetimi 41–60'tan altı makaleyle sürdü. Ayrıntı
YOL-HARITASI #289–#294'te.

- **Borçlar (#290):** (f), (i), (j) 2026-11-02'de yeniden denendi, değişmedi.
- **Ön baskı durumu (#290):** TMLR'nin kendi listesi bir yeni hakemli kalem verdi: **Wan ve ark., The 2025 Foundation Model
  Transparency Index — TMLR, Ağustos 2026.** 20 ve 69'da künye ve gövde güncellendi (sayılar arXiv v1'den). Run 4 bu kaynağı
  eklerken TMLR'ye bakmamıştı (bug-945). ACL Anthology, PMLR v300–350, Crossref bibliyografik arama (199) ve OpenAlex (100/199)
  yeni kalem vermedi. Peng (2023) ve Becker (2025) hâlâ ön baskı; 55'teki cümle tarihlendi.
- **Crossref ve bağlantılar (#291):** 336 DOI'de yeni `updated-by` yok. 653 web bağlantısından yalnız `derczynski.com`'un
  sertifikası 29 Ekim 2026'da dolmuş (4'teki Gage kopyası; izlemede).
- **Olgu denetimi (#292):** 51, 53, 55, 56, 59, 60 — 94 künyenin 88'i tam metinle; 49 düzenleme. Ağır olanlar:
  - 55'te SWE-agent'ın Lite maliyeti kendi tablosunda 1,67 $ (2,51 AutoCodeRover'ın hesabı), "üçte bir maliyet" aslında beşte
    bir, Şekil 2'nin H noktası "sağ altta" deniyordu.
  - 51'de bütçe başarısız bölümlerin hepsini değil bütün görevlerin üçte birini kesiyor; sprey örneği altı eylem.
  - 57 ve 60 SWE-agent'ın altı koşusunu 55'te olmayan bir bilgi gibi çağırıyordu; 56 51'de olmayan bir sınırı, 60 49'un
    SHOULD'unu "şart koşma" diye aktarıyordu.
  - 60'ta önbellek belgeleri Kasım 2026'ya tarihlendi (bir sağlayıcının en yeni modellerinde okuma 0,05/0,025).
- **Revizyon işareti (#293):** yalnız 51 → `2026-11-02`. 59'un özeti gövdeyle hizalanıp kataloğa taşındı.
- **Kapılar (#294):** iki repo kapısı ve hash senkronu temiz; `pnpm typecheck` 0; 841/841 test; `pnpm build` exit 0 (izole
  kopyada). Render: değişen 9 sayfa × 3 genişlik × 3 tema, 81 satır sorunsuz; 51'in revizyon satırı görünüyor. SVG'ye
  dokunulmadı. Commit yapılmadı.

## Bakım run'ı 6 (2026-11-02) — kararlar #295–#301

TRIGGER bakım kipinde altıncı kez çalıştırıldı; yeni makale ya da başlık üretilmedi. Kullanıcı tek run istedi: olgu denetimi
döngüsünün kalan dört aralığı ayrı run ya da "devam" beklemeden aynı run'ın iş paketleri. Ultracode yoktu; workflow ve
yardımcı ajan kullanılmadı, okumalar, kararlar ve düzenlemeler ana oturumda. Run, compact'lar arasında
`docs/seri/BAKIM-RUN6.md` kontrol dosyasıyla taşındı (paket ve makale bazında durum, kanıt, engel, günlük). Run 5'in commit
edilmemiş değişikliklerine dokunulmadı. Ayrıntı YOL-HARITASI #295–#301'de.

- **Olgu denetimi (#295–#299):** 86 makale, 842 künye, 92 düzenleme; döngünün ilk turu 1–118'de tamamlandı.
  - A — 42, 48, 49, 50, 52, 54, 57, 58 (44 düzenleme): 52'de LATS'in en iyi-k'si elli, 57'de GAIA 30,3 ve DevAI'de yalnız iki
    ajan, 58'de ARE'nin yansıma (%15) ve ağaç (%20) sayıları karışmıştı; 54'ün sağlayıcı belgesi değişmişti (özet ve katalog dâhil); 57'nin
    SVG metni.
  - B — 81–102 (38 düzenleme): 87'de Hinton örneğinin 3 ile 7'si yer değiştirmişti; 81'de Idefics2'nin metni kendi tablosuyla
    çelişiyor (tablo esas, SVG metni dâhil); 90'da PUE'nin kapsamı; 99'da nedensellik dili; 98'de üç sayı ve koşul.
  - C — 1–40 (1 düzenleme): 12'de "on üç bine yakın"; 39 makale düzeltmesiz.
  - D — 103–118 (7 düzenleme + 1 yayılım): 110'da sıkıştırma ve ayrım ölçüleri karışmıştı (gövde, alt metin, SVG'nin
    kutusu ve "sonuç" hücresi — sonuncusu PNG incelemesinde yakalandı); 114'te
    Chinchilla "yirmi kat token" değil dört kattan fazla; 111'de RT-2'nin ortalaması; 100'ün 11'e geri göndermesi.
  - 14 yanlış ya da fazla güçlü geri gönderme (§5; run 6 15 saymıştı — 97→16 "cetvel arayışı" kararı yanlış alarmdı, 16'da
    bu adla bir başlık var; metin geri alınmadı, #305). `src5.py` beş kaynağı yanlış indirdi; kimlik denetimi hepsini
    yakaladı, hiçbir makale yanlış kaynakla denetlenmedi (bug-955).
- **Borçlar ve dış denetimler (#300):** (f), (i), (j) 11:42'de yeniden denendi, değişmedi; OpenReview API'si 403 verdi.
  `derczynski.com`'un sertifikası hâlâ dolmuş → 4'ün Gage bağlantısı aynı belgenin Wayback kopyasına taşındı (kapandı).
  OpenAlex'in kalan 99 çalışması tamamlanamadı (429, anahtarsız günlük bütçe). AAAI OJS'nin bot doğrulama sayfası
  atlatılmadı; başka kopyalar kullanıldı.
- **Revizyon işareti (#301):** konmadı — düzeltmelerin hepsi koşul, niceleyici, sayı, ölçü adı, geri gönderme ya da bağlantı
  onarımı; hiçbirinde okurun çıkardığı ders değişmedi.
- **Kapılar (#301):** hash senkronu, `check-series-content --warnings` ve `check-series-svg` (346 diyagram) her aralık sonunda
  temiz; izole kopyada `pnpm typecheck` 0, 841/841 test (43 dosya), `pnpm build` exit 0 (194 statik sayfa); son düzeltmeden
  sonra üçü yeniden koşuldu, aynı sonuç. Render: değişen 30 sayfa × 3 genişlik × 3 tema, 270 satır temiz (ölçerin "eksik"
  saydığı 5 dizge alt metin olarak `aria-label`'da, 42'nin 375 px'teki 20 öğesi kendi kabında kayan tablo — ikisi de
  tarayıcıda doğrulandı). Değişen üç SVG açık ve koyu temada çekildi; 110'un incelemesi şeklin "sonuç" hücresindeki
  genellemeyi yakaladı, düzeltildi. Commit yapılmadı.

## Bakım run'ı 7 (2026-11-03) — kararlar #302–#307

TRIGGER bakım kipinde yedinci kez çalıştırıldı; yeni makale ya da başlık üretilmedi. Run 5–6 kullanıcı tarafından `5d8d837`'de
commit edilmişti. Kullanıcı tek run istedi: ilk turda tam denetlenmeyen on makale, ardından 41–80'in riskli noktalarına
kaynak temelli ikinci denetim, dış borçların kontrollü yeniden denenmesi. Ultracode yoktu; workflow ve yardımcı ajan
kullanılmadı. Run, compact'lar arasında `docs/seri/BAKIM-RUN7.md` kontrol dosyasıyla taşındı; `BAKIM-RUN6.md` geçmiş kanıt
olarak değiştirilmedi. Ayrıntı YOL-HARITASI #302–#307'de.

- **Tam denetim (#303):** 41, 43–47, 61, 63, 68, 76 — 168 künye, 32 düzenleme; 63, 68 ve 76 düzeltmesiz.
  - 43'te Big-ANN Şekil 2'nin sayıları iki parkurun en iyisi değil taban çizgileri ve iki ayrı dizin (bellekte FAISS, diskte
    DiskANN); şekil farkı "algoritmadan değil bütçeden" diye okutuyordu (gövde, alt metin, SVG). Revizyon işareti.
  - 41'de LAMA tablosu BERT-large'ın, 63,5 DrQA'nın; 44'te RankGPT'nin öğretmeni ChatGPT; 45'te RGB, RAGTruth ve veriden
    metin sayılarının modeli, CRAG Görev 3'ün web + bilgi grafiği hattı (SVG etiketi dâhil).
  - Dört geri gönderme (46 ×2, 47, 61); 47'nin sağlayıcı belgesi Kasım 2026'da yeniden okunup tarihlendi.
- **İkinci denetim (#304):** S1 run 4'ün anlam değiştiren düzeltmeleri (14 makale) kaynaktan yeniden okundu, hepsi tutuyor —
  iki koşul eklendi (62'de Brahman tablosunun "sistem istemi olmadan"ı, 79'da Andriushchenko ve ark.'nın R2D2'si); S2
  61–80'in 309 açık geri göndermesi, dört düzeltme (66, 67, 78 ×2); S3 run 4–6'nın 535 eski dizgesi, bir gerçek yayılım (74'ün
  alt metni ve SVG'si); S4–S5 düzeltmesiz.
- **Düzeltme kaydı (#305):** run 6'nın 97→16 "cetvel arayışı" kararı yanlış alarmdı — 16'da "## Cetvel arayışı" başlığı var,
  grep büyük harfi kaçırmıştı. 97'nin yeni ifadesi 16'yla tutarlı olduğu için metin geri alınmadı; run 6'nın yanlış geri
  gönderme sayısı 14, run 5–6 toplamı 18 (run 6 bölümü ve dersleri düzeltildi).
- **Borçlar (#306):** OpenAlex'in 99 çalışması tamamlandı (429 yok, yeni hakemli kalem yok) → borç kapandı. (f), (i), (j)
  değişmedi. Bot ve doğrulama sayfaları atlatılmadı (INRIA HAL, AAAI OJS, OpenReview, EUR-Lex); resmî ya da açık kopyalar
  kullanıldı.
- **Revizyon, kapılar ve render (#307):** yalnız 43 → `2026-11-03`. İki repo kapısı ve hash senkronu temiz; izole kopyada
  `pnpm typecheck` 0, 841/841 test, `pnpm build` exit 0 (194 sayfa). Değişen 13 sayfa × 3 genişlik × 3 tema temiz (ölçer
  uyarıları alt metin ve kendi kabında kayan tablo); erişilebilirlik 13 sayfa × 3 tema, 0 sorun; 228 bağlantının 21'i
  yayıncı bot koruması (Crossref başlığı tutuyor). PNG turu 74'ün şeklinde önceden var olan bir kutu taşmasını yakaladı,
  yerleşim onarıldı (metin aynı). Commit yapılmadı.
- **§12 geçmiş kaydı — 43'ün üzerine yazılan eski notu (2026-09-25):** "Ürün kuantizasyonu neden vektörü böldüğüyle sezgiden
  kuruldu; örnekteki hata açıklaması ve şekli düzeltildi, hoşgörülü bulma oranı tanımlandı."

## Bakım run'ı 8 (2026-11-13) — kararlar #308–#314

TRIGGER bakım kipinde sekizinci kez çalıştırıldı; yeni makale ya da başlık üretilmedi. Kullanıcı yalnız TRIGGER'ı çalıştırdı,
ek talimat vermedi: run olgu denetimi açmadan SOZLESME §4'ün üç katmanlı durum taramasını yeniledi, borçları yeniden denedi ve
kapıları koştu. Run 7 `c70a1c1`'de commit edilmişti; arada public lansman ve UX premium turu main'e girdi, seri içeriğine
dokunulmadı. Ultracode yoktu; workflow ve yardımcı ajan kullanılmadı. Run `docs/seri/BAKIM-RUN8.md` kontrol dosyasıyla taşındı.
Ayrıntı YOL-HARITASI #308–#314'te.

- **Borçlar (#309):** (f), (i), (j) 12:45'te yeniden denendi, değişmedi. neurips.cc gün boyu 500 verdi (tarayıcıda da); statik
  JSON dökümü çalıştı ve Persona Vectors dökümde yeniden var. Min-p dökümde karar alanı ve bildiri bağlantısı olmayan bir poster
  — "MLRC listelemesi yayın değildir" kararı geçerli.
- **Ön baskı durumu (#310):** 205 çalışma (170'i 12 aydan eski) TMLR (5.090), ACL Anthology (139.388), PMLR v300–350 (9.507),
  NeurIPS 2026 dökümü (9.276), Semantic Scholar, arXiv `journal_ref`, OpenAlex (99; anonim bütçe bitti) ve Crossref
  bibliyografik arama (kalan 101 başlıklı çalışma) ile tarandı; **yeni hakemli kalem yok** — bulunan on eşleşmenin hepsi
  künyede zaten doğru.
- **Crossref (#311, #312):** 336 DOI'nin hepsi kayıtlı; sekiz düzeltme ilişkisi önceki run'larda işlenmiş olanlar, 2026-11-02'den
  sonra yeni `updated-by` yok. Bu run'da Crossref'in cilt/sayı/sayfa alanları da künyeyle karşılaştırıldı: **49'daki Hou ve ark.
  "ACM TOSEM, makale 3796519" diye duruyordu — 3796519 DOI'nin sonekiydi; çalışma Eylül'den beri cilt 35, sayı 10'da** →
  "35(10), s. 1–37" (tek künye düzeltmesi, revizyon işaretsiz). Öteki 28 satır serinin izin verdiği kısa biçim.
- **Bağlantılar (#313):** 1.307 benzersiz bağlantı; **ölü bağlantı yok.** 38 şüpheli satırın hepsi yayıncı ya da bot duvarı,
  geçici kesinti ya da ölçer yanlış alarmı (Wayback CDX ve yerleşik tarayıcıyla doğrulandı; Claude in Chrome bağlı değildi).
- **Kapılar ve render (#314):** üç repo kapısı, hash ve özet ↔ katalog temiz; ana ağaçta `pnpm typecheck` 0, 963/963 test
  (55 dosya), `pnpm build` exit 0 (197 sayfa, `/seri/[slug]` 118) — düzeltmeden önce ve sonra. UX turu okuyucuyu değiştirdiği
  için duman testi: 6 sayfa × 3 genişlik × 3 tema, 54 satır temiz; 62'nin taşan tablosu kendi kabında ve klavyeyle
  kaydırılabilir bölge olarak işaretli (başsız Playwright'ta); düzeltilen 49 dokuz satırda temiz. Revizyon işareti yok. Run
  sonunda kullanıcının isteğiyle `seri/bakim-run-8` dalında commit edildi (`27c435c`, `5e42310`), main'e ileri sarılıp push
  edildi.

## Açık borçlar

- **Tarihe bağlı yeniden bakışlar (hiçbiri kapı değil; bakım run'ı 3'te güncellendi — (b), (c), (g), (h) kapandı;
  bakım run'ı 4'te (f), (i), (j) 2026-10-26 öğleden sonra, bakım run'ı 5'te ve 6'da 2026-11-02'de, bakım run'ı 7'de
  2026-11-03'te, bakım run'ı 8'de 2026-11-13'te yeniden denendi ve değişmedi):**
  - (a) **KAPANDI (#270):** NeurIPS 2026 listesi 2026-09-27'de tarandı. Beurer-Kellner (58), Meinke ve Emmons (67),
    Biderman (71), Hendrycks ve ark. ile ARC-AGI-2 (117) kabul edilmemiş; hakemsiz etiketleri doğru. Bir sonraki
    genel ön baskı taramasında öteki ön baskılarla birlikte yeniden bakılır.
  - (b) **KAPANDI (#276):** PMLR 306 29 Eylül 2026'da çıktı. Morris ve ark. (18), Barres ve ark. (57, 59, 60) ve
    Arcuschin ve ark. (77, `arcuschin26b`; `arcuschin26a` başka bildiri) "ICML 2026, PMLR 306, s. …" biçiminde ve cilt
    dizinindeki sayfaya bağlı; sayılar PMLR PDF'leriyle aynı.
  - (c) **KAPANDI (#276):** Cooper ve ark. (72) ile Krumdick ve ark. (73) "COLM 2026." künyesinde, yıl 2026, bağlantı
    `proceedings.colm.cc` bildiri kitabında (ön bildiri kitabı, Cilt 3); gövdeler "COLM 2026'da sunduğu çalışma". COLM
    2026'nın DOI'leri Ocak 2027'de bekleniyor; künyeye DOI eklemek isteğe bağlı, kapı değil.
  - (d) **KAPANDI — bilgi notu (#273):** 105'in Şekil 1 notu iki okumada da doğru. Mikro-GPT'nin kodu hiçbir yerde
    yok (repo, önceki oturumların scratchpad'leri, kardeş dizinler tarandı). Şartname (#226) başlatmayı ve tohum
    düzenini sabitlemediği için yeni bir uygulama başka sayılar verir ve soruyu çözemez. Yalnızca 103–105'in sayıları
    topluca yeniden üretilirse (kapsam kararı) birlikte çözülür.
  - (e) **KAPANDI — bilgi notu (#273):** LASER'in ICLR 2024 bildiri PDF'i ve arXiv'in tek sürümü aynı tutarsızlığı
    taşıyor; yazarların deposu 2024'ten beri değişmedi. 92'nin metni tutarsızlığı zaten söylüyor.
  - (f) **Persona Vectors (66) — AÇIK:** NeurIPS 2026 Aralık'ta toplanıyor; 2026-10-26'da, 2026-11-02'de, 2026-11-03'te ve
    2026-11-13'te `papers.nips.cc/.../2026` 404 (kök dizin 2025'te bitiyor). Bildiri kitabı girince künye "(2026) … NeurIPS 2026." ve dizinden kopyalanan hash sayfası olur, 66'daki gövde
    "NeurIPS 2026'da sunduğu" kalıbına geçer, sayılar (r = 0,76–0,97) camera-ready sürümle yeniden okunur. **Dikkat:**
    NeurIPS 2026 JSON dökümünün içeriği değişiyor — run 3'te bu bildiri dökümde yoktu, 2026-11-13'te yeniden var (`decision`
    "Accept (poster)", `sourceurl` NeurIPS.cc/2026/Conference); kabul kanıtı bu iki alan, Downloads/2026 listesi ve poster
    sayfasıdır (`neurips.cc/virtual/2026/poster/152713`; 2026-11-13'te neurips.cc sayfaları site çapında 500 verdi, statik
    döküm çalıştı).
  - (g) **KAPANDI (#275):** Science 22 Ekim 2026'da düzeltmeyi yayımladı (Science 394(6822), eaem1178;
    doi:10.1126/science.aem1178) ve 11 Haziran endişe notunu geri aldı. 68'in paragrafı, disiplin maddesi, özeti,
    künyesi ve revizyon işareti (`2026-10-26`) işlendi. İleride Crossref'te yeni bir `updated-by` görünürse yeniden açılır.
  - (h) **KAPANDI (#276):** EMNLP 2026 ACL Anthology'de; hakemsiz kalemlerin hiçbiri eşleşmedi. EMNLP 2026'nın bazı
    ortak çalıştay ciltleri henüz girmemiş olabilir; "çalıştay" etiketli kalemlere sonraki genel taramada yeniden bakılır.
  - (i) **Min-p, Max Exaggeration (10) — AÇIK:** 2026-11-13'te TMLR'nin kendi listesinde (`jmlr.org/tmlr/papers/`,
    run 5'te 5.021, run 6'da 5.050, run 7'de 5.053, run 8'de 5.090 makale) yok. TMLR gönderimi (OpenReview `rCupWGkP6W`) son
    okumada "Decision pending" (run 6–8'de OpenReview API'si betiğe 403 verdi, forum yeniden okunamadı);
    NeurIPS 2026 MLRC oturumunda listelenmesi yayın değil (dökümde `decision`, `sourceurl` ve `paper_url` alanları boş bir
    poster). TMLR kabul ederse künye "(2026) … Transactions on Machine
    Learning Research." + forum bağlantısı, 10'daki "hakem sürecinden geçmemiş" nitelemesi güncellenir.
  - (j) **NeuronInfer (88) — AÇIK:** IEEE Transactions on Computers'ta erken erişim (Crossref kaydı 2026-11-02'de yeniden
    dizinlenmiş, 2026-11-10'da yeniden dizine girmiş; run 6–8'de de cilt/sayı yok, sayfa 1–14); cilt/sayı atanınca künyeye eklenir
    ("erken erişim (cilt ve sayı henüz atanmadı)" ifadesi kalkar). Dergi tam metni okunmadı; sayılar arXiv v3'ten.
- **Olgu denetimi döngüsü — İLK TUR TAMAMLANDI (bakım run'ı 6, #295–#299); TAM DENETİM BOŞLUĞU VE 41–80'İN İKİNCİ
  DENETİMİ KAPANDI (bakım run'ı 7, #303–#304); kapı değil (#282):** her bakım run'ı birincil kaynakla bir aralığı denetler;
  bulgu denetçi → çürütmeye çalışan şüpheci → ana oturum zincirinden geçer (ultracode yoksa bütün zincir ana oturumda).
  **Yapılan:** 62, 64–67, 69–75, 77–80 (bakım run'ı 4); 51, 53, 55, 56, 59, 60 ve yayılımla 57'nin bir cümlesi (bakım run'ı 5);
  42, 48, 49, 50, 52, 54, 57, 58, 81–102, 1–40, 103–118 (bakım run'ı 6, ana oturum, tek run); 41, 43–47, 61, 63, 68, 76'nın
  tam denetimi ve 41–80'in riskli noktalarına — run 4'ün anlam değiştiren düzeltmeleri, geri göndermeler, yansıma, şekil ve
  özet — kaynak temelli ikinci denetim (bakım run'ı 7). **Düzeltme yoğunluğu:** 61–80'de 16 makalede 257 düzenleme (run 4),
  41–60'ta 14 makalede 93 (run 5–6), 81–102'de 22 makalede 39 (biri D'den yayılım), 103–118'de 16 makalede 7, 1–40'ta 40
  makalede 1; run 7'de on makalede 32, ikinci denetimde 41–80'de 8. Yanlış ya da fazla güçlü geri gönderme: run 5–6'da 18
  (run 6 kaydı 19 diyordu, biri yanlış alarmdı, #305), run 7'de 8. **Sıradaki önerilen aralık yok;** ikinci turun 1–40 ve
  81–118'e açılması kullanıcı kararıdır — açılırsa ilk aday, run 7'nin S1–S3 yöntemiyle run 6'nın 81–102'deki anlam
  değiştiren düzeltmeleri ve geri göndermeleridir (run 6 bu aralıkta tek okumayla 22 makalede 39 düzenleme yaptı; run 7'nin
  ikinci okuması 41–80'de iki koşul eksiği, bir yayılım ve dört geri gönderme buldu, yanlış ders bulmadı). **Dışarıda kalan
  ama bilinen:** 75'in Şekil 1'i 3/8 basamağını çizmiyor (metin bunu söylüyor;
  şekle eklemek yeniden çizim işidir).
- **Kısa tanıtım karşılaştırması — KAPANDI (2026-12-23, bug-932):** `sync-series-hashes` artık iki kopyayı
  karşılaştırır; fark varsa düşer, `--write` frontmatter'dakini kataloğa taşır. Elle senkron gerekmez.
- **Süresi dolmuş sertifika — KAPANDI (bakım run'ı 6, #300):** 4'teki Gage 1994 (BPE) kopyası
  `www.derczynski.com/papers/archive/BPE_Gage.pdf`; sitenin Let's Encrypt sertifikası 29 Ekim 2026'da dolmuştu ve 2 Kasım'da
  hâlâ dolmuş. Bağlantı aynı belgenin 21 Ekim 2026 tarihli Wayback kopyasına
  (`web.archive.org/web/20261021171202/https://www.derczynski.com/papers/archive/BPE_Gage.pdf`) taşındı; içerik doğrulandı,
  bağlantı onarımı işaretsiz.
- **OpenAlex katmanı — KAPANDI (bakım run'ı 7, #306):** OpenAlex anahtarsız isteklere IP başına paylaşılan küçük bir günlük
  bütçe veriyor; run 4'te toplu sorgunun yarısı 429 aldı, run 5'te bütçe 100 sorguda bitti, run 6'da kalan 99 çalışmanın ilk
  üç isteği 429 aldı. Run 7'de (2026-11-03) önce tek yoklama isteği 200 döndü, sonra 99 çalışmanın 99'u yanıtlandı (429 yok,
  anahtar ve e-posta kullanılmadı); yeni hakemli kalem çıkmadı. Run 8'de (2026-11-13) yoklama 200, bütçe yine 99 sorguda
  bitti (üç 429, durdu); **kalan 101 başlıklı çalışma aynı run'da Crossref bibliyografik aramayla tarandı** (`crb8.py`,
  eşzamanlılık 1). Yöntem bu: yoklama, 429'da dur, kalanı Crossref'le tamamla, sayıları yaz; ertesi güne bırakılmaz.
  Ücretsiz anahtar bir hesap gerektiriyor, açılmadı.
- **SVG `aria-label` ↔ alt metin (bilgi notu, okura yansımıyor):** 346 şeklin 107'sinde SVG dosyasındaki
  `aria-label` markdown alt metninden ayrışmış, 133'ünde hiç yok. Okuyucu render sırasında alt metni `aria-label`
  olarak yazdığı için (`rehype-inline-svg.ts`) sayfada fark görünmez. Yalnızca o run'da dokunulan şekiller eşitlenir
  (bakım run'ı 4'te 15 şekil daha; 2026-10-26 sonunda ayrışmış 96, `aria-label`'ı olmayan 133; bakım run'ı 6'da 57, 81 ve
  110'un şekilleri eşitlendi — 2026-11-02 sonunda 346 şeklin 118'inde eşit, 95'inde ayrışmış, 133'ünde yok; bakım run'ı 7'de
  43, 45 ve 74'ün şekilleri — 2026-11-03 sonunda 119'unda eşit, 94'ünde ayrışmış, 133'ünde yok; bakım run'ı 8 şekle
  dokunmadı, sayılar aynı).
- **Araştırma ve ölçüm çalışma dizinleri kalıcı değil — bu bilinçli.** Batch 22'de paralel bir oturum
  `artifacts/` altını sildiği için (karar #208g), Batch 23–28 `artifacts/` altına **hiçbir şey yazmadı**;
  bütün kaynak metinleri, PDF'ler ve ölçer betikleri oturum scratchpad'inde kaldı. Bir bakım run'ı kendi
  betiklerini yeniden yazmak zorunda. **Batch 28 sırasında da paralel bir oturum aynı worktree'deydi** — bu
  kez okuma sıfırlama özelliği üzerinde (`.wolf/*`, `docs/superpowers/specs/…`,
  `src/lib/reader-data/server/reset-service.ts`, silinmiş `src/app/zz-reset-preview/page.tsx`); o dosyalara
  dokunulmadı, build ve render izole kopyada (`/d/dev/anil-lib-b28-render`, port 3214) koşuldu.
- **Mikro-GPT'nin kodu kalıcı değil ama şartnamesi bağlayıcı (karar #226).** 103–105'in bütün sayıları saf
  Python'da yazılmış, skaler ters-mod otomatik türevli ~120 satırlık bir uygulamadan çıktı. Kod repoda
  değil. **118 mikro modeli yeniden koşmadı**; yalnızca 104'ün yayımlanmış beş tohum gözlemini andı. Bir
  bakım düzeltmesi o sayılara dokunacaksa şartname yeniden uygulanır: sözlük 7, bağlam 4, vektör boyu 4,
  2 baş × 2, ileri besleme 8, 2 blok, ön-katman normalleştirme, GELU, bağlanmış çıktı → 364 parametre.
  Geniş sürüm: vektör boyu 8, ileri besleme 16 → 1.240 parametre.
- **Faz başlıklarının dili — açık, karar verilmedi.** `roadmap.json`'daki faz başlıkları hâlâ İngilizce alan
  terimleri taşıyor ("Modelle Konuşmak: Inference, Prompt ve Bağlam", "Akıl Yürütme: Reasoning ve Test-Time
  Compute", "Bilgiyle Bağlamak: Retrieval ve Araçlar"). Makale başlıkları terim defterine göre
  Türkçeleştiriliyor (kararlar #51, #52, #66, #86, #99, #108, #115, #121, #135, #148, #154, #155, #162,
  #163, #169, #170, #171, #177, #178, #184, #185, #202, #210, #217, #218, #227, #234, **#240**). Katmanın
  tümden Türkçeleştirilip Türkçeleştirilmeyeceği kullanıcı kararıdır. Faz 8–14'ün başlıkları zaten Türkçe.
  **Yayımlanmamış başlık kalmadı**; 115'in "LLM"i ve 117'nin "AGI"si seride yerleşik kısaltmalardır.
- **Yayımlanmış numaralı vaatler: DEFTER KAPANDI.** Bağlayıcı koordinat defteri YOL-HARITASI §"Yayımlanmış
  vaatler"dedir; **açık numaralı koordinat yok, numarasız işaret yok.** Son numarasız işaret **49/53 → 115**
  iki okumasıyla birlikte ödendi (karar #255). 115–118'in hiçbiri numaralı ileri gönderme yapmadı ve 118
  "Bu serinin bir sonraki makalesi yok." diye bitiyor (makale başına mekanik olarak tarandı). Kavram-tekrar
  defterinde 115–118'e planlanıp tahsil edilmeyen satırlar YOL-HARITASI'nda listelendi; hiçbiri okura
  verilmiş bir söz değildi, bakımda yalnızca aday gösterir.
- **Prerequisite grafında 79–82 boşluğu — KAPANDI (bakım run'ı 1).** Satırlar yayımlanmış dört metnin numaralı
  geri göndermelerinden çıkarılıp YOL-HARITASI'na yazıldı; taslakta olup metinde kullanılmayan bağlar yazılmadı.
  **Batch 27 kavram-tekrar defterinde ayrı bölüm açmamıştı** (tahsili vaat paragrafında); Batch 28'in bölümü
  115–118'e yönelik bütün planları kapsıyor.
- **Ertelenen inceleme bulguları:** Batch 1'den kalan ~29 MINOR'ın arşivi repo dışındaydı; 2026-09-25
  turu 1–10'u baştan okuduğu için bu kalem kapanmış sayılır.
- **2026-09-25 turundan kalan bakım borçları (hiçbiri kapı değil; bakım run'ı 1'de (1), (3) ve (4) kapandı, (2)
  duruyor):**
  (1) **Alt metin uzunluğu — KAPANDI:** 200'ü aşan dört alt metin (67, 70, 73, 111) 109–120 kelimeye indi;
  `check-series-content.cjs --warnings` artık uyarı vermiyor. Öteki uzun alt metinler toplu kısaltılmadı.
  (2) **Hâlâ SVG'ye çizilmiş tablo olan şekiller** (yeniden çizime aday; ajan raporlarındaki
  sınıflandırma; 66 Ş1 ve Ş3 bakım run'ı 2'de eklendi): 63 Ş2–4, 66 Ş1 ve Ş3, 67 Ş3, 68 Ş2, 71 Ş3, 82/87/88'in üç şekli, 91 Ş3, 93 Ş1, 96 Ş3, 99 Ş3,
  102 Ş3, 103 Ş1, 104 Ş1–3, 105 Ş1, 106 `egitim-bellek-defteri.svg`, 111/113/114'ün şekilleri,
  70 `faz-yedi-haritasi.svg`, 84 `tek-sozlugun-defteri.svg`. Yeni kurala göre bir yazıda en fazla
  bir SVG-tablo; bu yazılar dokunulduğunda gözden geçirilir.
  (3) **Bu turda yeniden açılmayan sayılar — KAPANDI (karar #267; bütün çiftler birincil metinle okundu, 15, 19,
  41, 43–47, 58, 61, 63, 76, 83, 85–87, 89, 94, 96, 105, 109, 111, 112'de düzeltmeler uygulandı; 58 ve 61'de hata
  çıkmadı)** (önceki batch'lerde doğrulanmış, 2026-09-25 turunda kaynak yeniden okunmamıştı): 15 (CUTE, Singh–Strouse), 19 (Ovadia), 41 (Longpre), 43–47 (Macdonald–Tonellotto,
  Wang, Xu, Adlakha, Press, BFCL), 58 (AgentHarm), 61 (Singhal), 63 (Shen/Deng/Zeng), 76 (AxBench
  0,098), 83 (Dhariwal ölçek 10), 85–87, 89 (TPU v4 %60), 94 (Delétang), 96 (Zhang MLP), 105
  (Ivison), 109 (MegaScale), 111 (OXE ablasyonu), 112 (RippleEdits).
  (4) **Doğrulanamayan mecra/künye — KAPANDI (karar #265–#267):** Snell COLM 2024; Paulo–Belrose ve Heap ICLR
  2026 (doğru); "VLMs are blind" sayıları doğru, künyenin sayfası LNCS 293–309 ve iki deney yalnızca genişletilmiş
  sürümde; 34'ün satırı AlpacaEval 2.0 kazanma oranı; 92 LASER'de kaynağın tutarsızlığı metne yazıldı (yeni borç
  (e)); 105'in notu düzeltildi (yeni borç (d)); 101'in cümlesi ACL 2018'e bağlandı; 50'nin sayıları ölçünün
  sağlaması. Eski kayıt: 78 Snell ve ark. (COLM 2024/2025?), 75 Paulo–Belrose ve Heap
  (ICLR 2026?), 81 "VLMs are blind" sayıları (CVF 403), 34 R1 tablosundaki "tercih arenası"
  satırının hangi kıyas olduğu, 92 LASER'in 29,2'sinin top-10 doğruluk olması, 105 Şekil 1'in "yedi
  bağlam ortalaması" notu ile değerlerin yalnızca `başla kedi` bağlamıyla tutması, 101'deki Dror
  "110 bildirinin 3'ü" cümlesinin hangi çalışmaya ait olduğu, 50'deki Weller "%99,9 / %17" cümlesinin
  anlamı.
- **Doğrulanamayan / kısmen doğrulanan künyeler — KAPANDI (bakım run'ı 1):** kararlardaki kalemler yeniden
  denendi. Gerstgrasser ve GPQA COLM 2024 listesinde; Wiener 1960 alıntısı, Sheridan ölçeği (Parasuraman 2000
  üzerinden), Vaccaro'nun yayımlanmış sayıları, Urbina aktarımı ve AIMA künyesi birincil metinle doğrulandı;
  Bellman 6(4), Gundersen–Kjensmo 1644–1651 ve Karpicke–Aue'nin (tam metinden) üçüncü itirazı tamamlandı. Eski
  kayıt: (1)–(15) önceki batch'lerden (kararlar #21, #97, #104,
  #106, #114, #120, #127, #134, #141, #147, #152, #159, #167, #175, #183). **Batch 20–28'de doğrulanamayan
  künye yok** (kararlar #191, #198, #207, #216, #224, #232, #239, #246, **#263**). Kısmi kalemler:
  Gundersen–Kjensmo'nun bitiş sayfası; **Batch 28'de** Karpicke–Aue 2015 (118) yalnızca ERIC özetinden,
  Carpenter–Pan–Butler 2022 (118) yazarın sitesindeki PDF'ten okundu (künyeleri Crossref'le doğrulandı);
  Chen ve ark.'nın "%99,7"si kaynak metnindeki bir toplama hatası olarak kaydedildi (karar #258).
- **Hakemsiz kaynak oranı Batch 28'de 53 kalemin 9'u (karar #263)** — beklendiği gibi 116 ve 117'de yoğun:
  MCP belirtimi (115); Kaplan 2020 ve Uluslararası Yapay Zekâ Güvenliği Raporu (116); Chollet 2019, OpenAI
  kuruluş ilkeleri, Hendrycks ve ark. 2025, ARC ekibinin üç raporu (117). Hepsi işaretli. **Bakım run'ı 1'de
  bakıldı:** hiçbiri hakemli çıkmadı. **Bakım run'ı 2'de** Hendrycks ve ark. ile ARC-AGI-2 NeurIPS 2026 listesinde
  de yok (yukarıdaki (a), #270); dokuzu da hakemsiz.
- **49'un belirtim cümlesi (karar #256):** 49 MCP belirtiminin genel ilkeler bölümündeki küçük harfli
  "must"ı "almalıdır" diye aktarıyor; bağlayıcı araç cümlesi SHOULD. İlkeler metninin sadık çevirisi olduğu
  için dokunulmadı; normatif düzey 115'te yazıldı. Bakımda yeniden açılmaz.
- **DBLP kapalı (Batch 18'den beri), OpenReview bot duvarında, Nature bot duvarında, `proceedings.iclr.cc`
  2022 için 404; Batch 28'de PNAS, ACM, SAGE, Taylor & Francis, OUP, Science ve HDSR de betiğe 403 verdi.**
  Çalışan kanallar aşağıda "Venue doğrulaması" bölümünde.

## Bakım run'ı nasıl çalışır (seri tamamlandıktan sonra)

**Okuyucunun seriden çıkarken bildiği.** 115: bir üründe en kolay değişen halka modeldir ve geri
alınamazlık modelin içinde değil ürünün dünyaya değdiği kenarda toplanır — yazan eylem, çıkan veri, gelen
araç tanımı. 116: alanın bilmedikleri üç türdür (aracı yok; ölçülmüş ama açıklanmamış; koşulları farklı
ölçümler) ve her türü değiştiren iş başkadır. 117: "AGI" tek bir kavram değil, her biri başka sınav ve başka
kıyas insanı isteyen sekiz tanımdır; zaman çizelgesi tartışmasının tek ölçülebilir ekseni görev ufkudur.
118: bir iddiayı okurken ve bir sistem kurarken sorulacak on iki soru; sıradaki soruyu önceki cevap seçer.

**Bir bakım run'ının sırası.** (1) SOZLESME, bu dosya ve YOL-HARITASI'nın ilgili karar ve terim satırları
okunur; `git status` ile paralel oturum kontrol edilir. (2) İş, yalnızca "Açık borçlar"dan, SOZLESME §4'ün ön
baskı kontrolünden ya da raporlanmış bir olgu hatasından alınır. (3) Düzeltme yayımlanmış makalede yapılır;
anlamlıysa §12 revizyon işareti konur, tek künye ya da tek sayı düzeltmesiyse konmaz. (4) Gövdeye her
dokunuştan sonra `sync-series-hashes.cjs --write`, ardından iki repo kapısı; render etkileniyorsa izole
kopyada build ve PNG turu. **Hash senkronu ertelenmez:** oturum her an kapanabilir; bakım run'ı 3'ün sabah
oturumu senkronu "bütün düzeltmeler bitince" diye bıraktı ve main senkronsuz commit edildi (bug-926). (5) Karar
numarası **#315**'ten devam eder; bu dosyanın başlığı ve geçmiş kaydı güncellenir. Run yarıda kalırsa sonraki oturum
önce `git log` ve `.wolf/memory.md`'yi okur: bir önceki oturumun scratchpad'i ve workflow journal'ı
(`~/.claude/projects/<proje>/<oturum>/subagents/workflows/<run>/journal.jsonl`) yeniden kullanılabilir veri taşır. **Yeni makale, yeni başlık ya da yeni faz yalnızca kullanıcının kapsam uzatma kararıyla açılır.**
**Bakım run'ı 2'den beri güncel durum taraması üç katmanlıdır:** hakemsiz kalemler için yeni kabul listeleri,
DOI'li **bütün** kalemler için Crossref `updated-by` (düzeltme, geri çekme, endişe notu — Costello'nun notu yalnızca
hakemsiz kalemlere bakılırken iki turda görülmemişti) ve bütün bağlantılar için hedef başlık karşılaştırması
(bakım run'ı 2'de beş ölü NeurIPS adresi, bir yanlış forum ve bir var olmayan DOI çıktı).
**Bakım run'ı 4'ten beri dördüncü katman olgu denetimidir:** künyeler doğru olsa da gövdedeki sayının koşulu, niceleyici,
atıf ve tarih birincil kaynakla okunur (Açık borçlar'daki döngü). Run 4'ün dersi: hatalar en çok **koşulun düşmesinde**
(hangi model, hangi alt küme, hangi protokol), **niceleyicinin keskinleşmesinde** ("hiçbir", "çoğu ayarda" ↔ kaynakta
"often") ve **tarihsiz şimdiki zamanda** toplanıyor; bir düzeltme, onu geri çağıran öteki makalelere, özete, disiplin
maddesine, alt metne ve SVG metnine aynı turda taşınmazsa diff denetimi onları yakalıyor (run 4'te 70 ve 80).
**Bakım run'ı 5'in dersleri:** (a) Olgu denetimi **geri göndermeleri de** okur: "N'de gördük" diyen her cümle N'de grep'lenir;
run 5'te altı makalede dört yanlış geri gönderme çıktı (ikisi hiçbir makalede sunulmamış bir veriyi çağırıyordu). (b) Bakımda
yeni bir kaynak "hakemsiz" diye eklenirken TMLR listesi ve konferans dökümleri o anda taranır (FMTI 2025, bug-945). (c) Aynı
sistem için iki çalışmanın sayısı (maliyet, puan) aynı paragrafta birleşmez; şekil bir tablonun, metin ötekinin sayısını
taşıyorsa ikisi adlandırılır. (d) Tablo hücresi PDF metninden değil arXiv HTML'den okunur (bug-950). (e) Ultracode yoksa ana
oturum bir run'da altı makale denetleyebiliyor; aralık buna göre seçilir.
**Bakım run'ı 6'nın dersleri:** (a) **Kimlik denetimi:** `src5.py`'nin başlıkla arXiv araması tek ya da iki kelimelik genel
başlıklarda ("Machine Learning", "Deep Learning", "Model Compression", "Convex Optimization") yanlış makale indirir; her tam
metinde ilk yazarın soyadı ilk sayfalarda harf sınırıyla aranır (`\b` kurum rakamlarıyla bozuluyor), tutmayan kalem resmî
kopyayla değiştirilir (bug-955). (b) **Geri gönderme grep'i** hedefte birebir ve Türkçe büyük harfi gözeterek yapılır ("Sisli
vadide", "Şaşkınlığı ölçmek"); run 6'nın 14 yanlışının çoğu tırnaklı ya da terimleşmiş bir ifadeyi ("bellek duvarı") hedefe
yüklüyordu. **Run 7 düzeltmesi (#305):** run 6 bu dersi kendisi uygulamadı — "cetvel arayışı"nı 16'da bulamayıp kaldırdı, oysa
16'nın H2 başlığı "## Cetvel arayışı"; grep büyük/küçük harf ve İ/ı duyarsız, başlıklar dâhil yapılır. (c) Kaynağın metni kendi tablosuyla çelişirse tablo esas alınır, fark metinde söylenir (Batch 28
Chen, run 6 Idefics2). (d) Künye hangi sürümü veriyorsa sayı ondan okunur (82: LLaMA-Omni ICLR'de 236 ms, arXiv v1'de 226).
(e) Bir ölçü adı düzeltildiğinde şeklin **bütün hücreleri** yeni adla yeniden okunur: 110'da kutu düzeltilmiş ama aynı şeklin
"sonuç" hücresi eski genellemeyi taşıyordu; PNG incelemesi yakaladı. (f) Run'ın kontrol dosyası (`docs/seri/BAKIM-RUN<N>.md`:
paket ve makale satırı, kanıt, engel, sıradaki adım, günlük) compact'lar arasında run'ı taşır; ana oturum bu düzenle 86
makaleyi tek run'da bitirdi. (g) Render ölçeri (`measure5.mjs`) yalnız `main.innerText`'e bakar: alt metin SVG'nin
`aria-label`'ına yazıldığı için beklenen alt metin dizgeleri "eksik" görünür, kendi `table-scroll` kabında kayan tablo
hücreleri de `overflowEls` sayar — ikisi tarayıcıda `aria-label` ve sayfa `scrollWidth`'i ile ayrılır. (h) AAAI OJS'nin bot
doğrulama sayfası atlatılmaz; Wayback, yazar ya da kurum kopyası kullanılır.
**Bakım run'ı 7'nin dersleri:** (a) **Yanlış alarm da düzeltme üretir:** bir geri göndermeyi "hedefte yok" diye değiştirmeden
önce hedef büyük/küçük harf ve İ/ı duyarsız, başlıklar dâhil aranır; run 6'nın 97→16 kararı bu yüzden yanlıştı (#305). Bir
run'ın kararlarını sonraki run aynı araçla değil, düzeltilmiş araçla yeniden tarar (`recheck_br7.py`). (b) **İndirici bot ve
doğrulama sayfalarını başarılı indirme sayar** (INRIA HAL ve AAAI OJS Anubis, OpenReview "Verifying your browser", EUR-Lex 202):
her indirmede kimlik denetimine ek olarak boyut ve sayfa başlığına bakılır; sayfa silinir, arXiv, Europe PMC ya da resmî
dağıtım (AB mevzuatı için Yayın Ofisi'nin Cellar'ı) kullanılır, koruma atlatılmaz. (c) **Kaynağın iç tutarsızlığı** iki
biçimde çıktı: gövde ↔ şekil (Liang: %44,2 ↔ %42,8) ve dipnot ↔ puan tablosu (FMTI 2025: altı ↔ yedi düşüş); aritmetikle
doğrulanan taraf esas alınır, karar kayıtta gerekçelenir. (d) **Yansıma taraması işe yarıyor:** önceki run'ların diff'inden
silinen ayırt edici dizgeler seride aranınca 74'te gövdede düzeltilmiş bir listenin alt metin ve SVG'de kaldığı çıktı; şekil
düzeltmesi gövdeyle aynı turda yapılmamışsa diff denetimi yakalar. (e) **PNG incelemesi metni değil yerleşimi de denetler:**
SVG denetleyicisi yalnız viewBox taşmasına bakıyor; 74'te kutusundan ve panelinden taşan bir satır (2026-09-25'ten beri)
yalnız çekimde görüldü — metin genişliği tarayıcıda `getComputedTextLength()` ile ölçülür. (f) **Erişilebilirlik ölçeri**
`aria-hidden` dekoratif simgeleri (yakınlaştırma düğmesi) ayrı saymalı; ilk koşu bunları "etiketsiz SVG" diye saydı.
(g) **Bağımsız ikinci okuma ana oturumda yapılabiliyor:** önceki run'ın sonucuna bakmadan kaynağın tablosu açıldığında
run 4'ün 14 makalelik anlam değiştiren düzeltmelerinin hepsi tuttu; çıkan iki eksik koşul (model adı, tablo koşulu) §4'ün en
sık hatasıyla aynı türden.
**Bakım run'ı 8'in dersleri:** (a) **Crossref üstverisi künyeyle cilt/sayı/sayfa düzeyinde de karşılaştırılır:**
`analyze.py` run 3'ten beri yalnız başlık, yazar ve yıla bakıyordu; 49'da "Just Accepted" döneminde DOI sonekiyle ("makale
3796519") girilmiş bir ACM künyesi, Crossref Eylül'de cilt 35, sayı 10 verdiği hâlde iki ay öyle kaldı (#312). Erken erişimle
giren her dergi künyesi böyle güncellenir. (b) **Crossref'in iki taraması sıralı, öteki hostlar paralel:** `updated-by` ile
bibliyografik arama aynı havuzu kullanır (eşzamanlılık 1) — zincir `until grep -q 'CR SWEEP EXIT' …; do sleep 5; done; python
crb8.py`; bağlantı, OpenAlex, Semantic Scholar ve kabul listeleri arka planda birlikte koşar. (c) **OpenAlex bütçesi bitince
kalan çalışmalar aynı run'da Crossref bibliyografik aramayla taranır;** ertesi güne bırakılmaz. (d) **Bot duvarlı bağlantının
canlılığı** Wayback CDX'in son kopyalarıyla (200/403 karışık = koruma) ya da tarayıcıda otomatik denetim bittikten sonra
okunur; "insan mısın" kutusu doldurulmaz (Gallica, ACM DL). "Yumuşak 404" ölçütü başlıkta yalnız 404/not found arar —
başlığında "Error" geçen gerçek makaleler var. (e) **Gizli tarayıcı panosu `requestAnimationFrame`'i durdurur:** rAF'la yazılan
öznitelikler (okuyucunun `ScrollRegions`'ı) başsız Playwright'ta ölçülür. (f) **NeurIPS dökümünde kabul kanıtı `decision` +
`sourceurl`;** dökümün içeriği zamanla değişiyor, boş alanlı poster kaydı (Min-p) bildiri değildir. (g) Arka plan işinin
süresi oturumun akışından değil süreç başlangıç zamanından okunur (`Win32_Process.CreationDate`).

**Uyarı (kararlar #214, #223, #231, #238, #245, #262):** ölçülmemiş eğri çizilmez. Batch 28'in tek eğrisi
(116, Şekil 1) kapalı formülden hesaplandı ve şeklin içinde öyle yazıyor.

**Bakım run'ı 1'in eki (toplu ön baskı taraması için).**
- **Crossref genel havuzu saniyede 1 istek, eşzamanlılık 1.** Başlıkla arama istek başına 8–10 sn sürüyor; paralel
  istek hemen 429 alıyor. Toplu tarama için uygun değil; DOI sorgusu için kullan.
- **OpenAlex (`api.openalex.org`) 50 sorgudan sonra 429 verdi.** OpenAlex'in arXiv DOI filtresi hakemli sürümü
  birleştirmiyor.
- **arXiv API'si Python `urllib`'e 406 veriyor, `requests` ile çalışıyor.** `comment` / `journal_ref` alanları
  zayıf sinyal: VALL-E'nin TASLP sürümü orada görünmüyordu.
- **En verimli kanal konferansların kendi dökümleri.** `https://{icml,iclr,neurips}.cc/static/virtual/data/<konf>-<yıl>-orals-posters.json`
  ve `colm.cc/static/virtual/data/colm-2026-orals-posters.json` tam kabul listesini verir; COLM 2024/2025 listeleri
  `colmweb.org/<yıl>/AcceptedPapers.html` altında. ACL Anthology'nin toplu bib dosyası
  (`aclanthology.org/anthology.bib.gz`) çalıştaylar dâhil yerelde başlık eşleştirmeye yarar; TMLR'nin tam listesi
  `jmlr.org/tmlr/papers/` altında.
- **Semantic Scholar'ın `paper/batch` ucu** (POST, 35 kimlik) ilk eleme için iyi, ama COLM, ICML 2026 ve bazı
  NeurIPS birleşmelerini göstermiyor. "arXiv" demesi hakemsizlik kanıtı değildir.
- **Crossref `updated-by` alanı bir düzeltmeyi bu yolla yakaladı** (Salvi 2026); DOI'li her kaynakta bakılmalı.
- **`papers.nips.cc/paper_files/paper/2025` kök sayfası** yalnızca Creative AI kitabını listeliyor; ana konferans
  `/paper_files/paper/2025/vol38-main-conference` altında.

**Bakım run'ı 3'ün eki (kanallar, politika ve tuzaklar).**
- **Yeni kanallar:**
  - PMLR 306 dizini `proceedings.mlr.press/v306/`; PDF'ler `raw.githubusercontent.com/mlresearch/v306/main/assets/<anahtar>/<anahtar>.pdf`.
  - COLM 2026 bildiri kitabı `proceedings.colm.cc/paper_files/paper/2026/hash/<hash>-Abstract-Conference.html`;
    betiğe 200 döner.
  - EMNLP 2026, ACL Anthology'nin toplu bib'inde.
  - NeurIPS 2026 için JSON dökümü **eksik**; Downloads/2026 listesi ve `neurips.cc/virtual/2026/poster/<id>` esastır.
- **Tek kimlik politikası:**
  - Farklı tanımlayıcılar birleştirilir (arXiv ↔ resmî kayıt, OpenReview ↔ bildiri kitabı, ayna PDF ↔ başka bir
    sürüm).
  - Aynı DOI'nin biçimleri (`doi.org/10.18653/...` ↔ `aclanthology.org/...`) ve klasik eserlerin çalışan ücretsiz
    kopyaları ikinci kimlik değildir.
  - ICLR 2024–2025'te betikle doğrulanabilen `proceedings.iclr.cc` seçilir.
  - COLM 2026'dan itibaren resmî bildiri kitabı kullanılır; COLM 2024/2025'in arXiv geleneği değiştirilmedi.
- **Üstveri ile PDF:** bildiri sayfasının `citation_author` üstverisi ya da konferans dökümü, yayımlanmış PDF'in yazar
  satırıyla çelişebilir. Bu run'da Clark ve ark.'nda teşekkür edilen kişiyi yazar gösteriyordu; Pope, Carlini 2023,
  Banbury, Bouthillier ve Kwa'da ad düşürüyordu. Künye PDF'i izler. Otomatik tarama bunları her seferinde yeniden
  işaretler.
- **Tuzaklar:**
  - Meta, Llama belgelerini `dev.meta.ai`'ye taşıdı; eski llama.com adreslerinin yönlendirmesi alt çizgiyi tireye
    çevirip 404 verir.
  - Crossref'te "SuperIntelligence – Robotics – Safety & Alignment" (önek 10.70777) adına ön baskıların yeniden basımı
    görünür; hakem kanıtı değildir.
  - IEEE erken erişim makalesinde Crossref cilt/sayı vermez, geçici sayfalama (1–14) künyeye yazılmaz.
- **Yarım kalan oturumun verisi:** oturum JSONL'i (kullanıcının yapıştırdığı birincil metinler dâhil), workflow
  journal'ı ve scratchpad yeniden kullanılabilir. Önceki doğrulayıcıların hükümleri konum bazında karşılaştırılır
  (`compare.py`: aynı / farklı / tek taraflı). Hükümler bağımsız ikinci görüştür, karar değildir.

**Bakım run'ı 4'ün eki (makine, kanallar, tuzaklar).**
- **Makine değişti:** repo artık `C:\dev\anil-lib` (önceki notlardaki `/d/dev/...` yolları eski). Bu makinedeki Python
  3.14'te `requests` ve `pypdf` yok; stdlib `urllib` ile yazılan `net.py` her şeyi karşıladı. PDF → metin için Git'in
  `pdftotext`'i (`C:\Program Files\Git\mingw64\bin`). Git Bash'teki `curl` bazı hostlarda (Google Storage) `000`
  döndü; `urllib` aynı adresi indirdi.
- **Crossref `select`:** `subtype` seçilebilir alan değil; tek geçersiz alan bütün isteği 400 yapar.
- **OpenAlex:** `filter=title.search:` birleştirilmiş konumları (`locations`) verir; anahtarsız günlük bütçe küçük.
- **Workflow düzeni (run 4):** denetçi (makale başına bir çift, salt okunur) → şüpheci (bulgu grubu başına, kaynağı
  yeniden açar, CONFIRMED/AMEND/REFUTED/IMMATERIAL ve kesin `old/new` düzenlemeler) → ana oturum (bağlamında okur,
  birleştirir) → diff denetimi (yayılım, olgu, sözleşme mercekleri). Şüpheci 186 bulgunun 14'ünü eledi; diff denetimi
  ana oturumun kısaltmalarının iki tarih çıpasını ve bir anlam kaymasını düşürdüğünü yakaladı.
- **`sync-series-hashes --write` satır sonu:** `content_hash` satırının `\r`'sini düşürür ve kataloğu LF yazar; git
  `core.autocrlf=true` ile normalleştirir, içerik farkı yok (bug-935). `git ls-files --eol` "w/mixed" gösterebilir.
- **Kelime bandı:** koşul taşıyan düzeltmeler cümleyi uzatır; banda yakın makalelerde (67, 71, 72) kısaltma şart olur.
  Kısaltırken tarih çıpası ve özne düşmemeli (run 4'te iki kez oldu, diff denetimi yakaladı).

**Bakım run'ı 2'nin eki (kanallar ve tuzaklar).**
- **Yeni kabul listeleri:**
  - NeurIPS 2026 dökümünde `sourceurl` alanı üç izi ayırır (Conference / Evaluations_and_Datasets_Track /
    Position_Paper_Track); aynı bildiri poster ve oral olarak iki kez görünebilir.
  - CVPR 2026'nın tam listesi `openaccess.thecvf.com/CVPR2026?day=all` HTML'inde (`dt.ptitle` + `query_author`);
    `cvpr.thecvf.com` dökümü eksik. ECCV 2026: `eccv.ecva.net/static/virtual/data/eccv-2026-orals-posters.json`.
- **Eşleştirme yöntemi:** başlık birebir, `difflib` ≥ 0,86, ilk yazar soyadı + kelime örtüşmesi ≥ 0,34 ve
  "en az iki paylaşılan soyad" (sık soyadları çeyrek puan). `difflib`'den önce kelime dizini ön elemesi şart;
  yoksa 1.499 × 9.133 karşılaştırma dakikalar sürer.
- **Crossref `updated-by`:** `type` alanı `correction`, `retraction` ya da `expression_of_concern` olabilir; 327
  DOI ≈ 20 dk (istek başına ~4 sn, eşzamanlılık 1). Düzeltme metni PMC'den okunur; `pmc.ncbi` reCAPTCHA verirse
  Europe PMC `www.ebi.ac.uk/europepmc/webservices/rest/<PMCID>/fullTextXML`. Science ve Taylor & Francis sayfaları
  tarayıcı panosunda açılıyor.
- **`doi.org/api/handles/<doi>`:** `responseCode` 1 = var, 100 = yok. Crossref'te 404 veren DOI'yi ayrıştırıcı
  kusurundan ayırır: Brier 1950'nin DOI'si parantez içerir ve `[^)]+` ile ayrıştırılan bağlantı kesilir.
- **arXiv export API:** `export.arxiv.org/api/query?id_list=<40 kimlik>`, `requests` ile, istekler arası 3 sn;
  223 kimlik altı istekte.
- **OpenReview kimlikleri betikle doğrudan açılamaz** — site ve API (`api.openreview.net`, `api2`) artık tarayıcı
  panosunda da doğrulama sayfası gösteriyor; geçilmez. Kanallar:
  - ICLR 2021–2026 dökümlerinde `paper_url` / `eventmedia`;
  - ICLR 2020 dökümünde kimlik yok, ama `iclr.cc/virtual_2020/poster_<id>.html` doğrular;
  - ICLR 2018–2019'da `iclr.cc/Conferences/<yıl>/Schedule?type=Poster|Oral|Workshop` sayfalarında kimlik geçer;
  - ICLR 2017 için kanal yok. ICLR 2024–2025 bağlantısı gerekiyorsa betikle doğrulanabilen `proceedings.iclr.cc`
    tercih edilir.
- **`papers.nips.cc/paper_files/paper/2024` kök sayfası 4.493 bildiriyi listeliyor.** Bu run'da düzeltilen yanlış
  hash'lerin bir kısmı yalnızca son karakterlerde ayrışıyordu; adres dizinden kopyalanır, elle yazılmaz.
- **Betiğe 403 veren yeni hostlar:**
  - `direct.mit.edu`: tarayıcıda Cloudflare kendiliğinden geçiyor.
  - `pubs.aip.org` ve `academic.oup.com`: tarayıcıda da etkileşimli kontrol çıkıyor; DOI Crossref'le doğrulanır.
  - `pubmed.ncbi.nlm.nih.gov`: reCAPTCHA; NCBI E-utilities (`esummary.fcgi?db=pubmed&id=<pmid>&retmode=json`) kullanılır.
  - `www.iso.org` ve `datascience.stackexchange.com`: tarayıcıda açılıyor.
  - DBLP hâlâ bot duvarında.

**Venue doğrulaması — Batch 27–28'in çalışan kanalları.** **Batch 28'in eki:** yayıncı sayfalarının çoğu
betiğe 403 veriyor (PNAS, ACM, SAGE, Taylor & Francis, OUP, Science, HDSR) — bu ölü bağlantı değil bot
duvarıdır; künye Crossref'ten, metin yazarın kendi sitesindeki PDF'ten, ERIC ya da Europe PMC özetinden
okunur ve hangisinden okunduğu kaydedilir. arXiv sürüm geçmişi (`/abs/<id>v<N>`) bir ön baskının "tarih"
sorusunu çözer; hakemli sürüm için Crossref'te başlıkla arama ilk adımdır (CaMeL ve HLE böyle bulundu). Klasik ve dergi künyeleri için **birincil kanal
Crossref** (`api.crossref.org/works/<doi>`): başlık, dergi, cilt, sayı, sayfa, yıl ve yazar soyadları tek
çağrıda gelir. Çalışan dizinler: `roboticsproceedings.org/rss<NN>` (RSS; `pNNN.html` ve `pNNN.pdf`),
`proceedings.mlr.press/v<cilt>` (CoRL ve ICML), `papers.nips.cc/paper_files/paper/<yıl>`,
`proceedings.iclr.cc/paper_files/paper/<2024|2025>`, `aclanthology.org` (TACL ve Findings dâhil, `.pdf`
doğrudan iner), `jmlr.org/papers/v<cilt>`, `pmc.ncbi.nlm.nih.gov/articles/PMC<id>`.
**Yeni ve önemli:** **Nature artık "Client Challenge" döndürüyor** (Batch 26'da 200 dönüyordu). Çözüm PubMed
Central: DOI → PMCID çevirisi `ncbi.nlm.nih.gov/pmc/utils/idconv/v1.0/?ids=<doi>&format=json`, sonra
`pmc.ncbi.nlm.nih.gov/articles/<PMCID>/` tam metni veriyor. **ACS ve APS 403 döner** — beklenen duvar;
künye Crossref'le, özet `api.semanticscholar.org/graph/v1/paper/DOI:<doi>?fields=abstract` ile alınır
(**bu uç sık sık 429 verir; çağrılar arasına birkaç saniye koy**). `europepmc.org/webservices/rest/search`
özet için ikinci kanaldır. **`proceedings.iclr.cc` 2022 için 404 verir** ve OpenReview bot duvarındadır:
ICLR 2022 ve öncesi için bağımsız bir kanal **yok**; doğrulanamayan kalem kullanılmaz.
PDF'ler `pypdf` ile metne çevrilir; `arxiv.org/pdf/<id>` sürüm numarasız istenmeli. **Bir tuzak:** RSS
proceedings PDF'lerinin bir kısmı `pypdf` ile boş metin veriyor (π₀'ın RSS kopyası öyleydi); aynı çalışmanın
arXiv PDF'i çalışıyor ve künye yine RSS dizininden yazılıyor.

**Teknik plan — yalnızca kapsam uzatılırsa.** Yeni makaleler catalog.json'a `classificationBatch: 29` ve
`readingOrder` 119'dan kesintisiz devam ile eklenir; önce roadmap.json'a yeni faz ve `planlandi` satırları
yazılmış olmalıdır (başlık değişecekse entegrasyondan **önce**); YOL-HARITASI prerequisite grafı,
kavram-tekrar defteri, terim defteri, vaat defteri ve bağlayıcı kararlar güncellenir; doğrulama kapıları
çalıştırılır. Yeni fazın kategori ve level kararı o run'ın ilk kararıdır. **118'in son bölümü "Bu serinin bir
sonraki makalesi yok." diye bitiyor** — uzatma kararıyla bu cümle ve `/seri` `footerNote`'u da değişir.
**Sonraki bağlayıcı karar numarası #315'tir.**

**Entegrasyon sırası (repo içi araçlarla):**
```
node tools/series/entegre-batch.cjs            # kuru çalışma: frontmatter → katalog/roadmap denetimi
node tools/series/entegre-batch.cjs --write    # catalog.json + roadmap.json
node tools/series/sync-series-hashes.cjs --write
node tools/series/check-series-content.cjs && node tools/series/check-series-svg.cjs
corepack pnpm typecheck && corepack pnpm test && corepack pnpm build
```
Notlar: frontmatter **gray-matter ile** okunur; `catalog.json` 2 boşluklu `JSON.stringify` ile
byte-identical round-trip yapar; `roadmap.json`'un kompakt satır biçimi satır bazlı replace ile korunur.
**Sıra önemlidir:** `sync-series-hashes.cjs` katalog varsa yalnızca katalog kayıtlarını gezer, dolayısıyla
yeni makalelerin hash'i ancak `entegre-batch --write`'tan **sonra** düzelir; frontmatter'a önce 64 sıfırlık
yer tutucu hash yazmak sorun değildir. `reading_order` frontmatter'da zorunludur. Roadmap başlığı frontmatter
başlığıyla birebir eşleşmek zorundadır. **Entegrasyondan sonra makale gövdesine her dokunuşta
`sync-series-hashes.cjs --write` yeniden çalıştırılır.** SVG'nin **kendisi** hash'i etkilemez, şekil **alt
metni** etkiler. Araçların üçü de varsayılan olarak yalnızca AI serisini işler. **Yeni bir kategori klasörü
açmak kod değişikliği gerektirmez** (karar #241). Bakım düzeltmelerinde `entegre-batch` gerekmez; başlık ya
da özet değişmediyse yalnızca `sync-series-hashes.cjs --write` ve iki kapı yeter.

## Ölçer betikleri (yeniden yazılması gerekenler)

Kalıcı değiller; her run kendi scratchpad'inde yeniden yazar. Batch 27'de kullanılanlar:

- **`wc.cjs`** — `check-series-content.cjs`'in `countProseWords`'ünün **birebir kopyası**. Kaynakçayı, şekil
  sözdizimini, bağlantı hedeflerini ve liste/alıntı işaretlerini atar. **`node -e` ile taklit edilmez, dosya
  olmalı.**
- **`svgcheck.cjs`** — repo kapısının görmediği kusurlar: aynı satırdaki metin çiftlerinin çakışması
  (çarpan 0,58, pay 6 px), kutu içi metnin `x + width`'i aşması, sağ/sol kenar taşması, **alt pay ≥ 12**,
  kapanmamış `var(`, etiket dengesi. Batch 27'de beş kusur buldu (üç sağ kenar taşması, iki çakışma).
  **Not:** bütün seriye çalıştırılırsa eski makalelerde de "kusur" raporlar; **yalnızca yeni batch'in
  klasörlerine çalıştırılmalı.**
- **`scan.cjs`** — yasaklı biçimler (`gömme`, `korpus`, `geliştirme kümesi`, `niceleme`, `az/sıfır atışlı`,
  `çekişmeli`, `optimizatör`), `N\.` kaçış denetimi, **kendi numarasına gönderme**, **numaralı ileri
  gönderme**, bölüm başlıkları, kutu sayısı, şekil sayısı, alt metin kelime sayısı, parantezli gloss listesi,
  şekil başlığında parantez, **kaynakça–gövde eşleşmesi** (her künyenin ilk yazar soyadı gövdede geçmeli).
  Batch 27'de üç kalem yakaladı: iki `N\.` kaçışı **şekil alt metninde** (markdown'da liste olmuyor ama
  kayıt tutarlılığı için `47'nin` / `110'un` biçimine çevrildi) ve bir kaynakça–gövde eşleşmesi
  (Grattafiori gövdede anılmıyordu; adı eklendi).
- **`syncalt.cjs`** — markdown `alt` metnini SVG'nin `aria-label`'ına yazar. **Elle yazıldığında ayrışıyor**;
  alt metne her dokunuştan sonra yeniden çalıştırılmalı.
- **`net.py`** — `get` (indir + `<title>`), `head` (durum + uzunluk + başlık), `pdf` (indir + `pypdf` ile
  metne çevir), `crossref` (DOI künyesi), `q` (metin içi arama, düzenli ifadeyle).
- **`sweep.py`** — rota taraması, **dilimli** (40 + 40 + 37, toplam ~103 sn), `resp.geturl()` karşılaştırmalı
  ve gövde uzunluğu denetimli.
- **`shots.mjs`** — Playwright ile şekil PNG'leri; her `figure` 1.200 px'lik bir kaplayıcıya klonlanır ve
  sayfanın kendi arka plan rengiyle light/dark çekilir. **Batch 28 tuzağı:** şekil sayısı ikinci temada
  sayılırken önceki klon (`#__shot`) hâlâ DOM'da olduğu için sayı bir fazla çıkıyor ve betik `cloneNode`
  hatasıyla düşüyordu; saymadan önce klon kaldırılmalı.
- **`measure.mjs`** (Batch 28) — tarayıcı panosu yerine Playwright ile DOM ölçümü: üç genişlik × üç tema,
  yatay kaydırma, `figure` içindeki SVG'nin kabından taşması, `main` içinde taşan öge, metinde
  `undefined`/`NaN`, önceki/sonraki gezinme metni, `/seri` altbilgisi ve `/api/reader-sync` dışındaki console
  hataları. **Git Bash'te `/seri/...` gibi `/` ile başlayan argümanlar Windows yoluna çevrilir** —
  `MSYS_NO_PATHCONV=1` ile çalıştırılır ve betik dosyası göreli yolla verilir (yoksa betik yolu da bozulur).

Bakım run'ı 2'de eklenenler (hepsi scratchpad'de, kalıcı değil):
- **`bib.py`** — 118 makalenin kaynakçasını (1.499 künye) yazar, yıl, başlık, mecra ve bağlantı alanlarına ayırır;
  hakemsiz etiketini mecradan ve arXiv bağlantısından türetir. Tarihsiz web kaynakları (13) ayrıştırılmaz.
- **`match.py` / `match2.py`** — künyeleri bir kabul dökümüyle eşleştirir (yöntem "Bakım run'ı 2'nin eki"nde).
- **`dois.py` + `crossref_sweep.py`** — `doi.org` ve yayıncı adreslerindeki DOI'leri toplar, Crossref'ten
  `updated-by` / `update-to` / başlık alanlarını okur; kaldığı yerden sürer.
- **`linkcheck.py` + `linkreport.py`** — DOI'siz bağlantıların hedef başlığını okur (arXiv toplu, öteki sayfalar tek
  tek) ve künye başlığıyla karşılaştırır; 403/429/503 ayrı raporlanır, çünkü çoğu bot duvarıdır.
- **`orcheck.py`** — OpenReview kimliklerini konferans dökümleri ve TMLR / COLM 2024 listeleriyle eşleştirir.
- **`measure.mjs` (run 2 sürümü)** — değişen sayfalar için beklenen metin ve `href` listesi, `.revision-notice`
  metni, üç genişlik × üç temada yatay taşma ve konsol hatası.

Bakım run'ı 3'te eklenenler (scratchpad'de, kalıcı değil):
- **`cluster.py`** — birden çok tarayıcının bulgularını ortak künye satırına (makale, satır) göre birleşim-bul ile
  kümeler.
- **`apply.py`** — onaylanmış düzeltmeleri mekanik uygular. Eski dize tek satırda olmalı ve dosyada tam bir kez geçmeli;
  bayt düzeyinde okur, satır sonlarını ve BOM'u korur, `--write` olmadan yalnız denetler.
- **`compare.py`** — iki doğrulama turunun önerilerini dosya + satır konumunda karşılaştırır.
- **`urlcheck.py`** — düzeltmelerin getirdiği her yeni bağlantıyı doğrular: DOI handle + Crossref başlığı, öteki
  sayfalarda durum ve `citation_title`.
- **`mkspec.py`** — `git diff`'ten `measure.mjs` için sayfa, `href` ve metin listesi üretir. **Not:** `measure.mjs`'in
  `undefined|NaN` denetimi metinde gerçekten geçen "NaN"ı (2) da yakalar. Taşan öğe sayımı `.table-scroll` kabındaki
  geniş tabloları (27) da sayar; sayfa taşması için `hscroll` esastır.

Bakım run'ı 4'te eklenenler (scratchpad'de, kalıcı değil):
- **`bib.py`** (run 3'ten) + **`scope.py`** — hakemsiz çalışmaları tekilleştirir, 12 aydan eskileri işaretler; gövdedeki
  zamana bağlı cümleleri (zaman sözcükleri + "en iyi/güçlü … model") satır satır listeler.
- **`status_sweep.py` + `oa_retry.py`** — OpenAlex (birleştirilmiş konumlar) ve Crossref bibliyografik araması; başlık
  benzerliği ≥ 0,85 + ilk yazar soyadı; 429'da bekleyerek yeniden dener.
- **`review4.py` / `preview4.py`** — bulgu + şüpheci hükmü + kelime düzeyinde fark; düzenlemeyi bellekte uygulayıp
  değişen yeri bağlamıyla basar.
- **`apply.py`** (run 3'ten, genişletildi) — `new` içinde satır sonu varsa (Kaynakça'ya yeni satır) dosyanın kendi
  satır sonuyla ekler.
- **`finalize4.py`** — ana oturum kararları: düşürülen, birleştirilen, ifadesi değiştirilen düzenlemeler.
- **`revmarks4.py`** — `revised_at` + `revision_note`'u `classification_batch` satırının altına yazar, eskisini siler.
- **`syncsummary.cjs`** — frontmatter özetini kataloğa kopyalar (CRLF, 2 boşluk); **`syncalt4.py`** — adı verilen
  şekillerin `aria-label`'ını alt metne eşitler.
- **`postcheck4.py`** — eklenen satırlarda yasaklı/tarihsiz biçimler, yeni bağlantıların durumu ve başlığı, dokunulan
  şekillerde alt ↔ `aria-label`.
- **`mkspec4.py`** + **`measure.mjs`** — değişen sayfalar için beklenen metin/bağlantı listesi ve 3 genişlik × 3 tema
  ölçümü; **`gates4*.sh`** — izole kopyayı senkronlayıp typecheck, test, build.

Bakım run'ı 5'te eklenenler (scratchpad'de, kalıcı değil; run 3–4 betikleri yanlarında yeniden kullanıldı):
- **`src5.py`** — bir makalenin bütün künyelerinin tam metnini indirir: arXiv kimliği yoksa başlıkla arXiv'de arar, sonra
  resmî PDF (ACL, PMLR, NeurIPS, ICLR), en son sayfa metni; `dl5/a<makale>/` altında `.txt` + `index.json`.
- **`q5.py`** — bir kaynak metninde düzenli ifadeleri bağlamıyla basar (sayı doğrulamanın ana aracı).
- **`tab5.py`** — arXiv HTML'deki (`arxiv.org/html/<id>`) tabloları başlığa göre seçip satır satır basar; PDF metninin
  kaydırdığı tablolar için esas kanal.
- **`match5.py`** + **`pmlr5.py`** — hakemsiz çalışmaları TMLR listesi, ACL Anthology toplu bib'i ve PMLR cilt dizinleriyle
  (v300–350) eşleştirir; **`status5.py`** — Crossref bibliyografik arama + OpenAlex (bütçe bitince kendini kapatır).
- **`mkspec5.py`** + **`measure5.mjs`**, **`revmarks5.py`**, **`buglog5.py`** (buglog'a metin olarak ekler; dosyanın biçimi
  `json.dump` ile birebir dönmüyor).

Bakım run'ı 8'de eklenenler (scratchpad'de, kalıcı değil; run 3–7 betikleri `r7/` altına kopyalanıp yeniden kullanıldı):
- **`debts8.py`** — (f), (i), (j) için tek koşu: `papers.nips.cc` kök dizini, poster ve Downloads sayfası, TMLR listesi (+ kayıt
  sayısı), OpenReview API/forum durumu, NeuronInfer'in Crossref alanları.
- **`lc8.py`** + **`lc8report.py`** — bütün seri bağlantıları: `doi.org` hariç (Crossref'e bırakılır), arXiv export API'yle
  toplu (40'lık, 3,1 sn), öteki hostlar host başına sıralı 0,6 sn arayla, en çok sekiz host paralel; rapor host başına
  2xx/3xx dışı satırları, arXiv başlık farkını ve hakemsizlerin `journal_ref`/`comment`'ini basar.
- **`oa8.py`** (OpenAlex, 12 aydan eskiler önce, 3×429'da durur) + **`crb8.py`** (OpenAlex'in yanıtlamadığı çalışmalar için
  Crossref bibliyografik arama; `posted-content` ve 10.70777 elenir) + **`s2_8.py`** (Semantic Scholar `paper/batch`, 50'lik).
- **`crossref_rel/analyze.py`** (run 3'ten; `CUTOFF` önceki taramanın tarihi) + satır içi cilt/sayı/sayfa ↔ künye
  karşılaştırması (#312'yi buldu; sonraki run `analyze.py`'ye eklemeli).
- **`measure8.mjs`** (= `measure5.mjs`) + **`regions8.mjs`** (taşan `pre`/`.table-scroll` ↔ `data-scroll-region` işareti, başsız
  Playwright'ta; gizli panoda ölçülmez).

**Yayın öncesi zorunlu taramalar.** Kapsam değişmedi: kelime sayısı, parantezli gloss listesi, yasaklı
biçimler, kendi numarası ve numaralı ileri gönderme taramaları, `N\.` kaçış denetimi, bölüm başlıkları,
"Kendini yokla" ve şekil sayısı, **kaynakça–gövde eşleşmesi**. **Şekil alt metinleri kelime sayısına
girmiyor** ve uzun alt metinler taslağı olduğundan dolu gösteriyor — Batch 23'te dört makalenin üçü,
Batch 24'te dördü, Batch 25'te üçü, Batch 26'da üçü, **Batch 27'de yine üçü** ilk turda bandın altında kaldı.
**Batch 27'nin dersi:** bant altı kalmak dolgu değil, **eksik bir bölüm** işaretidir — üç makalede de çözüm
eksik olan şeyi eklemekti (mekanizmanın sayısal örneği, hesabın kendisi, geri alma maliyetinin oranı).
SVG için **iki** kapı: `check-series-svg.cjs` (viewBox, sabit renk, yasak öge, font boyutu; genişlik tahmini
**0,55 × font-size**) ve yeniden yazılacak `svgcheck` (çarpan **0,58**, pay 6 px). **Hiçbiri hizası bozuk bir
satırı ya da yarım kalmış bir cümleyi görmez** — PNG turu bu yüzden zorunlu. **Ayrıca:** yeni bir ölçü çifti
ya da yeni bir terim kurulacaksa YOL-HARITASI terim defterinin ilgili satırları **yazımdan önce** aranmalı;
Batch 27'de bu yolla dört çakışma yakalandı ("gövde" 81'de önceden eğitilmiş ağ, "gösterim" 23'te istemdeki
örnek, "ayrıklaştırma" 27'nin kuantizasyonuyla akraba, "unutma" 19/68/56'da üç ayrı nesne).
**Ve bir koordinat ya da işaret ödenirken o konuya en yakın yayımlanmış makalenin tamamı okunmalı — komşuları
da.** Batch 27'de 111 ↔ 51/47, 112 ↔ 39/56 ve 114 ↔ 100 risk taşıyordu; üçü de okundu ve üçünde de
tekrar yerine **başka bir nesnede yeniden kurma** yapıldı.
**Şekil numaraları gövde sırasına göre artmak zorunda:** sonradan şekil eklenirken numara ve referans
cümleleri birlikte düzeltilmeli.

**Dev server ve build yalıtımı — paralel oturum kontrolü run başında değil, her adımda.** Batch 27'de de
aynı worktree'de ikinci bir üretim oturumu (BOUN serisi) eşzamanlı çalışıyordu ve **BOUN makalelerinde toplu
düzenleme yapıyordu**; bu yüzden build ana worktree'de değil izole kopyada koşuldu. Bu run 3213'ü seçti
(3114 paralel oturumundu). Kontrol yalnızca porta bakmak değil: `git status` ile başka bir serinin
dosyalarının değişip değişmediğine, `netstat` ile dinlenen portlara ve `.wolf/memory.md`'nin son satırlarına
da bakılmalı. İzole kopya düzeni:
`tar --exclude=./node_modules --exclude=./.next --exclude=./.git --exclude=./artifacts --exclude=./.env.local
-cf - . | (cd /d/dev/anil-lib-bNN-render && tar xf -)`, junction PowerShell ile
`New-Item -ItemType Junction -Path 'D:\dev\anil-lib-bNN-render\node_modules' -Target 'D:\dev\anil-lib\node_modules'`,
kopyada `corepack pnpm build`, sonra `.claude/launch.json`'a geçici yapılandırma (Git Bash **tam yolu**,
`-lc`, `export PATH="/usr/bin:$PATH"; cd /d/dev/anil-lib-bNN-render && exec corepack pnpm dev -p 32NN`).
**launch.json'ı Bash ya da Python heredoc ile yazma:** `\\` çiftleri tek `\`'a iner; Write aracıyla yaz
(Git Bash'in yolu bu makinede `%LOCALAPPDATA%\Programs\Git\usr\bin\bash.exe`).
Kopyada `.env.local` olmadığı için okuyucu kapısı kendiliğinden kapalı — **ama yalnızca `next dev`'de**;
`next start` middleware'i devreye sokar ve bütün rotalar `/login`e yönlenir. **İçerik değiştikten sonra
kopyayı `tar -cf - content docs | (cd ... && tar xf -)` ile senkronlayıp yeniden build etmek gerekiyor;**
dev sunucusu zaten derlenmiş sayfayı önbelleğe aldığı için `preview_stop` + `preview_start` da gerekebilir.
Temizlik: **önce** `preview_stop`, sonra junction `cmd //c rmdir` ile kaldırılır, ardından ana `node_modules`
doğrulanır (`node_modules/next/package.json` yerinde), sonra kopya silinir; launch.json kendi girdisinden
arındırılır. Bash aracında `cd` bir komuttan sonrakine taşınmaz — her komut `cd /d/dev/anil-lib;` ile başlar;
Python Windows'ta `/d/dev/...` yolunu tanımaz (`D:/...` verilir) ve konsola Türkçe basarken
`sys.stdout.reconfigure(encoding="utf-8")` ister. **Bash aracında uzun Python heredoc'ları hem ayrıştırma
hatası veriyor hem de bazen dosyaya hiç yazmıyor** — Batch 27'de kesme işareti içeren bir heredoc tam olarak
böyle kırıldı; uzun betikler Write aracıyla **oturum scratchpad'ine** yazılıp `python <dosya>` ile
çalıştırılmalı.

**Batch 28'de:** 121 rota 40 + 40 + 40 + 1 dilimde (~141 sn) sorunsuz; DOM ölçümü `measure.mjs` ile
(beş sayfa × üç genişlik × üç tema, sıfır sorun; 118'de yalnızca "Önceki bölüm" var); 7 şekil, 14 PNG.
**Render doğrulama seti (Batch 27'de kullanılan).** Rota sweep'i Python `urllib` ile, **dilimli**: 117 rota
40 + 40 + 37 dilim hâlinde, sunucu ayakta, toplam ~103 sn'de sorunsuz derlendi — **dilimleme kuralı
korunmalı.** Sweep betiği durum kodunun yanında `resp.geturl()`i ve gövde uzunluğunu da karşılaştırmalı.
Tarayıcı panosundan: `preview_start` → `resize_window` ile **açık genişlik/yükseklik** (1440×900, 768×1024,
375×812; `preset: "desktop"` emülasyonu **temizler**, ölçüm için kullanılmaz) → `javascript_tool` ile tema
döngüsü ve ölçüm. **Tema kök sınıftır:** açık tema sınıfsızdır, koyu `dark`, sepya `sepia`
(`documentElement.classList`). **Ölçüm betiği sayfa değiştirmemeli** — navigasyon `navigate` aracıyla
yapılır ve her sayfa için ayrı ölçüm çağrısı verilir (`browser_batch` ile zincirlenebilir; bir batch'te
üç makale × üç tema rahatça ölçülüyor). **Ölçümden önce `await new Promise(r=>setTimeout(r,2200))` koy.**
`browser_batch` içindeki JSON'da regex kaçışlarına dikkat — regex'i `new RegExp('[a-z]+[.][a-z]+[.][a-z]+','g')`
gibi köşeli parantezle kur. Ölçülen genişlikler: 1440'ta SVG 771 px (kap 808), 768'de 676 (kap 713), 375'te
351 (kap 375) — üçünde de yatay kaydırma yok, hiçbir SVG kendi `figure` kabından taşmıyor ve 111'in tablosu
kapsayıcısını aşmıyor. **Okuma listesi öbekleri `/seri`de değil `/seri/[slug]` sayfasının kenar çubuğunda
render ediliyor** — yeni kategori öbeği orada doğrulanır.
**Şekil görüntüleri Playwright'tan** (sayfada kaplayıcı div'e 1200 px klon + sayfanın kendi arka plan rengi,
light/dark PNG): 11 şekil, 22 PNG, Read aracıyla incelendi. Playwright ana worktree'de
`node_modules/@playwright/test` altındadır ve ESM betiğinden **`import "D:/..."` ile çağrılamaz**
(`ERR_UNSUPPORTED_ESM_URL_SCHEME`); `createRequire("file:///D:/dev/anil-lib/")` + `require("@playwright/test")`
kullanılmalı. `waitUntil: "networkidle"` **kullanılmaz** — okuyucu `/api/reader-sync`'i sürekli yokladığı
için ağ hiç boşalmıyor; `domcontentloaded` + sabit bekleme kullan.

## Bilinen önceden-var sorunlar (batch kapısı DEĞİL)

- `pnpm lint` ve `pnpm format:check` main'de zaten kırmızı. Bilinen durum.
- Local'de `DATABASE_URL` olmadığı için `/api/reader-sync` 503 döner ve uygulama çevrimdışı moduna düşer —
  beklenen davranış; temiz bir sekmede konsolda görülen tek hata sınıfı budur (Batch 27'de de yalnızca bu 503;
  `read_network_requests` ile kaynağı yeniden doğrulandı).
- Ham HTML'de sayfa başına "undefined" görünür; Next.js iskelesindendir. `main.innerText` ölçümünde 0'dır.
- Mobil genişlikte diyagramlar kendi kaplarında ölçekleniyor; sayfa gövdesi taşmıyor.
- `check-series-svg.cjs` yalnızca `y > viewBox yüksekliği` ve genişliğe karşı yatay taşmayı yakalar; **sütuna
  binmeyi, kutudan taşmayı, yetersiz alt payı ve kapanmamış `var(` parantezini görmez.** İki ölçerin karakter
  genişliği tahmini farklıdır (0,55 ↔ 0,58).
- Okuma listesinde `reasoning-and-memory` ve `agents-and-retrieval` birden çok öbek hâlinde görünür;
  `foundations` iki öbek (1–5, 91–102), `models-and-training` iki öbek (6–20, 103–109) ve
  `multimodal-and-future` iki öbek (81–90, 110–113). **Batch 27 kohortu da tek başına iki öbeğe
  bölünüyor** (111–113 `multimodal-and-future`, 114 `case-studies`) ve render'da doğrulandı —
  `case-studies` öbeği ilk kez görünüyor. Kasıtlıdır; `reading-list-groups.test.ts` bunu sınar.
  **Batch 28'de gözlenen:** okuyucu kenar çubuğu artık faz başlığıyla öbekliyor (2026-09-25 UX turu) —
  "Faz 14 · 0 / 9 · Sınır ve Sentez" altında 110–118 tek öbek; 115'in `case-studies` kategorisi listeyi
  bölmüyor.
- Repoda ikinci bir seri (`content/series-boun/**`) ayrı bir üretim hattıyla ilerliyor ve rotası `/boun`.
  AI serisinin araçları o dizine dokunmaz. Build iki seriyi birden derler. **Batch 22–27 sırasında o hat
  aynı worktree'de eşzamanlı çalışıyordu**; `artifacts/`, `.claude/launch.json` ve `.wolf/*` paylaşılan
  durumdur ve çakışabilir. Batch 27'de o oturum BOUN makalelerinde toplu düzenleme yapıyordu ve 3114
  portunu tutuyordu; build bu yüzden izole kopyada koşuldu.
- Depo kökünde adı bozuk, sıfır baytlık birkaç dosya duruyor (`Karar`, `her`, `Yaşayan`, `yapılırsa`,
  `**Bu`, `**zorundadır**.`). Build'i etkilemiyor; temizlik AI serisinin kapsamı dışıdır.
- Batch 12–27'nin üretimi (51–114) ve 2026-09-25 editoryal turu kullanıcı tarafından commit edildi
  (`8ec2fc9`). Batch 28 de kullanıcı tarafından commit edildi (`7b79ebb`); bakım run'ı 1'in değişiklikleri de
  (`0bc06e4`), bakım run'ı 2'ninkiler de (`549c352`). Bakım run'ı 3'ün sabah oturumunun 68 düzeltmesi `5c0d242`'de
  hash senkronu olmadan commit edildi; senkron run 3'te yapıldı. Bakım run'ı 3'ün değişiklikleri `e323271`'de commit
  edildi. Bakım run'ı 4'ün değişiklikleri kullanıcı tarafından `0854021`'de commit edildi. Bakım run'ı 5–6'nın değişiklikleri
  `5d8d837`'de, run 7'ninkiler `c70a1c1`'de commit edildi. **Bakım run'ı 8'in değişiklikleri** (49'un künyesi ve hash'i,
  `catalog.json`, HANDOFF, YOL-HARITASI, `BAKIM-RUN8.md`, `.wolf/*`) kullanıcının isteğiyle `seri/bakim-run-8` dalında iki
  commit'e alındı (`27c435c` içerik + belgeler; `5e42310` OpenWolf kayıtları), sonra kullanıcının isteğiyle main bu dala
  ileri sarılıp `origin/main`'e push edildi (push Vercel üretim dağıtımını tetikler). SVG'ye dokunulmadı. Run 8 kapıları ana
  ağaçta koştu (bu projenin geliştirme sunucusu ve paralel oturumu yoktu); `.claude/launch.json`'daki `anil-lib-reader`
  girdisi değiştirilmeden kullanıldı. `.wolf/*`'taki değişiklikler oturumların kendi kayıtlarıdır. Commit/push kullanıcı
  kararıdır (SOZLESME kapsamı dışı).
- Test sayısı 2026-11-13'te 963 (55 dosya): public lansman ve UX turu run 7'nin 841 testine (43 dosya) eklendi; `pnpm build`
  197 statik sayfa üretiyor (run 7'de 194).

## Non-normative history (tarihsel kayıt; aktif komut değildir)
- **Bakım run'ı 8 (2026-11-13):** TRIGGER bakım kipinde sekizinci kez çalıştı; makale üretilmedi. Kullanıcı yalnız TRIGGER'ı
  çalıştırdı; olgu denetimi açılmadı. §4'ün üç katmanlı taraması ana oturumda, ajansız, `docs/seri/BAKIM-RUN8.md` ile yenilendi:
  205 hakemsiz çalışma yedi kanalda (yeni hakemli kalem yok), 336 DOI Crossref'te (yeni düzeltme ilişkisi yok; cilt/sayı
  karşılaştırması 49'daki ACM künyesini düzeltti), 1.307 bağlantı (ölü bağlantı yok). (f), (i), (j) değişmedi. Kapılar ve
  duman testi temiz. Kararlar #308–#314; sonraki numara **#315**. Kullanıcının isteğiyle `seri/bakim-run-8` dalında commit
  edildi, main'e ileri sarılıp push edildi.
- **Bakım run'ı 7 (2026-11-03):** TRIGGER bakım kipinde yedinci kez çalıştı; makale üretilmedi. Kullanıcı tek run istedi:
  ilk turda tam denetlenmeyen on makale (41, 43–47, 61, 63, 68, 76; 32 düzenleme, 43'e revizyon işareti) ve 41–80'in riskli
  noktalarına kaynak temelli ikinci denetim (S1–S5; 8 düzenleme) ana oturumda, `docs/seri/BAKIM-RUN7.md` ile. Run 6'nın
  97→16 geri gönderme kararının yanlış alarm olduğu bulundu, kayıtlar düzeltildi (metin geri alınmadı). OpenAlex borcu
  kapandı; (f), (i), (j) değişmedi. PNG turu 74'ün şeklinde önceden var olan bir kutu taşmasını yakaladı, yerleşim onarıldı.
  Kararlar #302–#307; sonraki numara **#308**. Kapılar ve render sonuçları #307'de. Commit yapılmadı.
- **Bakım run'ı 6 (2026-11-02):** TRIGGER bakım kipinde altıncı kez çalıştı; makale üretilmedi. Kullanıcı tek run istedi ve
  olgu denetimi döngüsünün kalan dört aralığı (41–60'ın kalanı, 81–102, 1–40, 103–118) aynı run'da, ana oturumda,
  `docs/seri/BAKIM-RUN6.md` kontrol dosyasıyla compact'lar arasında bitti: 86 makale, 842 künye, 92 düzenleme (15'i geri
  gönderme; 3 SVG metni; 1 özet), revizyon işareti yok; döngünün ilk turu tamamlandı. Gage bağlantısı Wayback'e taşındı;
  OpenAlex'in 99 çalışması ve OpenReview API'si erişim engelinde kaldı. Kararlar #295–#301; sonraki numara **#302**. Kapılar ve
  render sonuçları #301'de. Commit yapılmadı.
- **Bakım run'ı 5 (2026-11-02):** TRIGGER bakım kipinde beşinci kez çalıştı; makale üretilmedi. Ultracode yoktu: bütün iş ana
  oturumda. Üç katmanlı tarama yenilendi (TMLR listesi FMTI 2025'i hakemli çıkardı: 20, 69; Crossref'te yeni ilişki yok;
  bağlantılarda yalnız bir süresi dolmuş sertifika), olgu denetimi 51, 53, 55, 56, 59, 60'ta 49 düzenleme verdi (dördü yanlış
  geri gönderme; 57'ye ve 56'ya yayılım), 51'e revizyon işareti kondu, 59'un özeti hizalandı. Kararlar #289–#294; sonraki
  numara **#295**. Kapılar ve render sonuçları #294'te.
- **Bakım run'ı 4 (2026-10-26, öğleden sonra):** TRIGGER bakım kipinde dördüncü kez çalıştı; makale üretilmedi. Run 3'ün
  üç katmanı tekrarlanmadı; dördüncü katman olarak birincil kaynakla olgu denetimi açıldı (61–80'den 16 makale, 1.316
  iddia) ve 611 zamana bağlı cümle tarandı. Denetçi → şüpheci → ana oturum zincirinden 257 + 26 düzenleme; 10 revizyon
  işareti; 115–118'in katalog özet kayması (bug-932) düzeltildi. Kararlar #282–#288; sonraki numara **#289**. Kapılar ve
  render sonuçları #288'de. Bilgisayar run ortasında kapandı, diff denetimi yeniden koşuldu.
- **Bakım run'ı 3 (2026-10-26):** TRIGGER bakım kipinde üçüncü kez çalıştı; makale üretilmedi. Sabah yarıda kalan bir
  oturumun taraması (1.499 künye, 330 DOI, 1.166 bağlantı) yeniden kullanıldı; 84 küme dokuz salt okunur ajanla birincil
  kayıttan doğrulandı, diff üç mercekle ayrıca denetlendi. 44 makalede düzeltme: 68 Costello erratum'u (revizyon
  işareti), PMLR 306 ve COLM 2026 dönüşümleri, iki yeni hakemli kalem (NeuronInfer, DLSP 2025), 19 çalışmada tek kimlik,
  ölü/yanlış bağlantılar, yazar ve başlık düzeltmeleri, 69'da FMTI olgu hatası. Borç (b), (c), (g), (h) kapandı.
  Kararlar #275–#281; sonraki numara **#282**. Kapılar ve render sonuçları #281'de.
- **Bakım run'ı 2 (2026-09-27):** TRIGGER bakım kipinde ikinci kez çalıştı; makale üretilmedi. NeurIPS 2026
  dökümüyle ve öteki 2026 listeleriyle 1.499 künye tarandı (tek yeni hakemli kalem 66'daki Persona Vectors); 327
  DOI'nin Crossref `updated-by` taraması Costello ve ark. için Science'ın endişe notunu buldu (68, revizyon işareti);
  1.012 bağlantının hedef taraması beş ölü NeurIPS adresini, yanlış bir OpenReview forumunu, var olmayan bir DOI'yi ve
  iki künye başlığını düzeltti (73, 76, 77, 78). Borç (a) kapandı, (d) ve (e) bilgi notuna indi. Kararlar #270–#274;
  sonraki numara **#275**. Workflow ve yardımcı ajan kullanılmadı. Kapılar ve render sonuçları #274'te.
- **Bakım run'ı 1 (2026-09-26):** TRIGGER bakım kipinde ilk kez çalıştı; makale üretilmedi. SOZLESME §4 ön baskı
  taraması (211 kalem, 21'i hakemli çıktı), eski "Açık borçlar"ın sayı ve künye doğrulaması (205 bulgu; 10 BLOCKER,
  39 MAJOR, 37 MINOR düzeltildi), 8 revizyon işareti, 79–82 graf satırları, dört uzun alt metin, 67'nin eksik şekil
  satırı. Kararlar #265–#269; sonraki numara **#270**. Kullanıcı ultracode ile başlattı; iki sınırlı workflow (10 + 4
  salt okunur ajan), kararlar ve düzeltmeler ana oturumda. Kapılar ve render sonuçları #269'da ve bu dosyanın bakım
  bölümünde.
- **Batch 28 (2026-09-26):** Makale 115–118, **Faz 14'ün ve serinin kapanışı**: ürünün geri alınamaz kenarı →
  alanın bilmediklerinin üç türü → AGI'nin sekiz tanımı → iki kollu soru yordamı. `BATCH=4+1`; `+1` seriyi
  tamamlanmış state'e aldı (#254), TRIGGER bakım kipine geçti, `/seri` `footerNote`'u değişti. **Son
  numarasız işaret 49/53 iki okumasıyla 115'te ödendi (#255); defterde açık hiçbir şey kalmadı.** Yayımlanmış
  beş makalede künye/atıf düzeltmesi (#257). Kararlar #254–#264; sonraki numara **#265**. **53 kaynak
  kaleminin 44'ü hakemli**; CaMeL, HLE, Jones–Bergen, H-ARC, Grace ve ark., Kwa ve ark. beklenenin aksine
  hakemli çıktı. Kullanıcı ultracode ile başlattı; **iki sınırlı workflow** kullanıldı (araştırma: altı ajan;
  doğrulama: makale başına bir salt okunur ajan), yazım ve kabul ana oturumda. Doğrulama 5 BLOCKER, 32 MAJOR,
  51 MINOR buldu; hepsi karara bağlandı (Chen'in toplama hatası dahil, #258). Kapılar: `pnpm typecheck` (0),
  **764 test** (37 dosya), `pnpm build` (exit 0, `/seri/[slug]` 118 yol, izole kopyada), 121 rotanın tamamı
  200 (dört dilim), beş sayfa × üç genişlik × üç temada DOM ölçümü (sıfır sorun), 7 yeni diyagram Playwright
  ile light/dark PNG olarak alınıp gözle doğrulandı. Paralel oturum (okuma sıfırlama) aynı worktree'deydi.
- **Batch 27 (2026-09-13):** Makale 111–114, **Faz 14'ün gövdesi + serinin ilk vaka incelemesi**: gövdede
  eylem arayüzü → ürün katmanında güncelleme yolları → laboratuvarda doğrulama maliyeti → tek bütçenin
  karar zinciri. `BATCH=4+1`. **`case-studies` klasörü ilk kez açıldı (karar #241) ve kod değişikliği
  gerekmedi;** kontrollü sözlükteki yedi kategorinin tamamı artık kullanımda. 114'ün başlığı
  Türkçeleştirildi (#240: Frontier → Sınır, 70'in yayımlanmış başlığındaki yerleşik karşılık).
  **Üç işaret kapandı:** 51'in eylem arayüzü işareti 111'de (tekrar değil, gerçek kolda ödeme),
  110'un gövde devri 111'de, 39/56'nın ürün düzeyi işareti 112'de. Kararlar #240–#246; sonraki numara
  **#247**. **29 kaynak kaleminin 28'i hakemli** — serinin en yüksek oranı; π₀ beklenenin aksine hakemli
  çıktı (RSS 2025). Kapılar: `pnpm typecheck` (0), **688 test**, `pnpm build` (exit 0, `/seri/[slug]` 114
  yol, 177 statik sayfa, izole kopyada), 117 rotanın tamamı 200 (üç dilim, ~103 sn), dört makale × üç
  genişlik × üç temada DOM ölçümü (sıfır taşma), 11 yeni diyagram Playwright ile light/dark PNG olarak
  alınıp gözle doğrulandı. Nature bot duvarına geçti; PMC kanalı kuruldu. Paralel BOUN oturumu yine aynı
  worktree'deydi. Ultracode açık olmasına rağmen workflow/subagent kullanılmadı (kullanıcı talimatı).
- **Batch 26 (2026-09-12):** Makale 107–110, **Faz 13'ün kapanışı + Faz 14'ün açılışı**: dört bölme ekseni →
  çekirdek mühendisliği → koşunun operasyonu → dünya modelleri. `BATCH=4+1`. **Faz 14'ün kategorisi bölünmüş
  atamayla karara bağlandı (#233): 110–113 ve 116–118 `multimodal-and-future`, 114–115 `case-studies`.**
  109'un başlığı Türkçeleştirildi (#234). **İki borç kapandı:** 8'in doksan dokuz makale önce verdiği
  veri/model paralelliği kurulum borcu 107'de, 1'in "tarafların gerekçeleri" işareti 110'da kısmen.
  Kararlar #233–#239; sonraki numara **#240**. 24 kaynak kaleminin 22'si hakemli. **Batch 25'in eksik vaat
  defteri paragrafı bu run'da tamamlandı.** Kapılar: `pnpm typecheck` (0), **677 test**, `pnpm build`
  (exit 0, `/seri/[slug]` 110 yol, 173 statik sayfa, izole kopyada), 111 rotanın tamamı 200 (üç dilim,
  ~91 sn), dört makale × üç genişlik × üç temada DOM ölçümü, 12 yeni diyagram Playwright ile light/dark PNG
  olarak alınıp gözle doğrulandı. Paralel BOUN oturumu yine aynı worktree'deydi. Ultracode açık olmasına
  rağmen workflow/subagent kullanılmadı (kullanıcı talimatı).
- **Batch 25 (2026-09-11/12):** Makale 103–106, **Faz 12'nin tamamı + Faz 13'ün açılışı**: mikro-GPT'yi elle
  kurmak → kendi eğitim koşusu → kendi asistanı → GPU zihinsel modeli. **İki kategori kararı birden verildi
  ve ikisi de `models-and-training` çıktı (#225).** Faz 12'nin üç makalesi büyük ölçüde **kendi ölçümümüz**:
  saf Python'da 364 parametreli bir Transformer. **Metodolojik ders iki kez tekrarlandı:** tek tohumla yanlış
  çıkan iki tablo çok tohumlu turda değişti. Kararlar #225–#232. 661 test.
- **Batch 24 (2026-09-11):** Makale 99–102, **Faz 11'in kapanışı**. **101 koordinatı ödendi ve defterde açık
  numaralı koordinat kalmadı.** Kararlar #217–#224. 642 test. OpenReview API'si kapandı.
- **Batch 23 (2026-09-10):** Makale 95–98, **Faz 10'un kapanışı + Faz 11'in açılışı**. Faz 11 `foundations`
  (#209). Kararlar #209–#216. 624 test.
- **Batch 22 (2026-09-10):** Makale 91–94, **Faz 10'un açılışı**. Kategori `foundations` (#200), level
  `advanced`e geçti (#201). 605 test. Paralel bir BOUN oturumu `artifacts/` altını sildi (#208g).
- **Batch 21 (2026-09-10):** Makale 87–90, **Faz 9'un kapanışı**. 587 test.
- **Batch 20 (2026-09-09):** Makale 83–86, **Faz 9'un gövdesi**. İki bağlayıcı koordinat birden kapandı. 575 test.
- **Batch 19 (2026-09-09):** Makale 79–82; Faz 8 kapandı, Faz 9 açıldı (#176). 563 test.
- **Batch 18 (2026-09-09):** Makale 75–78. DBLP kapandı (#175). 551 test.
- **Batch 17 (2026-09-06):** Makale 71–74, Faz 8'in açılışı (#160). 519 test.
- **Batch 16 (2026-09-06):** Makale 67–70, Faz 7'nin kapanışı. 507 test.
- **Batch 15 (2026-09-05):** Makale 63–66. 495 test.
- **Batch 14 (2026-09-05):** Makale 59–62: Faz 6'nın kapanışı + Faz 7'nin açılışı (#142). 482 test.
- **Batch 13 (2026-09-05):** Makale 55–58. 470 test.
- **Batch 12 (2026-09-04/05):** Makale 51–54, Faz 6'nın açılışı (#128). 458 test.
- **Batch 11 (2026-09-03/04):** Makale 47–50, Faz 5'in kapanışı. 446 test.
- **Batch 10 (2026-09-02/03):** Makale 43–46. 431 test.
- **Batch 9 (2026-09-02):** Makale 39–42; Faz 4 kapandı, Faz 5 açıldı (#107). 419 test.
- **Batch 8 (2026-09-01):** Makale 35–38. 294 test.
- **Batch 7 (2026-08-30):** Makale 31–34. 277 test. İzole render kopyası ilk kez kullanıldı.
- **Batch 6 (2026-08-30):** Makale 27–30; Faz 3 kapandı. 29 `agents-and-retrieval` (#65). 259 test.
- **Batch 5 (2026-08-30):** Makale 23–26. 241 test.
- **Batch 4 (2026-08-29):** Makale 19–22; Faz 2 kapandı, Faz 3 açıldı (#50). 223 test.
- **Batch 3 (2026-08-29):** Makale 15–18. 208 test.
- **Batch 2 (2026-08-29):** Makale 11–14, serinin ilk `intermediate` kohortu. 191 test.
- **Batch 1 (2026-08-26/27):** Makale 6–10. İnceleme turu 20 BLOCKER + ~40 MAJOR buldu.
- **Batch 0 (2026-08-25):** Makale 1–5, `foundations`; seri altyapısı aynı görevde kuruldu.
- Batch 0/1'in ham üretim kayıtları `D:\dev\anil-lib-seri-batch1-state\` altında **arşiv** olarak durur.
- 2026-08-28 öncesi SOZLESME/HANDOFF sürümlerindeki "1–100 kapsam", "değişmez 5'li batch",
  "her handoff'a miras maddesi" ve zorunlu paralel agent/model düzeni hükümleri **yürürlükten
  kalkmıştır** (SOZLESME v2.0 değişiklik notu).

## Özet geçişinde üzerine yazılan notlar ve değişen başlıklar

Tam metinlerin 2026-12-23'te başlayan elden geçirilmesinde (`docs/seri-ortak/DURUM.md`) kaybolan bilgi burada durur.

- **AI 94** · üzerine yazılan eski not (2026-09-25): "İleri ve ters KL'nin farkı, iki tepeli bir dağılıma uyumu çizen yeni bir şekille gösterildi; en iyi n seçiminin KL formülünün üst sınır olduğu eklendi."
- **AI 7** · kalkan ya da adı değişen başlıklar: ## Üç kol, tek bir fark → yenileri: ## Üç kol: kim nereye bakabilir
- **AI 2** · üzerine yazılan eski not (2026-09-25): Eğim artık elle ölçülerek ve kökeniyle veriliyor; öğrenme oranı eşiği 'çanağın dikliği' sezgisiyle, deney tablosunun yanında yeniden kuruldu.
- **AI 3** · üzerine yazılan eski not (2026-09-25): Geriye yayılım iki ağırlıklı küçük bir zincirde sayılarla adım adım izleniyor; ileri ve geri geçişi gösteren yeni bir şekil (Şekil 3) eklendi.
- **AI 9** · üzerine yazılan eski not (2026-09-25): Kayıp formülü hesapları sonuç-önce anlatılıp ayrıntısı ileri nota taşındı; katsayılar yeniden uydurulunca farkların yarıya indiği eklendi.
- **AI 9** · kalkan ya da adı değişen başlıklar: ## Paranın büyük kısmını modele → yenileri: ## 2020'nin reçetesi: model veriden hızlı büyüsün
- **AI 13** · üzerine yazılan eski not (2026-09-25): KL cezasına tek token üzerinden sayısal örnek eklendi; DPO'nun kaybı, ödül modeli tablosundaki aynı hesapla adım adım gösterildi.
- **AI 14** · üzerine yazılan eski not (2026-09-25): Tekrarın getirisi basamak yerine üstel sönümle yeniden çizildi; anlık değer ile toplam değer ayrıldı ve 4, 16, 40 epok için sayılar hesaplandı.
- **AI 16** · üzerine yazılan eski not (2026-09-25): Perplexity'nin tokenizer'a bağımlılığı doğru sayılarla ve adım adım örnekle yeniden kuruldu; hata payı için kaba bir standart hata hesabı eklendi.
- **AI 17** · üzerine yazılan eski not (2026-09-25): Kalibrasyonun iki anlamı ayrıldı; puanlama kuralı şekli tabloyu tekrar etmek yerine yüzde 25 eşiğini gösteren bir grafikle yeniden çizildi.
- **AI 18** · üzerine yazılan eski not (2026-09-25): Ezber–genelleme şekli ezberin kapasite dolunca gerilediğini gösterecek biçimde düzeltildi; kapasite hesabı kaynaktaki modelle yeniden yapıldı.
- **AI 19** · üzerine yazılan eski not (2026-09-26): Ovadia ve arkadaşlarının deneyinin tarifi kaynakla hizalandı: tam parametre iddiası kaldırıldı, 'tek geçiş' yerine tek yazım ile on yeniden yazımın karşılaştırması kondu.
- **AI 28** · üzerine yazılan eski not (2026-09-25): Ön dolumun üretimi ne kadar durdurduğu iş ve süre ayrılarak yeniden hesaplandı; spekülatif üretimde token sayısı ile hızlanma ayrıldı.
- **AI 30** · üzerine yazılan eski not (2026-09-25): Şema bulgusu doğru bağlamına kondu: düşüş talimat düzeyinde ölçüldü, cevap-önce sırası modelin kendi seçimiydi; maske örneğinin hesabı düzeltildi.
- **AI 33** · üzerine yazılan eski not (2026-09-25): Eğitim–çıkarım takasındaki 258, 63 ve 16 katlık çarpanların nereden geldiği sözle ve formülle kuruldu; doyan eğriler şeklinin başlangıç sırası düzeltildi.
- **AI 33** · kalkan ya da adı değişen başlıklar: ## Çıkarım hesabının disiplini
- **AI 34** · üzerine yazılan eski not (2026-09-25): Pekiştirmeli öğrenmenin yetenek sınırı tartışmasına karşı tarafın ölçümü ve kanıt sınırları eklendi; 'kural kandırılamaz' etiketi ve kapsama şeklinin ölçeği düzeltildi.
- **AI 34** · kalkan ya da adı değişen başlıklar: ## Doğrulanabilir ödülün disiplini
- **AI 37** · kalkan ya da adı değişen başlıklar: ## Ödünç alınmış bir sözlük · ## Çerçevenin disiplini
- **AI 39** · kalkan ya da adı değişen başlıklar: ## Bulmak, okumaktan zor → yenileri: ## Hepsini okutmak ne zaman yetmez
- **AI 40** · üzerine yazılan eski not (2026-09-25): Toparlanma tavanı iki hâlli bir dengeyle ve adım adım tabloyla açıklandı; yarı yarıya başarılan uzunluk şekle işlendi; insan deneme sayısı ve atıf düzeltildi.
- **AI 40** · kalkan ya da adı değişen başlıklar: ## Uzun ufkun disiplini
- **AI 41** · üzerine yazılan eski not (2026-09-26): Ezber oranının getirilen belge sayısıyla değil eğitimde kullanılan belgenin sırasıyla arttığı düzeltildi; yüzde 20 ve 75'in hangi eğitim kümesine ait olduğu eklendi.
- **AI 42** · üzerine yazılan eski not (2026-09-25): Nadir terim ağırlığı sayısal örnekle kuruldu, üç bileşenin tek BM25 puanında nasıl birleştiği gösterildi; TREC DL karşılaştırması düzeltildi.
- **AI 42** · kalkan ya da adı değişen başlıklar: ## Alan içi sıralama, alan dışında tersine dönüyor → yenileri: ## Alan içindeki üstünlük, alan dışında silinebiliyor
- **AI 43** · üzerine yazılan eski not (2026-11-03): Şekil 2'deki sayıların iki parkurun en iyisi değil taban çizgileri olduğu ve bellek ile disk parkurunda iki ayrı dizinin karşılaştırıldığı düzeltildi.
- **AI 45** · kalkan ya da adı değişen başlıklar: ## Kaynağa sadakat: içsel uydurmayı saymak → yenileri: ## Kaynağa sadakat: çelişeni ve dayanaksızı saymak
- **AI 46** · kalkan ya da adı değişen başlıklar: ## Döngünün disiplini
- **AI 48** · kalkan ya da adı değişen başlıklar: ## Kod: yorumlayıcı bir hesap makinesi değil, bir doğrulayıcıdır → yenileri: ## Kod: yorumlayıcı hesabı yapar, doğruluğu test söyler
- **AI 51** · üzerine yazılan eski not (2026-11-02): Durma kararının ölçümü düzeltildi: bütçe, başarısız bölümlerin hepsini değil bütün görevlerin yaklaşık üçte birini kesiyor; bir başarısız düzenleme sonrakinin şansını yarıya değil üçte bir düşürüyor.
- **AI 51** · kalkan ya da adı değişen başlıklar: ## Ajanın disiplini
- **AI 54** · üzerine yazılan eski not (2026-10-26): Masaüstünde Mayıs 2026'da bildirilen 83,4 eklendi: eski insan ölçümünün üstünde, ama insan yeniden ölçülmedi ve değerlendirme düzeneği değişti.
- **AI 57** · üzerine yazılan eski not (2026-09-25): Şekil 1, her puanlama yolunun bölümün hangi parçasına baktığını gösteren bir şemayla yeniden çizildi; GAIA ve SWE-Lancer sayılarına tarih ve model eklendi.
- **AI 62** · üzerine yazılan eski not (2026-10-26): Brahman'ın uyumsuzluk tablosunda iki sütun başlığı yer değiştirmişti; düzeltilmiş tabloda güvensiz isteklere en az uyan model, karşı kümede en çok yanlış reddeden model.
- **AI 63** · üzerine yazılan eski not (2026-09-25): Erişim düzeyleri, saldırganın her basamakta elinde ne olduğunu gösteren yeni bir merdiven şemasıyla anlatıldı; sayı zincirleri sadeleştirildi.
- **AI 64** · üzerine yazılan eski not (2026-10-26): Sun ve arkadaşlarının karşılaştırmasındaki elli iki bin örneğin insan değil öğretmen model yazımı olduğu düzeltildi; sandviç deneyindeki kazanç yaklaşık on puan.
- **AI 66** · üzerine yazılan eski not (2026-10-26): Fanous'un bulgusu düzeltildi: kaynak gösteren itiraz modeli en çok yanıltıyor; itiraz üzerine cevap değiştirmenin öğrenme sayılması kanıtın doğruluğuna bağlandı.
- **AI 67** · üzerine yazılan eski not (2026-10-26): Yalan dedektörünün dalkavuk yalanlarda rastgelenin altına düştüğü, gerçek senaryodaki yüzde 94'ün tek modelde ölçüldüğü ve iki farkındalık bulgusunun ayrı çalışmalardan geldiği düzeltildi.
- **AI 67** · kalkan ya da adı değişen başlıklar: ## Aldatmanın disiplini
- **AI 68** · üzerine yazılan eski not (2026-10-26): Komplo deneyinin Ekim 2026 düzeltmesi işlendi, ana sonuç değişmedi; siber sınırın 2024 ölçümü olduğu ve 2025–2026 raporlarının bilinmeyen açıkların da bulunduğunu bildirdiği eklendi.
- **AI 68** · kalkan ya da adı değişen başlıklar: ## Biyolojik: tabanı olan iki deneme, olmayan çok iddia → yenileri: ## Biyolojik: tabanı olan üç deneme, olmayan çok iddia
- **AI 69** · üzerine yazılan eski not (2026-10-26): Şeffaflık endeksinin 2025 turunda ortalamanın 58'den 40'a indiği eklendi; 'ölçülmesi işe yaradı' cümlesi yazarların çekincesiyle sınırlandı.
- **AI 69** · kalkan ya da adı değişen başlıklar: ## Yönetişimin disiplini
- **AI 71** · üzerine yazılan eski not (2026-10-26): Şık harflerini kaldırmanın çare değil teşhis deneyi olduğu, doğruluğu çoğu modelde düşürdüğü ve 5,5 → 1,0 sonucunun ticari modele ait olduğu düzeltildi.
- **AI 72** · üzerine yazılan eski not (2026-09-25): Giriş ve ezber bölümleri sadeleşti; ezberin neden gerekli olduğu önce uzun kuyruk sezgisiyle anlatılıyor, sonra kanıta bağlanıyor.
- **AI 73** · üzerine yazılan eski not (2026-10-26): Kendini tanıma ile kendini kayırma arasındaki bağın nedensellik için ilk kanıt olduğu, ispat olmadığı yazıldı; insan uzlaşması yüzde 66 olarak düzeltildi.
- **AI 74** · üzerine yazılan eski not (2026-09-25): Dolaylı nesne devresi, başların hangi konuma baktığını oklarla gösteren yeni bir şemayla çizildi; modüler toplama saat sezgisiyle açıklandı.
- **AI 75** · üzerine yazılan eski not (2026-09-25): 'Boyut başına özellik' ters yazılmıştı, 'özellik başına boyut' olarak düzeltildi; beşgende girişimin ReLU ile silinişi sayılarla gösterildi.
- **AI 76** · kalkan ya da adı değişen başlıklar: ## Müdahalenin disiplini
- **AI 77** · kalkan ya da adı değişen başlıklar: ## Girdiye atıf: üç aile, bir sınav listesi → yenileri: ## Girdiye atıf: üç aile, ayrı sorular
- **AI 79** · kalkan ya da adı değişen başlıklar: ## Sağlamlığın disiplini
- **AI 80** · üzerine yazılan eski not (2026-10-26): AB yasasıyla bağ düzeltildi: veri künyesi maddesi yüksek riskli sistemlerin Ek IV'ünde, genel amaçlı modelin teknik belgesi Ek XI'de.
- **AI 81** · üzerine yazılan eski not (2026-09-26): Doğrusal sonda ve boşluk deneylerinin ACCV bildirisinde değil yazarların hakemsiz genişletilmiş sürümünde olduğu, sondanın yalnızca küçük açık modellerde ölçüldüğü eklendi.
- **AI 81** · kalkan ya da adı değişen başlıklar: ## Görüntüyü anlamanın disiplini
- **AI 83** · üzerine yazılan eski not (2026-09-25): İleri yönün formülü ve gürültüden temiz resme giden ters dönüşüm tek piksellik bir örnekle kuruldu; kılavuzluk katsayısının anlamı formülle açıklandı.
- **AI 83** · kalkan ya da adı değişen başlıklar: ## Kılavuzluk: sıcaklık düğmesinin buradaki hâli · ## Difüzyonun disiplini → yenileri: ## Kılavuzluk: isteme ne kadar sıkı uyulacak
- **AI 84** · kalkan ya da adı değişen başlıklar: ## 30'un borcu: biçim garantisi burada mimari bir zorunluluk · ## Modaliteler birbiriyle yarışır → yenileri: ## Görüntü nerede başlar, nerede biter? · ## Modaliteler yarışır da yardımlaşır da
- **AI 86** · üzerine yazılan eski not (2026-09-25): Durum uzayı modelinin 'eğitimde evrişim, çıkarımda yineleme' iki görünüşü tek sayılık bir örnek ve yeni bir şemayla kuruldu; seçicilik ile tarama açıklandı.
- **AI 86** · kalkan ya da adı değişen başlıklar: ## Alternatif mimarilerin disiplini
- **AI 88** · kalkan ya da adı değişen başlıklar: ## Uçta çalıştırmanın disiplini
- **AI 89** · üzerine yazılan eski not (2026-09-25): Çatı çizgisi sezgi, formül ve gerçek sayılarla yeniden kuruldu; tersine yazılmış ilişki düzeltildi, iki şekil ölçekli grafiğe çevrildi.
- **AI 90** · kalkan ya da adı değişen başlıklar: ## Vat, seride ilk kez → yenileri: ## Vat ve vat-saat
- **AI 92** · üzerine yazılan eski not (2026-09-25): Özdeğer ile tekil değer, birim çemberin elipse döndüğü yeni bir şekille anlatıldı; Eckart–Young hatasının hangi normda neye eşit olduğu düzeltildi.
- **AI 95** · üzerine yazılan eski not (2026-09-25): Koşul sayısı tablosu yerine, dar bir vadide gradyan inişi ile momentumun gerçek yollarını çizen yeni bir şekil geldi; sayılar metne taşındı.
- **AI 96** · üzerine yazılan eski not (2026-09-25): Yanlılık–oynaklık tablosu, toplamın U biçimini ve dibin nereden geldiğini gösteren hesaplanmış eğrilere dönüştü; en iyi katsayının kökeni açıklandı.
- **AI 97** · üzerine yazılan eski not (2026-09-25): Döndürme bulgusu, tek bölmenin merdivene dönüştüğünü gösteren yeni bir şekille açıklandı; üç bulgu metne taşındı, TabPFN sınırı düzeltildi.
- **AI 97** · kalkan ya da adı değişen başlıklar: ## Tablo verisinde neden hâlâ ağaçlar kazanıyor → yenileri: ## Tablo verisinde ağaçlar neden öne geçti
- **AI 101** · üzerine yazılan eski not (2026-09-25): Eşleştirmenin neden işe yaradığı yazı tura örneğiyle kuruldu; hesap formülüyle gösterildi, pass@k yanlılığının nedeni eklendi.
- **AI 103** · üzerine yazılan eski not (2026-09-25): Token yolculuğu tek token üzerinden yeniden anlatıldı ve akış şemasıyla çizildi; rastgele modelin neden düz tahminden kötü olduğu açıklandı.
- **AI 103** · kalkan ya da adı değişen başlıklar: ## Elle kurmanın gösterdiği → yenileri: ## Modelin tamamı, çalışır hâlde
- **AI 104** · üzerine yazılan eski not (2026-09-25): Beş tohumun sonucu tek bir kayıp ekseninde çizildi; sözlük tablosundaki iki türetilmiş sayı ve ters yazılmış sütun başlığı düzeltildi.
- **AI 104** · kalkan ya da adı değişen başlıklar: ### İleri okuma notu: dikkat ağırlıkları yine hiçbir şey göstermiyor · ## Bir eğitim koşusunu okumanın disiplini → yenileri: ### İleri okuma notu: dikkat ağırlığı tek başına yetmiyor
- **AI 105** · üzerine yazılan eski not (2026-09-26): Şekil 1'in KL notu düzeltildi, değerler zarf konumunun KL'si; derlem kaybı hesabına aynı konumdaki bugün hedefleri eklendi, tercih verisinin kazancı puanla verildi.
- **AI 105** · kalkan ya da adı değişen başlıklar: ## Tasma tam olarak 1,5 bölü beta kadar · ## Küçük ölçekte hizalamanın disiplini → yenileri: ## Aynı kayba inmek için β küçüldükçe δ büyür
- **AI 106** · üzerine yazılan eski not (2026-09-25): Aktivasyon formülündeki 34'ün kalemleri tek tek açıldı; tekrarlanan tablo-şekil kaldırıldı, sırt noktası tablosu bir çatı çizgisi grafiğiyle yeniden çizildi.
- **AI 107** · üzerine yazılan eski not (2026-09-25): Dört eksen kartların ne tuttuğunu gösteren bir şemayla, kabarcık p=4, m=8'lik bir zaman çizelgesiyle anlatıldı; tensör bölmeye küçük bir matris örneği eklendi.
- **AI 108** · kalkan ya da adı değişen başlıklar: ## Aynı algoritma, üç uygulama, üç sonuç · ## Çekirdek mühendisliğinin disiplini → yenileri: ## Aynı algoritma, dört uygulama, üç çip
- **AI 109** · üzerine yazılan eski not (2026-09-26): İzleme katmanlarının içeriği kaynakla hizalandı: saniye ve milisaniye düzeyinde ne ölçüldüğü düzeltildi, bağ kopmasının kök nedeni eklendi, tanı süresinin ortalama olduğu belirtildi.
- **AI 109** · kalkan ya da adı değişen başlıklar: ## Bir koşuyu izlemenin disiplini
- **AI 110** · kalkan ya da adı değişen başlıklar: ## Dört makalelik "nasıl"dan sonra "ne" → yenileri: ## Rota doğru, harita bilinmiyor
- **AI 111** · üzerine yazılan eski not (2026-09-26): Ön eğitim ablasyonu tek değişkenli satır çiftine çekildi, 48,7 ve 47'ye karşı 0 ve 1; sınavın adı düzeltildi ve 91 puanlık sürümde mimarinin de değiştiği eklendi.
- **AI 112** · üzerine yazılan eski not (2026-09-26): Yüzde 100'ün ilgisiz bilgilerin değil aynı ilişkinin öteki nesnelerinin korunması olduğu düzeltildi; ilgisiz ilişkiler 55,4'te kalıyor, bağlama yazmanın üstünlüğü ortalamada.
- **AI 116** · kalkan ya da adı değişen başlıklar: ## Birinci tür: ölçen aracı olmayan → yenileri: ## Birinci tür: ölçümü olmayan
- **AI 118** · kalkan ya da adı değişen başlıklar: ## İlk makalenin sözleri
