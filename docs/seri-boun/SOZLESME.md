# "Mülakat Aynası: Boğaziçi CmpE" — Seri Sözleşmesi

> **Bu dosya BOUN serisinin kalıcı normatif sözleşmesidir.** Yeni bir oturum seriye devam etmeden
> önce bu dosyayı, `docs/seri-boun/HANDOFF.md`'yi ve yol haritasının ilgili bölümlerini okumak
> **zorundadır**. Sözleşme ancak kullanıcının açık talebiyle değiştirilebilir; değişiklik yapılırsa
> sonuna tarihli bir değişiklik notu eklenir.

Sürüm: 1.3 · Oluşturma: 2026-08-28 · Son revizyon: 2026-12-23 · Kapsam: serinin bütün yaşam döngüsü

**Tam metin ve öğretici özet nasıl yazılır:** [ortak standart](../seri-ortak/STANDART.md). Bu dosya
yalnız bu seriye özgü kuralları taşır; ikisi çelişirse ortak standart geçerlidir.

---

## 1. Seri kimliği ve amaç

- Seri adı: **"Mülakat Aynası: Boğaziçi CmpE"** — Boğaziçi Üniversitesi Computer Engineering M.Sc.
  başvurusu bağlamında unutulmuş CS/CmpE temellerini yeniden kuran seri. Ad, serinin kurulduğu
  günkü sözlü mülakattan kalmıştır ve değişmez.
- **Sınavın bugünkü biçimi yazılıdır.** Bölümün yüksek lisans sayfası
  (`https://cmpe.bogazici.edu.tr/graduate/ms-program/`; son değişiklik 2026-12-20, erişim 2026-12-23)
  bütün adaylardan yazılı bilimsel sınav ister: 12 sorudan 6'sı çözülür; programlamaya giriş
  bölümünün 3 sorusu zorunludur, kalan 3 soru mühendislik matematiği (lineer cebir, olasılık ve
  istatistik) ile ileri konulardan (veri yapıları ve algoritmalar, işletim sistemleri, sayısal
  tasarım, ayrık yapılar) seçilir. Sayfa sınavın dilini ve soru biçimini söylemez. Aynı sitenin
  `https://cmpe.bogazici.edu.tr/docs/ms/` sayfası hâlâ sözlü bilimsel mülakatı anlatır; tarih taşıyan
  birincisi esas alınır, ikincisi geçmiş uygulama olarak anılır.
- **Serinin kapsamadığı sınav konuları:** programlamaya giriş (zorunlu üç soru oradan gelir), lineer cebir ve
  sayısal tasarımın büyük kısmı. Bu, ilk yazıda okura söylenir.
- Hedef: okurun (a) kavramı açık ve teknik biçimde **anlatabilmesi**, (b) küçük problem
  **çözebilmesi**, (c) gerektiğinde formal tanım veya kısa ispat **kurabilmesi**, (d) correctness,
  complexity, memory, concurrency ve sistem trade-off'larını **savunabilmesi**, (e) takip
  sorularına **dayanabilmesi**.
- Bu seri "kesin çıkacak sorular" ezberi veya bütün lisans müfredatının tekrarı **değildir**.
  Sınavın konu listesi ve Scientific Preparation dersleri güçlü sinyaldir fakat üniversite örnek soru
  yayımlamamıştır; seri bildiğini hiçbir yerde ima etmez (kanıt defteri:
  `docs/seri-boun/ARASTIRMA.md`).
- **AI serisiyle sınır:** BOUN, graph/probability/algorithms/systems konularını temel CS amacıyla
  ve kendi içinde yeterli biçimde öğretir; model/training/interpretability/agents/AI-systems
  derinliği "Sıfırdan Yüze: Yapay Zekâ" serisinin sahasıdır. BOUN, AI serisini **prerequisite
  yapmaz**; iki tarafta da bağımsız öğrenme tamamlandıktan sonra yararlı çapraz referans
  eklenebilir. Roadmap, katalog, state ve handoff zincirleri tamamen ayrıdır.

## 2. Editoryal kurallar

- Dil: Türkçe; teknik terimler ilk geçtiği yerde Türkçe karşılığı + orijinal İngilizcesiyle
  verilir, sonra seri boyunca aynı biçim kullanılır (terim defteri: YOL-HARITASI §Terimler).
  Programın dili İngilizce olduğu için kritik terimlerin **İngilizce adı** her makalede görünür kalır.
- Ton: ciddi ama destekleyici; okuyucuya "sen" diye hitap edilir; sınav kaygısı sömürüsü ve
  "garanti" vaadi yasak.
- Yapı: H1 yok (başlık frontmatter'da; gövde H2 ile başlar). Uzunluğu konu belirler; problem ve ispat
  ağırlıklı makalede çözüm adımlarının eksiksizliği esastır.
- İçerik türleri (içerik uygunsa, mekanik şablon olmadan): worked example, kısa ispat, küçük
  algoritmik problem, pseudocode/kod parçası, karşılaştırma tablosu, diyagram ve sesli anlatma
  alıştırması. Pseudocode dil bağımsız tutulur; kod gerekirse C veya dil-nötr sözde kod.
- Gövde "## Kaynakça" ile biter. Takip soruları, sık hatalar ve İngilizce karşılıklar okurun işine
  yaradığı yerde durur; ayrı bir bölüm olmaları şart değildir. Yeni yazıda sözlü mülakat bugünün
  kuralı gibi anlatılmaz.
- **Gönderme biçimi:** Önceki makalelere **konu adıyla** gönderme yapılır ("hash makalesinde",
  "tümevarım makalesinde"), numarayla değil; seri numaraları yalnızca yol haritasında ve 1.
  makalenin faz haritasında geçer. Böylece yayımlanmış metin, ileride araya makale girse bile
  bozulmaz ve numaralı ileri vaat açılmaz.
- **İngilizce karşılıklar:** Makalenin çekirdek terimlerinin İngilizcesi ilk geçişte verilir.
  Ayrıca tek satırlık bir liste varsa yalnızca o makalede kurulan terimleri içerir. Listenin varlığı
  denetlenmez.
- **Terim çakışması yasağı:** Aynı makalede iki farklı kavram aynı Türkçe sözcüğü ya da aynı
  kökten türemiş sıfatı paylaşamaz ("koşullu önerme" varken "contingency" için "koşullu
  doğruluktaki önerme" değil "olumsal önerme"; *stack* için "yığın" varken *heap* İngilizce
  kalır; "takas" *trade-off*'tur, iki elemanın yerini değiştirmek için "yer değiştirmek" yazılır,
  "takas alanı" yalnızca *swap space*'tir). Çakışma kaçınılmazsa ayrım metinde açıkça adlandırılır.
  Makalede tanımlı bir sembol (a, b, c, k, n, T) ispat içinde yeni bir sabit için kullanılmaz
  (medyan bağıntısında alt problem sayısı a iken sabit artık `s` olur).
- **Kalıp yasağı:** AI sözleşmesi §2'deki kalıp yasağı ve mekanik listesi burada da geçerlidir;
  tekrar eden etiket ya da geçiş cümlesi kurulmaz. BOUN'da tekrar ettiği görülenler: "X'i
  söyleyebilmek ezberlemekten güçlü bir sinyaldir" kapanışı, "Son bir uyarı:" / "Bir de … uyarısı:"
  etiketli paragraf açılışları, "dürüst olmam gereken bir yer var", "bedava", "zarif".
- Yasaklar: doldurma, kaynaksız iddia, TODO/placeholder, emoji, uydurulmuş "çıkmış soru".

## 3. Pedagojik kurallar (anlat, çöz, ispatla)

AI serisinin kanıta dayalı ilkeleri (prerequisite zinciri, spaced recall, retrieval practice,
worked examples, cognitive load, scaffolding/fading, analoji disiplini — bkz.
`docs/seri/SOZLESME.md` §3 ve dayanak literatürü §10) burada da geçerlidir. BOUN'a özgü ekler:

- **Sesli anlatma alıştırması ("Sesli anlat" kutusu):** Bir kavramı yüksek sesle anlatmak, sınavın
  biçiminden bağımsız olarak anladığını sınamanın iyi bir yoludur. Kutu işe yaradığı yerde kullanılır;
  sayısı ve etiketi denetlenmez. Kullanıldığında blockquote içinde `**Sesli anlat:**` ile başlar ve
  hemen ardından iyi bir cevabın omurgası verilir.
- **Takip sorusu zinciri:** kritik kavramlarda ilk cevabın ardından gelecek itiraz gösterilir
  (tanım → sınır durumu → trade-off). Amaç ezber değil, cevabı koşuluyla kurma alışkanlığıdır.
- **Tanım disiplini:** her çekirdek kavramın (a) bir cümlelik sezgisel tanımı, (b) formal tanımı,
  (c) bir sınır örneği verilir. Formal tanım İngilizce teknik adıyla birlikte durur.
- **Küçük problem standardı:** problemler kâğıt üzerinde 10–15 dakikada çözülecek boydadır;
  çözüm önce strateji, sonra adımlar, sonra karmaşıklık/doğruluk savunması sırasıyla yazılır.
- **Unutmuş okuyucu varsayımı:** lisans bilgisi paslanmış kabul edilir; hiçbir makale "zaten
  biliyorsun" demez, kritik önkoşulu 1–3 cümleyle yeniden kurar.
- **Omurga koşullarıyla söylenir:** "İyi bir cevabın omurgası" 60–90 saniyede söylenebilir
  olmalı ve iddiayı **koşuluyla** kurmalıdır: hangi durum (ortalama / en kötü / beklenen /
  amortize), hangi model (karşılaştırma modeli, RAM, dış bellek), hangi varsayım (düzgün dağılım,
  negatif olmayan ağırlık, sıralı girdi) ve **nerede bozulduğu**. Koşulsuz iddia ("hash tablosu
  O(1)") omurga değildir; puanı koşulu yazan alır.
- **İkinci soruyu önceden karşıla:** İyi cevap, sınır durumunu **sorulmadan** söyler. Bir bölümün
  sınır durumu metinde yoksa bölüm eksiktir.
- **Maliyet cevabının sabit sırası:** Girdi boyutunu tanımla ("n nedir?") → maliyeti nereden
  saydığını söyle (hangi döngü, kaç kez) → sınıfı ve durumu ver (Θ mu O mu, en kötü mü ortalama
  mı) → bellek maliyetini ekle (özyineleme derinliği dahil). Doğruluk cevabının sabit sırası:
  değişmezi tek cümlede ve tam söyle → başlatma/koruma/sonuçlanma → sonlanmayı ayrıca ölçüyle
  ispatla.
- **Model bilinci:** Her alt sınır ve her "daha hızlısı yok" iddiası modeliyle birlikte söylenir;
  "sıralama n log n'in altına inemez" eksiktir, "karşılaştırma modelinde" tamdır. Model
  değiştiğinde (dış bellek, doğrudan erişim, rastgelelik, paralellik) cevabın neden değiştiği
  bir cümleyle gösterilir.
- **Sık hatalar içerikten gelir:** Yazılan hata gerçekten görülen bir kavram yanılgısıdır (DFS ağacını en kısa yol sanmak, amortize ile ortalama
  durumu karıştırmak); kelime doldurmak için genel uyarı yazılmaz.
- **Kendi doğrulamanı işaretle:** Kaynağın vermediği bir sayı ya da örnek çıktı (izleme tablosu,
  karşı örnek, kaba kuvvet karşılaştırması) yazar tarafından hesaplandıysa bu açıkça söylenir
  ("bunu kendi kodumla doğruladım", "bu yüzdeler kendi hesabımdır") ve kaynaktan alınan sayıyla
  karıştırılmaz. Bu not bir üslup süsü değil, kaynak–iddia bağının parçasıdır.
- **Ne öğretti sorusu:** Her makale beş yeteneğin (anlat / çöz / ispatla / savun / dayan) en az
  birinde okuru ilerletir ve hangisinde ilerlettiği metinden okunur. Bunu sağlamayan bölüm kalmaz.
- **Koşul disiplini her yerde geçerlidir (2026-09-25):** Omurgada uygulanan "durum / model /
  varsayım" koşulu köprü ve kapanış cümlelerinde, tablo hücrelerinde ve sık hata maddelerinde de
  yazılır; "sabit", "tek adım", "O(1)", "garanti", "gerekir" geçen her cümle yazı
  bitince taranıp tek tek okunur ("arama tek adıma iner" değil "uygun varsayımlar altında,
  beklenen durumda sabit sayıda adıma iner").
- **Gösterilmeyen hesap yoktur:** "Kendim hesapladım", "kanıtı üç satırdır" diyen cümlenin hemen
  yanında hesabın ara adımı ya da kanıtın kendisi durur; kaynaktaki yuvarlanmış sayı ile tam değer
  farklıysa ikisi birlikte yazılır, "birebir aynı" yalnızca tam eşitlikte kullanılır. Omurgadaki
  sayılar gövdedeki birimle aynen tekrar edilir (%0,06 "binde altı" değil "on binde altı").
- **Bozulma iddiası izlemeyle sınanır:** "Şu kural çiğnenirse X bozulur", "tek dönüş neden
  yetmez", "şu adım nerede kırılır" diyen her cümle 3–4 elemanlı elle bir izlemeyle ya da somut
  bir değerle sınanır ve bozulan şeyin doğruluk mu maliyet mi olduğu söylenir. En azlık/en iyilik
  ispatlarında minimum için ayrı sembol kullanılır (Hanoi'de M(n) ≥ …, T(n) değil).
- **İki yönlü iddia iki yönle yazılır:** "Ancak ve ancak" iddiasında iki yön ayrı adlandırılır;
  ispatlanmayan yön "burada ispatlanmıyor" diye işaretlenir. Bir sonucun mekanizması anlatılıyorsa
  kaynağın kullandığı mekanizma yazılır (3SAT çevirisi denk değil, eş-sağlanabilirdir).
- **Karşı örnekte eşitlik aranır:** Bir açgözlü kuralın sonucunu iddia eden örnekte seçim anındaki
  eşitlikler kontrol edilir; eşitlik varsa örnek eşitliksiz kurulur ya da iki bozulma da yazılır.
- **Kaynak adı ile ders kitabı adı eşlenirken kapsam söylenir:** Birincil kaynağın maddeleri
  (Dijkstra'nın koşulları, Coffman'ın "wait for"u) ders kitabının adlarıyla "=" ile eşlenmez;
  eşlemenin kapsamı yazılır ("ilerleme, Dijkstra'nın 2. ve 3. maddelerinin birleşimidir; sınırlı
  bekleme onda yoktur"). Standart kaynaklar bir teoremi farklı ifade ediyorsa (CLRS 3e/4e Master
  teoreminin 2. durumu) makale hangisini kullandığını ve farkın cevaba ne yaptığını söyler.
  Ders kitabı adımının İngilizcesi kitaptaki kelimenin aynısıdır (Initialization / Maintenance /
  Termination).
- **Olumlu cümle kur:** "Hiçbiri … değildir", "X olmadan Y olmaz" gibi çift olumsuzlar doğrudan
  olumlu biçimde yazılır; bu korpusta iki kez amaçlananın tersini iddia etti.

## 4. Kaynak ve doğruluk kuralları

- Kaynak önceliği: (1) güncel resmî Boğaziçi CmpE sayfaları (graduate/curriculum/courses),
  (2) standart textbook ve güvenilir üniversite ders materyali, (3) hakemli/akademik kaynak,
  (4) açıkça etiketlenmiş informal/legacy sinyal. Kanıt defteri `ARASTIRMA.md` erişim tarihiyle
  güncel tutulur; kapsam kararını etkileyen resmî sayfalar üretim run'ında yeniden doğrulanır.
- Resmî süreç bilgisi (sınavın biçimi, Scientific Preparation) yalnızca resmî sayfadan, erişim
  tarihiyle aktarılır ve değişebilir olduğu belirtilir. İki resmî sayfa çelişiyorsa ikisi de anılır ve
  hangisinin neden esas alındığı yazılır. "Kesin çıkar/çıkmaz" iddiası kurulamaz.
- Sayısal/algoritmik iddialar (karmaşıklık sınıfları, ispatlar) standart kaynakla doğrulanır;
  oran ve sınırlar tam değerden hesaplanır. Uydurma/teyitsiz URL yasak.

## 5. Teknik sözleşme ve platform entegrasyonu

- Kalıcı living state: `docs/seri-boun/SOZLESME.md` (bu dosya), `docs/seri-boun/YOL-HARITASI.md`,
  `docs/seri-boun/HANDOFF.md`, `docs/seri-boun/ARASTIRMA.md`, `docs/seri-boun/TRIGGER.md`.
- **Platform entegrasyonu kuruludur** (Batch 0'dan beri; yayımlanmış gerçek §7'ye göre en yüksek
  otoritedir): içerik sözleşmesi `content/series-boun/{catalog.json, roadmap.json,
  articles/<kategori>/<slug>.md, ozetler/<slug>.md, assets/<slug>/*.svg}`; rotalar `/boun` (giriş + yol haritası) ve
  `/boun/[slug]` (okuyucu); kod `src/lib/content/series-boun.ts` (seri örneği),
  `series-content.ts` (ortak fabrika), `schema.ts` (seri başına kategori sözlüğü), `labels.ts`.
  Kategori sözlüğü: `interview-method`, `discrete-math`, `data-structures`, `algorithms`,
  `operating-systems`, `supporting-fundamentals`; klasör adı `category` alanıyla birebir aynıdır.
  Ana kütüphanenin ve AI serisinin şema/kategori sözlüğü **değiştirilmez**; sahte katalog kaydı
  yasaktır; yeni bir makale kod değişikliği gerektirmez.
- Entegrasyon değişmezleri: mevcut `/read` (18 makale) ve `/seri` (AI) rotaları ile kullanıcı
  progress/bookmark/highlight state'i korunur; `sync-service.validArticleIds` birleşime BOUN
  kataloğu eklenir; bilinmeyen id reddi sürer; global article-id benzersizliği ana ∪ AI ∪ BOUN
  üzerinde doğrulanır; sıfır/az makaleli durumda UI null/empty/partial-data hatası üretmez.
- Diyagramlar AI serisinin SVG sözleşmesini aynen izler (CSS değişkenli renk, viewBox, sanitize
  kuralları ve şekil ilkeleri — `docs/seri/SOZLESME.md` §6). İçerik denetleyicileri kuruludur:
  `node tools/series/check-series-content.cjs --series=boun` (H2 başlangıcı, "## Kaynakça",
  ≥1 şekil ve şekil göndermesi, ham HTML yok, kalıp yasağı, ondalık eki, okura sızan üretim dili;
  `--warnings` uzun alt metinleri listeler), `check-series-ozet.cjs --series=boun` (öğretici özet; yayındaki
  yazıların özeti bitene kadar `--eksik-serbest` ile, bkz. `DEVAM.md`),
  `check-series-svg.cjs content/series-boun/assets` (alt kenar payı dahil),
  `sync-series-hashes.cjs --series=boun [--write]` (gövde ya da revizyon alanı değişince zorunlu),
  `entegre-batch.cjs --series=boun [--write]`. Şekil tabanı 2026-09-25'ten beri 1'dir (AI §6
  normalizasyonu). Editoryal revizyon işareti (`revised_at` + `revision_note`) AI sözleşmesi
  §12'ye göre konur; kurallar ve araçlar ortaktır.
- Frontmatter/katalog şeması ana kütüphaneyle aynı alan yapısını kullanır (article_id, slug,
  reading_order, content_hash, classification_batch …); `classification_batch` = ardışık üretim
  kohortu (ilk run Batch 0).

## 6. Üretim ritmi — kanonik batch sözleşmesi

- **Varsayılan ritim `BATCH=5+1`'dir:** bir üretim run'ında sıradaki 5 yayımlanmamış makale
  üretilir, ardından tek bir hazırlık/state-geçiş fazı yapılır.
- **Override yalnızca exact assignment ile olur:** geçerli tek biçim `BATCH=N+1` satırıdır
  (regex: `^BATCH=([1-9][0-9]*)\+1$`). Çözüm önceliği: (1) kullanıcının mevcut mesajındaki en
  güncel geçerli assignment, (2) çalıştırılan trigger'daki tek assignment, (3) güvenli fallback
  `5+1`. Düz yazıdaki sayılar, roadmap sıra numaraları veya tarihsel batch adları override
  değildir; güncel kullanıcı assignment'ı yalnızca o run'ı etkiler.
- **`N`** = bu run'da öğretici özetiyle birlikte araştırılıp yazılacak, entegre edilip doğrulanacak
  makale sayısı (N makale, N özet); kalan
  makale `N`'den azsa doldurma konusu icat edilmez, kalanlar tamamlanır ve seri tamamlanmış
  state'ine geçirilir. **`+1`** = makale değil, tek hazırlık/state-geçiş fazı (HANDOFF cursor'ı,
  roadmap durumları, açık borçlar, sıradaki run hazırlığı; sonraki makalenin gövdesi yazılmaz).
- Batch büyüklüğü değişse de kalite, prerequisite zinciri, kaynak doğrulaması ve doğrulama
  kapıları düşürülemez. HANDOFF ve trigger bu semantiği yeniden anlatmaz; buraya referans verir.

## 7. Yaşayan state sahipliği

1. **Yayımlanmış gerçek** (makale ve öğretici özet dosyaları + katalog) — en yüksek otorite.
2. **Bu sözleşme** — kurallar, ritim, entegrasyon değişmezleri.
3. **`YOL-HARITASI.md`** — plan, fazlar, prerequisite grafı, tekrar/terim defterleri; yayımlanmamış
   başlıklar taslaktır, batch hazırlığında pedagojik gerekçeyle değişebilir.
4. **`HANDOFF.md`** — yalnızca güncel operasyonel state (cursor, borçlar, sıradaki run hazırlığı);
   kural kopyalamaz, override edemez.
5. **`TRIGGER.md`** — state değildir; HANDOFF'u işaret eder ve run'ın `BATCH` assignment'ını taşır.

Tarihsel kayıtlar açıkça non-normative history olarak işaretlenir. Kritik kararlar, sentez ve son
kabul her zaman run'ı çalıştıran ana oturumdadır; bu sözleşme belirli bir model, paralel reviewer
düzeni veya harness zorunlu kılmaz ve repo dışı geçici alanlara bağımlılık kuramaz.

## 8. Editoryal muhakeme ilkeleri (amaç önce, kural sonra)

AI sözleşmesinin §11'i (anlam önce ilkesi, dört soruluk başarı ölçütü, ölçüt sırası, makalenin
tek cümlelik işi, sezgi → mekanizma → biçim sırası, ölçüm dürüstlüğü, kaynak–iddia bağı, kalıp
yasağı, inceleyen için "ne öğretti" sorusu, yazan model için hata listesi) ve §3'ün "Formül
katmanlama" kuralları burada da geçerlidir. BOUN'un amacı farklı olduğu için ölçüt de farklı
okunur:

- **Anlam önce, cevap kâğıdında da:** Bir formül ya da ispat, "neyi cevaplıyor" cümlesiyle açılır;
  sonra tanım, sonra küçük bir örnek, sonra koşul ve bozulma noktası gelir. Olasılık, yineleme ve
  ispat yazılarında formül zinciri anlamın önüne geçiyorsa (36'daki ilk hâli gibi) sezgi ve tek bir
  izlenebilir hesap ana metne, uzun türetim ayrı bir paragrafa ya da koda alınır.

- **Başarı ölçütü savunulabilir cevaptır.** Bir bölüm, okurun birkaç cümlede kurabileceği ve itiraz
  gelince genişletebileceği bir cevap üretmiyorsa amacına ulaşmamıştır.
- **Her iddia koşulu ve modeliyle birlikte doğar** (§3): durum, model, varsayım, bozulma noktası.
  Serinin en güçlü bölümleri bu dördünü aynı paragrafta verir ("ortalama durumda, düzgün dağılım
  varsayımıyla; en kötü durumda bütün anahtarlar aynı hücreye düşer").
- **Ders kitabı seçimi ölçüm gerektirir:** Standart kaynaklar (CLRS, Sedgewick–Wayne, MIT 6.006 /
  6.042 / 6.046, OSTEP, xv6, Silberschatz) arasında bir sayı ya da tanım farklı veriliyorsa
  makale hangisini neden seçtiğini söyler; bölüm adı doğrulanamayan kaynağa alt bölüm düzeyinde
  atıf yapılmaz (HANDOFF açık borçları).
- **Kendi hesap ve kendi kod açıkça işaretlenir** (§3); somut izleme tabloları, karşı örnekler ve
  kaba kuvvet karşılaştırmaları serinin kanıt aracıdır ve şekillerdeki sayılarla birebir aynıdır.
- **AI serisinden ayrım korunur:** Takip sorusu zinciri ve konu adıyla gönderme BOUN'un araçlarıdır,
  kutu kullanırsa adı "Sesli anlat"tır; AI serisinin "Kendini yokla" kutusu ve numaralı gönderme
  biçimi buraya taşınmaz.

---

## Değişiklik notları

- **2026-09-03 (v1.1, kullanıcının açık talebiyle — iki serinin bağımsız editoryal/akademik
  denetimi, Fable 5.1 tek oturum):** (a) §5'teki "0 makale" metni yayımlanmış gerçekle (27 makale,
  kurulu rota/kod/denetleyiciler, nihai kategori sözlüğü) değiştirildi; HANDOFF'taki açık borç
  kapandı. (b) §2'ye "Mülakatta nasıl görünür" zorunlu bölümü, konu adıyla gönderme, İngilizce
  karşılıklar bloğu, terim çakışması yasağı ve kalıp yasağı eklendi (2. makalede "koşullu
  doğruluktaki önerme" → "olumsal önerme (contingency)" düzeltildi, terim defterine işlendi).
  (c) §3'e koşullu omurga, ikinci soruyu önceden karşılama, maliyet/doğruluk cevap sırası,
  model bilinci, sık hatalar, kendi doğrulamanı işaretle ve "ne öğretti" ilkeleri eklendi.
  (d) Yeni §8 "Editoryal muhakeme ilkeleri" eklendi. Yayımlanmış makalelerin id/slug/sıra/URL'si
  değişmedi; gövdesi değişen 2 için `content_hash` yeniden senkronlandı.
- **2026-09-25 (v1.2, kullanıcının açık talebiyle — iki serinin bütün yayımlanmış yazılarının
  editoryal-pedagojik yenilemesi):** (a) §2: "Mülakatta nasıl görünür" bölümü ve İngilizce
  karşılıklar satırı mekanik kapıya alındı; 1'e bölüm, 2–7 ve 40'a satır, 4'e sık hatalar listesi
  eklendi (HANDOFF'taki "karara bağlı açık kalem" kapandı). "Takas" çakışması ve sembol çakışması
  kuralı, BOUN'da tekrar eden kalıplar eklendi. (b) §3'e koşul disiplininin her yerde geçerliliği,
  gösterilmeyen hesap yasağı, bozulma iddiasının izlemeyle sınanması, iki yönlü iddia, karşı
  örnekte eşitlik, kaynak–ders kitabı eşlemesi ve olumlu cümle kuralları eklendi. (c) §5: şekil
  tabanı 2'den 1'e indi, denetleyici listesi güncellendi, revizyon işareti AI §12'ye bağlandı.
  (d) §8'e "anlam önce, tahtada da" eklendi. Yedi yazı (12, 18, 25, 29, 36, 37, 39) "gözden
  geçirildi" işareti aldı. id/slug/sıra/URL ve bütün başlıklar değişmedi; hash'ler satır sonu
  normalleştirmesiyle yeniden yazıldı.
- **2026-12-23 (v1.3, kullanıcının açık talebiyle — öğretici özet, iki görünüm ve sınavın yeni
  biçimi):** (a) Tam metin ve öğretici özetin nasıl yazılacağı
  [ortak standarda](../seri-ortak/STANDART.md) taşındı. (b) §1: Bölüm sözlü mülakattan yazılı
  bilimsel sınava geçti; biçim resmî sayfa ve erişim tarihiyle yazıldı, serinin kapsamadığı iki konu
  eklendi. Serinin adı ve rotası değişmedi. (c) §2, §3 ve §5: kelime aralığı, 1–3 "Sesli anlat"
  kutusu, "Mülakatta nasıl görünür" bölümü ve "Sırada ne var" zorunluluğu kalktı. (d) §6'da N, makale
  ve öğretici özet sayısıdır. Eski notlarda geçen "özet" sözcüğü kısa tanıtımı anlatır.
