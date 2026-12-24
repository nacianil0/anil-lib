# Cerebrum

> OpenWolf's learning memory. Updated automatically as the AI learns from interactions.
> Do not edit manually unless correcting an error.
> Last updated: 2026-09-06

## User Preferences

- **[2026-12-24]** Kalan iş akan bir hat olarak yürür: her yazı kendi hızında ilerler, yalnız öncekinin sonucuna bağlı olan bekler; süre ölçümü makinede tek başına koşar; düzeltmeyi yazan ajan sürdürür, iki turda kapanmayan bulguyu ana oturum karara bağlar; tam build ve E2E kod değişince ve birlikte yayımlanan yazılar için bir kez koşar.
- **[2026-12-24]** Seçicide iç içe kutu ve kalın çerçeve istemiyor: kompakt, minimal, çubuktaki öteki sözlerle aynı ağırlıkta; dokunma alanı küçülmeden görünen boyut küçülebilir.
- **[2026-12-24]** Ayarlar, İçindekiler ve yazı içindeki soru/kod kutularında kaydırma çubuğu istenmiyor: önce yerleşimle sığdır (tek satırda etiket + denetim, yan yana, ikinci sayfa, iki sütun); hiçbir ayar ya da bilgi silinmez, yazı okunmaz küçülmez. Çubuk yalnız gerçekten sığmayan durumda, ince ve sönük kalır. Eşik: 1366×768 ve üstü, %100 metin boyutu.
- **[2026-12-24]** Aynı işi yapan seçici her ekranda aynı görünür ve davranır (`Segmented`); seçili parça çerçeveden taşmaz, kırmızı alt çizgi kullanılmaz.
- [2026-12-23] Seri bakımında hız istediğinde kullanıcı subagent'ı kendisi istedi: önce mevcut workflow'lar ve bağımlılıklar incelenir; sonraki adımı belirleyen iş ana oturumda,
  bağımsız işler kapsamı ve çıktısı net subagent'larda paralel yürür. Küçük iş bölünmez, aynı iş iki kez yaptırılmaz, aynı dosyaya eşzamanlı yazılmaz; birleştirme, diff ve test ana
  oturumda. Gerçek engel yoksa ara onay sorulmaz; sonda kısa rapor (değişen, geçen kontroller, doğrulanamayan). Yalnız o görev için söylendi; 2026-09-03'teki yasağı genel olarak kaldırmaz.

- [2026-11-13] Kullanıcı UX turunun sonunda "görev tamamlandığında main'e pushlaman lazım" diye düzeltti: kod commit'leri push edilmişti ama `.wolf/memory.md`'deki oturum özeti satırı commit'siz kalmıştı. "Main'e push" çalışma ağacında hiçbir kayıt bırakmamak demektir: oturum özeti, cerebrum/buglog/anatomy güncellemeleri son commit'ten ÖNCE yazılır, hepsi commit'lenip `origin/main`'e push edilir ve rapor `git status` temizken verilir.

- [2026-11-13] UX premium modernizasyonu: kullanıcı InteriaPrice'ın sadelik, işlevin kolay keşfi, az adım ve tutarlılık anlayışını kopyalamadan Anıl Lib'e uyarlamayı istedi (Apple HIG, NN/g, WCAG 2.2 AA, Core Web Vitals referans). Analiz → önce/sonra kanıtı → uygulama → test/build → dalda commit → doğrulama tamamsa main'e push bekleniyor; ayrıca deploy istenmedi (main'e push Vercel üretimini tetikler, raporda söylenir).

- [2026-11-10] Okuyucunun sidebar'ı (okuma listesi rayı) Portal Dashboard sidebar'ına benzemeli: görünür kaydırma çubuğu YOK (native kaydırma, gizli çubuk), Portal'ın boşluk/kenarlık dili (gömük zemin + sağ kenar çizgisi, header'la hizalı kimlik bandı, 14px yatay dolgu, 10.5px büyük harf bölüm başlıkları, düz satırlar, etkin satırda vurgu tonu + solda 2px vurgu çizgisi). Header'da bölüm içi okuma ilerleme çubuğu istenmiyor (kaldırıldı). İlk turda sidebar'a görünür çubuk vermiştim; kullanıcı düzeltti.
- [2026-11-03] Kullanıcı açık kaynak + main entegrasyonu işinde hızlandırma için **en fazla üç subagent'a** izin verdi:
  yalnız gerçekten ayrışabilen işler (ör. ayrı klonda tam e2e, salt okunur belge denetimi); aynı dosya, Git index,
  port, migration ya da build çıktısında yarış yok; birleştirme ve deploy tek koordinatörde, eksik kanıtla merge yok.
  Önceki "workflow/subagent yok" tercihinin bu tür işler için güncellemesi.

- [2026-11-02] Kullanıcı, Claude Code'ye aktaracağı bakım promptunun amacını tek paragrafta, kısa ve öz ifade etmemi istedi; uzun prosedür ve açıklamalar yerine temel kapsam, tek run ve compact sonrası devam koşulları korunmalı.

- [2026-11-02] AI serisinin bir sonraki bakım assignment'ı için kullanıcı, kalan dört denetim aralığı dahil yapılabilir bakımın tek mantıksal run'da tamamlanmasını istiyor; aralıklar arasında yeni trigger istemek yerine disk kontrol noktaları ve compact/autocompact sonrası aynı run'ın sürdürülmesiyle bağlam korunmalı. Bu istek diğer serilere veya tüm gelecek run'lara otomatik genellenmez.

<!-- How the user likes things done. Code style, tools, patterns, communication. -->

- Execute explicit setup and GitHub publishing requests promptly, and report the verified state directly.
- Expects real verification before any "done" claim: run typecheck, lint, unit tests, production build, e2e, and capture desktop/mobile screenshots; never claim success without evidence.
- Values distinctive, non-templated UI with one justified signature element, but when a brief pins the visual direction (fonts, palette, radius limits) follow it exactly.
- When the user explicitly says to finish an already-scoped feature, proceed through implementation and verification without reopening settled design questions.
- For prompt-architecture audits, preserve the full academic/product intent and complete audit → edit → fresh verification without intermediate approval unless a genuinely external decision remains.
- For the Fable series workflow, the production default is `5+1`; only the exact current-run assignment `BATCH=N+1` overrides it. Do not infer an override from unrelated numbers or plain article-count prose.

- [2026-09-03] Seri üretiminde (Batch 10) kullanıcı workflow/subagent/background agent ve toplu orkestrasyon betiklerinin (shot-batchN.mjs, figs-bN.mjs dahil) görevi devretmek için kullanılmasını açıkça yasakladı: araştırma, karar, üretim ve doğrulama ana oturumda adım adım, komutlar doğrudan çalıştırılarak yapılır; render doğrulaması tarayıcı panosundan elle. Gerçek belirsizlikte tahmin yerine soru sorulur.

- [2026-10-21] Yeni seri için prompt hazırlığı: kullanıcı ilk yazıları OWASP ile başlayan, kendisi için senior veya üstü düzeyde, en fazla 20 yazılık bağımsız seri istiyor. Mevcut kalite/hata hafızası ve trigger düzeni değerlendirilecek; promptu hazırlayan model de Claude Code de araştıracak, Claude gerekçeli tasarım kararlarında özgür olacak. Bu oturumdaki istek yalnızca diğer modele aktarılacak bellek; seri üretimi henüz başlatılmadı.
- [2026-10-21] Güven Sınırı serisi (üçüncü seri, `docs/seri-guvenlik/`) run 1 ile başlatıldı. Ritmi `BATCH=2+1`'dir (öteki serilerin `5+1`'i bu seriye uygulanmaz; override yalnız o run'daki mesajda tam `BATCH=N+1` satırı). Her çağrı tek run yapar ve durur: otomatik ardışık run, cron ya da arka plan kuyruğu yok. `+1` makale değildir. Commit/push/deploy ve migration uygulama yalnız açık yetkiyle.
- [2026-10-21] Kullanıcı Git/GitHub'da gerçek bir bilgi açığı olduğunu ve Eroğlu GitHub organizasyonunun yönetiminden sorumlu olduğunu söyledi; Güven Sınırı serisi yalnız OWASP/güvenlik serisi kalmamalı, Git/GitHub kendi içinde tutarlı bir öğrenme hattı olmalı. Hedef komut ezberi değil muhakeme; düzeltilecek merkez yanlış: "main'den açılan dal main'i otomatik izler". 20 tavanı yalnız bu hat için aşılabilir (plan 25). Gerçek organizasyona hiçbir zaman dokunulmaz, ayarı/üyesi/planı uydurulmaz; okura öneriler "salt okunur denetim" ve "öneri" diye ayrı verilir. Rutin editoryal kararlar soru sorulmadan verilir.
- [2026-11-09] Kaydırma çubuğu işinde kullanıcı "görev bitince her şeyi main'e pushla" dedi ("uygun uzak branch" ifadesini main olarak netleştirdi): doğrulama bitmeden push yok, iş dalda yapılır ve sonunda main'e (ileri sarma) alınıp `origin/main`'e push edilir; push production deploy tetikler. Yalnız bu göreve ait dosyalar commit'lenir.
- [2026-11-03] Sayfa çevirme düzeltmesinde kullanıcı "her şey tamamlandığında tüm çalışmayı main'e pushla" dedi: doğrulama bitmeden push yok; "tüm çalışma" commit edilmemiş kayıt satırlarını da (ACIK-KAYNAK.md, .wolf) kapsar. Bu o işe özel bir izindi; sonraki işlerde push/deploy için yeniden açık talimat gerekir.
- [2026-11-04] Lansman: kullanıcı veri sorumlusunu "Naci Anıl Akman", başvuru kanalını `nacianilakman@gmail.com` olarak verdi (önce yalnız ad, sonra e-postayı ekletti); Vercel ayarlarını (alan adı `anil-lib.vercel.app`, `SITE_URL`, `PUBLIC_LAUNCH`, Deployment Protection, redeploy) kendisi yapıyor, ben kodu gönderip canlıyı doğruluyorum. Vercel'de `PUBLIC_` önekli değişken Secret olamaz, Config seçilmeli.
- [2026-12-23] Güven Sınırı run 6 sürerken kullanıcı "görev tamamlanınca pushla main'e" dedi: kapılar, yapı ve gerçek render geçmeden
  commit yok; sonra yalnızca o işin dosyaları commit'lenip PR'sız ve force'suz `main`'e push edildi. İzin o iş içindir.

## Key Learnings

- **[2026-12-24]** Depo dışındaki notların yeri docs/seri-ortak/TRIGGER.md'nin son bölümündedir; Darboğaz, Değişmez ve Kanıt Yükü notları cevap içerir.
- **[2026-12-24]** Durdurulan bir arka plan koşusunun alt süreçleri Windows'ta yaşamayı sürdürür. Yapı ve tarayıcı testlerini durdurunca `tam-e2e`, `playwright` ve `next` süreçlerini de kapat; yoksa aynı `.next` klasörüne iki yapı yazar ve testler sebepsiz düşer.
- **[2026-12-24]** BOUN'da her yazının '## Mülakatta nasıl görünür' başlığı okurun kayıtlı yeri için durur; altındaki ilk cümle 'yazılı kâğıtta da doktora sözlüsünde de' diye başlamaz, bunu seride bir kez BOUN 1 açıklar.
- **[2026-12-24]** Tarayıcı testleri, yanında on beş kadar ajan çalışırken altı şeritte zaman aşımına uğruyor; dört şeritte aynı makinede 279'u da geçti.
- **[2026-12-24]** Bir yazı yeniden yazılınca ona gönderme yapan yazılar eskiyebilir. Yazarların `baska_yazi` notlarını elle tek tek okumak yerine alıntılanan cümle hedefte hâlâ duruyor mu diye ara; duranı düzelt.
- **[2026-12-24]** Yazı kapısı (`tools/series/ozet-akisi/denetle.cjs`) frontmatter'ı `yollar.cjs`/`yollar.py`'deki TABAN commit'iyle karşılaştırır. Yazı o commit'ten sonra değişerek yayımlandıysa kapı yanlış yere kalır: `--taban=HEAD` ver ya da TABAN'ı son yayımlanan hâle al.
- **[2026-12-24]** Darboğaz yazıları birbirini beklemeden yazılabilir, çünkü terim, sahne ve köprü sorusu YOL-HARITASI.md'deki dondurulan haritadan gelir; kapı yazıyı katalogdaki son yazının ardındaymış gibi geçici bir kökte sınar.
- **[2026-12-24]** Crossref art arda isteklerde 429 döner: DOI künyesi tek sırada, 1,2 saniye arayla denetlenir. ACM ve IEEE sayfaları betiğe 403/202 verir; bağlantının varlığı DOI kaydından görülür.
- **[2026-12-24]** Microsoft Learn sayfasında okurun gördüğü tarih `<local-time … data-article-date-source="calculated">` içindedir; üst verideki `ms.date` ve `updated_at` başka günleri gösterebilir. Künyeye görünen tarih yazılır, yıl atıftaki yıldan ayrılıyorsa dokunulmaz.
- **[2026-12-24]** Seri okuyucusunda İşaretler düğmesindeki sayı, arkasındaki listenin uzunluğudur: bu bölümün ve serinin öteki bölümlerinin işaretleri. Seri sayfasındaki sıfırlamanın adresi `#ilerleme`; okuyucunun ince ayarları oraya gider.
- **[2026-12-24]** Bir panel, çubuğun kendi grubunun dışındaki bir düğmeden de açılabilir: `ToolbarPanel` dışarı basmayı değerlendirirken `returnFocusRef`'i de içeride sayar.
- **[2026-12-24]** Üst çubuktaki eşitleme uyarısı yalnız artan yeri kullanır (`.sync-alert`, container query): yer azaldıkça önce söz iki satıra bölünür, sonra düğme, sonra söz gider; im kalır, en az 44x44 px'tir ve Ayarlar'ı açar. Uyarı seçiciyi yerinden oynatmaz.
- **[2026-12-24]** Seçici tek bileşendir (`Segmented`, `.segmented`): seçili olanı `--selected` dolgusu (metin renginden %11) ile 600 ağırlık ayırır; kalın yazının eni `data-label` ile önceden ayrıldığı için seçim hiçbir şeyi kaydırmaz. Dolgu her temada 1,20-1,40:1, testi reader-controls'ta.
- **[2026-12-24]** kapi.sh denetimleri yan yana koşar ve sonuçları sırayla yazar; tarayıcı testleriyle aynı anda koşulmaz.
- **[2026-12-24]** Bölüm sonundaki düğmeye Playwright ile basmak sayfayı sona kaydırır, bölüm kendiliğinden tamamlanır ve tıklama 'Geri al'a denk gelir. Tamamlama sınamasında sona kadar oku, düğmeye basma.
- **[2026-12-24]** Playwright: page.unroute(işlev) yalnız aynı işlev nesnesini kaldırır; işleyicinin içinde unroute edip abort etmek 'Route is already handled' verir. Bir kez kesilecek yanıt için bayrak kullan.
- **[2026-12-24]** Sayfanın öğe görüntüsünü (locator screenshot) incelerken eksik olan da kusurdur: liste numaralarının görünmediği, ancak metin 'adım 6' dediğinde fark edildi. Sıfırlama stilinden gelen kayıplar (list-style, başlık boyu) hesaplanan stille sınanır.
- **[2026-12-24]** al.py yazıyı ancak `yazim/<seri>-<NNN>-denetim.json` içindeki geçerli onayla alır (denetim.py yazar: karar, açık bulgu sayısı, model, metnin karması) ve son alımdan sonra depoda düzeltilmiş yazıyı ezmez.
- **[2026-12-24]** Next yönlendiricisi kendi işaretini (`__NA`) taşıyan replaceState çağrısını kendi çağrısı sayar, yeni adresi not etmez ve sonra eskisini geri koyar; adresi değiştirirken state'ten `__NA` çıkarılır (`leaveSpotBehind`).
- **[2026-12-24]** Sütun düzeninde scrollWidth ve clientWidth tam sayıya yuvarlanır, columnGap kesirlidir (54,64): sayfa sayısı yuvarlama payıyla hesaplanır. Pay sütun boşluğundan küçük olmalı; 0,1 sayfa, sağ sütunun sonundaki kelimeyi yanlış sayfaya atıyordu.
- **[2026-12-24]** Eşitleme ve sıfırlama isteği sekmenin hesabını `x-reader-workspace` başlığıyla söyler; sunucu çerezdeki hesapla uyuşmayanı 401 ile geri çevirir. Gövdeye konmadı: sıfırlama şeması .strict() olduğu için eski sunucu fazla alanı reddederdi.
- **[2026-12-24]** /api/ altındaki istek oturumsuzken 401 JSON alır, giriş sayfasına yönlenmez (middleware `refuse`); yönlendirme istemcide bağlantı hatası gibi görünüyordu.
- **[2026-12-24]** Oturum isteyen sayfa girişe `sameOpening(yol, searchParams)` ile döner: gorunum, place ve highlight korunur, başka parametre taşınmaz.
- **[2026-12-24]** Serinin öteki bölümlerine giden bağlantı `useChapterHref` ile kurulur: okurun tercihi Özet iken bir bağlantı onu tam metne getirdiyse oradan devam edince tam metinde kalır (?gorunum=tam). Arşiv düz adres kullanır.
- **[2026-12-24]** Bölüm durumunu sayan her yer (seri sayfası, ana sayfa, okuyucunun listesi ve ölçeri) src/lib/reader/series-view.ts `chapterStatusIn` ile sorar: bazı yazılarının özeti olan seride iki metinden birinde biten bölüm bitmiştir, her yazısının özeti olan seride iki ilerleme ayrıdır.
- **[2026-12-24]** Bildirim çubuğunun düğmesi bir panel açıyorsa çubuk kapanırken odağı metne geri almamalı; ReaderNoticeBar odağı yalnız gerçekten boşta kaldıysa (document.body) taşır.
- **[2026-12-24]** Telefonda ayar paneli alt kenardan açılır: altına satır eklenirse bütün denetimler yukarı kayar ve ikinci dokunuş başka denetime gider. Sonradan beliren denetim panelin başlığına konur (ToolbarPanel `action`).
- **[2026-12-24]** Özet paragrafını tam metindeki bölümüyle sözcük ve sayı örtüşmesinden eşlemek ölçüldü (123 yazı, 793 paragraf; anahtar: yalnız tek bölümde geçen sayılar): belirgin eşleşmelerde %93 doğru, ama okur ekrandaki komşu paragrafı merak ettiyse aynı bölüm yalnız %30. Bu yüzden okuyucu bölüm tahmin etmez; başta olduğunu söyler ve İçindekiler'i açar. Kesin bağ istenirse yazım sırasında paragraf başına bölüm kimliği yazılmalı.
- **[2026-12-24]** Veritabanı isteyen tarayıcı testleri (`account`, `reader-data`, `two-devices`) sunucuda veritabanı yoksa kendini atlar; yerelde `.env` ile açılan sunucuda koşulur.
- **[2026-12-24]** Kayıt sayacı yalnız adın dolu olup olmadığını öğrenecek denemede artar; biçim ve parola hatası sayılmaz. Sınırlar değişmedi (adres başına saatte 5, toplam 60).
- **[2026-12-24]** Sunucu eylemi giriş hatasını adreste değil dönen durumda söyler; `/login?error=…` artık yok, yalnız `?notice=` ve `?next=` okunur.
- **[2026-12-24]** Hesap formları tek kancadan yürür (`src/components/account/use-account-form.ts`): bağlantı kopunca yazılan durur, hata alanın altında söylenir, odak o alana gider. Yeni form bu kancayı ve `form-field.tsx`/`password-field.tsx` parçalarını kullanır.
- **[2026-12-24]** Hesapların hangi seriyi okuyabildiğini söyleyen cümleler elle yazılmaz: `src/lib/content/series-shelf.ts`, `src/lib/auth/access.ts` kurallarından üretir. Yeni seri eklenince bu dosyada adı verilmeden derleme geçmez.
- **[2026-12-24]** Sıfırlama denetimi (`reading_series_resets_series_check`) göç uygulanmadan yeni seriyi reddeder; uygulama o sırada açılır, eşitler, yalnız yeni serinin sıfırlaması 503 döner. Eski serilerin sıfırlaması etkilenmez.
- **[2026-12-24]** Yeni seri açmanın sırası `docs/FORKING.md`'de. Kod dışında üç yer daha seri adlarını bilir: `tools/series/ozet-akisi/al.py` (durum kaydının satır kalıbı), `tools/series/ozet-durum.cjs` (etiket), `tests/e2e/public-access.spec.ts` (site haritasında geçmemesi gereken yollar).
- **[2026-12-24]** Okuyucuda 'başka cihazda sıfırlandı' etkisi, geç gelen yeri uygulayan etkiden ÖNCE durmalı; tersi sıfırlanmış yeri geri getirir.
- **[2026-12-24]** Bölümü açmak okuma sayılmaz: açılış kaydı cihazın bildiği son kaydın 1 ms sonrasıyla (hiç bilmiyorsa epoch 0) tarihlenir. Şimdiki saatle tarihlemek, geride kalmış bir cihazın hesaptaki ileri yeri ve tamamlandı işaretini silmesine yol açar.
- **[2026-12-24]** Yeni seri anahtarı (`SERIES_IDS`) ilk yazıyla birlikte eklenir: boş katalog ayrıştırılmaz, eşitleme ve sıfırlama hizmeti bütün katalogları yükler.
- **[2026-12-24]** Okuma listesinin başı iki satırdır: `listNames(title)` serinin başlığını iki noktadan böler (ad, konu). Seri açıklaması orada gösterilmez, kesiliyordu.
- **[2026-12-24]** Şekiller küçük yazıyı `--text-muted`, `--text-faint`, `--accent`, `--cool` ile dört zeminde (`--bg`, `--surface`, `--surface-muted`, `--accent-soft`) yazar; 4,5:1'i `src/app/accent-contrast.test.ts` tutar. Renk değiştirince o test ve şekil taraması yeter.
- **[2026-12-24]** Çubuk taraması bütün yazılarda ve iki düzende ayrı ayrı yapılmalı: akış düzeninde taşan tablo sayfalı düzende taşmayabilir, çünkü 768 px'ten dar kutuda başlıklar zaten kırılır.
- **[2026-12-24]** Tablo başlıkları tek satır tutulur; başlıkların toplam harfi (sütun başına 4 ekle) 100'ü geçerse tablo `.long-heads` alır ve başlıklar iki satıra iner. Yazar ayrıca `&shy;` koymak zorunda değildir; `&shy;` yalnız dar sütundaki tek uzun sözcük içindir.
- **[2026-12-24]** Kod kutusu satırları `rehype-code-lines.ts` içinde üç parçaya ayrılır: numara dahil baştaki boşluk, iki boşlukla ayrılmış hücreler (`.code-cell`) ve bölünmemesi gereken çizimler (`.code-drawing`). Kutunun metni harfi harfine aynı kalır; vurgu kayıtları buna dayanır.
- **[2026-12-24]** `<body>` içinde `PrePaintAgain` ilk sırada durur: sayfanın kendi etkileri bu işaretleri okuyabilir.
- **[2026-12-24]** Var olmayan adreste (404) ve ara sıra parçalı gelen sayfada React `<html>`'i kendi özelliklerinden yeniden kurar; baştaki betiğin yazdığı sınıf ve öznitelikler gider. `<html>`'e boyamadan önce yazılan her şey `src/lib/pre-paint.ts` içinden geçmeli; `PrePaintAgain` onu yeniden yazar.
- **[2026-12-24]** Git Bash `/` ile başlayan argümanı Windows yoluna çevirir: `MSYS_NO_PATHCONV=1 node C:/…/betik.mjs <taban> /seri/<slug>`.
- **[2026-12-24]** Uzun Türkçe tablo başlığında kırılma yeri `&shy;` ile verilir (`.prose-reader th { hyphens: manual }`); Chromium'un Türkçe heceleme sözlüğüne güvenme.
- **[2026-12-24]** Chromium yeniden yüklemede kendi kaydırma konumunu geç geri koyabilir; okuyucu iki kare sonra yerine bakar ve kaymışsa bir kez daha kendi yerini açar (`reader-shell.tsx`, `settle`).
- **[2026-12-24]** Kod kutularında satır, `rehype-code-lines.ts`'in her satıra koyduğu `.code-line` ile kendi girintisinde kırılır; kaydırma gerekmez. Metin aynı kaldığı için vurgu ve konum kayıtları etkilenmez.
- **[2026-12-23]** Özet akışı depoda: `tools/series/ozet-akisi/` (kopya → uret → Workflow → al.py → kapi.sh → canli-kontrol). Harita ve terim defteri önce `artifacts/ozet-akisi/`, sonra `docs/<seri>/devam/` altında aranır.
- **[2026-12-23]** Özet denetleyicisi seri bitmeden `--eksik-serbest` ile koşar: yazılmamış özet hata sayılmaz, henüz açıklanmamış terim "bekleyen" diye sayılır.
- **[2026-12-23]** Öğretici özet, denetim turlarında kendiliğinden uzar: her denetçi eksik bir koşul bulur, düzeltici cümle ekler. Kullanıcının AI 5 örneği ~300 kelimedir. Düzeltme turunda özet uzamaz; eklenen kadar çıkarılır, yan konu tam metinde kalır.
- **[2026-12-23]** Zaman damgası veritabanından sürücüye göre `Date` ya da metin gelir. `new Date(String(date))` milisaniyeyi atar; satırdan tarih okurken `instantFromRow` kullan.
- **[2026-12-23]** Görünümün boyanmadan doğru gelmesi `html[data-reading-view]` + CSS ile olur (`READING_VIEW_SCRIPT`); React durumu yalnız sonradan eşitlenir. Görünüme bağlı yeni bir öğeye `data-only-view` ver, `view` durumuna göre koşullu basma: ilk boyamada yanlış görünüm belirir.
- **[2026-12-23]** Next `history.pushState/replaceState`'i sarar: veride `__NA` yoksa yönlendiricinin durumunu kendisi ekler, varsa adres eşitlemesini atlar. Var olan kaydı damgalarken `{...history.state, anahtar}` ve adressiz, yeni kayıt açarken yalnız kendi alanlarımız verilir. `__NA`sız kayda dönülürse Next sayfayı yeniden yükler.
- **[2026-12-23]** Seri okuyucusunda okunan şey bir *birim*dir (`src/lib/reader-data/reading-unit.ts`): tam metin `<articleId>`, özet `<articleId>~ozet`. İlerleme çağrılarının hepsi birim kimliği alır; işaret, yer imi ve `currentArticleId` yalnız yazı kimliğiyle durur. Yeni bir ilerleme yüzeyi `unitOf(chapter, view)` kullanmalı.
- [2026-12-23, Güven Sınırı bakım] GitHub'da zorunlu onay bir insanı kanıtlamaz: ayar açıksa bir iş akışının (`GITHUB_TOKEN`; GitHub'ın kendi 14 Ocak 2022 duyurusu) ve 1 Eylül 2026'dan beri Copilot'un onayı da sayılır. İş akışı ayarı PR açmayı da yönetir; kapatmadan önce PR açan otomasyonlar listelenir. Yazma izinli GitHub App'in onayı için GitHub belgesi yok, yalnız üçüncü taraf denemeleri var. 9 ve 12 böyle yazıyor; 13 iş akışı onayının ayarını kurar.
- [2026-12-24, Güven Sınırı] Yazılarda kelime tavanı kalmadı; uzunluğu konu belirler (`docs/seri-ortak/STANDART.md`). 23 Aralık'ta yalnız 3.600 kelimelik eski tavan yüzünden kısaltılan yerler 24 Aralık'ta yeniden açıldı.
- **[2026-12-23]** Seri okuyucusunda saklanan yer tek kapıdan geçer: `findStoredPlace(root, place, revisable)`. Arşiv (`isSeries` değil) eski başlık + oran davranışını korur.
- **[2026-12-23]** E2E'yi üretim derlemesine karşı koşarken derleme `PUBLIC_LAUNCH=1` ile yapılır: `robots.txt` ve `sitemap.xml` derlemede sabitlenir, değişken yoksa `Disallow: /` basar.
- **[2026-12-23]** Canlı adres `https://anil-lib.vercel.app`; `main`'e push Production deploy'u başlatır, durumu `gh api repos/nacianil0/anil-lib/deployments` ile görülür.
- [2026-12-23, Güven Sınırı run 6] GitHub changelog'u `blog.github.com/changelog/…`'a taşındı (`github.blog` yönleniyor); OWASP Top 10:2025 sayfaları `top10.owasp.org/2025/…`. Belge gövdesi hâlâ `https://docs.github.com/api/article/body?pathname=/en/<yol>` (Enterprise Cloud: `/en/enterprise-cloud@latest/<yol>`); Git Bash'te `MSYS_NO_PATHCONV=1` ve `curl --ssl-no-revoke` gerekir.
- [2026-12-23, run 6] Sunucu tarafı Git: `update` kancası uzak deponun güncelleyeceği her ref için bir kez çağrılır, yerel yolla push'ta push edenin makinesinde koşar. `receive.denyNonFastForwards` ve `receive.denyDeletes` kılavuzda "ref" dese de yalnızca `refs/heads/` altını korur; etiket zorla taşınır ve silinir. Etiketi ileri taşımak istemcide `--force` ister, sunucuda ileri sarmadır.
- [2026-12-23, run 6] Bash `[[ $ref == $hedef ]]` örüntüsünde `*` eğik çizgiyi geçer, `/` saymak da `**/`'yi bozar; GitHub'ın `FNM_PATHNAME` davranışına en yakın yerel karşılık `git for-each-ref`'tir: `release*` `/`'te durur, `release/**/*` alt düzeyleri de bulur. Git `release/**` ile de her düzeye iner, GitHub belgesi bu biçimi anmaz.
- [2026-12-23, run 6] `gh api -f/-F` parametre verince istek POST'a döner; salt okunur örneklerde `-X GET` yazılır (gh 2.103.0, yerel sahte API ile görüldü).
- [2026-12-23, run 6] Git 2.50.0–2.56.1'de `gc.reflogExpire` ile `gc.reflogExpireUnreachable` varsayılanları yer değiştirmiş: ulaşılabilir girdiler de 30 günde düşüyor. 2.98.0 düzeltti; yazı 8 aynı gün düzeltildi. Süreler elle yazılacaksa ikisi birlikte ve birimiyle yazılır: birimsiz `90` 1990 yılı, birimsiz `30` ayın 30'u diye okunur ve ikincisi dünkü kayıp girdiyi de sildirir. Kaybolan commit'in süresi ayarla da 30 gündür ve günlük girdisinin yazıldığı günden işler; `refs/stash` varsayılanda süresizdir. 2.54'ten beri otomatik bakım `geometric`: HEAD günlüğünde süresi dolmuş 100 girdi varsa küçük depoda da sıradan bir commit günlükleri temizler (`docs/seri-guvenlik/ARASTIRMA.md` §29).
- [2026-12-23, run 6] İzin veren kaynaklar toplanınca en yükseği, kısıtlayan kurallar toplanınca en kısıtlayıcısı kalır; bypass kurala değil ruleset'e yazılır. 11 ve 12 bu çift üstüne kurulu; 13 (token kapsamı) ve 15 (yetkilendirme) aynı cümleyi geri çağırabilir.
- [2026-12-23, run 6] Uzun okuma ve inceleme ajanları çalışırken yazı dosyalarına dokunulmadı; kapanış defterlerinin metni scratchpad'de "her eski metin tam bir kez eşleşmeli" diyen Python betikleriyle hazırlandı ve önce kuru koşturuldu. İnceleme bitince tek adımda uygulandı.
- [2026-12-23, run 6] İçerik çalışma anında `process.cwd()/content`'ten okunur; yalıtılmış kopyanın sunucusu o klasörün içinden başlatılmalı (`cmd /c "cd /d <kopya> && node node_modules\next\dist\bin\next start -p …"`), yoksa yeni yazılar 404 döner.
- [2026-12-23, run 6] Uçtan uca tablo kuralı: 390 px'te en çok dört sütunlu tablo taşmamalı (`tests/e2e/series-reader.spec.ts`); içerik kapısı bunu ölçmez, render provası ölçer. Dört sütunlu tabloda en uzun bölünmez sözcük belirleyici.
- [2026-12-23, run 6] Etiket push'uyla başlayan iş akışı, dosyayı etiketlenen commit'ten okur (GitHub Docs "Workflows"; `push` olayı). "Bu commit korunan bir dalda mı" denetimi aynı iş akışına bırakılamaz: etiketi açan onu da değiştirebilir. Denetim dağıtımı onaylayanındır; 13 ve 22 buna dayanabilir.
- [2026-12-23, run 6] Tablo hücresindeki satır içi `kod` her harften bölünebilir, düz sözcük bölünmez: dar ilk sütun `inceleme` adını masaüstünde bile ortasından böldü. Adla açıklamayı aynı hücrede birleştirip üç sütuna inmek çözdü. `render/tablo-yakin.mjs` bölünen sözcükleri listeler, `render/tablo-dene.mjs` aday tabloyu yeniden yapı almadan ölçer (YOL-HARITASI #62).
- [2026-12-23, run 6] Uçtan uca testler çalışan `next start` sunucusuna karşı da koşar: kopyada `PLAYWRIGHT_PORT=3217 node node_modules/@playwright/test/cli.js test tests/e2e/<dosya> --output <ayrı klasör>`; `reuseExistingServer` sunucuyu yeniden kullanır. Dört dosya dört ayrı süreçte 45 saniyede bitti (49 test).
- [2026-12-23] `.wolf/anatomy.md`'nin kendiliğinden boşalmasının nedeni bulundu (bug-419): `core.autocrlf=true` dosyayı checkout'ta CRLF yapıyor, kancanın `parseAnatomy` düzenli ifadesi `tok)` ile biten satır arıyor ve `\r` yüzünden hiçbir girdiyi tanımıyor; sonraki Write bölüm başlıklarını bırakıp girdileri siliyor (denendi: LF 16 girdi, CRLF 0). Kalıcı çözüm `.gitattributes`'ta bu dosyaya `eol=lf` olur; uygulanmadı.
- [2026-12-23] **BOUN serisinin resmî dayanağı değişti (bakım yapılmadı, yalnız saptandı):** bölümün M.Sc. sayfası 2026-12-15te
  (`bouncmpe/bouncmpe.github.io` #236) ön değerlendirme ve "Scientific Interview" bölümlerini kaldırıp zorunlu yazılı bilim sınavı koydu:
  12 soru (3 programlamaya giriş [zorunlu], 3 lineer cebir + olasılık/istatistik, 6 veri yapıları-algoritmalar/OS/dijital tasarım/ayrık),
  3 zorunlu + 3 diğer = 6 soru çözülür. PhD: yazılıyı geçen sözlüye girer. Makale 1, 40, 41 ve ARASTIRMA §1 eski; lineer cebir ve dijital
  tasarım için makale yok (yeni başlık kullanıcı kararı). Aynı gün: AI borcu (i) Min-p eleştirisi TMLR listesinde (Kasım 2026); (f) NeurIPS 2026 kitabı hâlâ 404.
- **[2026-12-23]** `summary` kart ve arama için kısa tanıtımdır; öğretici özet `content/<seri>/ozetler/<slug>.md` dosyasıdır ve `source_hash` ile onaylandığı metne bağlanır. Gövde değişince özet yeniden okunup `ozet-onayla.cjs <slug> --write` ile adıyla onaylanır; hash aracı bunu kendiliğinden yapmaz.
- **[2026-12-23]** Seri araçlarının ortak kuralları `tools/series/ortak.cjs` içindedir; `--kok=<yol>` depo kökünü değiştirir (test ve deneme içeriği). Yeni seri oraya tek satırla girer.
- [2026-11-13] **AI bakım run'ı 8 — yalnız durum taraması:** TRIGGER'dan başka talimat yokken run olgu denetimi açmadı;
  §4'ün üç katmanını (kabul listeleri, bütün DOI'lerde Crossref `updated-by`, bütün bağlantılar) yeniledi, borçları denedi,
  kapıları koştu — ana oturumda, ajansız, `docs/seri/BAKIM-RUN8.md` ile. Farklı hostlardaki taramalar (bağlantı, OpenAlex,
  Semantic Scholar, kabul listeleri) arka planda paralel koşabiliyor; Crossref'in iki taraması sıralı:
  `until grep -q 'CR SWEEP EXIT' cr_sweep.log; do sleep 5; done; python crb8.py`. Betikler `lc8.py` (host başına sıralı bağlantı
  taraması + arXiv export API), `oa8.py`, `crb8.py`, `s2_8.py`, `regions8.mjs` oturum scratchpad'inde.
- [2026-11-13] **OpenAlex anonim bütçesi yine ~100 sorguda bitti** (run 8: 99/200 başlıklı çalışma; run 5: 100). Kalanı ertesi
  güne bırakmak yerine aynı run'da Crossref bibliyografik aramayla tara (`crb8.py`, eşzamanlılık 1, 1,2 sn) — 101 çalışma ~4 dk.
- [2026-11-13] **NeurIPS 2026 JSON dökümünün içeriği zamanla değişiyor:** run 3'te Persona Vectors yoktu, 2026-11-13'te var
  (9.276 kayıt). Kabul kanıtı `decision` ("Accept (poster)") + `sourceurl` (NeurIPS.cc/2026/Conference); Min-p eleştirisi gibi
  bu alanları boş poster kayıtları konferans bildirisi değildir. neurips.cc 2026-11-13'te site çapında 500 verdi; statik
  döküm (`/static/virtual/data/neurips-2026-orals-posters.json`) çalıştı.
- [2026-11-13] **Bot duvarlı bağlantının canlılığı Wayback CDX ile:** `web.archive.org/cdx/search/cdx?url=<u>&output=json&fl=timestamp,statuscode&limit=-4`
  — openai.com'un 200/403 karışık son kopyaları sayfanın var, 403'ün koruma olduğunu gösterir. Otomatik JS denetimi (American
  Scientist 503) tarayıcıda birkaç saniyede kendiliğinden geçiyor; Cloudflare "insan mısın" kutusu (Gallica) doldurulmaz.
- [2026-11-13] **Gizli tarayıcı panosunda `requestAnimationFrame` duruyor:** `ScrollRegions` gibi rAF'la güncellenen öznitelikler
  pano gizliyken hiç yazılmaz ve kusur gibi görünür; bu öznitelikler başsız Playwright'ta ölçülür (`regions8.mjs`). Pano
  durumu `tabs_context`'in son satırında yazıyor.
- [2026-11-13] Taşan kod bloğu/tablo erişilebilirliği: `components/reader/scroll-regions.tsx` yalnız gerçekten taşan `pre`/`.table-scroll`'a `data-scroll-region` + `tabindex=0` + `role=region` + `aria-label` verir, sığınca kaldırır (ResizeObserver + resize + fonts.ready + layoutVersion). `reader-pager` `[data-scroll-region]` içindeki tuşlara sayfa çevirmez. Yalnız öznitelik; textContent ofsetleri (okuma çıpası, işaretler) değişmez.
- [2026-11-13] Doğrulama araçları önceki oturum scratchpad'inde duruyor (`C:/Users/ANIL~1.AKM/AppData/Local/Temp/claude/C--dev-anil-lib/74841fa6-c5b9-410c-a1f8-f91c39b111e2/scratchpad/lans/`): `tools/neon-shim.mjs` + `tools/neon-fetch-redirect.cjs` + `pgl/` (PGlite 0.3.14) ile veritabanlı e2e, `axe/node_modules/axe-core` 4.10.2 ile WCAG denetimi, `e2e-db/access-matrix.db.spec.ts` (9 test, rol/kayıt/kurtarma/silme). 3200 portu artık başka projenin Vite'ında; kopya config 3210 kullanır.

- [2026-11-13] Site kabuğu tek kaynaktan: `SiteHeader` (signedIn / minimal / returnTo / actions / onDashboard / current / width) + `SiteFooter` (signedIn / width) + `components/ui/classes.ts`. Okuyucu dışındaki her sayfa `<main id="main" tabIndex={-1}>` render eder; başlıktaki atlama bağlantısının hedefi budur. Seri sayfası, panel, arşiv, yönetim, giriş, 404 ve hata sayfası artık aynı başlığı kullanır.
- [2026-11-13] `next/link` varsayılan prefetch'i force-dynamic rotalarda görünür her bağlantı için sunucuda dinamik render tetikler ve sayfa içeriğini önceden getirmez: makale başına 18, /seri'de 13 RSC isteği ölçüldü. Uzun bölüm listelerinde `prefetch={false}`.
- [2026-11-13] Bu Windows klonunda `prettier --check src` 160 dosyayı işaretler: çalışma kopyası `core.autocrlf=true` ile CRLF, depodaki blob'lar LF. Yalnız değişen dosyaları `prettier --write` ile biçimlendir; uyarı satır sonundan, kod stilinden değil.
- [2026-11-13] Next App Router'ın rota duyurucusu da `role="alert"` taşır; Playwright'ta `getByRole("alert")` sayfa kapsamına (`main`) daraltılır.
- [2026-11-13] Lab performansı: scratchpad `perf.mjs` (CDP 4x CPU + ~1.6 Mbps/150 ms, mobil 375px; LCP, CLS, event timing ile etkileşim gecikmesi, 3 koşu medyanı) ve CLS kaynağı için `layout-shift` `sources` probe'u. Saha verisi değildir; raporda öyle adlandır.

- [2026-11-10] Okuma listesi rayı (`reader-sidebar.tsx`, `mobile-reading-list.tsx`, `reading-list.tsx`, `progress-meter.tsx`) Portal sidebar ölçülerinde: `.reading-rail` zemini `--sidebar-surface` (light #f5f3ef, sepya #eee7da, koyu #0e1013 — sayfadan bir ton gömük), kimlik bandı `h-[calc(3.5rem+1px)]` (header `h-14` + 1px çizgi; iki alt çizgi 57px'te buluşur), satır `px-[14px] py-[9px] text-[13px]` sans, etkin satır `bg-accent-soft` + `before:` 2px `bg-accent`. Eski 'reading spine' (`.spine-rail/.spine-node`) kaldırıldı. Rayda küçük yazıda `text-faint` kullanma: sepya ray zemininde ~4.0:1 kalıyor, `text-muted` kullan. Header'daki `ArticleProgress` ve onu her karede güncelleyen `liveRatio` state'i kaldırıldı (konum kaydı `measure()`'dan ratio'yu yine alır).
- [2026-11-09] Kaydırma çubukları Portal Dashboard standardındadır (globals.css sonu + `:root` `--scrollbar-*` token'ları): 10px iz, 2px iz renginde kenarlıkla 6px köşesiz thumb = `--accent`, hover/active metin rengine %80/%64 karışır, iz = `--surface-muted` + %5 vurgu (koyu %6), iz uçlarında 4px boşluk, thumb min 32px, ok düğmesi yok, köşe iz renginde. Chromium/Safari `@supports selector(::-webkit-scrollbar)` ile webkit yolundan, Firefox `not selector(...)` ile `scrollbar-width: thin` + `scrollbar-color` yolundan gider. Kurallar `html.classic-scrollbars` sınıfına bağlı: `src/lib/reader-layout/scrollbar-probe.ts` `<head>`'de gizli probla platform çubuğu yer kaplıyorsa sınıfı koyar (Windows dokunmatik-birincil cihaz dahil); overlay çubuklar (telefon, macOS varsayılanı), forced-colors ve JS'siz durum native kalır. Belge (window) kaydırması bilinçli olarak native: okuma konumu/çapa/scrollRatio/sayfa çevirme ona bağlı, Portal'daki gibi JS overlay'e taşınmadı. Koruma: `tests/e2e/scrollbars.spec.ts` (14 test, `ignoreDefaultArgs: ["--hide-scrollbars"]`).
- [2026-11-09] Chromium 121+ bir öğede `scrollbar-color`/`scrollbar-width` (auto dışı) görünce o öğenin `::-webkit-scrollbar` kurallarını yok sayar ve Windows'ta ok düğmeli çubuk geri gelir; `scrollbar-color` KALITILIR, yani üst ağaçta tek bir değer bütün alt ağacı bozar. Gizleme dışında hiçbir yüzeye `scrollbar-*` ekleme; ölçüm: tüm öğelerde `getComputedStyle(el).scrollbarColor === "auto"`.
- [2026-11-09] WebKit belge (viewport) çubuğunun stilini `<body>`'den alır ve izin uç boşluklarını (`margin-block`) kendi taban rengiyle (#fff / #1e1e1e) boyar; `.classic-scrollbars body::-webkit-scrollbar { background-color: var(--bg) }` bunu çözer. `html::-webkit-scrollbar-*` WebKit'te viewport çubuğunu etkilemez.
- [2026-11-09] Modal katman sayfayı `lockPageScroll()` (`src/lib/reader-layout/scroll-lock.ts`) ile kilitler: body overflow hidden + kaybolan çubuk kadar padding-right; çubuksuz sayfada (sayfalı mod, overlay çubuk) padding eklemez. `lg:hidden` bir katman açıkken kırılım aşılırsa katmanı kapat (mobile-reading-list `matchMedia("(min-width: 1024px)")`), yoksa kilit görünmez katmanla kalır.
- [2026-11-09] Kenar kaydırıcılar (sidebar listesi, içindekiler, işaretler, çekmece, ayarlar, şekil sahnesi) `overscroll-contain` taşır: sonuna gelen tekerlek makaleyi kaydırıp okuma konumunu bozmasın.
- [2026-11-09] Bu makinede Playwright Firefox (firefox-1532) `spawn UNKNOWN` / SideBySide mozglue hatasıyla açılmıyor ve kurulu gerçek Firefox yok; Firefox yolu yalnız statik doğrulanabiliyor. Gerçek Chrome/Edge için Playwright `channel: "chrome" | "msedge"` çalışıyor (157). Repo Playwright'ı chromium rev 1228 ister.
- [2026-11-03] **Açık kaynak + lansman anahtarı:** `PUBLIC_LAUNCH=1` olmadıkça (varsayılan) middleware yalnız `/login` ve
  `/robots.txt`'yi oturumsuz geçirir; kayıt ve kurtarma eylemleri kendileri reddeder (server action her yoldan
  çağrılabilir); robots her şeyi yasaklar, sitemap boş. robots ve sitemap derleme anında üretilir: değişiklik yeniden deploy
  ister. `scripts/migrate.mjs` `VERCEL_ENV=preview` iken `MIGRATE_ON_PREVIEW=1` olmadıkça bağlanmaz. Kayıt:
  `docs/platform/ACIK-KAYNAK.md`, rehber: `docs/FORKING.md`.
- [2026-11-03] Yeni seri eklemek kodla olur (rota, şema, kategori etiketi, `access.ts`, `SERIES_IDS` +
  `series-catalogs`, DB check migration'ı, pano, araçların `SERIES_DIRS`'i). Gerçek reçete: `git show --stat 9e720b9`.
  Temiz klonda kanıtlandı. Tuzaklar:
  - `entegre-batch.cjs` `roadmap.json`'ı satır satır düzenler; yazı başına tek satır şart.
  - `check-series-content` her seride şekil ("Şekil N" metinde anılmalı), 1–3 kontrol kutusu ve "### Sırada ne var" ister.
  - `series-reset.test.ts` seri listesini sabitler.

- [2026-11-03] `pnpm check` artık yeşil (bug-997). ESLint: git dışı `artifacts/` ve çıktı klasörleri ignore'da, `**/*.cjs`
  CommonJS (`require` serbest). typescript-eslint v8 yalnız tipte kullanılan değeri `no-unused-vars` sayar: tip için şema
  kurmak yerine `z.infer<ReturnType<typeof makeX<T>>>` (örnekleme ifadesi) kullan; tip eşitliğini geçici `Same<A,B>`
  denetimiyle kanıtla (yanlış eşleştirme hata vermeli).

- [2026-11-03] **Public lansman (kontrol dosyası `docs/platform/LANSMAN.md`):** erişim kuralı tek modülde
  (`src/lib/auth/access.ts`): anonim → yalnız `ai`; `reader` (kendi kaydolan) → `ai`+`guvenlik`; `user` → +`boun`; `owner` →
  +arşiv+yönetim. Middleware yalnız `isPublicPath` yollarını oturumsuz geçirir; sayfalar `requireCollectionAccess`, API'ler
  workspace önekiyle (`r:`) kapsam daraltır. Dış hesaplar `reader_accounts` tablosunda (migration 0006): eski kod onları hiç
  okumaz, geri dönüşte yetki kazanamazlar. Anonim okuyucu `ReaderDataProvider mode="local"`, workspace `local`, ağ yok.
- [2026-11-03] Next 15 server action'ında `cookies().set/delete` mevcut sayfayı eylem yanıtında YENİDEN RENDER eder. O sayfada
  "giriş yapmışsa redirect" varsa eylemin döndürdüğü state (ör. bir kez gösterilecek kurtarma kodu) kaybolur. Sayfa redirect
  etmemeli; client form bileşeni aynı konumda kalmalı ki `useActionState` korunsun ({ids[0]}).
- [2026-11-03] Next metadata: bir segment kendi `openGraph`'ını tanımlarsa üst segmentin `opengraph-image` dosyası DEVRALINMAZ
  (shallow replace). Böyle sayfalarda `images: [OG_IMAGE]` açıkça yazılmalı (`src/lib/site.ts`) ({ids[3]}).
- [2026-11-03] `force-dynamic` + `generateStaticParams` build tablosunda ● gösterir ama prerender ETMEZ;
  `.next/prerender-manifest.json`'a bakarak doğrula (seri sayfaları orada yok).
- [2026-11-03] Veritabanlı e2e için yerel Postgres/Docker yok: scratchpad'de PGlite (Postgres 17.5 WASM) + Neon `/sql` HTTP
  protokolünü taklit eden `neon-shim.mjs` + `NODE_OPTIONS=--require neon-fetch-redirect.cjs` (DATABASE_URL host
  `*.neonshim.local`). Uygulama kodu değişmez; `scripts/migrate.mjs` ve `next dev/start` gerçek sürücüyle çalışır. PGlite'a
  parametreleri metin geçir (`serializers` Proxy), yoksa boolean metni reddeder.
- [2026-11-03] KVKK Çerez Rehberi: 5.2 tarayıcı oturumları arasında süren kimlik doğrulama çerezini Kriter B dışında sayar →
  "Beni hatırla" kutusu (varsayılan boş) eklendi; 1.2 `localStorage`'ı kapsam dışı tutar. 2022/1358 kararı: eksik aydınlatma
  metni yaptırım konusu — veri sorumlusu (`DATA_CONTROLLER`) boşken kayıt açılmamalı.

- [2026-11-03] **AI bakım run'ı 7 — tam denetim boşluğu ve 41–80'in ikinci denetimi:** ana oturumda, ajansız, compact'lar
  arasında `docs/seri/BAKIM-RUN7.md` ile. 41, 43–47, 61, 63, 68, 76 tam denetimi 32 düzenleme verdi (43'e revizyon: Big-ANN
  şekli taban çizgilerini "parkurun en iyisi" ve tek dizin ailesi gibi okutuyordu). İkinci denetimin işe yarayan seçimi
  S1–S5: run 4'ün anlam değiştiren düzeltmelerini kaynağın tablosundan, önceki sonuca bakmadan yeniden okumak (14 makalede
  hepsi tuttu, iki eksik koşul); 61–80'in açık geri göndermelerini (`br7.py`) hedefte okumak (4 hata); önceki run'ların
  diff'inden silinen ayırt edici dizgeleri seride aramak (`prop7.py`, 74'te alt metin + SVG yayılımı); şekil ↔ alt metin ↔
  gövde ve özet ↔ gövde sayı karşılaştırması (`s45chk.py`, aday üretir, düzeltme çıkmadı).
- [2026-11-03] **AB mevzuatının resmî metni EUR-Lex'in 202 meydan okumasına takılmadan** Avrupa Birliği Yayın Ofisi'nin
  Cellar dağıtımından alınır: `http://publications.europa.eu/resource/celex/32024R1689` + `Accept: application/xhtml+xml`,
  `Accept-Language: eng` → 200, resmî XHTML (Ek IV/XI ve 13 Haziran / 12.7.2024 tarihleri birebir).
- [2026-11-03] **OpenReview'un "Verifying your browser" sayfası, AAAI OJS ve INRIA HAL'in Anubis sayfası 200 dönebilir** ve
  indirici bunları başarılı indirme sayar; dosya boyu ~300 bayt ve başlık "Verifying your browser" ise kaynak okunmamıştır.
  Künyenin okunan sürümü (çoğu zaman arXiv) indirilir; koruma atlatılmaz.
- [2026-11-03] **SVG denetleyicisi (`check-series-svg`) yalnız viewBox taşmasını yakalıyor;** metnin kutusundan ya da
  panelinden taşması PNG incelemesinde görülür (74'te 2026-09-25'ten beri). Metin genişliği tarayıcıda
  `getComputedTextLength()` ile kullanıcı biriminde ölçülür (`tlen7.mjs`); kutuda ~10 birim iç boşluk serinin düzeni.
- [2026-11-03] **Okuyucunun şekil kabında yakınlaştırma düğmesi var;** düğmenin SVG simgesi `aria-hidden="true"`. "main figure
  svg" sayan erişilebilirlik ölçeri bunları ayrı saymalı; her makalede 3 şekil + 3 simge = 6 SVG. axe-core repoda yok,
  eklenmedi; DOM kuralları `a11y7.mjs`'te (lang, role/aria-label, img alt, başlık sırası, bağlantı/düğme adı, `th`, kontrast).
- [2026-11-03] **`preview_start` yapılandırılmış port meşgul derse başka port bildirir ama `-p` ile sabitlenmiş Next yine
  yapılandırılan porta bağlanabilir** (run 7: araç 3228 dedi, Next 3227'de dinledi). Ölçer betikleri `netstat` ve `curl` ile
  gerçek portu bulup ona gider. Git Bash'i `launch.json`'dan çalıştırırken `-lc` (login) gerekiyor; `-c` ile `sed`, `dirname`
  bulunamıyor ve `corepack` düşüyor — `node node_modules/next/dist/bin/next dev -p <port>` doğrudan çalışıyor.
- [2026-11-02] **AI bakım run'ı 6 — tek run, kontrol dosyası:** kullanıcının tek run talimatıyla kalan dört olgu denetimi
  aralığı (41–60'ın kalanı, 81–102, 1–40, 103–118; 86 makale, 842 künye) ana oturumda, ajansız ve compact'lar arasında
  `docs/seri/BAKIM-RUN6.md` kontrol dosyasıyla bitti: 92 düzenleme, 15'i geri gönderme. Kontrol dosyası compact sonrası ilk
  okunan dosyadır; makale satırı "tamam" olmadan sonrakine geçilmez. Düzeltme yoğunluğu aralığa göre çok değişiyor: 1–40'ta 40
  makalede 1, 41–60'ta 14 makalede 93, 61–80'de 16 makalede 257 (run 4).
- [2026-11-02] **Render ölçeri `measure5.mjs` yalnız `main.innerText`'e bakıyor:** alt metin SVG `aria-label`'ına yazıldığı için
  beklenen alt metin dizgeleri "eksik", kendi `table-scroll` kabında kayan tablo hücreleri `overflowEls` görünür; ikisi
  tarayıcıda (`aria-label` araması, sayfa `scrollWidth`'i) ayrılır. Kopyadaki `next dev` içerik değişince sayfayı önbellekte
  tutuyor; kopya senkronlandıktan sonra `preview_stop` + `preview_start` gerekiyor.
- [2026-11-02] **Frontmatter `summary` ↔ katalog karşılaştırması regex'le yapılmaz:** kaçışlı `\"` tırnaklar yüzünden üç sahte
  fark verdi; `r4/syncsummary.cjs` (gray-matter) `--write`'sız çalıştırılınca doğru sonucu verir (0 fark).
- [2026-11-02] **AI bakım run'ı 5 — ana oturumda olgu denetimi:** ultracode yokken yardımcı ajan kullanılmadı; ana oturum
  altı makaleyi (51, 53, 55, 56, 59, 60) 94 künyenin 88'ini tam metinle okuyarak denetledi, 49 düzenleme çıktı. Verimli düzen:
  `src5.py` ile makalenin bütün kaynaklarını indir (arXiv PDF → `pdftotext -layout`), `q5.py` ile sayıları grep'le, tabloyu
  arXiv HTML'den oku (`tab5.py`), düzeltmeleri `apply.py` ile uygula ve her makaleden sonra hash'i senkronla.
- [2026-11-02] **arXiv HTML tabloları güvenilir, PDF metni değil:** `arxiv.org/html/<id>` (LaTeXML) `<table>`/`ltx_tabular`
  satırlarını temiz verir; `pdftotext -layout` çok satırlı hücrelerde değeri bir satır kaydırıyor (Agentless Tablo 1'de
  maliyet sütunu, SWE-agent Tablo 1'de maliyetler yanlış satıra düştü). Tablo hücresinden sayı doğrularken HTML'i esas al.
- [2026-11-02] **TMLR'nin kendi listesi (`jmlr.org/tmlr/papers/`) tek HTML'de ~5.000 makaleyi ay bilgisiyle veriyor** ve
  OpenReview'un bot duvarına takılmadan hakemli durumu doğruluyor; FMTI 2025 (Ağustos 2026) bu yolla bulundu. OpenAlex'in
  anahtarsız bütçesi ~100 sorguda bitti; Crossref bibliyografik araması 199 sorguyu 1,2 sn aralıkla sorunsuz taşıdı.
- [2026-11-02] AI serisi bakımında sabit toplam run sayısı yoktur; `TRIGGER.md` içindeki `BATCH=4+1` tarihsel üretim ayarıdır. YOL-HARITASI #282'deki 41–60 → 81–102 → 1–40 → 103–118 olgu denetimi aralıkları bağlayıcı olmayan öneridir; bunlardan kesin bitiş run numarası çıkarılmaz.
- [2026-10-26] **AI serisi bakım run'ı 4 — olgu denetimi döngüsü:** künyeleri doğru makalelerde bile birincil kaynakla
  okunan iddiaların ~%11'i düzeltme gerektirdi (61–80, 1.316 iddia). Hatalar en çok kaynağın tablo koşulunun düşmesinde,
  niceleyicinin keskinleşmesinde ve tarihsiz şimdiki zamanda. Verimli düzen: makale çifti başına salt okunur denetçi →
  bulgu grubu başına çürütmeye çalışan şüpheci (kesin `old/new`) → ana oturum bağlamında karar → üç mercekli diff denetimi.
  Sıradaki aralık HANDOFF "Açık borçlar"da (41–60).
- [2026-10-26] **Bu makinede (C:\dev\anil-lib):** Python 3.14'te requests/pypdf yok (stdlib urllib yeter), `pdftotext`
  Git'in mingw64'ünde; Git Bash `curl` bazı hostlarda 000 döndürüyor; OpenAlex anahtarsız istekleri IP başına küçük bir
  günlük bütçeyle sınırlıyor; Crossref `select` içinde `subtype` 400 verir.
- [2026-09-25] **Favicon, Next dosya kuralıyla `src/app/` altında:** `favicon.ico` (16/32/48), `icon.svg`
  (koyu tema `@media (prefers-color-scheme: dark)` ile `#b5435a`), `apple-icon.png` (180, opak). Next head'e
  kendisi `/favicon.ico sizes=16x16` (ICO'nun ilk girdisi), `/icon.svg?hash sizes=any`, `apple-touch-icon` ekler;
  `layout.tsx` metadata'sına `icons` yazılmaz. İkonlar **statik dosya olmalı**: middleware'in `PUBLIC_FILE`
  regex'i yalnızca uzantılı yolları gate'ten geçirir; `icon.tsx`/`manifest.webmanifest` gibi uzantısız ya da
  listede olmayan yollar production'da `/login`e yönlenir.
- [2026-09-25] **Sekmedeki gerçek favicon'u ekran görüntüsü olmadan doğrulama:** gerçek Chrome'u
  (`channel: "chrome"`, geçici `launchPersistentContext` profili) sayfaya götür, sonra
  `chrome://favicon2/?size=16&scaleFactor=1x&pageUrl=<url>&allowGoogleServerFallback=0` aç ve `img`'yi canvas'a
  çizip pikselleri oku (element screenshot'ı Chrome'un damalı saydamlık zeminini de yakalar). Chrome favicon
  SVG'sini **sayfanın değil tarayıcı modunun** `prefers-color-scheme`'iyle çizer: Playwright `colorScheme` bunu
  değiştirmez; geçici profilin `Default/Preferences` dosyasına `browser.theme.color_scheme(2)` = 1 (açık) / 2
  (koyu) yaz. Ekran kilitliyken OS ekran yakalama kilit ekranını verir; bu yol kilitten etkilenmez.

- [2026-09-10] BOUN Batch 10: **repo SVG denetleyicisi metin–metin çakışmasına bakmıyor**, yalnızca
  viewBox taşmasına. İki panelli şemalarda sol panel başlığı sağ panelin üzerine binebiliyor ve bunu
  yalnızca diyagramı tek tek render edip **görsel olarak incelemek** yakalıyor. Ek denetleyici:
  `artifacts/b10-research/ortusme.py` (aynı yatay banttaki `text` kutularını karşılaştırır; karakter
  genişliği tahmini yüzünden yanlış pozitif verebilir, render ile teyit gerekir).
- [2026-09-10] Bu depoda **Playwright üst düzey `node_modules`'te yok** (pnpm sıkı yerleşim). Render
  betikleri `@playwright/test`'ten `chromium` içe aktarmalı; `"playwright"` ERR_MODULE_NOT_FOUND verir.
- [2026-09-10] Okuyucu teması **`data-theme` özniteliğiyle değil**, kök elemana eklenen `dark` / `sepia`
  **sınıfıyla** uygulanıyor (`system` seçiliyken hiçbiri eklenmiyor). Tercihler `localStorage`'da
  `anil-lib:reader-preferences:v1` anahtarında JSON olarak durur ve Playwright'ta `ctx.addInitScript`
  ile yazılır. Temanın gerçekten uygulandığını `body` background-color ölçerek doğrula:
  light `rgb(250,249,247)`, dark `rgb(18,20,23)`, sepia `rgb(244,239,228)`.
- [2026-09-10] Dev sunucusuna gezinme ara sıra `net::ERR_NETWORK_CHANGED` veriyor; render betiklerinde
  `page.goto` üç denemeli bir döngüde çağrılmalı.
- [2026-09-10] E.W. Dijkstra arşivinin HTML transkripsiyonları **sayfalıdır**: EWD 123'ün ilk sayfası
  5. bölümün başlığında biter, 6. bölüm (bankacı algoritması) `EWD123-2.html` adresindedir.

- [2026-09-10] Seri Batch 22: aynı worktree'de **ikinci bir üretim oturumu** (BOUN serisi) eşzamanlı
  çalışabiliyor ve `artifacts/` altını temizleyebiliyor. Geçici ölçüm/araştırma betikleri artık oturum
  scratchpad'inde tutulmalı; `artifacts/` yalnızca run sonunda kalması istenen çıktılar için. Paralel oturum
  kontrolü `netstat` ile sınırlı değil: `git status` (başka serinin dosyaları değişmiş mi) ve
  `.wolf/memory.md`'nin son satırları da bakılmalı. `.claude/launch.json` ve `.wolf/*` paylaşılan durumdur —
  temizlikte `git checkout` yerine dosyayı okuyup yalnızca kendi girdini çıkar.
- [2026-09-10] Repo kapılarının sayısını **kabuk içi tek satırlık taklitle** doğrulama; kapının kendi işlevini
  ayrı bir dosyaya birebir kopyala. `check-series-content.cjs`'in `countProseWords`'ü `node -e` içinde yazılınca
  100-150 kelime fazla saydı ve dört makale de banttayım sanılırken kapıda kaldı.
- [2026-09-10] `openreview.net/forum?id=…` bot doğrulama sayfası **200** döndürüyor, dolayısıyla bağlantı
  kapısı yanlış bir kimliği doğru sanıyor. Kimlikler `api.openreview.net/notes/search` (2018-2020 gibi eski
  mecralar) ve aynı yolun `api2` sürümü (yeni mecralar) ile doğrulanmalı; sorgular arasında 6-8 sn (429).
- [2026-09-10] Uzun aralıklı geri çağırma yazarken **kaynak makalenin gövdesi okunmalı**, terim defteri yetmez.
  91'in ilk taslağı, 4. makalenin zaten ölçümle yaptığı analoji tartışmasını tekrarlıyordu; makale
  "aritmetik doğru mu" sorusundan "soru neden sorulabilir" sorusuna çevrilerek kurtarıldı.
- [2026-09-10] `next start` (üretim) ile rota sweep'i yapılamaz: middleware devreye girip bütün rotaları
  `/login`e yönlendiriyor ve `urllib` yönlendirmeyi izlediği için sweep sahte "hepsi 200" raporu üretiyor.
  Sweep betiği durum kodunun yanında `resp.geturl()`i de karşılaştırmalı. Dev sunucusu ise 90+ rotayı tek
  oturumda derlerken JavaScript yığınını tüketiyor; sweep dilimlenmeli.
- [2026-09-10] Playwright ile okuyucu sayfası açarken `waitUntil: "networkidle"` kullanma: `/api/reader-sync`
  sürekli yoklandığı için ağ hiç boşalmıyor ve zaman aşımı veriyor. `domcontentloaded` + sabit bekleme kullan.

- [2026-09-09] Seri kaynakçasında **hash içeren konferans URL'si elle yazılmaz**. `papers.nips.cc/.../hash/<32 hex>` ve `proceedings.iclr.cc/.../hash/<32 hex>` biçimleri bellekten yazılınca doğru görünüp yanlış oluyor; Batch 19'da böyle üç bağlantı yakalandı. Yordam: `artifacts/b19-research/url-b19.py "başlık"` ile indirilmiş dizin sayfasından çöz, sonra `links-b19.py <makale.md>` ile bütün bağlantıları çekip `<title>` karşılaştır. ACM/IEEE/Springer 403/202 döndürüyorsa künye `doi-b19.py` (Crossref) ile doğrulanır.
- [2026-09-09] **Venue doğrulamasında iki yeni kanal (Batch 20):** OpenReview arama ucu `https://api2.openreview.net/notes/search?term=A+B&source=forum&limit=6` `content.venue` alanında "COLM", "ICLR 2025 Poster", "CoRR 2024" gibi değerler döndürüyor ve hakemli/hakemsiz ayrımını tek başına verebiliyor (terimleri `+` ile ayır, 3-4 sn bekle; `content.venueid` filtresi 403). `https://iclr.cc/virtual/<yıl>/papers.html` ve `.../Conferences/<yıl>/AcceptedPapersInitial` ise proceedings.iclr.cc'nin vermediği 2023 ve öncesini kapatıyor. DBLP hâlâ kapalı, Semantic Scholar 429.
- [2026-09-09] **Ön baskı başlığı ile yayımlanmış başlık farklı olabiliyor ve arama bu yüzden ıskalıyor.** Jamba'nın hakemsiz ön baskısı "…Language Model" (tekil), hakemli ICLR 2025 sürümü "…Language Models" (çoğul). Aynı biçimde PMLR slug'ı **yayımlanmış sürümdeki ilk yazardan** türer: eş-birinci yazarların sırası değişince `krajewski24a` yerine `ludziejewski24a` oluyor. `links-b20.py`'nin verdiği 404 yalnızca URL değil künye hatasına da işaret edebilir.
- [2026-09-09] **Seri terim defteri, yeni bir ölçü çifti kurulmadan ÖNCE aranmalı.** Batch 20'de 83'e "precision/recall" için "kesinlik/geri çağırma" yazıldı; defterdeki 29 ("bulma oranı — 18 ve 21'deki geri çağırmayla karıştırılmaz") ve 45 ("kesinlik") satırları sonradan görülüp "geri çağırma" **kapsama** ile değiştirildi. Bedeli gövde + şekil + SVG alt metni + hash turunun tekrarı oldu.
- [2026-09-09] **İzole render kopyasında dev sunucusu derlenmiş sayfayı önbelleğe alıyor.** Ana ağaçta düzeltilen bir SVG'yi kopyaya `cp` ile senkronlamak yetmiyor; `preview_stop` + `preview_start` gerekiyor. (Katalog/frontmatter uyuşmazlığı uyarısı ayrı bir sorundu; bu, SVG için de geçerli.)
- [2026-09-09] **`.claude/launch.json` CRLF ile commit edilmiş.** Write aracıyla LF yazınca `git status` dosyayı "modified" gösteriyor; run sonunda `git checkout -- .claude/launch.json` ile geri al. Ayrıca Windows yollarını Python heredoc'una gömerken `D:\dev\...` yaz — tek `\` `unicodeescape` hatası ya da BEL karakteri veriyor.
- [2026-09-09] Bir kaynağı "hakemsiz" saymadan önce **başlıkla Crossref `query.bibliographic` taraması** yapılmalı: arXiv'in `comment` alanı boş olsa da dergi kaydı olabiliyor. Batch 19'da iki kaynak (32 bin model kartı çözümlemesi ve veri kökeni denetimi) bu yolla arXiv ön baskısından Nature Machine Intelligence 2024'e taşındı.

- Seri makalelerinde `check-series-content.cjs` düzyazı sayısı ≈ `wc -w` × 0,79. 2.000 eşiğini rahat geçmek için taslağı `wc -w` ≥ 2.550 hedefleyerek yaz; Batch 5'in dördü 2.471–2.752 aralığında geldi ve düzyazı sayıları 1.954–2.180 çıktı.
- Seri dev sunucusu yerelde parola kapısı olmadan çalışır: `SITE_PASSWORD_SHA256` tanımsızken `getGateConfig()` null döner ve middleware dev modda isteği geçirir. Render doğrulaması için gate env değişkeni gerekmez (Playwright için gerekir — o ayrı).
- SVG dosyaları makale gövdesinin `content_hash`'ine girmez (hash yalnızca frontmatter sonrası gövdenin SHA-256'sı). Şekil düzeltmesinden sonra `sync-series-hashes.cjs` çalıştırmak gerekmez; makale metni değişmediyse katalog da değişmez.
- `entegre-batch.cjs` roadmap başlığını frontmatter başlığıyla **birebir** karşılaştırır. Başlık değiştirilecekse `content/series/roadmap.json` (ve YOL-HARITASI faz listesi) entegrasyondan **önce** güncellenmeli; sonra yapılırsa araç "başlık farkı" ile durur.

- **Project:** anil-lib
- OpenWolf 1.0.4 resolves the project root from markers such as `.git` or `package.json`; without a local marker it may select a parent repository.
- GitHub publishing on this machine uses `gh` HTTPS credentials; SSH private keys are not configured.
- macOS BSD `sed` does not support multi-line branch/loop (`{$d;N;ba;}`) syntax that works in GNU sed; use Python for content normalization and hash computation.
- `git mv` stages the rename but does NOT re-stage content modifications made before the move; run `git add` on the moved files afterward to stage frontmatter changes.
- The nacianilcom gate stores only a SHA-256 hash; its plaintext password is not recoverable from the repository or relevant shell history. Reusing that hash preserves password compatibility.
- **Reader app (anil-lib-reader):** Next 15 App Router + React 19 + TS strict + Tailwind 3.4. Server-only content layer in `src/lib/content` (reads `content/catalog.json` + `content/articles/**`, Zod-validated, path-traversal guarded); browser progress in `src/lib/progress` (localStorage key `anil-lib:reader-progress:v1`); UI in `src/components/reader`. Main route `/read/[slug]` is statically generated; `/` client-redirects to last/first article.
- **Reader app current state (2026-07-16 audit):** `/` now renders `ReaderDashboard`; reading state is local-first `reader-data:v2` with Neon sync while the progress hook is a compatibility boundary. The content contract is still article-only: `content/catalog.json`, `content/articles/**`, `/read/[slug]`, an `article_` UUID regex, and sidebar grouping by immutable classification batch/category. `relatedArticleIds` are validated but not rendered, and there is no search UI.
- The 18-article corpus contains about 65.5k whitespace-delimited words and 415 leaked `citeturn...` tool markers across seven files; any book reuse must strip/replace these with stable bibliography keys and independently verify the associated claims.
- Article Markdown is rendered with a `unified` pipeline (`remark-parse` → `remark-gfm` → `remark-rehype` (no allowDangerousHtml) → `rehype-slug` → `rehype-react`), NOT `next-mdx-remote`. This drops raw HTML by default and never chokes on Turkish prose containing `<`/`{`.
- **Book-planning audit (2026-07-16):** Complete read-only reports live outside the repository at `C:\dev\anil-lib-book-planning-audit\20260716-151446`. The recommended concept is “Tahminden Sisteme,” organized as a causal system stack rather than an article compilation. Corpus disposition is 3 light-edit cores, 11 substantial rewrites, and 4 research-only inputs. The preferred app seam is a separate `content/books/**` contract plus a shared library adapter; reader-data sync must validate the union of article and chapter IDs. Research planning covers 13 source families and 121 canonical primary/official links with claim-level evidence status and freshness gates.
- `next/font/google` self-hosts Newsreader/Inter/JetBrains Mono at build time (build needs network once; no runtime external font request).
- pnpm 10 blocks dependency build scripts: run `pnpm rebuild esbuild` (Vitest/Vite needs the esbuild binary) and `pnpm exec playwright install chromium` after install.
- This Codex runtime may invoke a newer pnpm with a supply-chain age policy; use `corepack pnpm` to honor the repository's pinned pnpm 10.22.0 and frozen lockfile without changing dependency resolution.
- Next 15.5 appends a `./.next/types/routes.d.ts` reference to `next-env.d.ts` and shows a dev-only floating "N" indicator (absent in `next start` production).
- A stray `~/package-lock.json` makes Next infer the wrong workspace root; pin `outputFileTracingRoot: import.meta.dirname` in `next.config.mjs`.
- Visual QC: `openwolf designqc --url <running-dev-url> --routes <route>` saves sectioned JPEGs to `.wolf/designqc-captures/`.
- Vercel CLI is linked to `naci-anls-projects/anil-lib`; Production and Preview both require `SITE_PASSWORD_SHA256` and `AUTH_COOKIE_SECRET`, and environment changes require a fresh deployment before they take effect.
- Reader preferences can remain on schema version 1 for additive fields by giving only the new Zod fields defaults; this normalizes older valid v1 records without discarding their existing choices.
- The reading-settings popover sits beside the right edge of the toolbar, so it must keep `right-0`; overriding that with `right-auto` at desktop breakpoints causes viewport overflow.
- Vercel Postgres is no longer available for new databases; for this project, provision Neon Postgres through the Vercel Marketplace so Vercel injects server-only credentials into the existing deployment.

- **tools/ (2026-08-25):** Local calistirma `tools/dev/01-Dev-Baslat.cmd`, publish `tools/publish/04-Publish-And-Zip.cmd`. PowerShell mantigi `tools/lib` altinda (`Common.psm1` + uc script); `.cmd` dosyalari yalnizca ince launcher. Cikti `artifacts/` altinda ve gitignore'da.
- Next `output: "standalone"` bu projede kullanilamiyor: pnpm'in symlink tabanli node_modules duzeni + Windows'ta kapali Developer Mode = `EPERM: symlink`. Publish paketi bu yuzden `.next` + `content` + manifest dosyalari seklinde ve hedefte `pnpm install --prod` gerektiriyor.
- Depoda `pnpm-workspace.yaml` yalnizca placeholder `allowBuilds` icerigi tasiyor; PATH'teki yeni global pnpm bunu "packages field missing or empty" diye reddediyor, `corepack pnpm` (10.22.0) ise yalnizca uyarip devam ediyor. Bu yuzden tum tooling pnpm'i corepack uzerinden cagirmali.
- `main` uzerinde `pnpm lint` (markdown-components.tsx, iki `no-explicit-any`) ve `pnpm format:check` (90 dosya) zaten basarisiz. Yeni bir kapi eklerken bunlari "benim degisikligim bozdu" diye yorumlama.

- **Sifirdan Yuze serisi (2026-08-25):** `/seri` + `/seri/[slug]` rotalari, ana kutuphaneden BAGIMSIZ ikinci bir icerik sozlesmesi kullanir: `content/series/catalog.json` + `content/series/articles/**` + `content/series/assets/<slug>/*.svg`. Sema ana katalogla ayni (`catalogArticleSchema`/`frontmatterSchema` yeniden kullanilir), yalnizca yol oneki ve rota tabani farklidir. Kalici kurallar `docs/seri/SOZLESME.md`, omurga `docs/seri/YOL-HARITASI.md`, devir `docs/seri/HANDOFF.md`, trigger `docs/seri/TRIGGER.md`. Uretim ritmi (SOZLESME v2 §7): varsayilan `5+1`; yalniz exact `BATCH=N+1` assignment override eder.
- ReaderShell/ReaderSidebar/ReadingList/MobileReadingList/ArticleNavigation artik opsiyonel `basePath` (varsayilan `/read`) ve `title/subtitle/homeHref` prop'lari alir; seri okuyucusu ayni kabugu `basePath="/seri"` ile kullanir. Yeni bir icerik alani eklerken bu prop'lari gecmek yeterli, bilesen kopyalamak gerekmez.
- Seri diyagramlari markdown'da `![alt](assets/ad.svg "Sekil N — baslik")` ile cagrilir; `rehype-inline-svg` bunlari `content/series/assets/<slug>/` altindan okuyup `<figure class="series-figure"><div class="series-figure-scroll"><svg/></div><figcaption/></figure>` olarak inline eder (sanitize: script/foreignObject/on* dusurulur, viewBox zorunlu). Ham HTML dusurme davranisi degismedi.
- SVG diyagramlar 720 birimlik tuvale cizilir ve renk olarak YALNIZCA CSS degiskeni kullanir (light/dark/sepia uyumu). Dar ekranda tuvali sikistirmak etiketleri okunamaz kilar (375px'te 14 birim ~5.8px); bu yuzden SVG `min-width: 34rem` ile taban genislik korur ve kendi `.series-figure-scroll` kabinda yatayda kayar — `.table-scroll` deseninin aynisi. figcaption kabin DISINDA durur ki dar ekranda tam gorunur kalsin.
- Seri icin iki denetleyici var ve her batch'te calistirilmali: `node tools/series/check-series-content.cjs` (yapi, kelime sayisi, sekil sozdizimi/numaralama, Kendini yokla kutulari, kacirilmamis capraz referans) ve `node tools/series/check-series-svg.cjs` (viewBox, sabit renk yasagi, yasak ogeler, font boyutu, tasma).
- Seri makalelerinde satir basinda `1. makalede ...` yazmak Markdown'da numarali liste olusturur ve numarayi YUTAR. Ya `1\.` diye kacirilmali ya da cumle yeniden kurulmali ("Serinin ilk makalesinde ..."). check-series-content.cjs bu kalibi yakalar.
- Seri `content_hash` sozlesmesi DOGRULANDI: frontmatter blogundan sonraki metnin `trim()` edilmis UTF-8 SHA-256'si. `tools/series/sync-series-hashes.cjs` bunu hesaplar, frontmatter <-> katalog esitligini denetler ve `--write` ile ikisini birden gunceller. Build yalnizca katalog<->frontmatter esitligini denetler; hash'in govdeyle gercekten uyustugunu denetleyen tek yer bu script.
- `content/series/catalog.json`, `JSON.stringify(obj, null, 2) + "
"` ile BYTE-IDENTICAL round-trip yapar; programatik guncelleme minimal diff uretir. `roadmap.json` ise kompakt tek-satir kayitlar kullanir — tam yeniden serilestirme 100 kaydin tamamini degistirir; satir bazli hedefli replace kullan.
- `rehype-inline-svg` SVG id'lerini YENIDEN YAZMAZ. Ayni sayfaya inline edilen iki SVG ayni `<defs>` marker id'sini tasirsa ikincisi yok sayilir. Marker id'leri makale genelinde benzersiz olmali (`ok-<makale>-<amac>` kalibi).
- `series.ts`/`series-roadmap.ts` katalogu modul duzeyinde onbellege alir (`let cached`). `next dev` calisirken icerik dosyalarini degistirirsen katalog/frontmatter hash uyusmazligi hatasi alirsin; dev sunucusunu yeniden baslatmak gerekir. Ayrica `next dev` calisirken `pnpm build` calistirmak paylasilan `.next` dizinini bozar (vendor-chunks / segment-explorer hatalari) — once dev sunucusunu durdur.
- **Fable prompt architecture (2026-08-28):** Master prompt owns setup scope/outcomes/invariants; the addendum alone owns main-session/helper policy, exact `BATCH=N+1`, living-state ownership and trigger contract; the chat appendix is a non-normative launcher. In repo state, published files/catalog are factual truth, `SOZLESME` owns stable rules, `YOL-HARITASI` owns future plan/prerequisite/recall, and `HANDOFF` owns only the current cursor/debts/next start.
- Current Claude/Fable serving model and fallback behavior cannot be guaranteed by prompt text. Preserve accountable main-session authority, but treat actual model/helper resolution as runtime-observed and never try to bypass safety routing.
- Boğaziçi CmpE's current official M.Sc. page confirms selected-candidate interviews, at least two faculty members, 10/15-minute interviews, and Scientific Preparation courses CMPE220/250/322; these are current official signals, not a guaranteed interview syllabus.
- **Yayımlanmış AI makaleleri numaralı ileri vaat pinliyor (2026-08-28):** 1–10 gövdeleri metin içinde 11–13, 14, 15, 16, 17, 18+72, 23, 33, 74–77, 78 ve 86 numaralarına açık söz verdi. Roadmap hangi revizyondan geçerse geçsin bu koordinatlardaki konular değişemez; tam liste `docs/seri/YOL-HARITASI.md` §"Yayımlanmış vaatler". Yeni vaat verirken kural: SOZLESME §5 "numaralı ileri vaat disiplini".
- **Seri omurgası 2026-08-28'den beri 118 başlık / 14 faz:** Faz 10 matematiksel omurga (91–97), Faz 11 araştırma pratiği (98–102), Faz 12 temelden kurma (103–105), Faz 13 eğitim sistemleri (106–109), Faz 14 sınır/sentez (110–118). BOUN serisi zinciri `docs/seri-boun/` altında (SOZLESME/YOL-HARITASI/HANDOFF/TRIGGER/ARASTIRMA); platformda henüz katalog/rota yok — ilk üretim run'ı kurar.
- `tools/series/entegre-batch.cjs` batch-bağımsız entegrasyon aracıdır (repo-dışı `entegre.cjs`'in genellemesi): katalogda olmayan makaleleri keşfeder, kesintisiz sıra + tek yeni kohort denetler, kuru çalışma varsayılandır. Kuru çalışma modu aynı zamanda katalog↔roadmap başlık/slug tutarlılık denetimidir.
- [2026-08-29] Seri içerik sözleşmesi artık fabrikadır: `src/lib/content/series-content.ts` içindeki `createSeriesContent({label, dirName, basePath, title, subtitle, catalogSchema, frontmatterSchema})`. `series.ts` (AI) ve `series-boun.ts` (BOUN) bu fabrikanın iki ince örneğidir. Üçüncü bir seri eklemek = fabrika örneği + `src/app/<taban>/{page,[slug]/page}.tsx` + `src/app/page.tsx` içindeki `series[]` girdisi + `sync-service.validArticleIds` birleşimine katalog + araçlara `--series` anahtarı.
- [2026-08-29] `src/lib/content/schema.ts` kategori sözlüğünü seri başına tutar: `CATEGORIES` (ana kütüphane + AI) ve `BOUN_CATEGORIES` ayrıdır, `Category` tipi ikisinin birleşimidir. Yeni kategori eklenince `CATEGORY_LABELS: Record<Category, string>` derleme zamanında zorlar — etiket eklemeyi unutmak typecheck hatası verir.
- [2026-08-29] Seri araçlarının üçü de `--series=<ai|boun>` alır (`check-series-content.cjs`, `sync-series-hashes.cjs`, `entegre-batch.cjs`); `check-series-svg.cjs` bayrak değil doğrudan klasör yolu alır. Katalog yoksa ilk ikisi bootstrap moduna düşer.
- [2026-08-29] Diyagram tuvali sabittir: `viewBox="0 0 720 H"`. `globals.css` içinde `figure.series-figure svg { min-width: 34rem }` + `.series-figure-scroll { overflow-x: auto }` var; mobilde SVG küçülmez, kendi kabında yatayda kaydırılır. Bu yüzden 720'den dar bir tuval kullanma.
- [2026-08-29] `check-series-content.cjs` kelime sayısını *düzyazı* üzerinden ölçer: Kaynakça bölümü, görsel sözdizimi, bağlantı hedefleri ve tablo boruları sayılmaz. Ham `wc -w` ile ölçüp "yeterli" sanma; hedef AI serisinde 2.000–3.500, BOUN'da 1.800–3.200.
- [2026-08-29] BOUN Batch 1'de doğrulanan araç sırası (katalog ARTIK var): `sync-series-hashes.cjs` katalog varken yalnızca **katalogdaki** makaleleri gezer. Artımlı batch'te önce `entegre-batch --write`, sonra `sync-series-hashes --write` çalıştırılır. Yeni makalenin frontmatter'ına 64 sıfırlık `content_hash` yer tutucusu konur; ikinci adım hem frontmatter'ı hem katalogu düzeltir.
- [2026-08-29] Okuyucu temasını programatik olarak seçmek için `localStorage["anil-lib:reader-preferences:v1"]` anahtarına **tam** `preferencesSchema` nesnesi yazılır. `anil-lib:theme` anahtarı sepia'yı uygulamaz (dark tesadüfen çalışır); saklayıcı yalnızca `PREFERENCES_STORAGE_KEY`'i okur.
- [2026-08-29] Browser paneli bu ortamda görüntülenemediği için `mcp__Claude_Browser__computer{action:"screenshot"}` "pane is not displayed" hatası verir. Piksel doğrulaması için çalışan yol: `corepack pnpm exec next dev -p <port> -H 127.0.0.1` (gate env'i **vermeden**; dev'de kapı devre dışı, giriş gerekmez) + proje `node_modules`'ünü görebilen bir dizinden (`artifacts/`, gitignore'da) çalıştırılan Playwright betiği. `waitUntil:"networkidle"` Next dev'in HMR websocket'i yüzünden zaman aşımına uğrar; `domcontentloaded` + `waitForSelector` kullan.
- [2026-08-29] Seri makalelerinde `Şekil N` numaraları **gövdedeki görünme sırasına** göre 1'den artmak zorundadır (`check-series-content.cjs` bunu denetler). Bölüm sırası değişirse şekil numaraları ve metindeki referanslar birlikte güncellenmelidir.
- [2026-08-29] Markdown'da satır başında `|` ile başlayan formül satırı yazma (`|A ∪ B| = ...` gibi); GFM tablo satırına benzer ve denetleyicinin kelime sayacı `^\s*\|.*\|\s*$` kalıbını tablo sanar. Formülü cümlenin içine göm.
- [2026-08-29] AI serisi doğrulama sırası **zorunlu olarak** şudur: `next dev` çalışırken yeni makale dosyaları görünmez (`/seri/<yeni-slug>` 404 döner) çünkü içerik modülü önbelleğe alınmıştır; buna karşılık `roadmap.json` / `catalog.json` değişiklikleri anında yansır. Doğru sıra: dev server'ı durdur → `pnpm build` (zorunlu kapı, `.next`'i dev ile paylaşamaz) → dev server'ı yeniden başlat → gerçek render doğrulaması. Dev'i build sırasında açık bırakmak `Cannot find module './259.js'` gibi sahte konsol hataları üretir.
- [2026-08-29] `check-series-content.cjs` kelime sayarken `## Kaynakça` bölümünü **tamamen atar**, ayrıca görsel sözdizimini ve bağlantı hedeflerini de çıkarır. 2.000 kelime alt sınırı yalnızca gövde düzyazısıyla karşılanmalıdır; uzun bir kaynakça sayacı yükseltmez.
- [2026-08-29] Künye doğrulama rotaları: Semantic Scholar Graph API anahtarsız birkaç istekten sonra 429 verir; DBLP COLM'ü hiç indekslemez (yokluğu kanıt değildir); OpenReview WebFetch'e doğrulama duvarı çıkarır. Güvenilir sıra: ACL Anthology `.bib` → Crossref `api.crossref.org/works/<doi>` → resmî proceedings sayfası → arXiv API (`export.arxiv.org/api/query`, venue'yü çoğu zaman taşımaz).
- [2026-08-29] Serinin terim defterinde **olmayan** terimler sapma üretir: `few-shot` aslında 5\. makalede kurulmuştu ama deftere hiç girmemişti, bu yüzden 11\. makale önce "az atışlı/sıfır atışlı" biçimini üretti. Yeni makale yazarken defterde olmayan bir terim kullanacaksan önce yayımlanmış makalelerde `grep` ile ara.
- [2026-08-29] BOUN Batch 2 ile Faz A kapandı (7 graflar/ağaçlar, 8 cebirsel yapılar) ve Faz B açıldı (9 karmaşıklık). `data-structures` kategori klasörü bu batch'te açıldı; klasör adı frontmatter `category` alanıyla birebir aynı olmak ZORUNDA (entegre-batch.cjs bunu denetler).
- [2026-08-29] `playwright.config.ts` gate env'ini (`SITE_PASSWORD_SHA256`, `AUTH_COOKIE_SECRET`) YALNIZCA kendi `webServer` sürecine verir. `webServer` komutu bu makinede çalışmadığı ve `reuseExistingServer: true` olduğu için, elle başlatılmış gate'siz bir dev sunucusu sessizce yeniden kullanılır → `auth.spec.ts` ve ona bağlı testler yanlışlıkla kırmızı olur. Render doğrulaması gate'SİZ, E2E gate'Lİ sunucu ister; ikisi aynı süreçle yapılamaz.
- [2026-08-29] MIT 6.042J Bahar 2015 ders kitabının doğrudan PDF adresi `https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf`. OCW "resources" sayfası PDF değildir ve `courses.csail.mit.edu/6.042/spring15/...` aynası 404 döner. PDF'ten metin çıkarmak için `pdftotext -layout` (mingw64'te mevcut) yeterli.
- [2026-08-29] Cebirsel yapılar/kafes/Boolean cebiri için doğrulanmış açık kaynak: Doerr & Levasseur, *Applied Discrete Structures* (CC BY-NC-SA, AIM onaylı, kanonik site discretemath.org, tam metin LibreTexts'te okunabilir) — bölüm 11 gruplar, bölüm 13 kafes ve Boolean cebiri (Tanım 13.3.5 + üç sistemin izomorfluğu). ADS **yarıgrubu tanımlamaz**; onun için Encyclopedia of Mathematics (Springer/EMS) kullanılır.
- [2026-08-29] Aynı depoda **iki Next süreci `.next` dizinini paylaşır**. Paralel bir oturum `pnpm dev` çalıştırırken senin dev sunucun bozulur ve sayfalar "missing required error components, refreshing..." döner; Playwright'ta bu, içeriğinle ilgisiz kitlesel test hatası olarak görünür. Kapıları paralel oturumdan yalıtmanın çalışan yolu: depoyu **aynı sürücüde** bir kopyaya çıkar (`tar` ile node_modules/.next/.git hariç), kopyanın `node_modules` dizini için depodakine `cmd /c mklink /J` ile bir junction kur ve build/dev/e2e'yi orada çalıştır. Junction farklı sürücüdeyse (C: → D:) webpack mutlak yolları çözemez ve build patlar. Temizlerken ÖNCE junction'ı `cmd /c rmdir` ile kaldır; `rm -rf` junction'ı takip edip gerçek node_modules'ü silebilir.



- [2026-08-29] BOUN Batch 3 (makale 10-12) yayimlandi: Faz B'nin govdesi (temel yapilar + amortize, ikili arama agaci, dengeleme ve dis bellek modeli). Katalog 12 makale, kohort dagilimi 3/3/3/3.
- [2026-08-29] CLRS 4. baskinin **bolum numaralari** MIT Press'in resmi Selected Solutions PDF'inden dogrulanabilir: https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/selected-solutions.pdf — icindekiler bolum numarasi + basligi verir, cozum basliklarindaki alistirma numaralari (orn. 12.3-3) alt bolumlerin varligini dogrular. 1. ve 18. bolum belgede YOKTUR. MIT Press urun sayfasi WebFetch'e 403 doner ve tarayicida da icindekiler yayimlamaz; Bookstore/PRH/Google Books/Open Library/DNB de TOC vermez.
- [2026-08-29] MIT 6.006 Bahar 2020 (OCW) ders notu PDF'i su yolla indirilir: /courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec<N>/ sayfasinin HTML'inde /courses/.../<hash>_MIT6_006S20_lec<N>.pdf bagi vardir; pdftotext -layout ile tam metin okunur. Lecture 2 (Data Structures), 6 (Binary Trees I), 7 (Binary Trees II: AVL) BOUN 10-12'nin birincil kaynagidir.
- [2026-08-29] algs4.cs.princeton.edu resmi ve ucretsizdir; 3.3 Balanced Search Trees sayfasi 2-3 agaci / kirmizi-siyah iddialarini tam metinle verir. Ancak **6.2 B-trees sayfasi "under major construction" ve bostur** — B-agaci icin Open Data Structures 14.2 kullan (tanim: B >= 2, butun yapraklar ayni derinlikte, kok disindaki her ic dugumun en az B en fazla 2B cocugu).
- [2026-08-29] Bash tool heredoc'unda **backtick kullanma**. Komut kabuga cift tirnak icinde ulastigi icin quoted heredoc (<<'EOF') govdesindeki backtick bile komut ikamesi tetikler ve "unexpected EOF while looking for matching '" verir. Uzun Turkce icerik dosyalarini Write tool'uyla yaz.
- [2026-08-29] Seri content_hash'i **CRLF korunarak** hesaplanir (dosya ham metin, frontmatter sonrasi trim, SHA-256). Bagimsiz dogrulama betiginde Python'da open(...,'rb') kullan; io.open(..., encoding=...) evrensel satir sonu cevirisi yapip yanlis hash uretir.
- [2026-08-29] docs/seri-boun/*.md dosyalari CRLF satir sonu kullanir; programatik cok satirli replace yaparken arama metnindeki 
'i 

 yapmadan eslesme bulunmaz.
- [2026-08-29] BOUN render dogrulama betikleri artifacts/boun-render/ altinda batch basina kopyalanir: shot-batch3.mjs (3 makale x 3 genislik x 3 tema + /boun) ve figs-b3.mjs (diyagram basina light/dark ekran goruntusu). Slug listesi dosyanin basindadir, taban adres RENDER_BASE ile verilir; sonraki batch icin sadece o uc satir degisir.
- [2026-08-29] Gate'li E2E sunucusunun dogru kurulup kurulmadigi tek istekle anlasilir: gate'li sunucuda /boun 307 doner, /login 200 doner. Gate'siz sunucuda /boun 200 doner ve auth.spec.ts toptan kirmizi olur.
- [2026-08-29] `sync-series-hashes.cjs` katalog varsa **yalnızca katalog kayıtlarını** gezer; diskteki yeni makaleleri görmez. Doğru sıra: frontmatter'a yer tutucu hash yaz → `entegre-batch.cjs --write` (yeni kayıtlar katalogda oluşur) → `sync-series-hashes.cjs --write` (hem frontmatter hem katalog düzelir). Ters sırada "22 makale denetlendi, sorun yok" der ama yeni dördü hiç bakmamıştır.
- [2026-08-29] `entegre-batch.cjs` roadmap başlığı ile frontmatter başlığının birebir eşleşmesini şart koşar ve eşleşmezse **yazmaz**. Yayımlanmamış bir başlığı değiştiriyorsan `content/series/roadmap.json`'u entegrasyondan **önce** güncelle.
- [2026-08-29] Birincil kaynak PDF'leri `pypdf` ile okunabiliyor (`PdfReader(path).pages[i].extract_text()`); WebFetch bir PDF'i ham stream olarak döndürdüğünde kaydettiği dosya yolunu verir, o yolu pypdf'e ver. Windows'ta `PYTHONIOENCODING=utf-8` şart: aksi hâlde Türkçe/matematiksel karakterler `print` aşamasında cp1252 hatası verir — üstelik dosya yazımı **zaten gerçekleşmiş** olabilir, hata mesajına bakıp "değişiklik olmadı" sanma.
- [2026-08-29] Bu ortamda Bash heredoc ile uzun Türkçe markdown yazmak başarısız oluyor ("unexpected EOF while looking for matching `''"), tırnaklı sınırlayıcıyla bile. Uzun içerik için Write aracını kullan; Bash'i komut/denetim için sakla.
- [2026-08-29] Seri diyagramları mobil genişlikte (375px) kendi kaplarında yatay kayıyor: SVG 544 birim, kap ~298 birim. Sayfa gövdesi taşmıyor (`documentElement.scrollWidth == clientWidth`). Bu, yayımlanmış makalelerde de birebir aynı olan yerleşik davranıştır — yeni bir makalede görüldüğünde regresyon sanıp düzeltmeye çalışma, önce yayımlanmış bir makaleyle karşılaştır.
- [2026-08-29] Seri makalesinin ilk taslağı `check-series-content.cjs` eşiğinin altında kaldığında eksiği doldurma cümlesiyle değil **yeni ölçüm/yeni kaynakla** kapat: Batch 4'te dört makalenin dördü de 1.500–1.800 kelimeyle çıktı ve eklenen bölümler (20'de "Geri alınamayan bir karar", 21'de "Pencere dolduğunda", 22'de "Peki ne işe yarıyor") makalelerin en güçlü kısımları oldu.

- MIT 6.006 Bahar 2020 ders notu PDF'lerine erişim yolu: OCW ders listesi sayfasındaki `resources/mit6_006s20_lecN/` bir HTML sayfasıdır, PDF değil. Gerçek PDF adresi o HTML'in içinde `<hash>_MIT6_006S20_lecN.pdf` biçiminde geçer; grep'le çıkarılıp indirilir, sonra `pdftotext -layout` (mingw64'te mevcut) ile metne çevrilir. Ders notlarındaki tablolar sütun kaymasıyla çıkar — satır/sütun eşleşmesi elle denetlenmelidir.
- CLRS 4. baskının bölüm numaraları için MIT Press ürün sayfası işe yaramaz (403 / içindekiler yok); çalışan kaynak MIT Press içerik sunucusundaki resmî *Selected Solutions* PDF'idir. Belge 1. ve 18. bölümleri içermez, o yüzden o iki bölümün adı hâlâ doğrulanamıyor.
- BOUN serisinde bir SVG'yi düzenlemek makalenin `content_hash`'ini **etkilemez** (hash yalnızca .md gövdesinden alınır), ama diyagramı yeniden çekip görsel denetlemek gerekir. Tersi de doğru: gövdeyi düzenledikten sonra `sync-series-hashes.cjs --write` tekrar çalıştırılmalıdır.

- [2026-08-30] MIT 6.042J ders kitabinda BOUN serisi icin kritik bolumler: **13.7 Asymptotic Notation** (Tanim 13.7.9 Big-O, 13.7.13 Theta, 13.7.15 Omega, 13.7.1/13.7.16 kucuk o ve omega, 13.7.4 Pitfalls), **21. bolum Recurrences** (21.1 Hanoi + upper bound trap, 21.2 Merge Sort, 21.4.1 Akra-Bazzi, 21.4.4 Teorem 21.4.2 Master Teoremi, 21.5 A Feel for Recurrences) ve **5.4 State Machines / 5.4.3 The Invariant Principle** (dongu degismezleri makalesinin birincil kaynagi).
- [2026-08-30] **6.042 PDF'inin matematik kodlamasi:** pdftotext ciktisinda '+' karakteri 'C', '-' karakteri bosluk olarak cikar ve epsilon/theta gibi simgeler tamamen dusulur. Formul okurken bu kural cozucudur; pdftoppm bu ortamda yok, sayfa goruntuye cevrilemez.
- [2026-08-30] MIT 6.046J Bahar 2015 (OCW) ders notu yolu 6.006'dan **farklidir**: `resources/lecture-<N>-notes/` HTML sayfasinin icinde `<hash>_MIT6_046JS15_lec<NN>.pdf` bagi bulunur. Lecture 1 = Overview + Interval Scheduling (acgozlu icin), Lecture 2 = Divide and Conquer (konveks kabuk + medyan bulma; 'Master theorem does not apply' ornegi).
- [2026-08-30] BOUN kategori sozlugu `src/lib/content/schema.ts` ve `labels.ts` icinde **altisi da tanimlidir** (interview-method, discrete-math, data-structures, algorithms, operating-systems, supporting-fundamentals). Yeni kategori klasoru acmak (orn. `content/series-boun/articles/algorithms/`) **kod degisikligi gerektirmez**; klasor adi frontmatter'daki `category` ile birebir ayni olmalidir.
- [2026-08-30] CommonMark'in kelime-ici alt cizgi kurali sayesinde `log_b n` ve `n^(log_b a)` gibi ifadeler markdown gövdesinde **italige donusmez**; kacis gerekmez. Yine de render edilmis DOM'da `<em>` listesini kontrol etmek ucuzdur ve emin olmayi saglar.

- Seri: `agents-and-retrieval` kategorisi 29. makaleyle acildi; 27, 28 ve 30 `reasoning-and-memory` kaldi. Sonuc olarak Batch 6'nin okuma listesinde ayni kategori iki ayri obek halinde goruluyor. UI bunu destekliyor ve `src/components/reader/reading-list-groups.test.ts` tam olarak bu durumu sinar — kategori bir batch icinde birden fazla kez gorunebilir.
- Seri render dogrulamasi: bu harness'ta piksel ekran goruntusu YALNIZCA sayfa basindayken (scrollY 0) calisiyor; kaydirdiktan sonra bos kare donuyor. Sekilleri gormek icin `figure` dugumlerini `position:fixed; inset:0` bir kaplayiciya klonla, tema sinifini `documentElement` uzerinde degistir, sonra ekran goruntusu al. Tema sinifi: `dark`, `sepia`, ikisi de yoksa light.
- Seri render olcumu: pano goruntulenmiyorken `window.innerWidth` 0 doner ve tasma olcumu anlamsiz cikar. Olcumden once mutlaka `resize_window` ile acik bir viewport boyutu ver (masaustu 1280x900, tablet 768x1024, mobil 375x812).
- Seri kaynak dogrulamasi: bir calismanin arXiv basligi ile yayin yerindeki basligi FARKLI olabilir (AWQ arXiv'de "for LLM Compression", MLSys 2024'te "for On-Device LLM Compression"). Bağlayıcı karar #7 ve #13'un emsali geregi kunye her zaman yayin yerine gore verilir; ACL Anthology ya da konferans proceedings sayfasindan dogrula.

- [2026-08-30] Venue dogrulamasinda ikincil kaynaklara (web araması ozetleri, blog, "Papers with Code") guvenme. Batch 7'de arama sonuclari Brown ve ark. "Large Language Monkeys"in ICLR 2025'te yayimlandigini soyluyordu; DBLP API'si (`https://dblp.org/search/publ/api?q=...&format=json`) yalnizca CoRR surumunu indeksliyor ve DBLP ICLR'i indeksliyor — yani yoklugu bu kez kanit. Calisma hakemsiz sayildi ve yerine ayni olguyu ele alan hakemli bir calisma kullanildi. DBLP API arka arkaya birkac istekten sonra bos yanit donebiliyor; aralik birak.
- [2026-08-30] Depoda **paralel bir oturum** calisiyor olabilir (BOUN serisi ayri bir hatta ilerliyor). `netstat` ile 3000-3999 arasi dinleyen port ve `tasklist | grep node` ile kontrol et. Paralel dev sunucusu varken depoda `pnpm build` CALISTIRMA: ayni `.next` dizinini paylasirlar ve otekinin sunucusu bozulur. Calisan yol: depoyu ayni surucude bir kopyaya cikar (`tar -c --exclude=./node_modules --exclude=./.next --exclude=./.git --exclude=./artifacts . | tar -x -C <kopya>`), kopyanin `node_modules`'u icin `cmd /c mklink /J` ile junction kur, build+dev'i orada calistir. Temizlerken ONCE `cmd /c rmdir <kopya>
ode_modules`, sonra kopyayi sil.
- [2026-08-30] `mklink /J` komutunu Bash tool'undan `cmd /c` ile calistirmak bu ortamda sessizce basarisiz oluyor (cmd banner'i basiyor, junction olusmuyor). PowerShell tool'undan `cmd /c mklink /J "<link>" "<target>"` calisiyor.
- [2026-08-30] `check-series-svg.cjs` metinlerin BIRBIRINE BINMESINI gormez; yalnizca viewBox tasmasini ve sabit rengi yakalar. Eksen adi ile ilk tik etiketi, ya da bir isaretci ile bir egri ust uste gelebilir ve denetleyici "sorun yok" der. Bu sinifi yakalayan tek yol her sekli tek tek kirpip goze bakmak (`figs-b7.mjs` deseni).
- [2026-08-30] AI serisi render dogrulamasi icin hazir iki betik var: `artifacts/b7-render/shot-batch7.mjs` (3 genislik x 3 tema; body renkleri, svg text fill cozunurlugu, getBBox tasmasi, yatay tasma, figure sayisi, figcaption, rota sweep) ve `artifacts/b7-render/figs-b7.mjs` (sekil basina light/dark kirpma). Sonraki batch icin yalnizca dosya basindaki SLUGS listesi ve `RENDER_BASE` degisir.

- [2026-08-30] **`pypdf` bu ortamda kurulu ve 6.042 PDF'inin matematik yazi tipini dogru cozuyor** —
  `pdftotext`'in dusurdugu epsilon (✏ olarak) ve "+" (C olarak) gorunur hale geliyor. Master
  Teoreminin Durum 1 ve Durum 3 ussu boylece dogrudan okundu ve Batch 5'ten kalan borc kapandi.
  Eksi isareti pypdf'te de dusuyor; bu tool degil BELGE kaynakli (ayni PDF'te bilinen bir formul
  `(z − 1)/2` de `.z   1/=2` olarak cikiyor). Formul agirlikli PDF'lerde ONCE pypdf dene.
  `pdftoppm` / `pymupdf` / `pdf2image` hala yok — sayfa rasterlestirilemiyor.
- [2026-08-30] **MIT 6.046J Guz 2005 (SMA 5503) OCW yolu Bahar 2015'ten farkli**: PDF baglantilari
  dogrudan `pages/lecture-notes/` sayfasinda `<hash>_lecN.pdf` biciminde durur, ara `resources/`
  sayfasi yoktur. Lecture 3 = Divide and Conquer (desenin uc adimi birebir, matris carpimi
  8T(n/2)+Θ(n²) "no better than the ordinary algorithm", Strassen 7T(n/2)+Θ(n²) ve n ≥ 32 esigi);
  Lecture 16 = Greedy Algorithms (greedy-choice property "hallmark" tanimi, kes-yapistir).
  MIT 6.006 **Guz 2011** ise `resources/mit6_006f11_lec11/` deseniyle ve Lecture 11 = Karatsuba.
- [2026-08-30] **Okuyucu fenced kod blogunu (```) zaten destekliyor**: `globals.css` icinde
  `.prose-reader pre` (JetBrains Mono, `overflow-x: auto`, surface-muted zemin) ve
  `.prose-reader :not(pre) > code` kurallari var; kod degisikligi gerekmez. Iki tuzak: (a)
  `check-series-content.cjs`'in kelime sayaci kod satirlarini **duzyazi sayar**, (b) ham HTML
  denetimi tek tirnak kaldirmayi kullandigi icin ucluk tirnakli bloklarin ICI de temizlenir —
  yani blok icindeki `<` guvenlidir ama duzyazidaki degildir.
- [2026-08-30] **`entegre-batch.cjs`, roadmap basligi frontmatter basligiyla birebir eslesmezse
  YAZMAZ** (kuru calismada "sorun" listeler, `--write` "Sorunlar var; YAZILMADI" der). Planlanmis
  bir basligi degistirirken once `content/series-*/roadmap.json` satirini elle guncelle, sonra
  araci calistir.
- [2026-08-30] **`check-series-svg.cjs`'in tasma tahmini** `karakter x font-size x 0,55`. Font 13
  icin pratik sinir: x = 20'den baslayan satir ~97 karakter, x = 375'ten (sag panel) baslayan satir
  ~48 karakter. Uzun aciklama satirlarini bastan bu sinira gore boy.
- [2026-08-30] **Depoda satir sonlari karisik** (`core.autocrlf = true`; BOUN makalelerinin 18'i LF,
  3'u CRLF). `sync-series-hashes.cjs` gövdenin **bayt** halini hash'ler, ama uygulama etkilenmez:
  `src/lib/content/articles.ts` katalogdaki `contentHash` ile frontmatter'daki `content_hash`
  DIZGELERINI karsilastirir, govdeden yeniden hesaplamaz. Bagimsiz denetim betiginde dosyayi
  `open(..., newline="")` ile oku.

- Reader veri modelinde izolasyon anahtarı `workspace_id`: `reading_progress`, `saved_places`, `highlights`, `sync_mutations` dördünün de PK'si onunla başlar. Çok kullanıcılıya geçerken hiçbir satır taşınmadı; owner'ın workspace'i literal `'owner'` bırakıldı.
- `currentArticleId` ve `lastSyncAt` yalnızca localStorage'da yaşar; hiçbir sync mutation payload'ında yok, yani sunucuya asla ulaşmaz. Sunucu tarafı "kaldığı makale" bunlardan okunamaz, `server_updated_at` üzerinden türetilir.
- `reading_progress.last_read_at` kaydırma sırasında güncellenmez (`recordPosition` önceki değeri korur); yalnızca `setCurrentArticle` ve `setCompleted` tazeler. Etkinlik sıralaması için doğru alan sunucu saatli `server_updated_at`.
- `markdown-components.tsx` her paragrafı cümle cümle `<span class="colored-sentence">` ile sarar ve bu **koşulsuzdur**; `coloredLines` tercihi yalnızca renklendirmeyi açar. Bir paragrafın `firstChild`'ı hiçbir zaman ham metin düğümü değildir.
- `server-only` paketi Vitest'te import edilince patlar; `vitest.config.ts` içinde `src/test/server-only-stub.ts`'e alias'landı, böylece sunucu modülleri birim testlenebiliyor.

- Vercel, `package.json`'da `vercel-build` script'i varsa framework varsayılanı yerine onu çalıştırır — ama proje ayarlarında **açık bir Build Command override'ı varsa o kazanır** ve `vercel-build` hiç çalışmaz. Ayrıca `DATABASE_URL` build adımında görünür olmalı; yalnızca runtime'a işaretli bir değişkeni build göremez.
- Neon HTTP sürücüsü (`neon()`) yalnızca Neon host'larıyla çalışır ve oturum tutmaz; her sorgu bağımsızdır, bu yüzden interaktif transaction ve `pg_advisory_lock` kullanılamaz. Migration runner bu yüzden ifade ifade çalışıp duplicate hatalarını tolere ediyor.
- BOUN serisinin doğrulama kapısı artık **yalıtılmış kopya zorunlu** çalışıyor: paralel AI oturumu aynı depoda dev sunucusu tuttuğu sürece iki Next süreci `.next`'i paylaşır ve dinamik rota (`/boun/[slug]`) `PageNotFoundError` ile 500 verir — `/boun` 200 dönerken. Tarif: aynı sürücüde tar kopyası + PowerShell junction (`New-Item -ItemType Junction`) + kopyada dev/e2e/build; temizlikte ÖNCE junction'ı `cmd /c rmdir` ile kaldır.
- Depoda `.env.local` var ve dev sunucusunda parola kapısını açıyor. Render/E2E için sunucuyu `playwright.config.ts`'teki test değerleriyle başlat (kabuk env'i `.env.local`'i ezer) ve `anil` / `test-reader-pass` ile giriş yap. `DATABASE_URL` yokken `authenticate.ts` tek hesaplı env kapısına düşer ve yalnızca `ownerUsername()` (varsayılan `anil`) kabul edilir.
- Playwright ile bu uygulamaya girerken taban adres baştan sona `http://localhost:<port>` olmalı: giriş sonrası uygulama `localhost`'a yönlendiriyor ve `127.0.0.1` için kurulan çerez gönderilmiyor, sayfa sessizce `/login`'e dönüyor. En sağlam desen: bir kez giriş yap, `ctx.storageState({path})` ile kaydet, bütün context'leri onunla aç.
- `check-series-svg.cjs` metin taşmasını `karakter × font-size × 0,55` ile tahmin eder. İki panelli bir şemada (x=15 ve x=378) her panel metni **en fazla ~48 karakter** olabilir; bu sınır SVG'yi çizmeden önce hesaba katılmalıdır, sonradan kısaltmak diyagramın anlamını bozar.
- Seri makalelerinde `content_hash` yalnızca `.md` gövdesinden hesaplanır; SVG düzeltmek hash'i etkilemez ve `sync-series-hashes` yeniden çalıştırılmasını gerektirmez — ama diyagramın yeniden çekilip **gözle** denetlenmesi gerekir.
- BOUN makale sayfalarında `main h1` YOKTUR; başlık `document.title`'dadır ve gövde H2 ile başlar. Render betiğinde `h1: null` görmek regresyon değildir — yayımlanmış bir makaleyle karşılaştırarak doğrula.
- Başarısız E2E testlerini bir batch'e atfetmeden önce **kontrol koşusu** yap: kopyada katalog/roadmap'i `git show HEAD:<yol>` ile geri al, yeni içerik dosyalarını sil, aynı testleri tekrar koş. Bu run'da 9 başarısızın 8'i birebir tekrarlandı, 9'u ise aynı ağaçta üç koşuda iki kez düşüp bir kez geçerek **flaky** olduğunu gösterdi.
- MIT 6.006 Bahar 2020'de **güçlü bağlı bileşen dersi yoktur** (tanım yalnızca Recitation 9'da geçer, algoritma verilmez). SCC/Kosaraju-Sharir için birincil kaynak Sedgewick & Wayne 4.2'dir; aynı sayfanın Q+A bölümü iki DFS geçişinin sırasının değiştirilebilir olduğunu doğrular, bu yüzden 16'nın 'ters bitiş sırası' dili korunabilir.
- OCW CDN'i bazen yanlış sayfayı önbellekten döndürüyor; doğru içerik için `Cache-Control: no-cache` + tarayıcı User-Agent + cache-buster sorgusu gerekir. Ayrıca bazı OCW PDF'lerinde ToUnicode eşlemesi bozuktur ve matematik sembolleri yanlış karaktere düşer (6.006 lec19'da `$`=⊊, `6=`=≠, `∈/`=∉, `\`=∖).
- `docs/seri-boun/` altındaki dosyaların satır sonları aynı değildir: `ARASTIRMA.md` ve `YOL-HARITASI.md` **CRLF**, `HANDOFF.md` **LF**. Betikle birebir metin değiştirirken dosyayı binary okuyup arama dizgesini hedefin satır sonuna çevir.
- `next build` proje dizinini gezerken **gitignore'lu `artifacts/` dizinini de kapsıyor**. Dizin şiştiğinde (Batch 9'da ~13,6 MB'lık PNG birikimi) build "Collecting page data" aşamasında `PageNotFoundError: Cannot find module for page: /_document` ile düşüyor; ilk belirti `_not-found/page.js.nft.json` için ENOENT. Hata koddaymış gibi görünüyor ama değil. Her batch, doğrulama bitince kendi ham ekran görüntüsü klasörlerini `artifacts/` içinden temizlemeli.
- `tools/series/check-series-svg.cjs` yalnızca viewBox taşmasını görür; **metinlerin birbirine ya da çizgiye binmesini hiç görmez**. Diyagramları yayına almadan önce `artifacts/b*-render/figs-b*.mjs` ile her şeklin light/dark piksel görüntüsüne gözle bakmak zorunlu.
- Depoda `.env.local` artık `SITE_PASSWORD_SHA256` ve `AUTH_COOKIE_SECRET` tanımlıyor, yani yerel dev sunucusu **parola kapısı arkasında** ve `/seri` isteği `/login`'e 307 dönüyor. `getGateConfig()` iki değişkenden biri eksikse null döner; izole doğrulama kopyasına `.env.local`'ı kopyalamamak kapıyı kapatmanın en temiz yolu.
- Bir build/test kırılmasının kime ait olduğunu kanıtlamanın en hızlı yolu `git worktree add <dir> HEAD --detach` + `cmd /c mklink /J <dir>\node_modules <repo>\node_modules`: HEAD, HEAD+içerik, HEAD+src gibi kombinasyonlar ayrı ayrı derlenip sebep bileşen bileşen elenebiliyor. Temizlerken **önce** junction'ı `cmd /c rmdir` ile kaldır.
- DBLP API'sinde sorgular arasında en az 11 saniye bırak; yoksa 429 döner ve `json.load` "Expecting value" ile patlar. Sayfa numarası için `https://dblp.org/rec/<key>.bib?param=1` en pratik yol. DBLP yalnızca CoRR gösteriyorsa iş bitmemiştir — birincil bildiri sayfası (PMLR, ACL Anthology, papers.nips.cc, OpenReview) DBLP'nin üstündedir (REALM böyle doğrulandı).
- Aynı çalışmanın hakemli sürümü arXiv sürümünden **farklı başlık** taşıyabiliyor (METR: "…Long Tasks" → NeurIPS 2025 "…Long Software Tasks"). Künye ve sayılar hakemli sürümden alınmalı, PDF bildiri sayfasından indirilmeli.
- Uzun Türkçe metin içeren Python betiklerini bash heredoc ile geçirmek kırılgan; `Write` ile scratchpad'e dosya yazıp `python <dosya>` çalıştırmak güvenli.

### Reader okuma konumu (2026-09-02)
- Okuma konumu üç katmanlı: `anchor` (paragraf metni + paragraf içi oran) → `headingId + scrollRatio` → yalnızca ratio. Yeni bir konum türü eklerken üçünü de koru; çıpa çözülemezse sessizce alt katmana düş.
- `scrollRatio` viewport'un **altını** ölçer (`(scrollY + innerHeight - elementTop) / elementHeight`). Bu yüzden sayfanın en üstünde bile ratio 0 değildir; `STARTED_RATIO = 0.02` ile "başlandı" kararı verirken bunu hatırla.
- `resolveTextAnchor`'ın döndürdüğü Range'in `startContainer`'ı, bloktan önceki boşluk metin düğümü olabilir. Bloğu bulmak için önce `endContainer`'a bak.
- `text-anchor.ts` içindeki `ANCHOR_BLOCK_SELECTOR` (`p, li, blockquote`) `blockIndex`'in anlamını belirler; çıpa üreten her yer aynı seçiciyi kullanmalı.
- `useReaderLayout` içinde reflow efekti ile shell'in restore efekti aynı `document.fonts.ready` üzerinde sıraya girer. Reflow efekti önce kayıtlanır, bu yüzden ilk yerleşimde konumu **değiştirmemelidir**; `settledKeyRef` senkron yazılır ki iptal edilen bir settle "ilk yerleşim" işaretini kaybetmesin.
- Ayar değişikliği sırasında (`settlingRef` / `isLayoutSettling`) hiçbir konum kaydı yapılmamalı: metin henüz yerine oturmadığı için okunmamış bir yer kaydedilir.

### Test ve araç tuzakları (2026-09-02)
- Playwright'ta `getByRole(..., { name })` varsayılan olarak **alt dize** eşler. "Geniş" → "Ekstra Geniş", "Okuma ayarları" → "Okuma ayarlarını kapat" gibi çakışmalarda `exact: true` kullan ya da etiketi ayrıştır.
- Aynı anda birden fazla `next dev` sunucusu (`pnpm dev` + Playwright webServer) tek bir `.next` dizinini paylaşır ve birbirinin derlemesini bozar. Tarayıcı doğrulaması ile e2e'yi aynı anda çalıştırma; şüphede `rm -rf .next`.
- E2E'de localStorage fixture'ı `page.evaluate` ile yüklemek yarış yaratır: provider'ın 250ms throttle'lı yazması fixture'ı ezer. `page.addInitScript` + `page.goto` kullan.

- [2026-09-03] Künye doğrulama kanalları (Batch 10): dergi/ACM için `https://api.crossref.org/works/<doi>` (bot engeli yok; cilt/sayı/sayfa/yıl); ACL Anthology için sayfa `<title>` `curl` ile; ICLR/NeurIPS/COLM için DBLP (11 sn aralık). IEEE Xplore, Springer, ACM DL ve HAL WebFetch'e 403/challenge döner; PDF'ler arXiv/Anthology'den `curl` + `pypdf`.
- [2026-09-03] Yerel dev sunucusunun parola kapısı: `.env.local`, `playwright.config.ts`'teki test hash'iyle aynı. Kapıyı kapatmanın temiz yolu env'i BOŞ dizeyle ezmek (`SITE_PASSWORD_SHA256= AUTH_COOKIE_SECRET= corepack pnpm dev -p 3210`): `@next/env` boş dizeyle gelen değişkeni `.env.local`'dan yeniden yüklemez, `isGateIntended()` false döner ve middleware geçirir. Geçersiz (dolu) bir değer vermek ise `/login?error=config`'e yönlendirir.
- [2026-09-03] `.claude/launch.json` ile Git Bash başlatırken `bash` çıplak adı bulunamıyor; tam yol `C:\Users\<user>\AppData\Local\Programs\Git\usr\bin\bash.exe` ve komut başında `export PATH="/usr/bin:$PATH"` gerekir, yoksa `corepack` kabuk şimi `sed`/`dirname` bulamaz.
- [2026-09-03] Tarayıcı panosunda seri render matrisi (3 genişlik × 3 tema) `browser_batch` ile alınır (en fazla 25 eylem/batch): ölçüm fonksiyonunu `localStorage`'a yazıp `eval(localStorage.getItem('b10m'))()` ile çağırmak batch boyutunu küçültür. Dev sunucusu başka bir süreçle (ör. rota sweep) meşgulken `navigate` sonrası ölçüm boş sayfa (figs 0, mainText 0) dönebilir; `navigate`'ten sonra `wait 3` koy ve `figs`/`mainText` değerlerini kontrol et.
- [2026-09-03] Bash aracında `while read r; do curl ... $r; done < dosya` döngüsü Windows'ta iki tuzak taşıyor: Python'un yazdığı dosya CRLF'li olur ve `$r` sonundaki `\r` curl'ü 000'e düşürür; ayrıca döngü sessizce asılı kalabiliyor (10 dk timeout). Rota sweep'i Python `urllib` ile yap (47 rota 28 sn).
- [2026-09-03] Seri araştırma workflow'u kesintiyle durduğunda agent'ların indirdiği PDF/txt dosyaları `artifacts/b10-research/pdf/` altında kalır; yeniden başlatmadan önce dizini envanterle (bu run'da ~55 kaynağın metni hazırdı).
- Reader'daki "Renkli satırlar" 2026-09-03'te "Satır kılavuzu"na dönüştü: cümle span'leri ve dört ton kalktı; `p`/`li` bloklarına yalnızca CSS ile `2lh` periyotlu dönüşümlü bant (`--reader-line-band`, temaya göre ~%5-6 mürekkep) çiziliyor. Tercih anahtarı `lineGuide`; `storage.ts` eski `coloredLines` değerini taşır.
- Metin hizası artık tercih değil: `.prose-reader :is(p, li, blockquote)` sabit `text-align: justify`. `textAlign` anahtarı şemadan kalktı (zod strip eder); `textAlign` içeren eski kayıt "iki yana yaslı öncesi" sayılır ve `hyphenation: off` ise `auto`ya taşınır. Varsayılan heceleme `auto`.
- CSS çok sütunlu (paged) düzende bloğun arka planı varsayılan `box-decoration-break: slice` ile ilk sütunun altındaki boş payı da fazına katar; satır bantları ikinci sütunda kayar. `clone` her parçada fazı sıfırlar (Chromium 130+ blok parçalanmasında destekliyor; ölçüm: parçalar arası faz farkı 0).
- `lh` birimi Chromium'da satır kutusuyla birebir (14 blok, 3 tema, 5 tipografi kombinasyonunda sapma ≤ 0.005 lh); `calc(var(--reader-line-height) * 2em)` yedeği aynı değeri verir.
- Reader'da sticky `header` `z-40` ile kendi stacking context'ini açar; içindeki ayar paneli (`z-[55]`) header dışındaki `fixed z-50` bir öğenin ALTINDA kalır. Header dışı yüzer öğeler (resume-notice) `z-30`'da tutulmalı.
- Headless Chromium'da (Playwright) Türkçe heceleme sözlüğü yok: `hyphens: auto` görsel olarak `none` ile aynı çıkar. Heceleme kanıtı ancak gerçek Chrome/Safari'de alınabilir; raporda belirt.
- Bu makinede birden fazla Claude oturumu aynı worktree'de çalışabiliyor (`ListAgents`). `.next` paylaşıldığı için `rm -rf .next`/`pnpm build` yapmadan önce `SendMessage` ile koordine et; diğer oturum kendi kopyasında (`D:\dev\anil-lib-b10-render`, port 3210) çalışıyorsa çakışma yok.
- Repo dosyaları CRLF, prettier varsayılanı LF: `prettier --check` dokunulmamış dosyalarda bile uyarır. Gerçek biçim farkını `prettier <dosya> | diff --strip-trailing-cr - <dosya>` ile ayır; `--write` sonrası git diff satır sonlarını göstermez (autocrlf).
- Tarayıcı panosunda (in-app Browser) `computer` tıklaması Next server-action formunu göndermeyebiliyor ve `browser_batch` içindeki screenshot zaman aşımına düşebiliyor; giriş için `form.requestSubmit()` (javascript_tool), kanıt için Playwright betiği (`artifacts/ux-render/shot.mjs`) daha güvenilir.

- [2026-09-04] Seri Batch 11 künye kanalları: PMLR PDF'leri `proceedings.mlr.press` yerine `raw.githubusercontent.com/mlresearch/v<cilt>/main/assets/<key>/<key>.pdf` aynasından iniyor (site PDF yolu HTML döndürdü); COLM kabul listesi `2024.colmweb.org/AcceptedPapers.html` sertifikası GitHub'a ait olduğu için `curl -k` gerektiriyor; ACM dergileri (CSUR, TOSEM) Crossref'te tam künyeyle var ama `doi.org` bot'a 403 döner; ICLR 2026 bildirileri `proceedings.iclr.cc/paper_files/paper/2026/hash/<hash>-Abstract-Conference.html` altında ve DBLP henüz indekslememiş olabilir (karar #113: birincil sayfa yeter); ACL Anthology `<id>.bib` uç noktası `pages = "a--b"` verir.
- [2026-09-04] Tarayıcı panosunda şekil ekran görüntüsü: 1440 emülasyonu 800×505'e ölçeklenir ve 13 birimlik metin okunmaz; çalışan düzen `resize_window` 800×560 + şekli `position:fixed` kaplayıcıya klonlayıp SVG genişliğini 600 px'e sabitlemek + `browser_batch` içinde `zoom` eylemi (region kırpması desteklenmiyor, tam kare döner ama zaman aşımına düşmüyor). Batch içindeki düz `screenshot` "did not finish rendering" zaman aşımı veriyor; tek çağrı genelde ikinci denemede çalışıyor.
- [2026-09-04] MCP belirtiminin güncel sürümü 2026-07-28: durumsuz istekler, `server/discover`, `tools/list` belirlenimci sıra (önek önbelleği gerekçesi), tasks/roots/sampling/logging kullanımdan kaldırıldı. Seri 49 bu sürümü esas alıyor; belirtim `modelcontextprotocol.io/llms.txt` üzerinden sürüm listesi veriyor.
- [2026-09-04] Seri terim kararı: "function calling" = **işlev çağrısı** (30'daki "işlev" = programın çağrılabilir parçası; matematiksel "fonksiyon"dan ayrı). "Ajan" terimi 51'e bırakıldı; 47–50 gövdelerinde tanımsız kullanılmadı.

- [2026-09-05] Seri Batch 12 künye kanalı: DBLP arama API'sinin `ee` alanı OpenReview kimliğini ve NeurIPS/PMLR/Anthology birincil sayfasını doğrudan verir (`dblp.org/search/publ/api?q=<başlık>&format=json`); DBLP 503'lere karşı 30 sn bekleyip yeniden dene. OpenReview API (`api2.openreview.net/notes?id=`) bot doğrulaması istiyor; Semantic Scholar API çoğu sorguda boş dönüyor. arXiv API başlık araması (`export.arxiv.org/api/query?search_query=ti:"..."`) yanlış kimlik tuzağına karşı indirme betiğinin yedeği.
- [2026-09-05] Tarayıcı panosunda şekil doğrulaması: şekli `position:fixed` kaplayıcıya iki kez klonlayıp ikinci kopyaya koyu tema token'larını `style.setProperty('--text', …)` ile inline vermek tek ekran görüntüsünde light+dark verir (`b12fig(i, mode)`); `screenshot` zaman aşımına düşerse `zoom` eylemi tam ekran görüntüsü döndürüyor (bölge kırpma desteklenmiyor); 800×640 pencere iki temayla ~600 px yüksekliğe kadar şekil alır, daha uzun şekilde tek tema.
- [2026-09-05] Bash aracında çalışma dizini çağrılar arasında kalıcı: bir komuttaki `cd` sonrakileri de taşır; Python Windows'ta `/d/dev/...` yolunu tanımaz (kopyaya `cp` ile taşı). `check-series-svg.cjs` kapanmamış `var(--x"` parantezini görmez; `grep -c 'var(--[a-z-]*"' content/series/assets/*/*.svg` ek kapı.
- [2026-09-05] AgentBench Tablo 2'deki "#Avg. Round" tur sınırı değil çözüm için beklenen tur sayısıdır (tur sınırı ayrı, OS varsayılan 8); MiniWoB 2017 Tablo 1'de 24,8/34,8 ortalama başarı, 17/26 "çözülmüş" yüzdesidir; Huang ve ark. (2022) "7 household scenes" yedi ev sahnesi (oda değil); CRITIC'in −1,8 puanı text-davinci-003'e ait.

- [2026-09-05] Künye kanalları (Batch 13): COLM'un kökü `colm.cc`'ye taşındı ama `colmweb.org/2025/AcceptedPapers.html` hâlâ çalışıyor (R2E-Gym orada); ICLR 2026 bildirileri DBLP'de yokken `proceedings.iclr.cc/paper_files/paper/2026` sayfasında var (MemoryAgentBench, MEM1, HAL, ImpossibleBench); Crossref `query.title` yayın sürümünün başlığını verir (Agentless → "Demystifying LLM-Based Software Engineering Agents", PACMSE/FSE 2025; SWE-Bench+ → AIware 2026); Mem0 DBLP'de ECAI 2025; Spotlighting CEUR-WS (CAMLIS 2024). ACM `doi.org` 403 (bot) bilinen durum.
- [2026-09-05] Şekil ekran görüntüsü yardımcısı `b13fig`: koyu ve açık token değerlerini okurken `documentElement` üzerindeki `dark`/`sepia` sınıflarını geçici değiştirip sonra geri koy (ilk sürüm sayfa zaten koyuyken açık değerleri koyu okudu). Kaplayıcı iki kopya, 800×640, `max-height:305px`.
- [2026-09-05] `check-series-content.cjs` ve `entegre-batch.cjs` Batch 13'te sorunsuz: 4 makale tek geçişte entegre; hash senkronu entegrasyondan sonra; 470 test, build 107 sayfa (izole kopya `D:\dev\anil-lib-b13-render`, junction PowerShell `New-Item -ItemType Junction`).

- [2026-09-06] Seri şekilleri için **iki** ölçer gerekiyor: `tools/series/check-series-svg.cjs` (viewBox, sabit renk, yasak öge, font boyutu, 720'ye karşı taşma) ve `artifacts/b16-research/svgcheck-b16.py` (sütun başlangıçlarını çıkarır; her metni bir sonraki sütuna ve 700'e karşı 6,8 birim/karakter — kalın 7,4 — ile ölçer; alt payı bildirir, eşik 12). Batch 16'da ikincisi on bir sütun binmesini ve dokuz alt pay eksikliğini yazım aşamasında yakaladı ve PNG turunda yeni kusur çıkmadı; Batch 15'te aynı kusurlar yalnızca PNG'de görünmüştü.
- [2026-09-06] Yayıncı engelleri sabit: openai.com, iso.org, pnas.org, dl.acm.org ve academic.oup.com `urllib`'in varsayılan başlığına 403 döner; tarayıcı `User-Agent`'lı `curl -s -L -A "Mozilla/5.0 ... Chrome/128"` çalışır. RAND PDF'leri AES şifreli (boş parola) — `pip install cryptography` gerekir. Europe PMC 404 verirse `pmc.ncbi.nlm.nih.gov/articles/<PMCID>/` sayfası tam metni verir; ön baskılar için `osf.io/<id>/download`. Semantic Scholar toplu sorguda 429 döner, tek tek ve aralıklı sorulmalı.
- [2026-09-06] Seri makalelerinin uzunluğu konu türüne göre sistematik sapıyor: ölçüm yoğun makaleler (aldatma, kötüye kullanım) 3.500 tavanını aşıyor, yönetişim/çerçeve makaleleri (yasa, sağlayıcı çerçevesi) 2.000 tabanının altında başlıyor. İlkinde kırpma tekrar eden bağlam cümlelerinden ve ikinci örneklerden yapılır (sayılar korunur), ikincisinde ekleme eksik mekanizmadan yapılır (dolgu değil).
- [2026-09-06] Write aracı SVG yazınca dosyayı tarayıcı panosunda `file://` sekmesi olarak açıyor; bu sekmeler `navigate` kabul etmiyor ve sekme sınırını dolduruyor. Render ölçümünden önce `tabs_context` → `tabs_close` (file:// sekmeleri) → `tabs_create` sırası izlenmeli.

- [2026-09-06] Seri Batch 17 araştırma kanalları: OpenReview PDF'leri `urllib`'e 403 döner, arXiv sürümü okunur ve OpenReview kimliği DBLP `ee`'den alınır (tahmin edilmez); COLM kabul listesi sayfası challenge sayfası döndürür (Rein GPQA doğrulanamadı); lesswrong 429; Semantic Scholar toplu sorguda 429; METR blog adresleri taşınıyor (`metr.org/blog/2024-03-15-guidelines-for-capability-elicitation/`); Science yazıları `eprints.whiterose.ac.uk` ön baskısından; bazı ACL PDF'lerinden metin çıkmaz (Rodriguez 2021). Aynı `DONE` listesini paylaşan iki fetch kopyası (ileri + ters sıra) çakışmadan 272/274 metni indirdi. DBLP arka planda (12 sn aralık) yazım bittikten sonra da sonuç verir ve künyeleri hakemliye çevirebilir — künyeler DBLP bitmeden kesinleşmez.
- [2026-09-06] Okuyucudaki seri şekilleri `.series-figure-scroll` kabında `min-width: 34rem` ile durur (globals.css); 375 px'te SVG'nin bounding rect'i viewport'u aşar ama sayfa gövdesi taşmaz (`documentElement.scrollWidth` = 375). DOM ölçümünde `svgOver > 0` mobilde tasarım gereğidir, kusur değil; kusur ölçüsü `scrollWidth > innerWidth`'tir.
- [2026-09-06] Git Bash bu makinede `%LOCALAPPDATA%\Programs\Git\usr\bin\bash.exe` (`C:\Program Files\Git` yok); `.claude/launch.json` izole dev yapılandırması bu yolla yazılır (Write aracıyla).

### Sayfalı okuma çerçevesi (2026-09-06)
- Sayfalı modda `.reader-shell` tam `100dvh` ve `overflow: hidden`; `main > article.reader-area` sütun flex, `.prose-reader` ise `flex: 1 1 0%` + `min-height: 0` + `max-height: 52rem`. Yüksekliği artık `calc(100dvh - 11.5rem)` gibi sabit bir kroki değil, kalan boşluk belirliyor; header, resume-notice ve pager ne kadar yer kaplarsa sütunlar kalanı alıyor. `column-fill: auto` flex'in çözdüğü kesin yüksekliği kabul ediyor (Chromium'da ölçüldü: 1280×900 → 9 sayfa, 1440×720 → 10 sayfa, ikisinde de `documentElement.scrollHeight == innerHeight`).
- Sayfa çevirme tek yerden geçiyor: `commitPage` hem scroll komutunu veriyor hem `pageTargetRef`'i yazıyor. `updatePageState` komut yolda iken ara offset'leri yok sayıyor; `turnPage` de taban olarak canlı `scrollLeft` yerine komut edilen sayfayı alıyor. Bu olmadan smooth animasyon sırasında gelen ikinci hareket, okurun bulunduğu sayfaya geri komut veriyor ve hareket kayboluyor.
- Wheel/trackpad tek hareket = tek sayfa: `wheel-paging.ts` saf durum makinesi (eşik 50 px, hareket sonu 180 ms sessizlik). Momentum olayları 16 ms aralıklarla geldiği için sessizlik eşiğine takılmıyor; kilit yalnızca okur gerçekten durunca açılıyor. Dinleyici `main` üzerinde ve `{ passive: false }`; sidebar, header menüleri ve ayar paneli `main` dışında olduğu için kendi kaydırmalarını koruyor. Madde içi kendi kabında kayan öğeler (`.table-scroll`, `.series-figure-scroll`) eksen bazında kontrol ediliyor: yatay hareketi kap yutuyor, dikey hareket sayfayı çeviriyor.
- Bölüm kontrolleri (Tamamlandı + önceki/sonraki bölüm) `lg` üstünde header'da, altında makale altındaki footer'da. Ölçüm: 390 px'te sağ araç öbeği 202 px + sol 115 px, boşluk ~33 px — üç kontrol daha sığmıyor; 768 px'te header'a eklendiklerinde "Okuma listesi" düğmesi iki satıra kırılıyor ve kategori kırpılıyor. 1024 px'te (okuma listesi düğmesi `lg:hidden` ile kaybolduğu anda) sol 207 + sağ 377 = 584 / 705 px, hiç kırpma yok. Bu yüzden kırılım `md` değil `lg`.


### Satır kılavuzu artık metin geometrisinden çiziliyor (2026-09-06)
- Bant CSS arka planı değil, Custom Highlight API kaydı: `line-guide.ts` her bloğun (`p, li:not(:has(> p, > ul, > ol))`) satır başlangıç offset'lerini ölçüp tek satırlık Range'ler üretiyor, `CSS.highlights.set("reader-line-guide", …)` ile veriyor; stil `.reader-shell[data-line-guide="true"] ::highlight(reader-line-guide)`. Highlight satır kutusunu metnin bittiği yere kadar boyadığı için kısa son satır, sütun sonundaki boş pay ve ilk satır girintisi kendiliğinden dışarıda kalıyor. Marks highlight'ı üstte kalsın diye `highlight.priority = -1`.
- Satır sınırı ölçümü: geçerli satırın başından ilerleyen bir Range ikinci satır kutusuna taştığı ilk offset aranıyor (pencere büyüterek + ikili arama). Taşan offset'in **bir öncesi** yeni satırın ilk karakteridir; doğrudan taşan offset alınırsa bant bir sonraki satırın ilk harfini de kapsar. Her ölçüm en çok iki satır kutusu okuduğu için 36 bin karakterlik makalede tam yeniden çizim 50 ms'lik long-task eşiğinin altında kalıyor.
- `Range.getClientRects()` satır içi bir öğeyi hem öğe kutusu hem metin kutusu olarak, üstelik okuma sırasını geri sararak döndürür; ardışık karşılaştırmayla satır saymak bu yüzden yanlıştır (bkz. bug-380). Kümeleme dikey örtüşme **ve** yatay temas ister; yatay temas şartı sayfalı düzende aynı `top`'u paylaşan iki sütunu ayırır.
- Kılavuzun yeniden ölçülmesi gereken üç an var: `layoutVersion` (tipografi/mod değişimi), makale değişimi (client navigasyonda `layoutVersion` artmaz), ve pencere yeniden boyutlandırma (150 ms debounce). İlk ikisi `HighlightLayer` deseninin aynısı.


### Çizim ve tabloların okuma sütununa sığması (2026-09-06)
- Seri diyagramları 720 birimlik tuvale çizilir ve etiketlerin baskın boyutu 13 birimdir (4340 kullanım). Render edilen etiket boyutu = 13 × kap/720: masaüstü akışta (771 px) 13,9 px, tablette (676 px) 12,2 px, sayfalı sütunda (405 px) 7,3 px, telefonda (366 px) 6,6 px. Eski `min-width: 34rem` tabanı tam olarak "etiketler 10 px'in altına inmesin" demekti; bedeli sayfalı düzende ve telefonda **her** şeklin yatay kaydırma çubuğuyla açılmasıydı.
- Kullanıcı kararı: şeklin tamamı bir bakışta görünsün, varsayılan yatay scroll kalksın. Bu yüzden SVG artık `width: 100%; max-width: 100%` ile kabına sığıyor; viewBox oranı koruduğu için hiçbir metin/ok/kutu kırpılmıyor. Telefonda şekil, okuma sütununun 1,25rem girintisini de kullanıyor (`margin-inline: -1.25rem`, yalnızca `max-width: 40rem` medya sorgusunda; sayfalı düzen 1024 px altında zaten açılmaz, negatif marj sütun boşluğuna taşardı).
- Tablo ölçeklenemez (metin küçültmek okunabilirliği bitirir), bu yüzden kademeli container query: `.table-scroll` bir `container: reader-table / inline-size`; ≤48rem'de dolgu 0.5/0.6rem ve `th { white-space: normal }`, ≤34rem'de yazı 0.86rem ve dolgu 0.45/0.5rem, ≤30rem'de dolgu 0.4rem. Ölçüm: 6 sütunlu tablo 768 px'te 29 px taşmadan 0'a, sayfalı sütunda 300 px'ten 0'a indi. **`overflow-wrap: anywhere` denendi ve geri alındı**: min-content'i düşürüyor ama sayıları ortadan bölüyor ("33.659" → "33 .6 59"). Telefonda 5–6 sütunlu sayı tabloları kendi yatay kaydırmasında kalıyor — bilinçli, kontrollü fallback.
- Sayfalı düzende şekli iki sütuna yaymak için `column-span: all` denendi: yatay kaydırmalı `column-fill: auto` çok sütunlu kapta düzeni patlatıyor (14 sayfa → 99 sayfa, şekiller 755 px'lik çerçevenin altına düşüyor). Bu yolu kapalı say.
- Kapsayıcı sorgusu sütun genişliğini göremez: çok sütunlu düzende sütun kutusu bir element değildir, `.prose-reader` container yapılırsa 936 px döner. Şeklin/tablonun kendi genişliğine göre stil vermek için elementin **kendisini** container yapıp iç öğelere kural yazmak gerekir (`.table-scroll` deseni).


- **DBLP artık bot doğrulama sayfası döndürüyor (2026-09-09).** `dblp.org`, `dblp.dagstuhl.de` ve `dblp.uni-trier.de` üçü de Anubis tarzı JS iş kanıtı isteyen bir sayfa veriyor; `format=json` de dâhil hiçbir uç betikle çalışmıyor. Yerine kurulan düzen `artifacts/b18-research/idx-b18.py`: konferans dizin sayfalarını bir kez indirip yerelde başlık aramak — `proceedings.iclr.cc/paper_files/paper/<yıl>` (2024+), `papers.nips.cc/paper_files/paper/<yıl>` (2017–2024), `proceedings.mlr.press/v<cilt>` (ICML), `jmlr.org/tmlr/papers` (TMLR'ın tamamı tek sayfada). Yanına arXiv API'nin `comment`/`journal_ref` alanları, PDF ilk sayfa yayın satırı ve Crossref `query.bibliographic` konunca kapsama DBLP'ninkine yakın çıkıyor. OpenReview arama ucu birkaç sorgudan sonra sessizce boş liste döndürüyor (50 sn aralık yetmiyor); `notes?content.title=` kimliksiz 403; Semantic Scholar 429.
- **Seri kelime bandı iki ayrı sayıyla ölçülüyor.** `artifacts/b*-research/scan-b*.py` şekil alt metinlerini de sayar; `tools/series/check-series-content.cjs` saymaz ve kapı odur. Aradaki fark 400–500 kelime olabiliyor, yani scan 2.400 derken kapı 1.970 diyebiliyor.
- **İki SVG ölçerinin karakter genişliği sabiti farklı.** Repo kapısı `check-series-svg.cjs` `len × font-size × 0,55` (13 px'te 7,15) kullanır; yerel `svgcheck-b*.py` 6,8 kullanıyordu. Bu fark yüzden üç satır yalnızca repo kapısında taştı. `svgcheck-b18.py` artık repo kapısının tahminini de taklit ediyor.
- **Ön baskı başlığı ile yayımlanmış başlık farklı olabiliyor ve dizin araması bu yüzden boş dönüyor.** Batch 20'de Jamba ("Language Model" ↔ "Language Models"), Batch 21'de "The False Promise of Imitating Proprietary **LLMs**" ↔ ICLR 2024'te "…Proprietary **Language Models**". Bir künye konferans dizininde bulunamıyorsa "hakemsiz" sonucuna atlamadan önce OpenReview arama ucuna (`api2.openreview.net/notes/search?term=A+B&source=forum`) sorulmalı; `content.venue` alanı hakemli ↔ hakemsiz ayrımını tek başına veriyor.
- **ACL Anthology etkinlik sayfalarında `href` tırnaksız yazılıyor** (`href=/D16-1139/`). Tırnak bekleyen bir regex hiçbir şey bulamaz; `artifacts/b21-research/acl-b21.py` bunun için yazıldı. Sayfalar 3–12 MB, `aclanthology.org/events/acl-<yıl>/` ve `events/emnlp-<yıl>/`.
- **Okuyucu sayfasında SVG genişliği, sayfa yerleşimi oturmadan ölçülürse yanlış çıkıyor.** `navigate` sonrası ölçüm 609 px veriyordu; `await new Promise(r=>setTimeout(r,1800))` konunca 771 px (doğru değer) çıktı. Tarayıcı panosundan yapılan her geometri ölçümüne bekleme koy.
- **Bash aracında uzun Python heredoc'ları ayrıştırma hatası verebiliyor** ("unexpected EOF while looking for matching"). Uzun betikleri Write aracıyla `artifacts/<batch>-research/` altına yaz ve `python <dosya>` ile çalıştır.
- **Seri makalelerinde `reading_order` frontmatter'da zorunludur.** Unutulursa `tools/series/entegre-batch.cjs` dört makale için on altı hata birden verir ve hepsi aynı kökten gelir.


- **AI serisi Batch 23 (95-98): erken makalenin olctugu sayi, ileri makalenin teoreminin girdisidir.**
  2. makalede deneyle bulunan ogrenme orani esigi (3/14) 95'te 2/lambda teoreminin ozel hali olarak turetildi
  ve ayni ondalik basamaga kadar tuttu. Bilincli formalizasyon (SOZLESME §3) icin en temiz kalip bu: yeni
  kavrami anlatmadan once, okurun zaten sahip oldugu **olculmus** bir sayiyi teoremin cikti tarafina koy.
- **Sekil alt metinleri kelime sayisina girmiyor.** `check-series-content.cjs`'in `countProseWords` islevi
  gorsel sozdizimini tumden atar; uzun alt metinler taslagi dolu gosterir. Taslak biterken kelime sayisi
  daima kapinin kendi islevini kopyalayan bir betikle olculmeli (`node -e` ile degil, dosyayla).
- **Sekil alt metni ile SVG'nin `aria-label`'i betikle senkronlanmali.** Elle yazildiginda ikisi kacinilmaz
  olarak ayrisiyor; kucuk bir Python betigi SVG'yi ayristirip `aria-label`'i markdown'daki `alt`'a kopyaliyor.
- **`check-series-svg.cjs` sutun cakismasini ve kutu tasmasini gormuyor.** Ikinci bir olcer (ayni satirdaki
  her metin cifti, sag/sol kenar, kutu ici `x + width`, alt pay >= 12, kapanmamis `var(`) zorunlu. Batch 22'de
  PNG turu kusur bulmustu, Batch 23'te olcer buldu ve PNG turu temiz cikti — **iki kapi birbirinin yerine
  gecmiyor.**
- **Crossref klasik kunyeler icin en guvenilir kanal.** `api.crossref.org/works/<doi>` tek cagrida baslik,
  dergi, cilt, sayi, sayfa, yil ve yazar veriyor. ACM/Springer/PNAS/MIT Press/IEEE/Elsevier DOI'lerinin
  tarayiciya 403/202/"Client Challenge" donmesi **beklenen bot duvaridir** ve kunyeyi gecersiz kilmaz.
- **Playwright ESM betiginden Windows mutlak yoluyla import edilemez;** `createRequire("file:///D:/...")` +
  `require("@playwright/test")` kullanilmali.
- **Ayni worktree'de paralel oturum varken `artifacts/` kullanilmamali.** Batch 23 butun calisma dosyalarini
  oturum scratchpad'inde tuttu, build ve dev sunucusunu izole kopyada calistirdi, `.claude/launch.json`'i
  okuyup kendi girdisini ekleyerek yazdi — cakisma yasanmadi.
- **BOUN icerik denetleyicisinin sekil basliginda PARANTEZ OLAMAZ.** "Diyagram kendi paragrafinda tek basina
  durmali" kuralinin regex'i `^!\[[^\]]*\]\(assets\/[^)]*\)$` kullanir; baslikta gecen bir `)` eslesmeyi
  erken bitirir ve alakasiz bir hata mesaji verir. `![alt](assets/x.svg "Sekil 1 — ... P(a|b) ...")` reddedilir.
- **BOUN/AI seri dokumanlari (`docs/seri*/`) CRLF'tir.** `head -c 2000 | grep $'\r'` yaniltici olabilir —
  dosyanin basi LF gorunup govdesi CRLF olabiliyor. Python ile duzenlerken `io.open(..., newline='')` ile oku,
  `\r\n` -> `\n` cevir, esle, yazarken geri cevir.
- **`ortusme.py` tek basina yetmez.** Ikinci SVG denetleyicisi yalnizca ayni yatay banttaki metin-metin
  cakismasini arar; "etiket yanlis kutuya bitisik duruyor" ve "baslik ile ilk satir cok yakin" gibi yakinlik /
  yanlis gruplama hatalarini yakalamaz. Batch 11'de ortusme 0 uyari verdi, gercek render iki hata buldu.
- **`schema.ts` `article_id` icin `article_<uuid>` kalibini zorunlu kilar.** Yer tutucu olarak sifirdan olusan
  bir UUID sema acisindan gecerlidir ama kotu bir aliskanliktir; `crypto.randomUUID()` ile gercek id uret ve
  mevcut katalogla cakismadigini dogrula.


- [2026-09-11] BOUN Batch 12: **bir yol haritası kapsam iddiası doğrulanmadan taşınmamalı.** Yol
  haritası makale 39 için "resmî bir ders yoktur" diyordu; bölümün ders dizini bu run'da ilk kez
  okundu ve **CMPE321 Introduction to Database Systems** bulundu (önkoşulu CMPE250). Ders dizini
  sayfası istemci tarafında sayfalanıyor — `?page=2`/`?page=3` aynı HTML'i döndürüyor — dolayısıyla
  bir dersin varlığı ancak **kendi sayfası** çekilerek kanıtlanabilir.
- [2026-09-11] `content/series-boun/catalog.json` alan adları **camelCase**'tir (`articleId`,
  `readingOrder`, `contentHash`, `classificationBatch`) ama frontmatter **snake_case**'tir. Bağımsız
  denetim betiği ikisini ayrı ayrı ele almalı; yoksa ilk satırda `KeyError` verir.
- [2026-09-11] `roadmap.json` ve `catalog.json` tek satırlık kompakt kayıtlarla biçimlendirilmiştir.
  `json.load` + `json.dumps(..., indent=2)` ile yeniden yazmak tek alanlık bir değişiklik için
  **282 satırlık sahte fark** üretir. Bu dosyalarda tek alan değişikliği **düz metin replace** ile
  yapılmalıdır.
- [2026-09-11] Windows yolunu Python'da `r'D:\dev\anil-lib\'` gibi **ters bölü ile bitirme** —
  raw string'de bile `unterminated string literal` verir. İleri bölü kullan.
- [2026-09-11] Playwright tam takımında **üçüncü bir başarısızlık** var ve hangi test olduğu koşudan
  koşuya değişiyor (`reader.spec.ts:518` ya da `reader-resume.spec.ts:92`). Aynı testler tek başına
  ve dosya düzeyinde geçiyor. Atfetmek için **tek spec koşmak yetmez**: kontrol koşusu da tam takım
  olmalıdır. Bu run'da içerik geri alınıp tam takım koşulduğunda aynı üç başarısızlık çıktı.
- [2026-09-11] Yayıncı sayfaları ücretli kitaplar için **doğrulanabilir içindekiler** verir ve bu,
  "bölüm adı doğrulanamayan kaynağa atıf yapılmaz" borcunu kapatmanın en ucuz yoludur:
  Elsevier kitap sayfası (Patterson & Hennessy, yalnızca bölüm adları), `csapp.cs.cmu.edu/3e/pieces/preface3e.pdf`
  ve `db-book.com/toc-dir/toc.pdf` (ikisi de **alt bölüm adlarına kadar**).

### Batch 25 (2026-09-12) — AI serisi 103-106

- **Serinin kendi olcutunu kendi deneyine uygula.** 104 ve 105'in tablolari tek tohumla yazildi ve
  ikisi de yanlisti. 99. makalenin kurali (fark kosular arasi sapmadan buyuk olmali) kendi olcumumuze
  uygulandiginda iki makalenin de asil bulgusu degisti. **Cok tohumlu turu erken baslat**; asil
  darbogaz yazmak degil beklemek.
- **Kaynakca-govde eslesmesini mekanik tara.** SOZLESME §4 yalnizca gercekten kullanilan kaynaklarin
  listelenmesini istiyor; gozle kaciriliyor. Batch 25'te bes kunye yakalandi.
- **Bash heredoc ile dosya yazmak guvenilir degil.** Uzun betikler ve kritik duzeltmeler Write araciyla
  yapilmali; bir dosya uc denemede diske yansimadi.
- **Tarayici olcum betigi sayfa degistirmemeli.** `location.href` atamasi javascript_tool cagrisini
  olduruyor; navigasyon navigate araciyla, olcum ayri cagriyla yapilir.
- **BOUN serisinin rotasi `/boun`**, `/seri-boun` degil.
- **Playwright ESM'den `import "D:/..."` ile cagrilamaz;** `createRequire("file:///D:/dev/anil-lib/")`
  kullanilir. `waitUntil: "networkidle"` okuyucuda hic tetiklenmiyor.
- **BOUN serisi 2026-09-12'de TAMAMLANDI (41/41).** `docs/seri-boun/TRIGGER.md` artik yeni makale
  uretmez; calistirilirsa is bakimdir (resmi sayfa yeniden dogrulamasi, acik borclar, duzeltme).
  Seriye baslik eklemek yalnizca kullanicinin acik talebiyle olur ve once YOL-HARITASI guncellenir.
- **Seri bitince `/boun` girisinde iki sey degisir.** (a) `SeriesLanding`in "yakinda" dali hic
  render edilmez (her satirin descriptor'u vardir) — AI serisi hala kullandigi icin kod kalmalidir;
  (b) `footerNote`daki "gruplar halinde yayimlanir" cumlesi yanlis olur. SOZLESME §4'un zorunlu
  kildigi "resmi bilgi degisebilir" cumlesi **kalmalidir**.
- **`/boun` girisinde ham makale bagi sayisi makale sayisindan BIR FAZLADIR.** Yol haritasi
  listesinde (ol) N bag vardir, ayrica listenin disinda bir "Seriye basla" CTA'si ilk makaleyi
  tekrar baglar. Denetim `a.closest("ol")` ile filtrelemeli ya da benzersiz href saymalidir.
- **Serinin son makalesinde okuyucu navigasyonu kendiliginden dogru.** Makale 41'de yalnizca
  "Onceki" bagi cikiyor, sarkan "Sonraki" yok, `undefined`/`NaN` yok. Bu sinir durumu seri bitince
  ilk kez olusur; kod degisikligi gerektirmedi ama dogrulanmasi gerekti.
- **`src/lib/content/series-assets.test.ts` VERI GUDUMLUDUR** ve iki serinin butun diyagramlarini
  gezer. Paralel AI oturumu asset eklerse `pnpm test` sayisi BOUN'a dokunulmadan artar
  (bu run'da 667 → 674, cunku AI asset'leri 316 → 323 oldu). **Sabit referans mutlak sayi degil,
  hepsinin gecmesidir** — statik sayfa sayisi icin de ayni.
- **Ogrenme bilimi kaynaklari icin calisan aynalar:** Cepeda ve ark. 2008 →
  `yorku.ca/ncepeda/publications/CVRWP2008.pdf`; Roediger & Karpicke 2006 →
  `colinallen.dnsalias.org/Readings/2006_Roediger_Karpicke_PsychSci.pdf`. Kunye dogrulamasi
  `api.crossref.org` ile yapilir.

- **BOUN bakim run'i (2026-09-13): denetleyiciler render kusurunu gormuyor.** Repo SVG denetleyicisi
  metin genisligini `karakter x font x 0,55` ile TAHMIN eder (Inter icin fazla genis: 291,72 birimlik
  satiri 408 sayar) ve dusey murekkep sinirina hic bakmaz; icerik denetleyicisi bolunmus blockquote'u
  1 kutu sayar. Gercek olcum icin `artifacts/b14-bakim/` altindaki uc betik kullanilir:
  `svg-geometry.mjs` (41 sayfayi gezip her `<text>` icin `getBBox()`), `ink-extents.mjs` (canvas
  `actualBoundingBoxDescent` ile gercek murekkep) ve `blockquote-check.mjs`. **13px Inter'de Turkce
  metnin gercek inis derinligi 3,00 birimdir; `getBBox()` em-kutusudur ve inisi 0,55 abartir.**
- **BOUN kaynak kanallari (2026-09-13'te calisti):** kitap icindekileri icin **K10plus SRU**
  (`sru.k10plus.de/opac-de-627?...&recordSchema=marcxml`) MARC 505 alanini verir ve LoC/HathiTrust/
  Stanford'un vermedigi yerde calisti; CLRS 4e icindekiler MIT Press'in kendi PDF'inde
  (`mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/4e_toc.pdf`); Silberschatz
  OSC10 icindekiler `os-book.com/OS10/toc-dir/toc.pdf`; ACM Computing Surveys makaleleri universite
  ders arsivlerinde (Coffman 1971 -> `uobdv.github.io/Design-Verification/Supplementary/`,
  Haerder & Reuter 1983 -> `cs.cmu.edu/afs/cs.cmu.edu/academic/class/15712-s05/www/readings/`).
- **Bot filtresi olu baglanti degildir.** curl'e 403 veren bes atif adresi (ACM DL, SAGE, MIT Press,
  ScienceDirect, doi.org) gercek tarayicida dogru esere aciliyor ve `api.crossref.org` kunyeyi
  dogruluyor. Bir adres ancak 404 verirse ya da baska bir esere giderse duzeltilir.
- **`www.os-book.com` iki A kaydi dondurur ve 205.178.189.129 baglanti kabul etmez**; curl araliıkli
  olarak `000` verir. `--resolve www.os-book.com:443:128.36.0.108` ile calisir.

### İki seri editoryal yenileme turu (2026-09-25)

- Serilerin kalıcı ana ilkesi artık "anlam önce"dir (AI SOZLESME §11 başı, §3 "Formül katmanlama";
  BOUN §8): formül okura soru → söz → adlandırılmış sembol → küçük sayı → sonucun anlamı sırasıyla
  gelir; kökeni söylenmemiş sabit işlenmez; 3+ adımlı türetim `### İleri okuma notu` altına gider.
- Şekil tabanı 2'den 1'e indi (kota kaldırıldı). Aynı veri hem Markdown tablosu hem SVG olamaz;
  kavramın biçimi varsa (elips, yol, çatı çizgisi, zaman çizelgesi, kim neyi tutuyor) şekil onu çizer.
- Editoryal revizyon işareti: frontmatter `revised_at: "YYYY-MM-DD"` + `revision_note` (birlikte),
  katalog kopyası `sync-series-hashes.cjs --write` ile; UI `src/components/reader/revision-notice.tsx`
  (ilerleme verisine yazmaz; "okuduktan sonra" kararı `ready` ile aynı render'da donar).
- `content_hash` satır sonları LF'ye normalleştirilerek hesaplanır; eski hash'ler çalışma kopyasının
  CRLF'sine bağlıydı (bu repoda core.autocrlf=true, dizin LF, çalışma kopyası CRLF).
- `check-series-content.cjs` kalıp listesini (benzetme kapanışı, dürüstlük ilanı, "bu makalenin
  en/asıl/bütün…", "en çarpıcı", "Cümle şu:"), `,0'e` ondalık ekini, gövdeye sızan üretim dilini (§,
  defter adları, batch) ve BOUN'da "Mülakatta nasıl görünür" + İngilizce satırını reddeder;
  `--warnings` 200 kelimeyi aşan alt metinleri listeler. `check-series-svg.cjs` son metin tabanını
  viewBox alt kenarına ≥ 8 birim ister.
- Denetim yöntemi işe yaradı: faz başına bir ajan (okur + gerektiğinde doğrular + düzeltir + yapılandırılmış
  rapor), kabul ana oturumda diff üzerinden; ajanların 'ölçüm/sayı/kaynak koşulu' bulguları gerçek
  olgu hatalarını yakaladı (Eckart–Young normu, EO 14148, çatı çizgisinin yönü, Whisper karşılaştırması).
- Resume pill (`resume-notice.tsx`) `fixed left-1/2 -translate-x-1/2` ile ortalanır: kullanılabilir
  genişlik viewport'un yarısıdır, telefonda pill min-content'e küçülür. Pill içine konan her düğme/etiket
  `whitespace-nowrap` olmalı, yoksa truncate metin aç kalır (bug-648). Pill metnini değiştirince 375px
  ekran görüntüsüne bak; e2e `toContainText` gizli span'leri de okuduğu için kesilmeyi yakalamaz.
- Okuma sıfırlama protokolü (2026-09-25): `reading_progress` tombstone taşımaz; satır silmek cihazlardaki
  localStorage'ı temizlemez. Çözüm `reading_resets.reset_version` (değişiklik sekansından) + istek/yanıtta
  `resetVersion`. Geride kalan isteğin progress yazması onaylanır ama uygulanmaz ve cihaza cursor 0 ile tam
  progress gönderilir. Hiç senkronize olmamış, boş cihaz `null` gönderip benimser. `mergeSyncResponse` sıfırlamada
  progress + bekleyen progress op'larını düşürür; sağlayıcı açık makaleyi yeniden kaydeder; okuyucu yerelden
  geri yüklenmiş eski konumdaysa başa döner. Senkron batch'i progress op'larını önce çalıştırır (reset ile
  aynı kilit sırası).
- E2E'de senkronu veritabanısız sınamak için `page.route("**/api/reader-sync")` ile yanıt uydur. Route'u
  login sonrası kurarsan önceki sayfanın (/seri) isteği de yakalanır: kapıyı TÜM isteklere uygula,
  "ilk istek" varsayma.
- Playwright ekran görüntüsü hidrasyondan önce alınırsa input'lara `caret-color: transparent` enjekte eder
  ve React "attributes didn't match" hidrasyon uyarısı verir; ürün hatası değildir.
  `waitForLoadState("networkidle")` sonrası çek.
- [2026-09-26] AI serisi tamamlandı (1–118, Batch 28). TRIGGER bakım kipinde; yeni makale/başlık yalnızca
  kullanıcının kapsam uzatma kararıyla açılır. Sonraki bağlayıcı karar numarası #265 (HANDOFF).
- [2026-09-26] Okuyucu kenar çubuğu artık faz başlığıyla öbekliyor ("Faz 14 · 0 / 9 · Sınır ve Sentez");
  kategori farkı (115 `case-studies`) listeyi bölmüyor.
- [2026-09-26] Yayıncı sayfalarının çoğu betiğe 403 verir (PNAS, ACM, SAGE, T&F, OUP, Science, HDSR):
  bot duvarıdır, ölü bağlantı değil. Künye Crossref'ten, metin yazar PDF'i / ERIC / Europe PMC'den.
  Ön baskının hakemli sürümü Crossref'te başlıkla aranır (CaMeL → SaTML 2026, HLE → Nature 649).
- [2026-09-26] Git Bash'te `/seri/...` gibi `/` ile başlayan argümanlar Windows yoluna çevrilir;
  `MSYS_NO_PATHCONV=1` kullan ve betiği göreli yolla çağır (mutlak `/c/...` yolu da bozulur).

### BOUN bakım run'ı 2 (2026-09-26)

- Boğaziçi M.Sc. sayfasında mülakat biçimi üç cümleye dağılmış: "at least two faculty members", "at
  the interviewer's office" ve "ready at the next office". Biçim görüşmeci başına ayrı ofis
  görüşmesidir; seri 1 ve 40'ta bunu "tek oda, iki kişi" okumuştu. Sayfa geçmişi Wayback CDX ile
  (`web.archive.org/cdx/search/cdx?url=...`) alınıyor; 2026-06 metni "10 minutes per professor".
- Ajan yazımı ve diff'le kabul edilmiş metin (2026-09-25 yenilemesi) bağımsız olgu denetiminde yirmiden
  fazla gerçek hata verdi. Yenileme türü işlerin arkasından küme başına bir olgu denetçisi koşmak değerli.
- Yalıtılmış kopya için `git archive HEAD | tar -x -C <kopya>` + kendi serinin içerik klasörünü bindir;
  paralel oturumun commit'lenmemiş değişikliklerini kapılara taşımaz. e2e için `PLAYWRIGHT_PORT`'u boş
  bir porta ver: 3100'de ilgisiz bir React sunucusu var ve `reuseExistingServer` onu kullanır.
- `artifacts/bakim2-2026-09-26/render/` altındaki iki `.render.ts` testi BOUN render kapısının tamamıdır
  (41 sayfa geometri + 3 tema × 3 genişlik); kendi dev sunucusunu kopyada kaldırır.
- Workflow oturum kapanınca yarıda kalabilir: `journal.jsonl` yalnızca bitmiş ajanları tutar, yarım
  kalanların dosya düzenlemeleri diskte kalır. Yalnızca yarım kalanları "zaten yapıldı, doğrula"
  talimatıyla yeniden koş.

- [2026-09-26] Hakemli sürüm bulmanın en verimli kanalı konferansların kendi dökümleri: `https://{icml,iclr,neurips}.cc/static/virtual/data/<konf>-<yıl>-orals-posters.json`, `colm.cc/static/virtual/data/colm-2026-orals-posters.json`, COLM 2024/2025 için `colmweb.org/<yıl>/AcceptedPapers.html`, ACL için `aclanthology.org/anthology.bib.gz`, TMLR için `jmlr.org/tmlr/papers/`. Semantic Scholar'ın "arXiv" demesi hakemsizlik kanıtı değil.
- [2026-09-26] Crossref `updated-by` alanı yazar düzeltmelerini yakalar: Salvi ve ark. (Nature Human Behaviour 2025) 2026-09-03 düzeltmesiyle kişiselleştirme etkisi anlamsızlaştı ve 68'in sonucu değişti. DOI'li her kaynakta bakılmalı.
- [2026-09-26] Okuyucu `rehype-inline-svg.ts` ile render sırasında markdown alt metnini SVG'nin `aria-label`'ına yazıyor; SVG dosyasındaki `aria-label` yalnızca dosya tek başına açılınca önemli (346 şeklin 107'si ayrışık, 133'ünde yok). `RevisionNotice` istemcide render ediliyor; curl ile HTML'de "Gözden geçirildi" aranmaz, tarayıcıda bakılır.
- [2026-09-26] Ajan önerisini uygulamadan önce makalenin kendi terim tanımına bak: 85'te kaynağın "activated parameters"ı için "etkin" önerildi, ama makale "etkin parametre sayısı"nı Clark ve ark.'nın ölçüsü olarak tanımlıyor; doğru terim "çalışan parametre".
- [2026-09-27] AI serisi bakım run'ı 2'nin kanalları: NeurIPS 2026 kabul dökümü 25 Eylül'de yayımlandı ve `sourceurl` alanı üç izi ayırır (Conference / Evaluations_and_Datasets_Track / Position_Paper_Track). CVPR 2026'nın tam listesi `openaccess.thecvf.com/CVPR2026?day=all` (`dt.ptitle` + `query_author`), ECCV 2026 `eccv.ecva.net/static/virtual/data/eccv-2026-orals-posters.json`. ICML 2026'nın PMLR cilt numarası 306 (camera-ready dipnotu); cilt 2026-09-27'de hâlâ 404.
- [2026-09-27] Kaynak bütünlüğü taramasının çalışan zinciri: DOI → Crossref başlığı + `updated-by` (tür `correction` / `retraction` / `expression_of_concern`); Crossref'te 404 veren DOI için `doi.org/api/handles/<doi>` (responseCode 1 var, 100 yok); arXiv → `export.arxiv.org/api/query?id_list=` (40'lık gruplar, 3 sn); OpenReview → ICLR 2021+ dökümlerinin `paper_url`'ü, ICLR 2020 için `iclr.cc/virtual_2020/poster_<id>.html`, 2018–2019 için `iclr.cc/Conferences/<yıl>/Schedule?type=Poster|Oral|Workshop`; NeurIPS → `papers.nips.cc/paper_files/paper/<yıl>` dizini. Düzeltme notu metni: PMC, reCAPTCHA çıkarsa Europe PMC `webservices/rest/<PMCID>/fullTextXML`.
- [2026-09-27] OpenReview (site ve `api`/`api2`) artık tarayıcı panosunda da doğrulama sayfası gösteriyor; geçilmez. Science, Taylor & Francis, MIT Press, ISO ve StackExchange sayfaları panoda açılıyor; AIP ve OUP'ta etkileşimli kontrol var (DOI'yi Crossref'le doğrula); PubMed reCAPTCHA verir (NCBI E-utilities `esummary` kullan). DBLP hâlâ bot duvarında.

- [2026-10-21] Üçüncü seri entegrasyonunda eski 2026-09 HANDOFF kontrol listesi tek başına yetmez: 2026-10-05'te eklenen `src/lib/reader-data/series-reset.ts` seri enum/sürüm şeması ve `server/sync-service.ts` seri-makale haritası/döngüsü halen ai/boun ile sınırlı. Yeni seri bu tüketiciler ve API/istemci akışı açısından da incelenmeli.
- [2026-10-21] Yeni seri eklemenin tam dokunma listesi (Güven Sınırı run 1'de uygulandı): içerik şeması kategori enum'u + `ALL_CATEGORIES` + katalog/frontmatter şemaları (`src/lib/content/schema.ts`), `labels.ts`, `src/lib/content/series-<ad>.ts`, `src/app/<rota>/{page,[slug]/page}.tsx`, ana sayfa `src/app/page.tsx`, istatistik kapsamı `src/lib/stats/server/user-stats.ts`, okuma verisi `SERIES_IDS` (`src/lib/reader-data/series-reset.ts`) → `server/series-catalogs.ts` kapsamlı `Record`, DB CHECK (`src/lib/db/schema.ts` + yeni migration), sıfırlama UI etiketi `series-progress-reset.tsx`, araçlar `SERIES_DIRS` + `check-series-content.cjs` profili, testler (`series-assets`, `user-stats`, `reset/sync-service`, `series-check`, e2e `series-reset`/`series-reader`/`auth`).
- [2026-10-21] `scripts/migrate.mjs` her `--> statement-breakpoint` parçasını ayrı Neon HTTP sorgusu olarak koşturur; parçalar arasında işlem yok. Kısıt değiştirme tek `ALTER TABLE t DROP CONSTRAINT IF EXISTS c, ADD CONSTRAINT c CHECK (...)` ifadesiyle yazılır. `vercel-build` = `migrate.mjs && next build`: deploy canlı DDL demektir; `--dry-run` DB'ye bağlanmadan ayrıştırır.
- [2026-10-21] Güvenlik kaynak kanalları: OWASP Top 10:2025 metninde iç tutarsızlıklar var (ARASTIRMA §2), risk formülü A01'in 621,60 puanını yeniden üretmiyor. ASVS 5.0.0 kesin metni `raw.githubusercontent.com/OWASP/ASVS/v5.0.0_release/5.0/en/…`; resmî flat JSON/CSV 17 bölüm, 345 gereksinim (L1/L2/L3 = 70/183/92); kimlik biçimi `v5.0.0-x.y.z`. WSTG `stable` adresi v4.2'ye yönleniyor; v4.2'de ERRH-02, ERRH-01'e birleşik. SSDF v1.1 nihai, Rev.1 yalnız taslak (IPD).
- [2026-10-21] Bu makinede 3000 portu başka bir projenin (Eroglu.HR.UI) sunucusu; Playwright 3100'de kendi sunucusunu açar ve yerelde `reuseExistingServer` açık. `.env.local`'da `DATABASE_URL` yok: `reader-data.spec.ts`'in iki senkron testi HEAD'de de kalıyor, `/api/reader-sync` 503 beklenen. `check-series-content.cjs`'nin `excludeCode` profili çitli kodu kelime sayımından ve H1 denetiminden çıkarır.
- [2026-10-21] Git/GitHub kaynak gerçekleri (Ekim 2026): Git son kaynak sürümü 2.56.0, bu makinede 2.53.0.windows.2. Güncel `git-pull` kılavuzunda varsayılan `--ff-only` (ıraksamada exit 128, yerel deneyde doğrulandı); `git init` ayar yoksa hâlâ `master`, Git 3.0'da `main`. Pro Git bu iki konuda eski kalıyor; sürüme duyarlı davranışta başvuru kılavuzu esas. GitHub Docs: 2FA zorunluluğunda üyeler üyeliğini korur ama erişemez, dış katkıcılar çıkarılır (3 ay içinde geri alınabilir); denetim kaydı 180 gün ve yalnız owner; organizasyon düzeyi ruleset'in planı belgeler arasında tutarsız (Team+Enterprise / yalnız Enterprise). Top 10:2025 A03 kod deposunu, dal korumasını ve CI/CD'yi açıkça tedarik zincirine sayar; OWASP Top 10 CI/CD Security Risks (lab) ve SSDF PS.1–PS.3 Git/GitHub hattının OWASP/program dayanağıdır.
- [2026-10-21] `content/series-guvenlik/roadmap.json` satır biçimi şart: `entegre-batch.cjs` yazıları `order` ile ve tek satırlık `{ "order": N, … }` regex'iyle bulur; landing başlığı `roadmap.seriesTitle`'dan, ana sayfa/yazı/istatistik `GUVENLIK_TITLE`'dan okur, ikisi `series-guvenlik-roadmap.test.ts` ile bağlı. Render denetimi için kapı kapatılmaz: `artifacts/<iş>/render/render.config.ts` depodaki e2e test parolasıyla ayrı portta sunucu açar ve `anil` / test parolasıyla giriş yapar.
- [2026-10-21, Güven Sınırı run 2] Yeni seri yazısı katalogda yokken `sync-series-hashes.cjs` onu görmez (yalnız katalog kayıtlarını denetler): hash'i aynı hesapla (`artifacts/guvenlik-run2/hash-new.cjs --write`) frontmatter'a yaz, sonra `entegre-batch` kuru → `--write`, en son `sync-series-hashes` ile doğrula.
- [2026-10-21, run 2] Ürün davranışı kaynakları: libxml2 belgesi `XML_PARSE_NOENT` için "adına rağmen varlıkları yerine koyar ve dış varlık yüklemeyi açar" der; `XML_PARSE_NO_XXE` 2.13'ten beri; `XML_PARSE_NONET` yalnız yerleşik HTTP/FTP istemcileri içindi, 2.15'te kaldırıldılar (`file://` okumayı durdurmaz). finalhandler 2.1.1: `env = opts.env || NODE_ENV || 'development'`, `env !== 'production'` ise gövde `err.stack` (Express 5.3.0; Node 24.14 ile ölçüldü: `staging` ve `Production` da yığın izi döker).
- [2026-10-21, run 2] Kaynak kanalları: W3C `TR` sayfaları betiğe 403 (UA/Accept başlıklarıyla da); yerleşik tarayıcı panosu `javascript_tool` ile metni okur. ASVS bölüm dosya adları GitHub contents API'sinden alınır. npm kayıt API'si (`registry.npmjs.org/<paket>`) sürüm ve yayım tarihini, `deprecated` alanını verir.
- [2026-10-21, run 2] Okuyucunun tablo kuralı (`tests/e2e/series-reader.spec.ts` "fits diagrams and tables"): masaüstü akış, sayfalı sütunlar (~440 px), tablet ve 390 px telefon; telefonda yalnız 5+ sütunlu tablo kendi kabında kayabilir, öteki durumlarda tablo taşması başarısızlıktır, şekil etiketi > 5 px. Ölçüm betiği `artifacts/guvenlik-run2/render/paged.mjs`. `elementHandle.screenshot()` ile uzun bir tablonun görüntüsünde okuyucunun sabit araç çubuğu içerik üstünde görünür; site hatası değildir.
- [2026-10-21, run 2] Şekil ön denetimi `artifacts/guvenlik-run2/figs.mjs`: SVG'yi üç temanın CSS değişkenleri ve Inter ile tek başına çizer, `getBBox` ile metin-metin, kutudan taşma ve çizgi-metin kesişmesini ölçer, 720 ve 343 px PNG yazar. Okların üstündeki numara halkaları bilerek "çizgi-metin" çıkar.
- [2026-10-21, run 2] Yalıtılmış build kopyası: `robocopy D:\dev\anil-lib D:\dev\.anil-lib-iso-<iş> /E /XD node_modules .next artifacts .git .wolf` (çıkış kodu 1 = dosyalar kopyalandı, başarı) + PowerShell `New-Item -ItemType Junction` ile `node_modules`; sunucu `.claude/launch.json`'a `pnpm --dir <kopya> exec next start -p 3217` girdisiyle açılır.
- [2026-10-21, Güven Sınırı run 3] Kopyadaki üretim sunucusunun depodaki e2e test kimliğiyle girişi kabul etmesi için kopyaya (asıl depoya değil) `.env.production.local` yazılır: `SITE_PASSWORD_SHA256` ve `AUTH_COOKIE_SECRET`, değerler `playwright.config.ts`'teki test sabitleri. `/guvenlik/<slug>` sayfaları oturum çerezi yüzünden `.next` içinde HTML olarak durmaz; yayındaki metni girişli Playwright ile oku (`artifacts/guvenlik-run3/render/metin.mjs`).
- [2026-10-21, run 3] Deterministik Git deney deposu: boş `GIT_CONFIG_GLOBAL` + `GIT_CONFIG_NOSYSTEM=1`, `GIT_AUTHOR_*`/`GIT_COMMITTER_*` adı, e-postası ve tarihi sabit (`kaydet` yardımcısı), `git init -b main --object-format=sha1`. İki ayrı kurulum aynı kimlikleri verdi; Güven Sınırı 5–6 aynı beş commit'i paylaşıyor (`825fed9`, `8a819d8`, `31ad836`, `f8db4cb`, `85fdda1`; 6'nın sonu `eacea0f`/`120d7b5`). Yazar adlarını ASCII tut, Türkçe karakterli commit mesajı UTF-8 kabukta sorun çıkarmadı.
- [2026-10-21, run 3] Komut bloğu doğrulayıcısı `artifacts/guvenlik-run3/blok-dogrula.mjs`: yazıdaki her ```bash bloğunu (ardında ```text varsa) tek kabukta sırayla, temiz bir `mktemp -d` klasöründe koşturur ve çıktıyı karşılaştırır; sekme/boşluk ve `From/To …/origin` yolu normalleştirilir. `${PIPESTATUS[0]}` ile birlikte `head` kullanma (SIGPIPE 141 riski); `sed -n '1,2p'` tüm girdiyi okur.
- [2026-10-21, run 3] Git gerçekleri (Ekim 2026): git-scm güncel 2.56.0 (2026-09-28); BreakingChanges 2.55.0: Git 3.0'da yeni depolarda SHA-256, `reftable`, `main`, yayım tarihi yok. `merge-base --is-ancestor`: 0/1, hata 128; sığ klonda eksik ata 128, ata sonradan gelince kesik yol yüzünden yanlış 1. Yerel yolla `git clone --depth` yok sayılır (uyarı: `file://` kullan). actions/checkout v7.0.1 varsayılanı tek commit. git-pull 2.55.0 `--ff-only` varsayılan derken git-push'un "Note about fast-forwards" bölümü hâlâ "pull birleştirme commit'i üretir" diyor (kaynak içi fark). git-push Security: protokol paylaşılmayan veriyi korumaz, ad alanları okuma denetimi değildir.
- [2026-10-21, run 3] GitHub Docs "About branches" artık "Branches", `/en/pull-requests/reference/branches`. Yeniden adlandırma: ham dosya URL'leri ve eski adla `git pull` yönlenmez, action'ı `@eski-ad` ile çağıranlar kırılır. `gh repo list --limit` varsayılanı 30. OCI `org.opencontainers.image.revision` (image-spec v1.1.1); github.com `blob` sayfası betiğe 429 verdi, etiketteki dosya `raw.githubusercontent.com`'dan okunur.
- [2026-10-21, run 3] `render/shoot.mjs`'in "ham undefined" işareti Güven Sınırı yazı 2 ve 4'te her ölçümde çıkar (metinlerinde gerçek `undefined` var; 72 ölçümde 18 satır, run 2'de de aynı). Kabul ölçütü yeni yazılarda 0 olmasıdır.
- [2026-10-21, Güven Sınırı run 4] Deney deposunda commit yazan her Git işlemi (merge, rebase, cherry-pick, revert, `--amend`) sabit kimlikle koşmalı: `olarak <kişi> <tarih> <git komutu…>` (`k=$1 t=$2; shift 2`, bash'e özgü `${@:3}` yok). Rebase ve `--amend` özgün yazarı korur, committer'ı ortamdan alır; kimlik verilmezse Git makineye özgü bir kimlik yazar ve okurun kimlikleri tutmaz. `git revert`'ün `-q` seçeneği yok.
- [2026-10-21, run 4] Sürüme bağlı önkoşul ya da ileti iddiası Git sürüm notlarından doğrulanır: `raw.githubusercontent.com/git/git/v2.56.0/Documentation/RelNotes/<sürüm>.adoc`. `merge-tree` yeni kipi 2.38, `zdiff3` 2.35, `--force-if-includes` 2.30, revert'ün revert'ünde "Reapply" mesajı 2.43 (mesaj kimliğe girer → önkoşul). git-scm.com/docs/howto/* GitHub'daki HEAD'e yönlenir; künye sabit etiketle verilir.
- [2026-10-21, run 4] GitHub Docs `/en/pull-requests/` yapısı Ekim 2026'da `get-started` / `how-tos` / `reference` oldu ("Pull request merges" `/reference/pull-request-merges`). Adresler bölüm dizin sayfasından link çıkarılarak alınır (`fetch_many.py` + `grep -o "<[^>]*>"`). GitHub CLI kılavuz sayfalarının gövdesi ~1987. satırdan başlar (önü gezinme menüsü).
- [2026-10-21, run 4] e2e test kimliği `playwright.config.ts`'te `TEST_PASSWORD_HASH` ve `TEST_COOKIE_SECRET` sabitlerinde (webServer.env bunlara bağlı); kopyanın `.env.production.local`'ı bu sabitlerden, değer ekrana basılmadan yazılır. Sunucu `node <kopya>/node_modules/next/dist/bin/next start <kopya> -p 3217` ile, `launch.json`'da cwd gerekmeden açılır.
- [2026-10-21, run 4] `render/shoot.mjs`'in "i18n adayı" denetimi noktalı kod adlarını (`org.opencontainers.image.revision`, `kdv.test.ts`) da işaretler; Git yazılarında bunlar hata değildir, kabul ölçütü ham anahtar olmamasıdır.

- [2026-10-26, Güven Sınırı run 5] GitHub Docs sayfasının Markdown gövdesi: `https://docs.github.com/api/article/body?pathname=/en/<yol>`; yollar `https://docs.github.com/api/pagelist/en/free-pro-team@latest`'ten kopyalanır. "Who can use this feature?" kutusu bu API'lerde yok, yalnızca HTML'deki `__NEXT_DATA__`'da. Bu makinede `curl` schannel iptal denetiminde düşer (`CRYPT_E_REVOCATION_OFFLINE`); `--ssl-no-revoke` kullan.
- [2026-10-26, run 5] Komut bloğu doğrulayıcısı stderr'i stdout'la aynı akışta toplamalı (`exec 2>&1`): yayımlanmış blokların beklenen çıktısı `fatal:` ve `From …` gibi stderr satırlarını içerir. `artifacts/` run'lar arasında silinebiliyor; `blok-dogrula.mjs`, `figs.mjs`, `render/shoot.mjs`, `render/paged.mjs`, `hash-new.cjs` her run'da gerekirse yeniden yazılır (run 5 sürümleri `artifacts/guvenlik-run5/`).
- [2026-10-26, run 5] Git: `git rev-parse --short` `--verify` ima eder, tek revizyon alır (iki argümanla "Needed a single revision"). Yerelde aynı adlı etiket varken düz `git fetch` taşınmış uzak etiketi sessizce yok sayar; "would clobber existing tag" yalnızca `--tags` ya da açık refspec'le görünür. Push'ta etiket silip yeniden oluşturmak `--force` istemez.
- [2026-10-26, run 5] Bash'te `echo "… $(git rev-parse …) … $?"` yanlış çıkış kodu verir: `$?` aynı satırdaki komut ikamesinin kodudur. Önce `s=$?` al. `cmd | grep -m1 …; echo ${PIPESTATUS[0]}` Node'da 7 (EPIPE) verebilir; `sed -n '/…/p'` bütün girdiyi okur.
- [2026-10-26, run 5] Node 24'te `.ts` test dosyası derlemesiz koşar (`node --test fatura/*.test.ts`); içe aktarmada `.ts` uzantısı zorunlu. Git deneyinde gerçek bir "gerekli kontrol" kurmak için yeterli.

### BOUN bakım run'ı 3 (2026-10-26)

- `artifacts/` `.gitignore`'da: depo yeniden klonlanınca (2026-10-22, `D:` → `C:\dev\anil-lib`) bütün bakım
  betikleri kayboldu. Run 3'ün betikleri `artifacts/bakim3-2026-10-26/` altında ve kalıcı değil;
  `docs/seri-boun/HANDOFF.md` "Bundan sonrası: bakım" ve ARASTIRMA §21 yeniden kurmaya yetecek tarifi taşır.
- Boğaziçi sitesinin kaynağı açık: `github.com/bouncmpe/bouncmpe.github.io` (dosya başına commit geçmişi).
  Wayback'te 2026-06'dan sonra kopya yokken sayfa geçmişi buradan okunur. Resmî Türkçe M.Sc. sayfası
  2026-09-27'den beri var ve eşiği "2.50" yazıyor.
- Bütün korpus olgu denetimi (8 küme denetçisi → küme başına şüpheci → ana oturum → 6 fark inceleyicisi)
  41 makalenin hepsinde düzeltme buldu; fark incelemesi şüphecinin yazdığı düzeltmelerde 11 yeni hata
  yakaladı. Ajan yazımı her düzeltme metni ayrıca taze gözle okunmalı.
- Kaynaksız mülakat sıklığı iddiaları ("en sık sorulan", "en sevdiği/sevilen", "en ayırt edici", "gözde",
  "nadiren sorulur", "neredeyse her zaman aynıdır") SOZLESME §1–§2'ye aykırı ve korpusta 30 yerdeydi;
  edilgen ("en sevilen") ve dolaylı biçimler basit grep'ten kaçar. Adayların sık yaptığı hatayı anlatan
  cümleler ("sık yapılan hata") pedagojik araçtır, kaldırılmaz.
- Render geometri ölçümüne "metin–çizgi" eklendi: bir çizgi/yolun metin mürekkep kutusundan geçmesi.
  Repo denetleyicisinin ve eski testin görmediği altı şekil kusurunu buldu (27, 23, 20, 14, 21, 24).
  Chrome 13 px'te canvas metriklerini tam sayıya yuvarlar; 10 kat büyük ölç, böl.
- BOUN makale sayfalarında artık bir `h1` (bölüm başlığı bloğu) var ve şekil kabının `min-width: 34rem`'i
  kalktı: 375 px'te SVG 351 px'e sığar. Eski "main h1 yoktur" notu geçersiz.
- Beyaz metin yalnızca `bg-accent-fill` üstünde durur: açık ve sepya temada `--accent` ile `--accent-fill`
  aynı renk olduğu için `bg-accent text-white` hatası yalnızca koyu temada görünür (2,71:1). Koruma testi
  `src/app/accent-contrast.test.ts` hem token kontrastını hem sınıf eşleşmesini statik olarak denetler.
- Kilit modelinin durum sayısı bırakma sırasına bağlı: iki kilit, iki iş parçacığı, LIFO bırakmada 19/16,
  FIFO'da 17/18. Model cümlesi bırakma sırasını söylemeli (`artifacts/bakim3-2026-10-26/ana/kilit_model.py`).

- [2026-10-26, Güven Sınırı run 5] Yazı incelemesi için işe yarayan düzen: beş mercek (kaynak, sözleşme, teknik+şekil, pedagoji, süreklilik) paralel, her merceğin ardından bulguları çürütmeye çalışan bir şüpheci; sonra ikinci, daha dar bir yeniden denetim (kimlik tutarlılığı ve yeni hata). 63 bulgunun çoğu doğrulandı; ikinci tur düzeltmelerin getirdiği 17 küçük kusuru ve bir olgu hatasını (`main` / `origin/main`) buldu.
- [2026-11-03, sayfa çevirme yarışı] Sayfalı okuyucuda komut edilen sayfa (`pageTargetRef`), yumuşak kaydırma hedef offset'e varana (±1 px) ya da çizilen kareler onu 200 ms yerinde gösterene dek otoritedir: `commandedPageHolds` (`pagination.ts`; 600 ms ilk-hareket toleransı, 4 s tavan). Komut açıkken `use-reader-layout.ts` her kareyi `noteFrame` ile izler; hareketsizlik duvar saatiyle değil karelerle sayılır. Yük altında Chrome'un yumuşak kaydırması 600 ms'yi rahatça aşar: e2e izinde son sayfa komut edildikten sonra offset hâlâ 5754 (sayfa adımı 987) idi.
- [2026-11-03] Zamanlama yarışını yeniden üretme: 16 çekirdekte 15 meşgul `worker_threads` döngüsü (`while (Date.now() < bitiş)`) + `playwright test -g <test> --repeat-each=10 --reporter=line`; yükü `os.cpus()` örnekleyerek kanıtla (%95–100). Yüksüz tek koşu yarışı göstermedi; yük altında eski kod 10'da 5 düştü. e2e webServer `next dev` (port 3100) ve `reuseExistingServer` açık: koşudan önce portun boş olduğunu kontrol et, yoksa eski kodu sınarsın.

## Do-Not-Repeat

- **[2026-12-24]** [2026-12-24] Yazarlara tek tek 'kalıp cümle kullanma' demek yetmez: kırk yazar aynı ayrıntıyı aynı sözle söyler. Grup bitince aynı bölümün ilk cümlelerini yan yana dizip yinelenen sözü ara.
- **[2026-12-24]** [2026-12-24] Bu depoda `git diff` ve `git add` her dosya için LF/CRLF uyarısı basar; çıktıyı okuyacaksan `2>/dev/null` ekle.
- **[2026-12-24]** [2026-12-24] Makine doluyken alınan süre ölçümünün oranını yazıya kesin sayı diye koyma: aynı düzenek sakin makinede 1,4 kat yerine 1,04-1,34 kat verdi. Koşudan koşuya yönü ya da büyüklüğü değişen sonuç aralığıyla yazılır.
- **[2026-12-24]** [2026-12-24] Darboğaz açılışında tahmin sorusundan sonra 'şu doğruysa… bu doğruysa…' dizisini ya da yanlış cevabı bir ekip arkadaşına söyletmeyi her yazıda kurma: okur birkaç yazı sonra cevabı hesapsız sezer. Açılışları yan yana okuyup kalıbı kır.
- **[2026-12-24]** [2026-12-24] Bir öğeyi yerinde tutmak için yanındaki bilgiyi kısaltırken, kısalan sözün ve düğmenin her genişlikte tek dokunuşla ulaşılabilir kaldığını dokunmatik bağlamda sına; testin genişliğini büyütüp geçirmek kaybı saklar.
- **[2026-12-24]** Ayar değiştikçe beliren bir satırı ekranın altına yaslı panelin içine koyma; parmağın altındaki düğmenin yeri değişir.
- **[2026-12-24]** 2026-12-24: Fonksiyona `undefined` geçerek "yok" deme; varsayılan parametre devreye girer (`tell(text, steps.at(-2))` geri alınanı yeniden silinmiş gösterdi). Yokluğu `null` ile söyle ve testte metnin tamamını ara, parçasını değil.
- **[2026-12-24]** 2026-12-24: Aynı kusuru iki dalda iki ayrı yolla çözdürme. Okuma kaydı eşitlemesi ana dalda düzelmişken hesap ekranı dalı aynı yeri başka yolla değiştirdi; birleştirirken bir taraf bütünüyle atıldı. Ortak veri katmanına dokunan iş tek dalda yürür.
- **[2026-12-24]** Seri adlarını düzenli ifadeye elle yazma (`AI|BOUN|GS`): yeni serinin durum kaydı sonraki yazmada sessizce silinir. Adlar `yollar.py`/`yollar.cjs` listesinden kurulur.
- **[2026-12-24]** Dönüş adresini (`next`) dize başlangıcına bakarak denetleme: tarayıcı `/\host` ve `/<sekme>/host` adresini `//host` okur. `safeNextPath` adresi URL olarak çözer, anladığını döndürür.
- **[2026-12-24]** `Bir …` ile açılan özetler art arda gelince seri kalıplaşır; özetleri sırayla okurken ilk sözcükleri de betikle say (üçten çok aynı başlangıç olmasın).
- **[2026-12-23]** Okuyucuda konum kaydeden yeni bir çıkış yolu eklerken önce sayfanın yerine oturup oturmadığına bak (`restoreRef.current.done` ve `restoringRef`). Yazı tipleri yüklenirken ekrandaki konum okurun değil, tarayıcının tahminidir.
- **[2026-12-23]** `html`e `scroll-padding-top` verme: odak yapışkan çubuğa her geldiğinde sayfa kayar. Payı metnin kendi denetimlerine `scroll-margin-top` olarak ver.
- **[2026-12-23]** Açılan panelin içindeki öğeyi `scrollIntoView` ile ortalama: sayfayı da kaydırır ve okur yerini kaybeder. Panelin kendi `scrollTop`'u ayarlanır (İçindekiler paneli, 2026-12-23).
- **[2026-12-23]** Üretim yapısında oturum çerezi `Secure` olduğu için Playwright'ın `context.request` istemcisi düz HTTP'de onu göndermez; istek tabanlı erişim testinde çerez başlığa elle konur.
- [2026-11-13, AI bakım run 8] Arka plan işinin süresini oturumun akışından tahmin etme: Crossref taramasını "çok yavaş (DOI
  başına ~15 sn)" diye kontrol dosyasına yazdım; tarama 14:06'da başlamıştı ve normal hızdaydı (~4 sn). Başlangıcı süreç
  `CreationDate`'inden (Win32_Process) ya da görev çıktısı dosyasının zamanından oku.
- [2026-11-13, AI bakım run 8] Bağlantı taramasında "yumuşak 404" düzenli ifadesine `error` koyma: başlığında "Error(s)" geçen
  gerçek sayfaları (ACL "Trial and Error", "ProcessBench … Process Errors", NeurIPS D&B "Pervasive Label Errors") ölü saydı.
  Yalnız `404|not found|page not found|does not exist` ve derin yoldan köke yönlendirme.
- [2026-11-13, AI bakım run 8] Python'un `CERTIFICATE_VERIFY_FAILED` hatasını ölü bağlantı sayma: UMBC'deki Turing PDF'i ara
  sertifikayı göndermiyor, curl ve tarayıcı tamamlıyor (200). Python'da toplamaya giren `lambda r: r["code"] and …` `None`
  döndürebilir; `bool(...)` ile sar.
- [2026-11-13] Oturum özetini `.wolf/memory.md`'ye son push'tan SONRA yazıp raporda "yalnız otomatik satır commit'siz kaldı" deme. Sıra: kayıtlar → commit → push → `git status` temiz doğrulaması → rapor.

- [2026-11-13] `scrollable-region-focusable` için her `pre`/tabloya körlemesine `tabindex=0` verme: sığan bloklar da Tab durağı olur (kodlu bir makalede 46 fazladan durak). Yalnız taşanı işaretle, sığınca geri al; sayfalı düzende o bölgenin ok tuşlarını sayfalayıcıdan koru.

- [2026-11-13] Hidrasyondan sonra uzayan metni `flex-wrap` bir satıra koyma: yer tutucu tek satıra sığıp gerçek metin ikiye kırılınca altındaki her şey kayar (/seri mobil CLS 0.060). Telefonda satır sayısını sabitle (flex-col) ya da yer tutucuyu gerçek metinle aynı biçimde doldur.
- [2026-11-13] 404/hata sayfasından yalnız herkese açık hedeflere bağlan: not-found oturumu bilmez; `/read` gibi owner-only rotalar anonimi giriş duvarına, okuyucu hesabını yetkisiz sayfaya yollar.
- [2026-11-13] Tarayıcı panosu gizliyken `fonts.ready → requestAnimationFrame` ile render olan İçindekiler düğmesi hiç görünmez; bölmede "yok" görünen rAF'e bağlı bir öğeyi kusur saymadan önce Playwright'ta doğrula.

- [2026-11-09] Çubuk kapısını `@media (pointer: fine)` ile kurma: Windows'ta birincil işaretçisi dokunmatik cihazlar (klavyesiz Surface, dokunmatik monitör) `pointer: coarse` bildirir ama yer kaplayan, ok düğmeli 15px çubuk çizer — kaldırılmak istenen görünüm geri gelir. Kapı çubuğun gerçekten yer kaplamasına (ölçüm) bağlanır.
- [2026-11-09] TS/JS dosyasına Git Bash heredoc içindeki Python ile `\b` gibi kaçışlı regex yazma: dosyaya gerçek backspace (0x08) düştü, Read aracı kontrol karakterini göstermedi, eslint `no-control-regex` verdi (bug-1012). Kod düzenlemesini Edit/Write ile yap.
- [2026-11-09] Paralel doğrulama hatları aynı makinede `playwright install` koşturmasın: kurulum ortak ms-playwright önbelleğini temizleyip başka hattın tarayıcısını dakikalarca sildi. Ortak `test-results` yerine her koşuya kendi `--output` klasörü verilir.
- [2026-11-03] Playwright `mouse.wheel` olayı imlecin altındaki öğeye gider; (0,0)'da okuyucunun kenar çubuğu listesini
  kaydırır. Önce imleci makale sütununa taşı ve okuyucunun hidrasyonunu bekle (yerel kayıtta `currentArticleId`), yoksa
  ölçülen ilerleme 0 kalır ({ids[7]}).
- [2026-11-03] `next dev` e2e koşusu `.next`'i dev çıktısıyla değiştirir; ardından `next start` "production build yok" der.
  Üretim smoke'unu `next build`'den hemen sonra, e2e'den önce koş.
- [2026-11-03] Bash heredoc içinde uzun Python düzenleme betikleri (backtick ve tırnak karışık) "unexpected EOF" verebiliyor;
  betiği Write ile scratchpad'e yazıp `python -X utf8 -I dosya.py` ile çalıştır.
- [2026-11-03] `getByRole("alert")` Next'in `__next-route-announcer__` öğesini de bulur; form mesajını `main p[role=alert]`
  ile seç. Alan hatası hem görünür hem `sr-only` kopyada olduğu için `#<alan>-error` ile seç.

- [2026-11-02] `src5.py`'nin başlıkla indirdiği tam metne kimlik denetimi yapmadan güvenme: genel başlıklarda ("Machine
  Learning", "Deep Learning", "Model Compression", "Convex Optimization") beş yanlış makale indi. İlk yazarın soyadını tam
  metnin başında harf sınırıyla ara — `\b` "Gholami1" gibi kurum rakamlarında bozuluyor (bug-955).
- [2026-11-02] Bir şekilde ölçü adını düzeltince yalnız değişen satırı değil şeklin bütün hücrelerini yeni adla yeniden oku: 110'da
  kutu düzeltilmişti ama "sonuç" hücresi ("dizi tabanlı ölçütler: hiçbir model iyi değil") kaynağın sıkıştırma/ayrım ayrımını
  silmeye devam ediyordu; PNG incelemesi yakaladı (bug-957).
- [2026-11-02, run 7'de düzeltildi] Geri göndermede hedefe tırnaklı ya da terimleşmiş bir ifade yükleme ("bellek duvarı",
  "bağımsız tekrar" tanımı): run 6'nın 14 yanlış geri göndermesinin çoğu buydu. Hedefte birebir grep'le, Türkçe büyük harfi gözet
  (bug-956). Bu maddenin ilk hâli "cetvel arayışı"nı da örnek veriyordu; o yanlış alarmdı (16'nın H2 başlığı, bug-976).
- [2026-11-03] Bir geri göndermeyi "hedefte yok" diye değiştirmeden önce hedefi büyük/küçük harf ve Türkçe İ/ı duyarsız,
  **başlıklar dâhil** ara: run 6, 97'nin "cetvel arayışı"nı 16'da bulamayıp kaldırdı, oysa 16'nın başlığı "## Cetvel arayışı"
  (grep büyük harfi kaçırdı). Yanlış alarm da düzeltme üretir; önceki run'ın kararlarını düzeltilmiş araçla yeniden tara
  (`recheck_br7.py`), metin hâlâ doğruysa geri alma, kaydı düzelt (bug-976).
- [2026-11-03] İndirilen tam metni boyuna ve başlığına bakmadan "okundu" sayma: OpenReview "Verifying your browser", AAAI OJS
  ve INRIA HAL Anubis, EUR-Lex 202 sayfaları 200 ile iniyor (run 7'de 8 kaynak). Kimlik denetimi (`idchk6.py`) bunları
  "EKSİK" diye işaretler; sayfayı sil, künyenin okunan sürümünü indir (bug-977).
- [2026-11-03] Künyenin DOI'si ile arXiv başlık araması farklı çalışmayı getirebilir (68 Hackenburg–Margetts: DOI mikro
  hedefleme, arama ölçek yasası makalesi). Sayıyı künyenin gösterdiği sürümden oku; arXiv sürümleri EMNLP/Findings
  tablolarından farklı olabilir (44'te Wang ve ark., monoT5).
- [2026-11-03] Değişen bir SVG'yi yalnız denetleyiciyle onaylama; açık ve koyu temada PNG'sini çek ve bak — 74'te kutusundan
  taşan bir satırı yalnız çekim gösterdi (bug-978).
- [2026-11-02] `r4/apply.py` düzenleme dosyasında anahtar `path`'tir, `file` değil (yanlış anahtar KeyError verir). Bash aracında
  `cd <dizin>` sonraki komutların çalışma dizinini değiştirebiliyor; scratchpad ve repo için mutlak yol kullan.
- [2026-11-02] Bakım run'ında bir kaynağı "hakemsiz" etiketiyle eklerken o anda TMLR listesine ve konferans dökümlerine bak:
  run 4 FMTI 2025'i 2026-10-26'da "hakemli olmayan" diye ekledi, oysa TMLR Ağustos 2026'da yayımlamıştı (bug-945).
- [2026-11-02] "N'de gördük" geri göndermesini hedef makalede grep'lemeden yazma ya da kabul etme: run 5'te 57 ve 60 SWE-agent'ın
  altı koşusunu 55'te olmayan bir bilgi gibi çağırıyordu, 56 51'de olmayan bir 3.500 token sınırını, 60 49'un SHOULD'unu
  "şart koşma", 52'nin iki mimarisini "küçük/büyük model" diye aktarıyordu (bug-946, bug-947).
- [2026-11-02] Aynı sistem için iki çalışmanın maliyet hesabını birleştirme: SWE-agent'ın kendi tablosu Lite'ta 1,67 $,
  AutoCodeRover'ın 245 bin token'dan hesabı 2,51 $; şekil bir çalışmanın tablosunu, metin öbürünü taşıyorsa ikisini adlandır.
- [2026-11-02] Tarama betiklerinde kullanıcının e-postasını (UA `mailto:`, OpenAlex `mailto=`) gönderme; run 3–4 betiklerinde
  vardı, run 5'te kopyalar temizlendi. Eski scratchpad betiğini yeniden kullanmadan önce oku.
- [2026-10-26] AI serisinde frontmatter `summary`'yi değiştirdiğinde `catalog.json`'daki kopyayı da elle senkronla ve iki
  tarafı karşılaştır: `sync-series-hashes` yalnız hash + revizyon alanlarını taşır, `assertCatalogMatch` özeti
  denetlemez; okura gösterilen özet katalogdakidir. 115–118 Batch 28'den beri taslak özeti gösteriyordu (bug-932).
- [2026-10-26] Kelime bandı için düzeltilmiş bir cümleyi kısaltırken tarih çıpasını ("dergi sürümünde", "2025'te") ve
  öznesi belirsizleşecek kısaltmaları ("Denetimin…", "Bu makale parçaları…") düşürme; bakım run'ı 4'te diff denetimi
  üçünü yakaladı.
- [2026-10-26] Bir makaledeki iddiayı düzelttiğinde onu "N'de gördüğümüz" diye geri çağıran öteki makaleleri grep et:
  run 4'te 69'un Raji listesi düzeltilince 70'teki iki geri çağırma ve 69'un FMTI cümlesi düzeltilince 80 ve 20 eski
  hâlde kaldı (şüphecinin yayılım listesi boştu).
- [2026-10-26] SVG'nin `viewBox` değerini düz metin değiştirmeyle düzenlerken sonraki boşluğu koru:
  BOUN run 2 `viewBox="0 0 720 260"xmlns=` bıraktı ve üç dosya geçerli XML olmaktan çıktı; site HTML
  ayrıştırıcısıyla gösterdiği için kimse görmedi. Düzenlemeden sonra her SVG'yi bir XML ayrıştırıcısıyla aç.
- [2026-10-26] İki yönlü bir ilişkiyi "birini sağlamak ötekini sağlamaz" diye yazmadan önce iki yönü de
  sına: açlıksızlık kilitlenmesizliği içerir. Şüpheci doğrulayıcının yazdığı düzeltme bu hatayı getirdi.
- [2026-10-26] Windows'ta Python `glob` ters bölülü yol döndürür; `git show HEAD:<yol>` ona sessizce boş
  döner. Git'e verilen yolları `/` ile normalize et.
- [2026-10-26] Git Bash curl'ünün toplu "000" sonucunu bağlantı ölümü sanma: Schannel iptal denetimi
  (`CRYPT_E_REVOCATION_OFFLINE`); `--ssl-no-revoke` ekle.
- [2026-10-26] Paylaşılan okuyucu/giriş kodundaki bir kusuru (koyu tema kontrastı) seri bakım run'ında
  sessizce düzeltme: koda dokunmak kullanıcı kararıdır ve paralel oturumlar aynı bileşeni değiştiriyor
  olabilir. Kayda geçir, öner.
- [2026-10-21, Güven Sınırı run 4] Yalıtılmış kopyayı silmeden önce `node_modules` junction'ını `cmd /c rmdir <kopya>\node_modules` ile ayrı sök ve asıl `node_modules`'un yerinde olduğunu doğrula; doğrudan `rm -rf`/`rmdir /S` junction'ı izleyip asıl depodaki `node_modules`'u silebilir.
- [2026-10-21, run 4] Bash aracında tırnaklı iki heredoc'u aynı komutta zincirleme (ayrıştırma hatası, hiçbir şey yazılmadı). Uzun metni Write ile scratchpad'e yaz, `cat >>` ile ekle.
- [2026-10-21, run 4] Sonraki yazıya planlanmış bir terimi fiil biçimiyle bile anma ("zorla göndermek" ≠ "zorla push"): ilk geçişte gloss ver, defteri "N (geçerken), M (tanım)" yap. Bir sözcüğü hem terim hem sıfat olarak kullanma ("günlük" = reflog; sıfat "gündelik").
- [2026-10-21, run 4] Teşhis cevabındaki "kurtarılamaz/her zaman" gibi kesin iddiaları ayrı bir betikle sına: `reset --hard` sonrası hazırlık alanındaki içerik `git fsck --lost-found` ile bulunuyordu.
- [2026-10-21, run 4] GitHub belgesinin yazmadığı rol ya da plan koşulunu yazma; belgenin bir işlem için yazdığı koşulu (silme → yazma yetkisi) başka işleme (geri yükleme) genelleme.
- [2026-10-21, run 4] Bir yerel komutun GitHub davranışını "canlandırdığını" yazmadan önce yerel komutun o durumda zaten aynı davranıp davranmadığını sına (`--force-rebase` gereksizdi). Önkoşul sürümünü önceki yazıdan kopyalama; bloklardaki her özelliğin sürümünü ayrı doğrula.

- [2026-10-21, Güven Sınırı run 3] SVG `<text>` içinde iki değeri çift boşlukla ayırma: ardışık boşluklar tek boşluğa iner ("1  1" → "11") ve `getBBox` denetimi bunu görmez; ayırıcı sözcük ya da "·" kullan ve PNG'ye bak.
- [2026-10-21, run 3] Bir serinin devam yazısını yazmadan önce önceki yazının senaryo tarihlerini ve kişilerin söylediklerini yeniden oku; yazı 6'nın açılışı 5'in toplantı tarihiyle ve toplantıda söylenenle çelişiyordu. Bitince iki yazının bütün tarihlerini grep'le yan yana koy.
- [2026-10-21, run 3] Planlanan terim tablosunda sonraki bir yazıya yazılmış bir terimi (birleştirme, rebase, squash) önceki yazıda ileri işaret olarak anıyorsan ilk geçiş kuralı yine geçerlidir: gloss ver ya da İngilizce kalan terimi bir cümleyle Türkçe açıkla ve defteri "N (geçerken), M (tanım)" diye güncelle. Kullandığın her Git terimini planlanan tabloda grep'le.
- [2026-10-21, run 3] Güven Sınırı'nda "etiket" yalnızca Git tag'idir; OCI annotation "ek açıklama" diye yazılır (karar #30). İmaj kaydı için "etiket" deme.
- [2026-10-21, run 3] Git Bash'te Node betiğine `/guvenlik/...` gibi `/` ile başlayan argüman verirken `MSYS_NO_PATHCONV=1` kullan; yoksa argüman Windows yoluna çevrilir.
- [2026-10-21, run 3] Git deney depolarını (`belge-servisi/import/xml.ts` gibi `.ts` dosyalarıyla) `artifacts/` altında bırakma; iş bitince sil. `tsc` onları da görür.
- [2026-10-19] Arşiv (`content/articles`) `content_hash` sözleşmesi seriden FARKLI: prompts/01'e göre LF + frontmatter çıkar + sondaki boş satırları sil + **tek LF ekle** (seri: trim). `sync-series-hashes.cjs` arşivi kapsamaz; arşiv gövdesi değişince hash'i bu kuralla hesaplayıp frontmatter + `content/catalog.json`'da birlikte güncelle (18/18 bu kuralla doğrulandı).
- [2026-10-19] Write/Edit aracına yazılan `` kaçışı dosyaya **literal görünmez karakter** olarak düşebiliyor; kaynakta PUA regex'i için `\u{E200}` biçimini kullan ve `od -c` ile bayt kontrolü yap. Bash `node -e '…'` içinde Türkçe kesme işareti (`catalog.json'da`) tek tırnağı kapatır.
- [2026-10-19] ChatGPT Deep Research dışa aktarımları `U+E200 cite U+E202 turn12search3 U+E201` ve `navlist` işaretleri bırakır; içerik alınırken bunları temizle. `content-hygiene.test.ts` artık build öncesi yakalar.

- [2026-09-25] İki adımlı onayda "kur" düğmesi ile "onayla (submit)" düğmesini aynı çocuk yuvasında
  anahtarsız render etme: React aynı DOM `<button>`'ı yeniden kullanıp tıklama sürerken `type`'ı submit'e
  çevirir ve ilk tıklama formu gönderir. jsdom bunu yakalamaz; gerçek Chromium render'ında dene. Farklı
  `key` ver, kurma tıklamasında `preventDefault`, odağı güvenli seçeneğe taşı (bug-649).
- [2026-09-25] Sunucudaki okuma verisini "silmek" tek başına sıfırlama değildir: istemci kopyaları ve
  geri yüklenmiş viewport eski durumu geri yazar. Silme/sıfırlama tasarlarken her cihazın öğrenme ve
  tepki yolunu (merge + açık okuyucu) birlikte kur (bug-650).

- [2026-09-25] Paralel oturum aynı worktree'de dev/e2e sunucusu çalıştırırken ana dizinde `pnpm build` alma:
  paylaşılan `.next` birbirini siler (favicon run'ında build çıktısı 3100'deki e2e dev sunucusunca silindi).
  Build/prod doğrulaması **aynı sürücüde** (`D:\dev\.<ad>-iso`) node_modules junction'lı izole kopyada yapılır;
  sunucu `.claude/launch.json`'a geçici girdiyle açılır ve iş sonunda yalnızca kendi girdin çıkarılır.

<!-- Mistakes made and corrected. Each entry prevents the same mistake recurring. -->
<!-- Format: [YYYY-MM-DD] Description of what went wrong and what to do instead. -->
- [2026-09-11] Diyagramda bir bağlantıyı **düz köşegenle** komşu bir kutunun altından geçirme.
  Makale 38'in kopyalarken yazma şeklinde çocuk girdisinden yeni fiziksel sayfaya inen köşegen, araya
  giren kutunun alt kenarına **yedi birim** kala geçiyordu; repo SVG denetleyicisi de `ortusme` benzeri
  metin taraması da bunu görmez, yalnızca PNG'de fark edilir. Çözüm: **dirsekli yol** (aşağı → yana →
  yukarı) ve viewBox'ı buna göre büyütmek.
- [2026-09-11] Ağaç şemasında iç düğümden yaprağa inen çizgilerin **bitiş koordinatını yaprak kutusunun
  üst kenarına** oturt. Makale 39'un B+-ağacı şeklinde üç iç düğümün altına dört yaprak konmuştu;
  çizgiler kutuların yanında boşlukta bitti ve şekil "bağlantısız" göründü. Düğüm sayısı yaprak
  sayısına bölünmüyorsa ağacı yeniden kur (1 kök + 2 iç düğüm + 4 yaprak), çizgileri zorlama.
- [2026-09-10] Bir kaynağın mecrasını dosya adına yazıp künye gibi kullanma. MELT çalışmasının anahtarı `..._mobisys2024` diye açılmıştı; Crossref mecranın **MobiCom 2024** olduğunu gösterdi (10.1145/3636534.3690668). Dosya adı çalışma notudur; künye her zaman ayrı bir kanaldan doğrulanır.
- [2026-09-10] Bir kaynaktan "aralık" türetmeden önce o sayıların hangi istatistik olduğuna bak. Luccioni ve ark. FAccT 2024'te metin üretimi için 0,047 **ortalama**, 0,042 **ortanca**; "0,042–0,047 aralığı" diye yazmak yanlıştı ve aynı çalışmanın "en verimli metin üretim modeli = telefon şarjının yüzde 9'u" cümlesi bambaşka bir sayıya (≈0,002) karşılık geliyor. Tablodaki ortalamaları kullan, aralık uydurma.
- [2026-09-10] Bir kaynağın içinde iki sayı çelişiyorsa çelişkiyi metne taşıma. MobileLLM "0,1 J/token/milyar" (7 milyarda 0,7 J) ve "her 64 token pilin binde ikisi" diyor; ikincisi birinciyle tutarsız (0,7 × 64 = 44,8 J, 50 kJ'ün binde 0,9'u). Kaynağın **kendi vardığı sonuçla** örtüşen kolu seç, hesabı açıkça göster, tutarsız cümleyi hiç alma.
- [2026-09-09] Render doğrulaması için izole kopya oluşturulduktan sonra ana worktree'de içerik değişirse **dosyaları kopyaya senkronlamak yetmez**: dev sunucusu `catalog.json`'u bellekte tuttuğu için `/seri/<slug>` "Katalog ile frontmatter uyuşmuyor" hatası verir ve Playwright `main figure svg` selector'ında zaman aşımına düşer. Doğrusu: dosyaları senkronla, sonra `preview_stop` + `preview_start`.
- [2026-09-09] SVG'de bir kutu içindeki metnin kutuya sığdığını yerel ölçere bakarak varsayma. `svgcheck-b18.py` 6,8 birim/karakter kullanıyor, gerçek yazı tipi ~7,0 ve repo kapısı 7,15 varsayıyor; "yeniden kurma" 13 karakterle 100 birimlik kutuya sığıyor göründü, PNG'de kutunun kenarına dayandı. Kutu genişliğini metnin karakter sayısı × 7,2'ye göre seç.
- [2026-09-09] SVG'de bir etiketi eğrinin yanına koyarken yalnızca metin çakışmasına bakma: `svgcheck` `<path>` görmez. "uçurum" etiketi eğrinin yükselen kısmının üstünden geçti ve yalnızca PNG turunda görüldü. Eğri üstü etiketleri koyduktan sonra mutlaka PNG'ye bak.

- [2026-08-25] Seri makalelerinde satir basinda "1. makalede ..." yazma; Markdown numarali liste yapar ve numarayi yutar. `1\.` diye kacir ya da cumleyi yeniden kur.
- [2026-08-25] lucide-react'ten global bir isimle cakisan ikon (Map, Set, Image, Text, Menu) import ederken takma ad ver (`Map as MapIcon`); aksi halde ayni dosyadaki `new Map(...)` React bilesenini constructor sanir.
- [2026-08-25] `next dev` calisirken `pnpm build` calistirma; paylasilan `.next` dizini bozulur. Ayrica icerik dosyalarini degistirdikten sonra dev sunucusunu yeniden baslat (katalog modul duzeyinde onbellekleniyor).
- [2026-08-25] Testlerde `path.resolve` ciktisini POSIX ayracli sabit string ile karsilastirma; Windows'ta patlar. `path.join(...)` ile bekleneni uret.
- [2026-08-26] Bir yazar ajani CALISIRKEN onun yazdigi dosyayi duzeltme. Ajan dosyayi yazdiktan sonra denetleyiciyi calistirip cilalamaya devam eder ve senin duzeltmeni SESSIZCE UZERINE YAZAR. Batch 1'de makale 6'daki aritmetik duzeltme boyle kayboldu. Once workflow journal'inda o ajanin `"type":"result"` satirini gor, sonra duzelt.
- [2026-08-26] Seri makalelerinde GPT-2'nin en kucuk surumunu "117 milyon parametre" diye yazma. Radford ve ark. 2019 Tablo 2 117/345/762/1542M der, ama OpenAI'in resmi model karti yayimlanan agirliklari 124/355/774/1558M olarak duzeltir ve yayimlanmis 4. makale 124 milyon kullanir. Model karti serisini kullan, farki tek cumleyle isaretle.
- [2026-08-26] "Artik baglanti (residual connection) sonen gradyani cozer" YAZMA. He ve ark. (CVPR 2016) bunu acikca reddeder: sonen gradyan normalize baslatma + ara normalizasyon katmanlariyla "buyuk olcude cozulmustu"; artik baglantinin cozdugu sey BOZULMA (degradation) yani egitilebilirlik sorunudur.
- [2026-08-26] Yuvarlanmis tablodan oran/fark turetme. Batch 1'de "0,007 / 0,001 = yedi kat" hatasi boyle olustu; tam degerlerle oran 5,92. Oran ve farklar HER ZAMAN tam degerlerden hesaplanip sonra yuvarlanir.
- [2026-08-28] PowerShell verification snippets can treat smart apostrophes as quote delimiters; use ASCII-safe match fragments. Also assign `foreach` output before piping and pass a directory (not `boun/*.md`) to `rg` on Windows.
- [2026-08-25] Uzun uretim workflow'larinda ajanlara ciktiyi DOSYAYA yazdir; yalnizca donus degerine guvenme. Oturum limiti ajanlari oldurdugunde dosyalar diskte kalir ve yeniden calistirmadan once envanterlenip yalnizca eksikler icin hedefli workflow yazilabilir.
- [2026-09-02] Seri doğrulaması bitince `artifacts/<batch>-render/` altındaki ham ekran görüntüsü klasörlerini (`shots`, `shots-final`, `figs`, `figs2`) repoda bırakma; `next build` gitignore'a rağmen dizini geziyor ve şiştiğinde `/_document` PageNotFoundError'ıyla kırılıyor. Yalnızca `.mjs` betiklerini ve gerekiyorsa son kanıt setini bırak.
- [2026-09-02] Diyagram etiketini eğrinin ucuna ya da çubuğun içine/ucuna yapıştırma; `check-series-svg.cjs` binmeyi görmediği için hata yayına kadar gidiyor. Çizim alanını daralt, sağda ayrı bir gösterge/açıklama sütunu aç; yatay çubuk şemasını üç sütun kur (solda ad, ortada çubuk, sağda değer).
- [2026-09-02] Yeni bir seri makalesi yazmadan önce, üzerine bindiği yayımlanmış makalenin bölüm bölüm kapsamını çıkar. 42'nin ilk taslağı 29'daki DPR sayılarını, hibrit aramayı ve iki aşamalı sıralamayı tekrar anlatıyordu; gerçek boşluk 29'un adını anıp mekanizmasını hiç açmadığı BM25'ti.
- [2026-09-02] Depo genelinde bir kapı kırıldığında suçu doğrudan paralel oturumun değişikliklerine atma; `git worktree` ile bileşen bileşen ele. Batch 9'da hem içerik hem `src` tek başına yeşildi, sebep gitignore'lu `artifacts/` dizininin büyüklüğü çıktı.
- [2026-08-25] Diyagramlari dar ekranda kabin genisligine sikistirma; 720 birimlik tuvalde 14 birimlik etiket 375px'te ~5.8px'e duser ve okunmaz. Taban genislik (min-width) + kendi kabinda yatay kaydirma kullan, figcaption'i kabin disinda birak.

- [2026-08-25] Batch launcher'da argumanlari `shift` dongusuyle ayristiriyorsan script dizinini dongu ONCESINDE bir degiskene al: `shift` %0'i da kaydirir ve sonrasindaki `%~dp0` yanlis yolu gosterir.
- [2026-08-25] PowerShell fonksiyonu icinde native komut cagirip exit code donuyorsan cikti akisini `| Out-Host` ile ayir; aksi halde komutun stdout'u fonksiyonun donus degerine karisir.
- [2026-08-25] Portal'daki `nopause` kalibi tum argumanlari siliyor; token bazli ayristir ki `nopause -StrictLint` gibi kullanimlar sessizce yutulmasin. Sessizce yutulan bir switch, testi yanlislikla "gecti" gosterir.

- [2026-06-27] Do not hold explicit install or publish operations behind creative-design brainstorming. Complete independent operational work first, then use the design gate for the generated prompt or application architecture.
- [2026-06-28] Do not report a goal as effectively done while final visual checks, repository checks, or the goal status are still open; name the remaining gates and close them before handing off.
- [2026-06-28] Do not rely on whitespace between flex children for visible or accessible separation. Use CSS `gap` for the visual rhythm and one explicit accessible label for the complete phrase.
- [2026-06-27] ESLint 9 flat config scans `.wolf/hooks/*.js` (OpenWolf's own scripts) and fails on their empty catch blocks; add `".wolf/**"` to the eslint `ignores`.
- [2026-06-27] In the reader, child effects (ReaderShellInner) run before the provider's hydrate effect on mount; gate `setCurrentArticle`/`recordPosition` behind `ready`, or the first write clobbers saved localStorage progress before it is read back.
- [2026-06-27] Node scripts placed in the session scratchpad cannot resolve the project's `node_modules`; run them with `NODE_PATH=<project>/node_modules node script.cjs`.
- [2026-06-27] In Playwright against `next dev`, a single click can race React hydration; use `await expect(async () => { if (notPressed) click(); await expect(pressed).toBeVisible(); }).toPass()` so retries never double-toggle.
- [2026-06-29] Do not override the reading-settings panel's `right-0` anchoring at desktop breakpoints. Its toolbar trigger is near the viewport edge, so rightward expansion clips the panel; retain right alignment and assert its bounding box in E2E.
- [2026-07-16] In PowerShell, read App Router paths containing brackets such as `src/app/read/[slug]/page.tsx` with `Get-Content -LiteralPath`; normal path binding treats brackets as wildcards. Keep complex Unicode word-count regexes out of inline single-quoted commands; use a simpler metric or a script file.
- [2026-08-29] Shell heredoc + Python ile JS dosyasına dinamik `new RegExp(\`...\`)` yazmaya çalışma: ters bölü kaçışları iki ayrı denemede de kayboldu ve `/^>s***.../` gibi bozuk regex üretti. Ya kaçış gerektirmeyen düz string kontrolü kullan (`trimmed.startsWith(">")` + `slice(1).trimStart().startsWith(marker)`), ya da dosyayı Write aracıyla bütün olarak yaz.
- [2026-08-29] Markdown'da numaralı liste maddesini "Makale…" ile başlatma: `check-series-content.cjs` satır başındaki `^\d+\.\s+(makale|bölüm)` kalıbını kaçırılmamış çapraz referans sanıp hata verir. Madde metnini başka bir kelimeyle başlat ("Metni bir kez…").
- [2026-08-29] `python - <<'PY'` heredoc'unda ters bölü içeren regex/metin kullanma: `\.` gibi diziler SyntaxWarning üretir ve `python -c "..."` biçiminde kaçışlar tamamen kaybolur. Çapraz referans taraması gibi işlerde script'i Write aracıyla dosyaya yaz, sonra `python <dosya>` ile çalıştır.
- [2026-08-29] Bash aracında başarısız bir `cd` çalışma dizinini repo köküne geri atar ve sonraki göreli yollar patlar; seri dosyalarına dokunan çok adımlı komutlarda mutlak yol kullan.
- [2026-08-29] Playwright'ı elle başlatılmış **gate env'siz** dev sunucusuna karşı çalıştırma. `reuseExistingServer: true` onu sessizce kullanır, config'in gate env'i hiç uygulanmaz ve 23 test "yeni kırılmış" gibi görünür. Önce gate'siz sunucuyu durdur, sonra config'deki test değerleriyle (`SITE_PASSWORD_SHA256=2e10d696...`, `AUTH_COOKIE_SECRET=e2e-test-signing-secret-...`) yeniden başlat.
- [2026-08-29] Seri makalesinde önceki bir makalede kurulmuş terimi YENİDEN gloss'lama. Batch 3'te 4\. makalenin BPE'si ve 10\. makalenin halüsinasyonu parantez içi karşılıklarıyla tekrar verilmişti; SOZLESME §2 bunu yasaklar. Yazımdan sonra `grep -o "[a-zA-ZçğıöşüÇĞİÖŞÜ'’]* ([a-zA-Z][a-zA-Z ,.-]*)"` ile bütün parantezli gloss'ları çıkarıp terim defteriyle karşılaştır — hem fazladan gloss hem eksik gloss bu taramayla yakalanır.
- [2026-08-29] Yeni bir makale, başlığında geçen bir terimi gövdede hiç tanımlamadan bırakmasın. Batch 3'te 16\. makalenin başlığı "Benchmark'lar" derken gövde yalnızca "değerlendirme kümesi" diyordu; okur başlıktaki terimi hiç karşılamıyordu. Başlık ve etiketlerdeki terimleri gövdede en az bir kez kur.
- [2026-08-29] Seri diyagramında uydurma veri çizme. Bar yükseklikleri okur için ölçüm iddiasıdır; kaynağı olmayan bir karşılaştırma çizmen gerekiyorsa şekli yapısal kur (kutu/liste/akış), sayısal bar kullanma.
- [2026-08-29] `check-series-content.cjs` düzyazı kelime sayısını frontmatter, şekil satırları ve Kaynakça hariç sayar; `wc -w` ile arasında ~%18 fark vardır. Taslağı `wc -w` ile en az 2.600 kelime hedefleyerek yaz, yoksa dört makalede de olduğu gibi eşiğin altında kalırsın.
- [2026-08-29] Seri doğrulamasında tarayıcı panosu görüntülenemiyorsa (piksel ekran görüntüsü alınamıyorsa) "gerçek render doğrulandı" demeyi bırakma; `javascript_tool` ile DOM ölçümü yap: üç temada `body` arka plan/metin rengi, `figure svg` içindeki `text` düğümlerinin `getBoundingClientRect` ile viewBox içinde kalması, hesaplanmış `fill` değerlerinin `var()` çözülüp çözülmediği, `documentElement.scrollWidth > clientWidth` ile yatay taşma ve `figcaption` metinleri. Sınırlamayı raporda açıkça belirt.
- [2026-08-29] `location.reload()` yerine `navigate` kullan: Next dev sunucusunda yeni eklenen seri slug'ları reload/resize sonrası 404 dönebiliyor (bkz. buglog bug-126); temiz gezinme çalışıyor, kalıcı çözüm dev sunucusunu yeniden başlatmak.

- [2026-08-29] SVG'yi değiştirdikten sonra Markdown'daki alt metni güncellemeyi unutma. Batch 4'te 20\. makalenin Şekil 2 alt metni "kalanlar kapalı" derken SVG'de iki hücre "kısmi"ydi. Şekil bittikten **sonra** alt metni SVG'ye bakarak yeniden yaz.
- [2026-08-29] Terim defterinde "Türkçeleştirilmez" işaretli bir terimi gövdede Türkçe sezgisiyle kullanma. Batch 4'te 21\. makalede "perplexity" yerine "şaşkınlık değeri" yazılmıştı; defter perplexity'yi Türkçeleştirmiyor, "şaşkınlık ölçüsü" yalnızca sezgi açıklamasıdır.
- [2026-08-29] Bir makalenin içinde kendi numarasına atıf yapma. Batch 4'te 22\. makalenin gövdesinde "22\. makalenin ana fikri" cümlesi kalmıştı; taslak başka bir numarayla yazılıp taşındığında bu kolayca oluyor. Yayından önce her makalede kendi numarasını ara.
- [2026-08-29] Aynı kavramı bir paragrafta "X'tir", öbüründe "X değildir" diye anlatma. Batch 4'te 21\. makale sistem istemini önce "neden ayrı bir kanal olduğu 24'te" diye tanıtıp iki paragraf sonra "ayrı bir kanal değil, dizinin içindeki bir işaret" diyordu. İleri vaat cümlelerini, o kavramı gövdede açıkladıktan **sonra** tekrar oku.
- [2026-08-29] İngilizcesi Türkçesiyle aynı olan bir terime parantez içi gloss verme ("rank (rank)"). Terim defteri bu durumda tire kullanır (token, logit, perplexity, few-shot gibi); yeni terimi de aynı biçimde kaydet.
- [2026-08-29] Sayısal görünen ama kaynaksız nicelik iddiaları yazma ("bu birleşim dünyada onlarca kurumun elinde"). SOZLESME §2 kaynaksız sayısal iddiayı yasaklar ve "onlarca" da bir sayıdır. Yapısal ifadeye çevir: hangi dört koşulun aynı anda gerektiğini say, sayıyı okura bırak.

- [2026-08-30] Bash tool'unun heredoc'u (`cat > f <<'EOF'`) Türkçe kesme işareti (`'`) içeren uzun metinlerde "unexpected EOF while looking for matching `''`" ile patlıyor — tırnak literal olması gerekirken öyle davranmıyor. Uzun Markdown/SVG blokları `Write` aracıyla yazılmalı; dosya sonuna eklemek gerekiyorsa önce `Write` ile geçici dosya, sonra `cat >> hedef` kullanılmalı.
- [2026-08-30] `TaskStop`, arka planda başlatılan Next dev sürecini öldürmüyor: görev "stopped" görünse de süreç 3100'ü dinlemeye devam ediyor ve sonraki sunucu başlatma sessizce yanlış sunucuyu kullandırıyor. Portu gerçekten boşaltmak için `netstat -ano` ile PID bulunup `Stop-Process -Id <pid> -Force` çalıştırılmalı ve portun kapandığı doğrulanmalıdır.
- [2026-08-30] MIT 6.006 Lecture 8, tam ikili ağacın yüksekliğini `⌈lg n⌉` verir; bu gevşek bir üst sınırdır ve n = 3, 5, 6, 7 gibi değerlerde bir fazla çıkar. Doğru değer `⌊log₂ n⌋`. Ders notundaki formülü kopyalamak yerine hesaplayıp doğrula; makale 13 sıkı değeri kullanır ve kaynağa atfetmez.
- [2026-08-30] SVG'de `marker-end` taşıyan bir çizgiyi hedef düğümün **merkezinde** bitirme: daire sonradan çizilince ok ucu tamamen görünmez oluyor. Çizgiyi yarıçap + birkaç birim önce bitir (makale 13, Şekil 2'de polyline 170,85 → 155,99 olarak kısaltıldı).

- [2026-08-30] Seri SVG'sinde son metin satırının tabanını viewBox alt kenarına 8 birimden yakın koyma. `check-series-svg.cjs` yalnızca `y > viewBox yüksekliği` durumunu yakalar; 2 birim pay bırakılan bir satır denetimden geçer ama gerçek render'da harflerin alt uçları kırpılır ve DOM ölçümü bunu "metin SVG kutusunun dışında" diye raporlar. Yeni şekillerde alt payı ≥ 12 birim tut; şekil bittikten sonra `h - max(text y)` değerini bir kez hesapla.
- [2026-08-30] Tarayıcı panosu görüntülenmiyorken `innerWidth` ve `documentElement.clientWidth` 0 döner; `scrollWidth - clientWidth` o zaman sahte bir yatay taşma üretir (bu oturumda /seri için 233 px). Yatay taşma ölçümünden **önce** `resize_window` ile açık bir viewport boyutu ver (ör. 1280x800, sonra 375x812) ve ölçümün döndürdüğü `vw` değerini de raporla.
- [2026-08-30] Karıştırılabilir kavram ayrımı yaparken bile, önceki bir makalede kurulmuş terimi yeniden gloss'lama. Batch 5'te 24\. makale "22\. makalede **rol** (persona) derken…" yazmıştı; 21\. makalenin emsali parantezsizdir ("18\. makaledeki anahtar-değer **belleğine** benziyor"). Ayrımı vurguyla yap, parantezi yalnızca **yeni** terime ver.
- [2026-08-30] Seri gövdesine `<|token|>` gibi açılı ayraçlı literal yazma. `check-series-content.cjs`'in ham HTML kalıbı `<[a-z]` ile başladığı için `<|` ona takılmaz, ama Markdown render'ında güvenli değildir. Literal sözdizimini SVG'ye `&lt;` / `&gt;` kaçışıyla koy; gövdede token adlarını düz yaz (begin_of_text, eot_id).
- [2026-08-30] Uzun Türkçe/Markdown blokları `python - <<'PY'` heredoc'una gömme. Bu oturumda ~90 satırlık bir blok bash'i "unexpected EOF while looking for matching `''" ile patlattı ve dosya hiç yazılmadı. Script'i Write aracıyla scratchpad'e yaz, sonra `python <dosya>` ile çalıştır (kısa bloklarda heredoc sorunsuz).

- [2026-08-30] SVG `<text>` icine ham `<` ya da `>` yazma ve kacinmak icin karakteri silme. SVG XML'dir; `&lt;` / `&gt;` kullan. `tools/series/check-series-svg.cjs` gecersiz XML'i yakalamaz — her batch'te SVG'leri ayrica `python -c "import xml.etree.ElementTree as ET; ET.parse(f)"` ile ayristir.

- [2026-08-30] `pnpm build` ile `pnpm dev` arasinda `.next` dizinini SILMEDEN gecis yapma. 2026-08-25 kuralinin eksik yani: dev'i durdurmak yetmiyor, dizin de temizlenmeli. Dogru sira: dev durdur -> `rm -rf .next` -> `pnpm build` -> `rm -rf .next` -> dev baslat. Aksi halde sayfa 500 verir (prerender-manifest.json eksik ya da yarim JSON).
- [2026-08-30] Seri makalesinin GOVDESINI entegrasyondan sonra degistirdiginde `sync-series-hashes.cjs --write` calistirmayi unutma; ayrica dev sunucusu catalog.json'u modul duzeyinde onbellekledigi icin disk tutarli olsa bile sayfa "Katalog ile frontmatter uyusmuyor" diye 500 verir. Disk tutarliligini `sync-series-hashes.cjs` (yazmadan) ile dogrula; hata suruyorsa sorun onbellektir, dev sunucusunu yeniden baslat. SVG degisiklikleri hash'e girmez, ama sekil ALT METNI degisiklikleri girer.
- [2026-08-30] Sekil alt metnini sekli cizmeden once yazip birakma. Batch 4, 5 ve 6'da tekrar eden hata: alt metin SVG'de olmayan ogeleri anlatiyor (ok, toplam sure cubugu, sekiz agirlik). Alt metni SVG bittikten SONRA sekle bakarak yaz ya da inceleme turunda tek tek karsilastir.
- [2026-08-30] Seri makalesinin ilk taslagi neredeyse her zaman 2.000 kelime esiginin ALTINDA cikiyor (Batch 4, 5 ve 6'da dorder makalede de). Esik dolgu cumleyle degil, eksik kalan mekanizma/olcum/turetmeyle kapatilir; genelde en cok isteneni "kendi turettigimiz sayi" paragrafi oluyor.
- [2026-08-30] Yeni bir teknik terimi kalin yazip gloss'suz birakma. Batch 6'da alti terim (spekulatif uretim, taslak model, kisitli uretim, ayristirici, sema, getirme) ilk gecislerinde parantez ici Ingilizcesi olmadan kaldi ve inceleme turunda yakalandi. SOZLESME §2 geregi ilk gecis her zaman "Turkce (English)" bicimindedir; sonraki gecisler parantezsiz.
- [2026-08-30] Kaynaktaki bir sayiyi metne tasirken "kac tane" ile "kac tanesi kosulu saglıyor" sayilarini karistirma. Batch 6'da 30. makalede dilbilgisinin kabul ettigi 16 dizi ile 1 ile biten 8 dizi karistirildi ve sekil de yanlis etiketlendi.

- [2026-08-30] Somut ornek kurarken KULLANILMAYAN sayi birakma. Batch 7'de 32. makalenin elle yurutulen orneginde "4 kutu" yaziliyor ama hesaba girmiyordu — ustelik 31. makale tam da hesaba girmeyen sayilarin modelleri yanilttigini anlatiyor. Ornekteki her sayi ya kullanilmali ya da kasitli distraktor oldugu acikca soylenmeli.
- [2026-08-30] Kaynaktaki bir kontrol kosulunun sonucunu tersine cevirme. Batch 7'de Li ve ark.'nin "hint" kosulu ilk taslakta "kazanc ortaya cikmiyor" diye yazildi; calisma ise hint'in tabandan IYI ama CoT'un gerisinde oldugunu soyluyor. Kontrol kosullarinda "hicbir etki yok" ile "daha az etki var" ayrimini kaynaktan birebir dogrula.
- [2026-08-30] Olasilik ve oran birimlerini govde metninde sozcukle yazarken hesabi tekrar yap. Batch 7'de 0,9^100 icin "yuzde binde birden kucuk" yazildi; dogrusu yaklasik yuz binde uc. Ayrica "yuz katlik butce artisi" denen sey aslinda on katliktir (100 → 1000).

- [2026-08-30] Python'da tuple listesi uzerinde `r is not t` ile "kendisi haric" filtreleme yapma.
  CPython ayni literal listedeki esit tuple'lari internleyebiliyor; bu oturumda aralik cizelgeleme
  karsi orneginde uc ozdes `(1, 4)` araligi tek nesneye indi, cakisma sayilari yanlis cikti ve
  gecersiz bir karsi ornek uretildi. Indis uzerinden calis (`for j in range(len(iv)) if j != i`).
- [2026-08-30] Hash dogrularken `.md` dosyasini `open(path, encoding="utf-8")` ile okuma. Python'un
  evrensel satir sonu cevirisi CRLF'i LF'e cevirir ve CRLF dosyalarda sahte hash uyusmazligi
  uretir (bu oturumda 3 makale icin uretti, tool "Sorun yok" derken). `newline=""` ver.
- [2026-08-30] Diyagramda bir oku ya da etiketi baska ogelerin ustunden gecirme; hicbir denetleyici
  bunu yakalamaz. Bu oturumda iki ornek gecti ve yalnizca sekle bakinca goruldu: makale 19'un
  1. seklinde ok, dizi hucrelerinin tam ortasindan geciyordu (hucre degerleri okunmuyordu) ve
  makale 20'nin 2. seklinde bir dipnot "alt teget" etiketiyle ust uste biniyordu. Her sekli
  `figs-b<N>.mjs` ile light + dark kirp ve GOZLE bak — bu adim atlanamaz.
- [2026-08-30] Uzun Turkce metni `cat >> dosya << 'EOF'` heredoc'una gomme (bu oturumda yine
  patladi: "unexpected EOF while looking for matching `''"). Blogu `Write` ile scratchpad'e yaz,
  sonra `cat <scratchpad> >> <hedef>` ile ekle. Bu kural artik yalnizca python heredoc'u icin
  degil, **bash heredoc'unun tamami** icin gecerlidir.

- [2026-09-01] Makale basligina, govdede hic tanimlanmayan bir terim koyma. Batch 8'de 36'nin
  basligi "Oz-Tutarlilik" derken govde o terimi bir kez bile kullanmiyordu (SOZLESME §2 ihlali:
  terim ilk gectigi makalede Turkce + parantez ici Ingilizcesiyle verilir). Basligi
  Turkcelestirirken terimin govdede ilk gecisde gloss'landigini da dogrula ve terim defterine ekle.
- [2026-09-01] Windows'ta dev sunucusunu `pkill -f "next dev"` ile durdurmaya calisma; sure
  ayakta kalir ve port dinlemeye devam eder. `netstat -ano | grep ":<port>"` ile PID bul, sonra
  `taskkill //PID <pid> //T //F` kullan.
- [2026-09-01] Icerik hash'lerini Python ile dogrulama; Python metin modunda CRLF'i LF'e cevirir
  ve depodaki CRLF satir sonlu eski makalelerde sahte uyusmazlik uretir (Batch 8'de 20, 23, 24,
  25, 26 icin oldu). Yetkili denetim `node tools/series/sync-series-hashes.cjs`.
- [2026-09-01] DBLP API'sine art arda sorgu atma; birkac sorgudan sonra 429 ve ardindan baglanti
  kapanmasi geliyor. Sorgular arasinda 8-10 saniye bekle, sonucu dosyaya yaz ve isi arka planda
  calistir.
- [2026-09-01] Sekli yeniden tasarlarsan govdedeki gondermeyi ve alt metni ayni anda guncelle.
  Batch 8'de "Sekil 3'teki iki kolun kalinlik farki" cumlesi, akis semasi cubuk grafige donusunce
  yanlis kaldi; alt metinler de once yazilip sonra cizilen sekle gore duzeltilmek zorunda kaldi.
  Dogru sira: sekli ciz, sonra alt metni ve govde gondermesini sekle bakarak yaz.

- [2026-09-01] `python -c "..."` komutunu CIFT tirnakla sarip icine ters tirnak (backtick) koyma.
  Bash cift tirnak icinde komut ikamesi yapar; bu oturumda memory.md'ye eklenecek metindeki
  `docs/seri/HANDOFF.md` gibi ters tirnakli yollar bash tarafindan CALISTIRILDI ve iki markdown
  dosyasi kabuk betigi gibi satir satir yorumlandi (3.220 satirlik "command not found" ciktisi,
  120 sn timeout). Zarar olmadi ama kural net: uzun metni `Write` ile scratchpad'e yaz, sonra
  python betigini de dosyaya yazip `python <betik>` ile calistir. Bu, mevcut heredoc kuralinin
  cift tirnakli `-c` bicimine uzantisidir.

- [2026-09-02] Next'te oturum çözen bir sayfada dinamik API'yi (ör. `cookies()`) koşullu çağırma. `getSessionUser()` gate env yokken erken dönüyordu; gate env'i olmayan bir build'de `cookies()` hiç çalışmadı ve `/`, `/seri`, `/boun`, `/read` statik HTML olarak üretilip owner kimliğini herkese servis edecek hâle geldi. Dinamik API'yi koşulsuz en başta çağır, ayrıca `export const dynamic = "force-dynamic"` yaz ve `.next/prerender-manifest.json`'ın yalnızca `/_not-found` içerdiğini doğrula. Route listesindeki `●` işareti tek başına prerender kanıtı değildir — manifest'e bak.
- [2026-09-02] Aynı proje dizinine karşı ikinci bir `next dev` sunucusu başlatma. `.next` paylaşıldığı için bozuluyor ve her rota `ENOENT: .next/server/pages/_document.js` ile 500 veriyor. Bilinen "build-while-dev" tuzağının aynısı; farklı port yetmiyor.
- [2026-09-02] Bir fonksiyonun parametre listesine başa yeni bir zorunlu parametre eklerken çağrı yerlerini typecheck'e bırakma. `emptyReaderData(deviceId)` ve `migrateLegacyProgress(raw, deviceId, now)` çağrıları `workspaceId` eklenince tip hatası vermeden sessizce kaydı (hepsi string). Aynı tipten parametre ekliyorsan çağrı yerlerini elle gez.
- [2026-09-02] Tarayıcı panosunda ölçüm yaparken `resize_window` ile açık viewport vermeden yatay taşma okuma. Pano gizliyken `clientWidth` 0 döner ve `scrollWidth - clientWidth` sahte taşma üretir (bu oturumda seri makalesinde 208 px); açık viewport verilince 0 çıktı.
- [2026-09-02] Bir `"use server"` dosyasi YALNIZCA async fonksiyon export edebilir. `export const initialState = {...}` gibi bir deger export etmek `next build`'den sorunsuz gecer ama production'da MODUL YUKLENIRKEN patlar; modul hic yuklenmedigi icin icindeki try/catch de calismaz. Belirti: rota 500 veriyor, platform loglarinda hic dis istek yok, sure ~70ms. Degerleri ve tipleri direktifsiz ayri bir module tasi. `src/app/use-server-exports.test.ts` bunu statik olarak korur.
- [2026-09-02] Vercel log panelindeki "Fluid: 256 MB" KULLANILAN bellektir, limit degil. Limit Hobby planinda 2 GB (Settings -> Functions). Bu ikisini karistirip OOM teorisi kurma; once gercek hata metnini logdan al.
- [2026-09-02] BOUN render betiklerini `127.0.0.1` taban adresiyle çalıştırma. Giriş sonrası uygulama `localhost`'a yönlendiriyor, çerez ana bilgisayarı uyuşmadığı için oturum düşüyor ve sayfa sessizce `/login`'e dönüyor — hata mesajı vermez, yalnızca 200 dönen bir login sayfası görürsün.
- [2026-09-02] Playwright'ta Next **dev** sunucusuna karşı `waitForLoadState('networkidle')` kullanma; HMR websocket'i açık kaldığı için hiç yerleşmez ve 90 sn timeout'a düşer. `waitForNavigation()` kullan.
- [2026-09-02] Git Bash'ten `cmd /c mklink /J` çalıştırma; yol dönüşümü yüzünden cmd etkileşimli açılır ve junction kurulmaz. PowerShell `New-Item -ItemType Junction` kullan. Temizlikte de önce junction'ı kaldır, sonra kopyayı sil — ters sırada `rm -rf` junction'ı takip edip gerçek `node_modules`'ü siler.
- [2026-09-02] İç içe nesne içeren bir JS çağrısına (`newContext({ viewport: { ... } })`) regex ile alan eklerken ilk `}` karakterinde duran desen kullanma; seçenek iç nesnenin içine düşer ve sessizce etkisiz kalır. Ekledikten sonra sonucu mutlaka `grep` ile doğrula.
- [2026-09-02] Seri makalesine ikinci diyagramı ekleyip metinde 'Şekil 2' referansını unutma; `check-series-content.cjs` bunu 'metinde referanslanmamış' diye keser. Diyagramı ekledikten hemen sonra referans cümlesini yaz.
- [2026-09-02] SVG'leri yalnızca denetleyiciyle geçirip batch'i kapatma. Denetleyici yazım hatasını, üst üste binen etiketi ve oklarla çakışan metni yakalamaz; bu run'da iki kusur (bir yazım hatası, bir etiket–ok çakışması) yalnızca light + dark ekran görüntülerini tek tek inceleyerek bulundu.

### 2026-09-02
- `.claude/launch.json` zaten repoda **izlenen** bir dosyaydı; üzerine yazıp sonra sildim. Yeni bir dosya oluşturmadan önce `git ls-files <path>` ile izlenip izlenmediğine bak.
- Reader'da konum geri yükleme hatasını tahminle kovalamaya çalıştım (üç tur yanlış hipotez). Doğru yol: `window.scrollTo` ve `Element.prototype.scrollIntoView`'i geçici olarak sarmalayıp çağıran yığınıyla loglayan bir Playwright probe'u yazmaktı — 206px'lik gizemli kaydırmanın kaynağı (sidebar) tek çalıştırmada ortaya çıktı.
- Görsel doğrulamayı "makul görünüyor" ile geçme: 375px'te bölüm göstergesinin 4px'e düştüğü ve panelin 768px'te 41px taştığı ancak `getBoundingClientRect` ölçümüyle görüldü.

- [2026-09-03] Bir ablasyon tablosundaki satırı okurken tablonun çerçevesini de oku. Wang ve ark. (EMNLP 2024) Tablo 1'de "+ Hybrid 0,429 / 1,45 sn" satırı yalnız-melez getirme değil, öteki modüller en iyi ayardayken HyDE'siz tam hattır; ilk taslak bunu "yalnızca melez arama" diye yazmıştı. Aynı run'da MuSiQue DiRe satırındaki 93,0 cevap değil destekleyici olgu sütunuydu ve ReAct'in iki birleşim satırı (35,1/62,0 ↔ 34,2/64,6) yer değiştirmişti. Sayıyı yazmadan önce sütun başlığını ve satırın koşulunu satırla birlikte yeniden oku.
- [2026-09-03] SVG'yi `check-series-svg.cjs`'den geçirip XML ayrıştırmadan bırakma: `font(-size` gibi tek karakterlik yazım hatası denetleyiciden geçiyor, `rehype-inline-svg` sayfada patlıyor. Her yeni SVG için `python -c "import xml.etree.ElementTree as ET; ET.parse(f)"` çalıştır (2026-08-30 kuralının teyidi).
- [2026-09-03] SVG gösterge sütununu x=560'tan başlatıp 20 karakterden uzun etiket koyma; denetleyicinin taşma tahmini (karakter × 7,15) 720'yi aşar. Etiket uzunsa değer sütununu çubukların hemen sağına (x≈424) çek ve göstergeyi x≈500'e al (44-Şekil 1 böyle düzeltildi).
- [2026-09-03] Bash aracında `cd <göreli>` ile başlayan komutlar bir önceki çağrının cwd'sinde kalır (cwd çağrılar arasında korunur); `cd artifacts/...` bir kez başarılı olunca sonraki `cd artifacts/...` "No such file" der ve fonksiyon tanımı `&&` zinciriyle atlanır. Çok adımlı işlerde her zaman mutlak yol kullan (2026-08-29 kuralının yeni yüzü).
- [2026-09-03] HAL/IEEE'den PDF almak için sırayla mirror denemeye zaman harcama (inria.hal.science, hal.science, lear.inrialpes.fr, irisa.fr — hepsi bot engeli/404). Aynı yazarların hakemli bir devam çalışması varsa (Johnson ve ark. 2021, PQ için) mekanizmayı oradan kur ve köken atfını Crossref'le doğrulanmış künyeyle ver; HANDOFF'a "metni alınamadı" notu düş.

- [2026-09-03] Depoda `next dev` başlatmadan ya da `.next`'i silmeden ÖNCE `netstat -ano | grep LISTENING | grep ':3[0-9][0-9][0-9]'` ve `Get-CimInstance Win32_Process -Filter "name='node.exe'"` ile paralel oturumu kontrol et — run başında değil, o an. Batch 10'da run başında port yoktu; 13:48'de başka bir Claude oturumu 3000'de `pnpm dev` açtı ve benim iki `rm -rf .next`'im onun sunucusunu 500'e düşürdü, onun sunucusu da benimkinin `.next`'ini bozdu (vendor-chunks/manifest ENOENT, `/seri/[slug]` 404). Paralel sunucu varsa doğrudan HANDOFF'un izole kopya yoluna geç (tar kopya + junction + kapısız dev, 3210).
- [2026-09-03] `next dev` çalışırken 47 rotayı arka arkaya vuran bir sweep'i tarayıcı gezintileriyle eşzamanlı çalıştırma; aynı sunucuda önce ısıtma (sıralı curl), sonra tarayıcı ölçümü. Tema değişimi için sayfayı yeniden yüklemek yerine `documentElement.classList` üzerinde `dark`/`sepia` sınıfını değiştirip ölç — CSS değişkenleri sınıfa bağlı, sonuç aynı, `[Error: aborted]` yarışları kalkıyor.
- [2026-09-03] Satır bantlarını çok sütunlu düzende `box-decoration-break` vermeden bırakma: ilk sütun parçası sütun sonuna kadar uzar, ikinci sütunda bant satırdan 3-10 px kayar. Bant kuralına `-webkit-box-decoration-break: clone; box-decoration-break: clone;` ekle ve parçalar arası fazı ölç.
- [2026-09-03] İki yana yaslı metni hecelemesiz mobilde "tamam" sayma: 375 px'te belirgin nehirler oluşuyor (ekran görüntüsüyle doğrulandı). Yaslama politikası değişince heceleme varsayılanını da birlikte değiştir ve eski kayıtları taşı.
- [2026-09-03] Header içindeki bir panelin z-index'ini yükselterek header dışı bir öğenin üstüne çıkarmaya çalışma; header'ın stacking context'i (z-40) tavandır. Dıştaki öğeyi düşür (resume-notice z-50 → z-30).
- [2026-09-03] Paralel oturum varken dev sunucusunu açıp `.next`'in silinmeyeceğini varsayma; 13:50'de diğer oturum `.next`'i sildi ve sayfa 500 verdi (`routes-manifest.json` yok). Önce `ListAgents` + `SendMessage` ile koordine et.

- [2026-09-04] arXiv kimliğini tahmin edip indirme. BFCL için tahmin edilen `2506.14224` başka bir çalışmaya (Theory of Mind) aitti; metin PMLR aynasından alındı. Kimlik önce arama/DBLP ile doğrulanmalı, indirilen metnin ilk satırı başlıkla karşılaştırılmalı.
- [2026-09-04] SVG gösterge notunu 13 birimde x=20'den ~97 karakterin üstünde yazma; on bir şeklin altısında alt not ilk çizimde taştı. Notu iki satıra böl ya da kısalt; iki panelli şekilde sağ panelin değer sütunu x≈650'de bitmeli.
- [2026-09-04] Uzun satır etiketi (26+ karakter) ile çubuğu aynı satıra x=180'den başlatma: 50-Şekil 2'de "Claude Opus · kendi cevabı" çubuğa bindi, denetleyici görmedi; etiket uzunluğunu (karakter × 7,15) çubuk başlangıcıyla karşılaştır. Ok üzerine yazılan etiketin bitişini hedef kutunun başlangıcıyla karşılaştır (49-Şekil 1'de "tools/list → ad, açıklama, şema" sunucu kutusuna bindi).
- [2026-09-04] Bash tool heredoc ile JSON'a Windows yolu yazma: `\\` çiftleri tek `\`'a indi ve `.claude/launch.json` geçersiz oldu; JSON dosyalarını Write ile yaz.

- [2026-09-05] OpenReview kimligini TAHMIN ETME; DBLP `ee` alanindan ya da PDF ust bilgisinden al (Kapoor ve ark. icin tahmin yanlis cikti).
- [2026-09-05] Bash aracinda komut icinde `cd` ile dizin degistirme; kalici oluyor ve sonraki cagrilarin goreli yollarini kiriyor. Mutlak yol ya da `cd /d/dev/anil-lib;` oneki kullan.
- [2026-09-05] Seri govde metninde SOZLESME bolumune gonderme yapma ("4. bolumdeki kural"): okur icin anlamsiz; kurali duz yaziya cevir.
- [2026-09-05] Govdede "Sekil N'de" yazip gorsel satirini eklememe (52) ya da gorseli ekleyip metinde "Sekil N" dememe (54): check-series-content bunu yakalar ama yazim sirasinda goz onunde tut.
- [2026-09-05] SVG'de `fill="var(--x"` gibi kapanmamis parantez: ET.parse ve denetleyici gecer, tarayicida dolgu gecersiz olur; grep kapisini calistir.
- [2026-09-05] Bash aracina uzun/tirnakli Python heredoc'u verme; betigi Write ile dosyaya yazip calistir.

- [2026-09-05] PMLR dizin sayfasından bildiri kimliği alırken "başlığa en yakın önceki href" sezgisini kullanma ve kimliği tahmin etme (pan25c yanlıştı, sezgi pan25f verdi, doğrusu pan25g). `<p class="title">` bloğunu regex ile ayrıştırıp başlıktan sonraki ilk `abs` bağlantısını al; DBLP `ee` varsa onu esas al.
- [2026-09-05] Bir çalışmanın özetindeki sayıyı tablo sayısıyla karşılaştırmadan yazma: AgentDojo özeti "< %66" derken Tablo 3'te Claude 3.5 Sonnet 78,22. Özet çoğu zaman ilk sürümden kalır; tabloyu esas al.
- [2026-09-05] SVG'de `text-anchor="middle"` metnin genişliğini denetleyici x ± (karakter × 7,15)/2 tahmin eder: 210 birimlik kutuya ortalanmış 38 karakterlik alt satır sığmaz, gösterge etiketi x=558'den 24 karakterle 720'yi aşar. Kutu içi alt satırları ≤ 28 karakter tut, göstergeyi soldan başlat.
- [2026-09-05] SVG metnini kısalttıktan sonra Markdown alt metnini yeniden eşle (58 Şekil 1'de "açıklama en üste girer" alt metinde kalmıştı); Batch 4/5/6 kuralının yeni yüzü.
- [2026-09-05] Taslakta "63'te göreceğimiz" gibi numaralı ileri gönderme refleksle kaçıyor; yayın öncesi her makalede ≥ N+1 sayılarını Python ile tara ve konu adıyla ("güvenlik fazında") yaz. SOZLESME §5 numaralı vaadi bağlayıcı sayar.
- [2026-09-05] Tarayıcı panosunda `browser_batch` içindeki `zoom` da zaman aşımına düşebiliyor (Batch 12'de çalışmıştı). Şekil kaplayıcısını kuran JS'i ve görüntüyü ayrı çağrılarda yap; `screenshot` düşerse standalone `zoom` tam ekran görüntüyü döndürüyor.

- [2026-09-05] Tarayıcı panosunun `screenshot`'ına şekil doğrulaması için güvenme: Batch 15'te toplu `browser_batch` içinde "Image omitted", tek çağrıda 5 sn zaman aşımı ya da 1500×600 emülasyonun 800×323'lük kırpık köşesi döndü; Batch 14'ün "iki kez çağır" tarifi yetmedi. Şekil görüntüsünü `artifacts/b15-research/shots-b15.cjs` gibi bir Playwright betiğiyle PNG'ye yaz ve Read ile incele; DOM ölçümü panoda kalabilir.
- [2026-09-05] Playwright'ı `require('playwright')` ile çağırma; bu repoda yalnızca `@playwright/test` yüklü (`require('@playwright/test').chromium`). Dev sunucusuna karşı `waitUntil: 'networkidle'` yine 30 sn timeout verdi (reader-sync 503 döngüsü); `'load'` + `waitForSelector('main figure svg')` kullan.
- [2026-09-05] Düzeltme betiği + kopyaya `cp` + yeniden çekimi tek `&&` zincirine koyma: betik bir assert'te kırılınca `cp` atlandı, `;` ile bağlı çekim eski şekilleri gösterdi ve bir tur boşa gitti. Kopyaya taşımayı ayrı komutta yap ve `diff -rq` ile doğrula.
- [2026-09-05] SVG'de çok sütunlu serbest metin satırlarını sütun genişliğine karşı ölçmeden bırakma: `check-series-svg.cjs` yalnızca 720'ye karşı ölçer; 180 birimlik sütunda 13 birimlik satır ≤ 25 karakter (gerçek ≈ 6,8 birim/karakter), iki panelli şekilde sol panelin metni ayırıcı x'ini geçmez, 118 birimlik kutuya 20 karakterlik kalın başlık sığmaz, sağa dayalı komşu başlıklar arasında ≥ 15 birim bırak, köşegen/çizgi etiketi panel ayırıcısını kesmesin. Batch 15'te beş şekil yalnızca görüntüde yakalandı.
- [2026-09-05] Bash heredoc ile `.claude/launch.json` yazmayı tekrar denedim ve `\\` yine tek `\`'a inip JSON bozuldu (2026-09-04 kuralı). Python `json.dumps` ile yaz.
- [2026-09-05] Karar #145'i yalnızca şekil alt notuyla karşılanmış sayma: 65'te "kendi hesabımız" ibaresi gövdede yoktu, alt metinde vardı; `+1` fazında gövdeye eklendi ve hash yeniden senkronlandı. Kendi hesabı gövde cümlesine yazılır.

- [2026-09-06] Çok sütunlu bir SVG tablosunu yalnızca `check-series-svg.cjs` ile geçirme; o denetleyici sütuna binmeyi ve alt pay azlığını görmüyor. Her şekil dosyasından sonra `python artifacts/b16-research/svgcheck-b16.py <klasör>` çalıştır ve "sütuna biniyor" / "alt pay az" uyarılarını yazım aşamasında kapat.
- [2026-09-06] Şekil metnini kısaltırken markdown'daki alt metni güncellemeyi unutma: Batch 16'da 69-Şekil 3'ün etiketi "kimyasal, biyolojik, radyolojik ve nükleer" → "kimyasal ve biyolojik" yapılınca alt metin de aynı cümleyle güncellendi (alt metin gövde hash'ine girer, `sync-series-hashes --write` gerekir).
- [2026-09-06] Bir başlıktaki İngilizce sözcüğü Türkçeleştirirken önce **yayımlanmış gövdelerin** hangi karşılığı kullandığına bak: 70'in "frontier"ı için 40, 61 ve 62 zaten "sınır model" diyordu, dolayısıyla başlık da o oldu. Terim defterinde karşılığı olmayan sözcük için gövdelerde grep yapmadan yeni karşılık icat etme.
- [2026-09-06] Entegrasyondan sonra gövdeye dokunursan (Batch 16'da 70'in kaynak cümlesi düzeltildi) `sync-series-hashes.cjs --write` yeniden çalıştır; aksi hâlde katalog ile frontmatter hash'i ayrışır ve sayfa 500 verir.

- [2026-09-06] Bash heredoc içindeki Python kaynağında bile `\\` çiftleri tek `\`'a iner ve `\b` backspace olur (launch.json üçüncü kez bozuldu). Windows yolu içeren dosyaları Write aracıyla yaz; uzun Python betiklerini scratchpad'e Write ile koyup `python dosya.py` çalıştır (heredoc "unexpected EOF" ile de kırıldı).
- [2026-09-06] SVG ölçer (`svgcheck-b17.py`) metni yalnızca **bir sonraki sütuna** ve 700'e karşı ölçer: aynı satırdaki iki etiketin biri kayıtlı sütun değilse binmeyi görmez ("dolaylı nesne" ↔ "özne S1") ve kendi `rect`'inden taşan metni görmez. Kutu içi metinleri kutunun `x + width`'ine karşı elle kontrol et; PNG turu atlanmaz.
- [2026-09-06] Bash aracında grep desenine ters tırnak (`) koyma; komut yerine koyma açar ve "unexpected EOF while looking for matching" ile bütün komut düşer.

- [2026-09-06] Tarayıcı panosu (Claude Browser preview) **gizliyken sekmede `requestAnimationFrame` çalışmıyor**: rAF'a bağlı her şey donuyor — `updatePageState` (pager "Sayfa 1 / 1"de kalır), reflow settle ve `scrollTo({behavior:'smooth'})` animasyonları (`scrollLeft` ataması hiç uygulanmaz). Panoda ölçülen "bozuk" davranışı koda yazmadan önce Playwright'ta tekrarla; panoda yalnızca statik yerleşim (yükseklik, taşma, genişlik, computed style) güvenilir. Bu oturumda üç ölçüm boşuna yorumlandı.
- [2026-09-06] Sayfalı okuyucuda ardışık sayfa komutları smooth animasyonu yeniden hedefleyince sütun tam hizaya oturmayabiliyor (ölçülen sapma 7 px). Sınırda `turnPage` "yapacak bir şey yok" deyip dönerse sapma kalıcı oluyor; kapağa dayanan hareket mevcut sayfayı yeniden oturtmalı. E2E'de `scrollLeft`'i `toBe(0)` ile anında değil `expect.poll` ile ölç.
- [2026-09-06] `bash` heredoc ile yazılan Playwright betiğinde Windows yolu `"C:\\Users\\..."` tek ters bölüye iniyor ve dosya derlenmiyor; scratchpad yollarını `Write` ile yaz ve ileri bölü kullan (aynı ders daha önce Python betikleri için de çıkmıştı).
- [2026-09-06] `/seri/<slug>` sayfasını `main h1` / `.prose-reader h1` bekleyerek doğrulamaya çalışma: **seri makaleleri gövdede h1 içermez**, başlık frontmatter'da durur ve gövde `h2` ile başlar. Aynı gün bu yüzden "/seri render etmiyor" diye yanlış teşhis kondu (sayfa aslında sorunsuz açılıyordu; `innerText`'in ilk satırları da kenar çubuğunu gösterdiği için yanılttı). Seri sayfalarında `.prose-reader p` ya da `.prose-reader h2` bekle.


- [2026-09-06] Satır bandı gibi "yalnızca metnin kapladığı alan" isteyen bir efekti blok arka planıyla (gradient) çözmeye çalışma: blok arka planı satırın nerede bittiğini bilemez, `box-decoration-break` sadece fragman kutusunu değiştirir, sütun sonundaki boş payı da boyar. Doğru araç metin geometrisi (Range + Custom Highlight API).
- [2026-09-06] Satır sayarken `Range.getClientRects()` çıktısını sıraya güvenerek gruplama; öğe kutuları metin kutularından önce gelir ve sıra geri sarar. Ayrıca sıfır genişlikli rect'ler (Range satır sınırına değdiğinde) satır sanılmamalı.


- [2026-09-06] Sayfalı okuyucuda son sayfanın kaydırma konumunu sayfa ızgarasından hesaplama: `maxScrollLeft = (pageCount - 1) * pageStep` kabın gerçek `scrollWidth - clientWidth` sınırını aşıyordu (7897 vs 7404). Tarayıcı komutu sessizce kırpıyor, geri okunan sayfa indeksi bir eksik çıkıyor ve okuyucu son sayfaya hiç "oturmuyordu" (sayaç 8/9'da kalıyordu). Metrikler kabın gerçek sınırını kullanmalı; son sayfa kısa olduğunda indeks `scrollLeft >= maxScrollLeft - 1` ile verilmelidir.
- [2026-09-06] Tabloyu kaba sığdırmak için `overflow-wrap: anywhere` kullanma: sayıları ve kısaltmaları ortadan böler. Dolgu, başlık sarması ve yazı boyutu tükendiyse yatay kaydırma dürüst çözümdür.

- [2026-09-11] Turkce icerikli Python/Markdown bloklarini Bash heredoc'u (`<<'EOF'`) ile yazma: `s`, `c`, `I`
  gibi karakterler mojibake oluyor ve `assert s.count(old) == 1` sessizce patliyor. Turkce iceren her betigi
  `Write` araciyla dosyaya yaz; yalnizca kisa tek satirlik duzenlemelerde `python -c "..."` guvenli.
- [2026-09-11] SVG'yi yalnizca denetleyicilerle onaylama. Batch 11'de repo denetleyicisi ve `ortusme.py`
  temiz dedi; render'da makale 34'un ikinci seklinde "1024 isaretci" notu **yanlis kutuya** bitisikti ve
  "inode" basligi ilk satira yapisikti. Her diyagram light + dark tek tek goz ile incelenmeli.
- [2026-09-11] `netstat -ano | grep ":<port>"` ciktisindan PID okurken TIME_WAIT satirlarina aldanma; onlarin
  PID'i 0'dir. LISTENING satirini filtrele: `grep ":<port> .*LISTENING"`.
- [2026-09-12] Heredoc'un yalnizca Turkce karakterleri bozdugunu varsayma: **ters bolulari da
  bozuyor.** `'<<PY'` icinde yazilan `\\articles`, dosyaya `\a` (BEL) olarak dustu ve yol bozuldu.
  Ters bolu ya da Turkce iceren betikleri **Write araciyla** yaz; Windows yollarinda ileri bolu kullan.
- [2026-09-12] Render betiginin iddiasi basarisiz olunca **once iddiayi dogrula, icerigi degil.**
  "makale bagi 42, beklenen 41" bir icerik hatasi degil, benim yanlis saymamdi ("Seriye basla" CTA'si).
  Sayfayi inceleyip 42. bagin ne oldugunu kanitladiktan sonra betik duzeltildi.
- [2026-09-12] SVG'ye **gorunmeyen isaretleme** birakma. Eksen isaret cizgileri r=5 dairelerin disina
  yalnizca 3 birim tasiyordu ve iki temada da render'da yoktu; iki denetleyici de temiz dedi.
  Daireler/kutular bir anlami zaten tasiyorsa cizgiyi ekleme, ekliyorsan PNG'de gorundugunu dogrula.
- [2026-09-12] Alt simge karakterlerini monospace icinde karisik kullanma: JetBrains Mono `₁` ve `₂`
  (U+2081/2082) kapsiyor ama `ₙ` (U+2099) kapsamiyor ve tek `<code>` icinde iki fonta dusuluyor.
  Kod baglaminda ASCII yaz (`B1`, `B2`, `Bn`).
- [2026-09-12] Erisilemeyen kaynak adresleri (zaman kaybettirdi): `escholarship.org` icerik PDF'leri
  **sifir bayt**, `laplab.ucsd.edu` sertifikasi **suresi dolmus**, `pubmed.ncbi.nlm.nih.gov` WebFetch'e
  **cerez duvari**, `sciencedirect.com` **403**.

- [2026-09-13] **Render/olcum betiklerini `/tmp` altina yazma.** `@playwright/test` en yakin
  `node_modules`'ten cozulur; depo disindaki bir `.mjs` `ERR_MODULE_NOT_FOUND` verir. Betikler
  `artifacts/<run>/` altina yazilir.
- [2026-09-13] **Okuyucu sayfali bir kap kullaniyor; diyagram goruntusu icin `clip` kullanma.**
  `scrollIntoView` + `page.screenshot({clip})` govde metnini yakaladi. Dogrusu
  `elementHandle.screenshot()`; Playwright elemani kendisi kaydirir.
- [2026-09-13] **Teyit ajani da baski karistirabilir.** Silberschatz alt bolum adlari icin hem
  tarayici hem teyitci ajan "yanlis" dedi; yayincinin **onuncu baski** icindekiler PDF'i yedi adin da
  dogru oldugunu gosterdi ve duzeltme uygulanmadi. **Baskiya bagli bir ad iddiasi ancak o baskinin
  kendi belgesiyle kapatilir.**
- [2026-09-13] **Coffman 1971 "hold-and-wait" DEMEZ.** Ozgun metinde ikinci kosulun adi **"wait for"**
  (normalize edilmis tam metinde `holdandwait` 0 kez gecer) ve "necessary and sufficient" niteligi
  dort kosul icin degil **istek grafindaki cevrim** icin kullanilir. *hold-and-wait* OSTEP'in adidir.
- [2026-09-13] **Patterson & Hennessy COD RISC-V 2e'nin 4. bolumunun adi "The Processor"dur.**
  Elsevier'in satis sayfasi "The RISC-V Processor" der; kitabin kendi icindekileri ve K10plus MARC
  505 alani "The Processor" der. Yayinci satis sayfasi tek kanal olarak yeterli degildir.

- [2026-09-25] Bir kaynaktan sayı aktarırken satır/sütun koşulunu düşürme: "en güçlü model %68" değil
  "modellerin ortalaması %68"; "aynı kartta 230→71 ms" değil "beş kartta 230, tek kartta 71". Bu turda
  en az 15 yazıda bu sınıf hata çıktı.
- [2026-09-25] "X kat / yarısı / üç mertebe / en pahalı üçüncü" diyen cümlede bölmeyi yap ve sırayı say;
  60'ın özeti ("en pahalı üçüncü") ve 112 ("üç mertebe", gerçekte ~409 kat) yanlıştı.
- [2026-09-25] Kurulumun zorunlu kıldığı özdeşliği "ölçtük" diye sunma (105: sabit kayba eğitilen
  koşularda δ = 1,5/β kaçınılmazdır). Küçük örnekte doğru olanı genel teorem yapma (92: Eckart–Young).
- [2026-09-25] Bash heredoc'una ters bölü ya da Türkçe içeren Python/metin gömme — bu oturumda iki kez
  daha bozuldu ("30\\. makale" ve bir betiğin bütün kaçışları). Betikleri Write ile scratchpad'e yaz.
- [2026-09-25] Mevcut H2/H3 başlıklarını yeniden adlandırma: okuma çıpaları başlık kimliğine bağlı.
  Tek istisna olgusal olarak yanlış başlık (78) ve HANDOFF'a yazılır.
- [2026-09-25] Bir bulguyu düzelttiğinde onu geri çağıran yazıları grep'le ve aynı turda hizala
  (30 → 31, 2 → 95); frontmatter özeti gövdeyle çelişirse özeti katalogla birlikte güncelle.
- [2026-09-26] Kaynağın metnindeki toplam/oranı kendi tablosuyla toplamadan aktarma: Chen ve ark.'nın
  "%99,7"si iki hücrenin toplamı (98,7) ile çelişiyordu; CaMeL'de metin 300, tablo 163 diyordu.
- [2026-09-26] Bir kaynağı yeni makalede kullanırken onu anan eski makalelerin künyesini de kontrol et:
  58 ve 71 "hakemsiz" diyordu, ikisi de 2026'da hakemli çıkmıştı.
- [2026-09-26] Workflow betiğinde prompt metnini tek tırnaklı JS string'e koyma — Türkçe kesme işareti
  (`'`) "Unexpected token" verir; template literal kullan.
- [2026-09-26] shots.mjs'de ikinci temada şekil sayarken önceki `#__shot` klonunu önce kaldır; yoksa sayı
  bir fazla çıkar ve `cloneNode` hatası gelir.
- [2026-09-26] Kapanış makalesini kardeş serinin (BOUN) finaliyle çakışma açısından da kontrol et; 118'in
  hatırlama bölümü ilk yazımda BOUN finalinin argüman sırasını izliyordu.
- [2026-09-26] Bir sayıyı başka bir sayıya hizalamadan önce ikisini de makalenin kendi kuralından yeniden
  hesapla. BOUN bakım run'ı 1 "elli bin"i yanlış bir 21'e hizalayıp "kırk yedi bin" yapmıştı; doğrusu
  yükseklik 19, arama 20, elli bin.
- [2026-09-26] Resmî bir sayfadan tek cümle alıntılayıp biçim çıkarma; aynı paragrafın bütün cümlelerini
  oku (BOUN mülakatı "tek oda" diye okunmuştu, sayfa "next office" diyor).
- [2026-09-26] "Hiçbiri … değil" olumsuz uyumdur; SOZLESME'nin yasakladığı çift olumsuz, olumsuz ortaç +
  olumsuz yüklemdir ("bildirilmemiş bir izni veremez"). İlkini düzeltme.
- [2026-09-26] Bir SVG notunu uzatırken komşu panelin x başlangıcını kontrol et: 13px Inter'de harf
  başına ≈ 6,35 birim. BOUN 27'de "tek işlemcide" eki sağ panele 5,5 birim taştı; geometri testi yakaladı.
- [2026-09-26] Bir olguyu düzeltirken yalnızca cümlenin kendisini değiştirme: aynı makalenin frontmatter özeti, özet/disiplin maddeleri, şekil kaydı (SVG görünür metni + alt metin) ve "Kendini yokla" cevabı aynı olguyu tekrar ediyor. Bakım run'ı 1'de ikinci doğrulama turunun 38 bulgusunun çoğu bu eksik yayılımdı (112'nin "kendi vaadini tutuyor" maddesi, 17'nin "teknik rapor" cümlesi). Düzeltmeden sonra yazar adı ve sayıyla makalenin tamamını grep'le.
- [2026-09-26] CRLF/LF karışık dosyalarda `re.sub(r'^...$', flags=re.M)` CRLF satırında sessizce eşleşmiyor: 81'in revizyon notu ilk koşuda yazılmadı ama betik "replace" dedi. Frontmatter'ı satırlara bölüp `rstrip('\r')` ile karşılaştır, satır sonunu koruyarak yaz ve sonucu grep'le say.
- [2026-09-26] Bash heredoc'una ters bölü içeren Python yine gömüldü (revmark yaması) ve betik bozuldu. Kural değişmedi: ters bölü ya da Türkçe içeren her betik Write aracıyla yazılır.
- [2026-09-26] Toplu kaynak taramasını Crossref/OpenAlex başlık aramasıyla yapma: Crossref genel havuzu saniyede 1 istek ve eşzamanlılık 1 (başlık araması 8–10 sn), OpenAlex 50 sorguda 429. arXiv API'si Python urllib'e 406 veriyor, requests ile çalışıyor.
- [2026-09-27] Kaynağın güncel durumunu yalnızca hakemsiz kalemlerde arama: Costello ve ark. (Science 2024) için 11 Haziran 2026'da yayımlanan endişe notu iki denetim turunda görülmedi, çünkü tarama hakemsiz etiketli kalemlerle sınırlıydı. DOI'li **her** kaynakta Crossref `updated-by` sorgulanır; bulunan notun metni birincil kaynaktan okunur ve makalenin gövdesi, disiplin maddesi, künyesi birlikte hizalanır.
- [2026-09-27] Künye bağlantısını elle yazma ya da arXiv sayfasından derleme: 73/76/78'deki beş NeurIPS 2024 hash'i 404 veriyordu (bazıları yalnızca son karakterlerde ayrışıyordu), 76'daki OpenReview forumu başka bir gönderiye aitti, 77'deki OLMoTrace DOI'si hiç yoktu ve yazar listesi arXiv sürümündendi, Datamodels künyesi ICML bağlantısıyla ön baskı başlığını taşıyordu. Adres resmî dizinden kopyalanır; hedef sayfanın başlığı künye başlığıyla, yazar listesi yayımlanmış sürümle karşılaştırılır.
- [2026-09-27] Bu repoda ölçüm betiğini repo köküne kopyalama: bakım run'ı 2'de `measure.mjs` bir an için `.measure-tmp.mjs` olarak köke düştü ve silindi. Betik scratchpad'den mutlak yolla çalıştırılır; Playwright `createRequire("file:///D:/dev/anil-lib/")` ile bulunur.
- [2026-10-21] Seri kimliğini yalnız enum'a ekleme: reset-service kataloğu `seriesId === "ai" ? ai : boun` ile seçiyordu ve üçüncü seri sessizce BOUN'u sıfırlayacaktı; okuma verisi şemasındaki `.max(2)` ve katı enum bilinmeyen bir seri sıfırlamasında bütün yerel kaydı geçersiz kılacaktı. Seri → kaynak eşlemesi `Record<SeriesId, …>` ile kapsamlı yazılır; liste şemaları bilinmeyen girdiyi düşürür, kaydı düşürmez.
- [2026-10-21] "Şunu da güncelle" yorumu bekçi değildir: `SERIES_IDS` ile DB CHECK arasındaki kayma yerelde (veritabanı yok) hiçbir testte görünmez. Böyle bir eşleşme bir birim testiyle bağlanır (`src/lib/db/series-check.test.ts`).
- [2026-10-21] `python -I` ortam değişkenlerini yok sayar, `PYTHONIOENCODING` de etkisizdir: Türkçe çıktı için `python -X utf8 -I`. Şekil başlığına çift tırnak ya da parantez konmaz (checker regex'i). `preview_stop` sonrası portu tutan node süreci kalabilir; `Get-NetTCPConnection -LocalPort <p>` ile bak.
- [2026-10-21] Kanıt defterine "indirildi/okundu" yazmadan önce indirme kaydıyla karşılaştır: ARASTIRMA §5, ayrı dosyası olmayan ASVS bölümlerini (V3, V5, V9) de indirilmiş sayıyordu.
- [2026-10-21] `artifacts/` altına derlenebilir `.ts`/`.tsx` kopyası bırakma: tsconfig artifacts'ı dışlamıyor, revizyon yedekleri `pnpm typecheck`'i kırdı (next build'i de kırardı). Yedekler `.ts.txt` olarak saklanır.
- [2026-10-21] Plan yeniden numaralandığında bütün defterlerde numaralı göndermeyi grep'le (ARASTIRMA §5 eski numaralarla kalmıştı). Yayımlanmış yazıların terimini koru: release = "sürüm", deploy = "dağıtım"; "yayın" release karşılığı olarak girmez.
- [2026-10-21, Güven Sınırı run 2] Bir yazıda terim seçerken yalnız o yazıya bakma: yazı 3 "depo"yu nesne deposu anlamında kullanmıştı, yazı 4 ve Git hattı aynı sözcüğü kod deposu için kullanıyor. Seçmeden önce terim defterini ve sonraki fazların planlanan terimlerini grep'le; Güven Sınırı'nda "depo" yalnız kod deposudur (karar #24), nesne depolaması "nesne deposu/depolama".
- [2026-10-21, run 2] SVG'de bir etiketi içinden ok geçen bir sınır kutusunun içine ya da bir okun sınırı kestiği aralığa koyma (iki şekilde oldu); repo denetleyicisi çizgi-metin kesişmesini görmez. Etiketi okların koridorunun dışına al ve `figs.mjs` ile ölç.
- [2026-10-21, run 2] İndirilen `.d.ts` kaynaklarını `artifacts/` altında `.ts` uzantısıyla bırakma: tsconfig `**/*.ts` artifacts'ı kapsar. `.d.ts.txt` olarak sakla. [2026-12-23, run 6'da yineledi] `artifacts/` altına klonlanan bir belge deposu da typecheck'i kırdı (16 yabancı hata): üçüncü taraf depo scratchpad'e klonlanır.

- [2026-10-26, run 5] Birleştirme kuyruğunun testi geçen grup commit'ini hedef dala aynı kimlikle taşıdığını yazma: GitHub Docs bunu söylemiyor ("merged in to the target branch"). Deneyde kuyruk grubunu gerçek birleştirmeyle aynı mesaj/tarihle kurarsan kimlikler eşit çıkar ve bu yanlış izlenimi verir; ayrı mesaj kullan.
- [2026-10-26, run 5] Yerel bir "CI klonu"nda PR birleştirmesini canlandırmadan önce yerel `main`'i `origin/main`'e ileri sar: aksi hâlde birleştirme eski `main`'in üstüne yapılır ve grafik yanlış çıkar.
- [2026-10-26, run 5] Güven Sınırı'nda "etiket" yalnız Git tag; konteyner imajı için "imaj etiketi" yazma, "imaj adı" / "imaj özeti (image digest)" yaz. Bir terimi bir yazıda gloss'ladıysan sonraki yazıda parantezli gloss'u tekrar etme (10'da "sürüm dalı (release branch)" tekrarı yakalandı).

- [2026-10-26, Güven Sınırı run 5] Kısa deney tabanı kurarken yayımlanmış yazıların zaman çizelgesiyle karşılaştır: hangi dosya hangi gün doğdu, hangi etiket hangi commit'teydi (ör. 1.4.0-rc.2 = 21 Ekim `120d7b5`, `fatura/pdf.ts` 19 Ekim). Taslakta rc.2 23 Ekim commit'ine atılmıştı; süreklilik incelemesi yakaladı.
- [2026-10-26, run 5] "Üretimde ne çalışıyor" kanıtını hiçbir zaman bir etiketten (`rev-parse v1.4.0^{commit}`) türetme; dağıtım kaydındaki tam revision kimliğini sabit yaz. Paylaşılmış ref'i (etiket dahil) geri koymak da zorla push'tur: `--force-with-lease=refs/tags/<ad>:<beklenen>`; etiketin uzak izleme kaydı olmadığı için düz `--force-with-lease` "stale info" verir.
- [2026-10-26, run 5] Bir iş akışı `main` sinyali üretecekse `push: branches: [main]` tetikleyicisi olmalı; `pull_request` ve `merge_group` birleştirmeden sonra `main`'de koşmaz. "Kontrol main'i sınadı" yerine "kontrolün sınadığı ağaç = birleştirmeden sonraki main ağacı" (kuyrukta ilk ebeveyn ölçütü yanlış alarm verir).
- [2026-10-26, AI bakım run 3] Seri gövdesine dokunduktan sonra `sync-series-hashes.cjs --write`'ı "bütün düzeltmeler bitince" diye erteleme: sabah oturumu doğrulama ajanları çalışırken kapandı, 68 senkronsuz commit edildi ve main'de üç hash sorunu kaldı (bug-926). `check-series-content` hash'e bakmaz; kapı listesine her zaman `sync-series-hashes.cjs` (yazmadan) de girer.
- [2026-10-26, AI bakım run 3] Yarım kalmış bir oturumun işini baştan yapma: oturum JSONL'i (`~/.claude/projects/<proje>/<oturum>.jsonl`), workflow journal'ı (`<oturum>/subagents/workflows/<run>/journal.jsonl`) ve scratchpad'i taranmış veriyi ve kullanıcının yapıştırdığı birincil metni (Science erratum) taşıyordu. Veriyi yeniden kullan, kararları yeniden ver; önceki doğrulayıcıların hükümlerini bağımsız ikinci görüş olarak konum bazında karşılaştır (48 aynı / 17 farklı / 12 + 12 tek taraflı).
- [2026-10-26, AI bakım run 3] Bildiri sayfasının üstverisi (citation_author, döküm JSON'u) yayımlanmış PDF'in yazar satırıyla çelişirse PDF esastır: Clark ve ark.'nın PMLR üstverisi teşekkür edilen Ranzato'yu yazar gösteriyor, Pope/Carlini/Banbury/Bouthillier/Kwa'da üstveri ad düşürüyor. Üstveriye göre "düzeltme" yazar silmek olur.
- [2026-10-26, AI bakım run 3] Bir düzeltme notunu (erratum) özetlerken neyin neye yol açtığını kaynağın cümle yapısıyla aktar: Costello erratum'unda eleme hatası iki deneyin örneklemini etkiliyor, 15 satır "ayrıca" bulunan ayrı sorun; sabah metni ikisini tek nedene bağlamıştı.
- [2026-10-26, AI bakım run 3] Kabul taramasında NeurIPS 2026 JSON dökümüne güvenme: döküm eksik (Persona Vectors yok), Downloads/2026 listesi ve poster sayfası tam. Crossref'te "SuperIntelligence – Robotics – Safety & Alignment" (10.70777) adına görünen ön baskılar yeniden yayım dergisidir, hakem kanıtı sayılmaz. Meta Llama belgeleri `dev.meta.ai`'ye taşındı; eski llama.com adreslerinin yönlendirmesi alt çizgiyi tireye çevirip 404 verir.
- [2026-11-03] Bir kaydırmanın durduğuna son scroll olayından beri geçen duvar saati süresiyle karar verme; sabit zaman penceresi de kullanma (bug-1003). Ana iş parçacığı meşgulken ne olay ne kare gelir, kaydırma kompozitörde sürer: sessizlik durma kanıtı değildir. Durmayı çizilen karelerde (rAF'te offset değişmedi mi) ölç.
- [2026-11-03] Uzun e2e koşusunda "Test timeout of 30000ms exceeded" görünce kodu suçlamadan önce Windows güç olaylarına bak (`Get-WinEvent` System, Kernel-Power 506/507 = Modern Standby giriş/çıkış) ve izdeki eylem saatlerini uyku aralığıyla karşılaştır: 17:00–18:20 uykusu bir mobil sayfalama testini düşürdü. Uzun koşudan önce `request_keep_awake` iste; kapak kapanırsa makine yine uyur.
- [2026-12-23, Güven Sınırı bakım] Yazıya "çıktıları şu sürümle aldık" yazmadan önce `ARASTIRMA.md`'deki o run'ın deney ortamına bak: 7–8'in çıktıları Git 2.53.0, 9–12'ninki 2.55.0 ile alındı. 8'in düzeltme taslağı ilk hâlinde yanlış sürümü yazıyordu.
- [2026-12-23, Güven Sınırı bakım] Bir platform kuralını "bir insan baktı" diye yorumlama; hangi hesap türlerinin sayıldığını (uygulama, iş akışı, Copilot) belgeden sor. 9'daki cümle duyurudan yıllar önce de fazla güçlüydü.
- [2026-12-23, Güven Sınırı bakım] Bir ayarı önerirken neyi değiştirmediğini de yaz. 8'in ilk taslağı "30 gün say ya da iki süreyi kendin yaz" diyordu; okur ayarın kayıp commit'i daha uzun koruduğunu sanıyordu. İki bağımsız denetçi aynı anda yakaladı.
- [2026-12-23, Güven Sınırı bakım] Düzeltmeyi yayarken yalnız aynı cümleyi değil, onu koşula bağlayan cümleyi de ara: 12'nin "Copilot onayı sayılıyorsa bir insanın baktığını da söylemez" cümlesi, Copilot kapalıyken insan baktı demeye geliyordu. Grep'im bunu "zaten doğru" saymıştı.
- [2026-12-23, Güven Sınırı bakım] Kelime tavanı için kısaltırken koşul sözcükleri ("tek başına", "birlikte açılırsa") düşünce cümle yanlışlaştı; kısalttıktan sonra eski cümleyle koşul koşul karşılaştır. Negatif test de düzeltilen yanlışı ayırt etmeli: "insan onayı olmayan PR" ayar yanlışken de reddedilir, "yalnızca iş akışının onaylamaya çalıştığı PR" ayırt eder.
- [2026-12-23, Güven Sınırı run 6] `figs.mjs`'in "sorun yok"u kutu genişliği kuralını (karakter × 7,2 + 16, SOZLESME §5) ölçmez; sığan ama dar kutu geçer. Yeni SVG'lerde her etiketi kendi `rect`'ine karşı ayrıca ölç.
- [2026-12-23, run 6] `check-series-svg.cjs` argümansız yalnızca AI serisini tarar ve `--series` bayrağı yoktur; güvenlik serisi için `node tools/series/check-series-svg.cjs content/series-guvenlik/assets` yaz ve diyagram sayısına bak.
- [2026-12-23, run 6] "Gerekli kontrol başlamıyor" senaryosunu yazmadan önce iş akışının o PR için hiç koşmadığını doğrula: yalnızca `on: [push]` bırakılan dosya dal push'unda yine koşar ve kontrol yeşile döner; `pull_request` ile `merge_group` silinip `push: branches: [main]` kalmalı.
- [2026-12-23, run 6] Deney deposunun ilk commit'ine dosya eklemek bütün kimlikleri değiştirir; şekillerdeki ve blok açıklamalarındaki kimlikleri aynı adımda yenile, sonra `alt-esitle.py` ile alt metni eşitle.

## Decision Log

- **[2026-12-24]** Okuyucunun İşaretler sayacı yalnız açık bölümü değil bütün seriyi sayar: siteyi ilk kez gören iki okur da başka bölüme geçince işaretinin silindiğini sandı.
- **[2026-12-24]** Özet / Tam metin seçicisinde üç seçenek gerçek sayfada denendi: alt çizgi, yumuşak dolgu, onay imi. Yumuşak dolgu seçildi: kutu ve çerçeve yok, seçili olan ilk bakışta ve yalnız renge dayanmadan belli, çubuk 57 px kalıyor. Ayarlar ve seri sayfası aynı bileşeni kullanıyor.
- **[2026-12-24]** Geri ve İleri yalnız o kaydın görünümünü gösterir; Özet tercihi ancak okur o görünümde okumayı sürdürünce ya da oradan başka bölüme geçince değişir.
- **[2026-12-24]** Bazı yazılarının özeti olan seride sayım iki metin üzerinden birlikte yapılır; okur seriyi bitirmişken başka seride Özet'i seçti diye bitmemiş görünmez.
- **[2026-12-24]** Özeti yarıda bırakıp tam metne ilk kez geçen okur: otomatik taşıma ya da bölüm tahmini yok; 'Tam metnin başındasın; aradığın bölümü seçebilirsin.' ve İçindekiler düğmesi. Özeti bitiren ya da hiç kaydırmayan okura bir şey söylenmez.
- **[2026-12-24]** Hesapsız okunanlar hesaba geçmez; bunu hesap açma ekranı önceden, pano bir kez sonradan söyler. Taşıma kullanıcı kararı bekliyor (öneri).
- **[2026-12-24]** Çıkış yalnız Hesabım'da ve adıyla durur ('Çıkış yap'), ana sayfaya döner ve bir kez söyler. Başlıktaki adsız çıkış ikonu kalktı.
- **[2026-12-24]** Hesap ekranlarında parola bir kez sorulur, 'Göster/Gizle' ile kontrol edilir; sunucu eski sekmeden gelen ikinci alanı hâlâ denetler. Gerekçe: telefonda iki kez 15 karakter yazmak hatayı azaltmıyor, kurtarma kodu zaten var.
- **[2026-12-24]** Darboğaz yazılarının iki cümlelik ana fikri `docs/seri-darbogaz/ARASTIRMA.md`'de durur, durum kaydında (`docs/seri-ortak/DURUM.md`) yalnız oraya gönderme vardır: yazılar tahmin istediği için durum kaydı cevabı ele vermemeli.
- **[2026-12-24]** Darboğaz'da ölçümün ortamı (işlemci, sürüm, komut) metnin içinde değil, Kaynakça'nın son maddesinde bir kez yazılır. Metin yalnız sonucu yorumlatan bilgiyi verir: kaç tekrar, ortanca mı ortalama mı, neyin yapay olduğu. Gerekçe: üç yazının ilk taslağında ortam ayraçları okumayı bölüyordu.
- **[2026-12-24]** Yeni serinin planı (`roadmap.json` ve YOL-HARITASI) kod kaydından önce depoya girer; `series-plans.test.ts` yazı sayısını (30) ve başlıkları belgeyle eşit tutar.
- **[2026-12-24]** Ayarlar panelinde ince ayarlar seride ikinci sayfadır (‹ Geri), arşivde aynı panelde açılır: arşivin davranışı korunur, yalnız yerleşimi sığacak biçimde değişir.
- **[2026-12-23]** Ertelenen seri depoda `docs/<seri>/DEVAM.md` ile durur ve yalnız kullanıcı "… serisine devam et" deyince `.claude/skills/seri-devam` ile açılır; zamanlanmış çalışma yok (kullanıcı kararı).
- **[2026-12-23]** **Özet, tam metinle aynı sayfada ve aynı adreste durur** (`?gorunum=ozet`); rota, erişim kuralı ve veritabanı şeması değişmez. Tercih yalnız tarayıcı kaydında durur, çerez yazılmaz (`/gizlilik` sözü).
- **[2026-12-23]** **Seri okuyucusunun araç çubuğunda yalnız sürekli gereken durur**: okuma listesi, Özet / Tam metin, adlarıyla İçindekiler, İşaretler, Ayarlar; telefonda son üçü tek "Menü"de. Önceki, sonraki ve tamamlama bölümün sonuna (sayfalı düzende sayfa çevirme satırına) taşındı. 2026-09-06'da onları çubuğa koyan bir oturumun teknik kararıydı, kullanıcı kararı değildi. Arşivin çubuğu değişmedi.
### Güven Sınırı bakım düzeltmesi (2026-12-23)
- **Karar — kapsam iki yanlış bilgi ve yayıldığı yer.** Kullanıcı "Düzelt, main'e gönder" dedi; §29'un orta ve düşük satırlarına dokunulmadı.
  8, 9 ve 12 serinin ilk revizyon işaretlerini aldı (`docs/seri-guvenlik/YOL-HARITASI.md` #63).
- **Karar — kılavuz normatif, sürüm hatası ayrı paragraf.** 90/30 gün kaynağıyla kaldı; 2.50.0–2.56.1 farkı ve okurun yapacağı şey ayrı yazıldı.

### Güven Sınırı run 6 (2026-12-23)
- **Karar — sonradan üretilen yazı inceleme sürerken değişmez.** Düzeltmeler ayrı kopyalarda biriktirildi, son hâl ikinci ve dar bir denetimden
  geçti; ancak ondan sonra depoya yazıldı (`docs/seri-guvenlik/YOL-HARITASI.md` #54–#62).
- **Karar — 11 modelle, 12 `update` kancasıyla canlandırıldı.** Gerçek organizasyona bakılmadı; kurallar yerelde koşulabilir hâle geldi.
- **Karar — "Kendi organizasyonunda" kutusu iki paragraf:** salt okunur denetim ve öneri ayrı paragrafta (11 ve 12'den itibaren).

- **[2026-12-23]** Özetin ilerlemesi yeni tablo ya da uç nokta açmadan aynı depoda `<articleId>~ozet` kimliğiyle tutulur: `reading_progress.article_id` serbest metin, sıfırlama ve hesap silme aynı satırları kapsıyor, eski istemci kaydı değiştirmeden taşıyor. Migration gerekmiyor.
### AI bakım run'ı 8 (2026-11-13)
- **Karar — olgu denetimi açılmadı.** Kullanıcı yalnız TRIGGER'ı çalıştırdı; HANDOFF ikinci turun 1–40 ve 81–118'e açılmasını
  kullanıcı kararı sayıyor. Run §4'ün üç katmanlı taramasıyla, borçlarla ve kapılarla sınırlı kaldı (YOL-HARITASI #308–#313).
- **Karar — render yalnız duman testi.** Run içerik değiştirmedi, ama UX turu aynı gün okuyucuyu değiştirmişti; serinin kendi
  öğeleri (revizyon satırı, şekil kabı, `table-scroll`, son makalenin kapanış cümlesi) 6 sayfa × 3 genişlik × 3 temada yeniden
  ölçüldü. Kapılar ana ağaçta koştu: bu projenin çalışan geliştirme sunucusu ya da paralel oturumu yoktu.
- **Karar — bot duvarı aşılmadı, canlılık başka kanaldan.** Bağlantıların 403/503'ü Wayback CDX ve yerleşik tarayıcıda otomatik
  denetimin bitmesiyle ayrıldı; Gallica'nın "insan mısın" kutusu doldurulmadı. Ölü bağlantı çıkmadığı için bağlantı değişmedi
  (`docs.anthropic.com` → `platform.claude.com` yönlendirmesi çalıştığı için o da).

### UX premium turu (2026-11-13)
- **Karar — tek site kabuğu.** Beş ayrı üst başlık (ana sayfa, seri sayfası, panel, arşiv, yönetim) ve ayrı tasarımlı giriş sayfası tek `SiteHeader`/`SiteFooter`'a indi; marka her yerde ana sayfaya gider, giriş/hesap aç bağlantıları geldiği sayfaya `?next=` ile döner. Ön lansmanda giriş sayfası `minimal` (yalnız ad, footer yok).
- **Karar — masaüstü makale sonu "Sıradaki bölüm".** 2026-09-06 kararı (sayfalı düzende kontroller header'da, footer yalnız lg altında) korunarak eklendi: blok yalnız akış düzeninde ve lg+, ayrı bir region (nav değil); "Bölümler arası gezinme" landmark'ı tek kalır, `main footer` lg'de gizli kalır.
- **Karar — "İlerlemeyi sıfırla" sayfa sonunda ve yalnız kayıt varken.** İlk ziyaretçiye silinecek bir şey yokken yıkıcı eylem gösterilmez; hidrasyondan sonra belirmesi yukarıdaki içeriği itmez (CLS).
- **Karar — kaynakça sola yaslı** (`h2[id$="kaynakça"] ~ ul > li`); makale gövdesinin iki yana yaslı + heceleme kararı (2026-09-03) değişmedi.
- **Bilinçli dokunulmayan:** %90 kaydırmada otomatik tamamlama (`COMPLETION_THRESHOLD`), `measure.standard` 84ch, mobilde iki yana yaslı metin; ilerleme hesabı ve senkron sözleşmesi aynen.

- **[2026-11-09] Kaydırma çubukları — Portal standardı, native kaydırma:** Portal ana alanda JS overlay (`CustomScrollbarOverlay`) kullanıyor; Anıl Lib'de ana kaydırıcı window olduğu ve okuma konumu/çapa/sayfa çevirme ona bağlı olduğu için overlay'e taşımak kaydırma sahipliğini değiştirirdi. Bunun yerine aynı görünüm (10px iz, 6px köşesiz vurgu thumb, ok yok) Chromium/Safari'de `::-webkit-scrollbar`, Firefox'ta standart ince çubukla verildi. **[2026-11-10 kullanıcı düzeltmesi]** Okuma listesi rayı (masaüstü sidebar + mobil çekmece) Portal sidebar'ı gibi çubuksuz: native kayar, çubuk chrome'u gizli (`.reading-rail .reading-rail-scroll`), tekerlek/dokunma/Tab çalışır.
- [2026-11-03] Lisans seçilmedi (kullanıcı kararı; README > Licensing "no license yet"); LICENSE dosyası eklenmedi.
  Private vulnerability reporting kapalı, açılmadı (ayar değişikliği). Kökteki 7 boş kazara dosya silindi. Vercel takım
  alan adı belgeden çıkarıldı; push edilmiş dal geçmişinde kalıyor (force push yok).
- [2026-11-03 16:33] Lisansı kullanıcı kendisi seçip `main`'e gönderdi: `cb0a771` "lisans: kod MIT, içerik CC BY 4.0"
  (LICENSE, LICENSE-CONTENT.md). Üstteki "lisans seçilmedi" kaydı o saate kadar geçerliydi; lisans dosyalarına bu
  oturumda dokunulmadı.
- [2026-11-03] Sayfa komutunu bırakmak için `scrollend` yerine kare-tabanlı durma ölçümü seçildi: programatik kaydırma
  yeniden hedeflendiğinde ara bir `scrollend` gelip gelmediği tarayıcılar arasında doğrulanmadı; kare ölçümü her
  tarayıcıda aynı çalışır ve meşgul makinede yanlış "durdu" demez.
- [2026-11-03] Sayfa çevirme düzeltmesi PR'sız gönderildi: kullanıcı doğrulama bitince `main`'e push istedi; `main` korumasız,
  ruleset ve CI yok. Dal (hiç push edilmemişti) `cb0a771` üstüne rebase edildi ve `main` ileri sarıldı; force push yok.
  Push production deploy tetikler; `PUBLIC_LAUNCH` kapalı kaldı.

- [2026-11-03] Public lansman: kod tamam, CANLIYA ALINMADI. Sebep: production alan adları Vercel SSO arkasında (anonim smoke
  imkânsız, koruma atlatılmaz), veri sorumlusu bilgisi yok (KVKK aydınlatma), Run 7 değişiklikleri commit edilmemiş, GitHub
  deposu public. Commit/push yapılmadı. Kayıt e-postasız (posta altyapısı yok; ücretli servis eklenmedi), kurtarma çevrimdışı
  kodla. Güven Sınırı anonime açılmadı (yayın kararı yok). Analitik yok → rıza banner'ı yok; bilgilendirme `/gizlilik`.

- [2026-11-02] AI bakım run'ı 6: kullanıcı tek run istedi → kalan dört olgu denetimi aralığı aynı run'ın iş paketleri, ana
  oturumda, kontrol dosyasıyla; commit/push/deploy yok. Revizyon işareti konmadı (düzeltmelerin hepsi koşul, niceleyici, sayı,
  ölçü adı, geri gönderme ya da bağlantı onarımı; ders değişmedi). Gage bağlantısı süresi dolmuş sertifika yüzünden Wayback'e
  taşındı (işaretsiz). Olgu denetimi döngüsünün ilk turu bitti; ikinci tur kullanıcı kararı (adaylar: tam denetlenmeyen 41,
  43–47, 61, 63, 68, 76 ve yoğunluğun yüksek olduğu 41–80). Kararlar YOL-HARITASI #295–#301.
- [2026-11-02] AI bakım run'ı 5: kullanıcı TRIGGER'ı ultracode olmadan çalıştırdı → workflow ve yardımcı ajan yok (run 2
  emsali); olgu denetimi aralığı ana oturumun kapasitesine göre altı makaleyle sınırlandı (51, 53, 55, 56, 59, 60), 41–60'ın
  kalanı (42, 48, 49, 50, 52, 54, 57, 58) sıradaki run'a kaldı. Revizyon işareti yalnız 51'e (durma ölçümü okurun modelini
  değiştirdi); koşul, sayı, künye ve geri gönderme düzeltmeleri işaretsiz. Kararlar YOL-HARITASI #289–#294.
- [2026-10-26] BOUN bakım run'ı 3: "gözden geçirildi" işareti yalnızca okurun öğrendiği şeyi değiştiren 16
  makaleye kondu (AI SOZLESME §12); kalıp, yazım, tek sayı, künye ve şekil etiketi düzeltmeleri işaret
  almadı. Mekanik kapıya yeni desen eklemek (`tools/series/check-series-content.cjs`) ortak araç
  değişikliği olduğu için yapılmadı, kullanıcı kararına bırakıldı.

- [2026-09-10] BOUN Batch 10, terim kararları: *livelock* Türkçeleştirilmedi, çünkü "canlı
  kilitlenme" 30'da kurulan **canlılık özelliği** (*liveness*) terimiyle çakışıyor; *stack property*
  için "kapsama özelliği" seçildi, çünkü "yığın" 10. makaleden beri *stack* demek. İkisinde de
  ayrım metinde açıkça söylendi (SOZLESME §2 terim çakışması yasağı).
- [2026-09-10] BOUN Batch 10: Coffman ve arkadaşlarının 1971 *System Deadlocks* çalışmasına
  erişilemedi (ACM DL 403, iki ayna 403/404). Kilitlenmenin dört koşulu **OSTEP'in aktardığı biçimde**
  verildi ve bu makalenin kaynakçasında açıkça yazıldı; uydurma atıf yapmak yerine aktarımın
  ikinci elden olduğunu söylemek tercih edildi ve HANDOFF'a açık borç olarak geçirildi.
- [2026-09-10] BOUN Batch 10, ilk kez **hiçbir taslak başlık değiştirilmedi**: 31, 32 ve 33'ün yol
  haritasındaki adları makalelerin yaptığı işi zaten tam anlatıyordu, bu yüzden `roadmap.json` elle
  düzenlenmeden `entegre-batch` doğrudan çalıştırıldı. Başlık genişletmesi bir ritüel değil, gerekçe
  varsa yapılır.

<!-- Significant technical decisions with rationale. Why X was chosen over Y. -->

- [2026-08-30] Seri Batch 5: yayımlanmamış 24 ve 26 başlıklarındaki İngilizce sözcükler terim defterine uyarlandı ("Sohbet Formatı" → "Sohbet Biçimi", "Inference Ekonomisi" → "Çıkarım Ekonomisi"). Gerekçe: her ikisinin Türkçe karşılığı 1\. ve 12\. makalelerde kurulmuştu; başlık gövdenin kullanmadığı bir sözcüğü taşımamalı. `roadmap.json`'daki **faz** başlıklarına bilinçli olarak dokunulmadı: o katman İngilizce alan terimlerini (Inference, Reasoning, Retrieval, Test-Time Compute) tutarlı biçimde kullanıyor ve yalnızca birini çevirmek katmanı bozardı. Katmanın tümü kullanıcı kararına bırakıldı ve HANDOFF'a açık borç olarak yazıldı.

- [2026-08-30] Seri Batch 7: yayımlanmamış 31–34 başlıklarının dördü de terim defterine uyarlandı ("Reasoning Tartışması" → "Tanım, Ölçüm ve Tartışma"; "Chain-of-Thought" → "Ara Adımların Gücü ve Sınırı"; "Test-Time Compute" → "Çıkarım Anında Hesap"; "Reasoning Modelleri" → "Akıl Yürüten Modeller"). 31'de HANDOFF'un işaret ettiği ikileme sorunu — "akıl yürütme" faz adında zaten geçiyor — başlıkta terimi ikinci kez kullanmayarak çözüldü; 33'ün karşılığı 9\. makalenin vaat defterindeki "çıkarım anında hesap harcama ekseni" ifadesinden alındı. Faz başlıkları katmanına yine dokunulmadı ve artık görünür bir tuhaflık oluştu: Faz 4'ün adı "Reasoning ve Test-Time Compute" derken altındaki dört başlığın hiçbirinde o sözcükler yok. Katman kullanıcı kararına bırakılmaya devam ediyor.

- [2026-06-27] Build a single Next.js reader backed by a file contract instead of copying the full nacianilcom Studio monorepo; authoring UI and API services are outside the requested scope.
- [2026-06-27] Make article ingestion idempotent with persistent `article_id` frontmatter, normalized content hashes, and `content/catalog.json`; normal reruns never reclassify existing articles.
- [2026-06-27] Track ingestion cohorts with immutable append-only `classification_batch` values separate from `classification_version`; the current 18 articles are the reserved Batch 0 baseline and each successful future import creates one next batch.
- [2026-06-28] Validate classification batches as a catalog-level invariant after sorting by global reading order: Batch 0 must exist, batch numbers must be contiguous, and a lower batch may never appear after a higher batch.
- [2026-06-27] Protect the Vercel reader with the existing nacianilcom password hash, a new app-specific env-only HMAC secret, and a seven-day signed httpOnly cookie; production must fail closed when env is missing.
- [2026-06-27] Render article Markdown with the `unified` remark/rehype→React pipeline instead of `next-mdx-remote`: guarantees raw HTML is dropped (no `rehype-raw`), avoids MDX parsing arbitrary prose, and is fully RSC/React-19 compatible while still using gray-matter, remark-gfm, and rehype-slug.
- [2026-06-27] Signature UI is a continuous "reading spine" threading all 18 numbered chapters in the sidebar — justified because the catalog is a single pedagogically ordered sequence, so reading-order numbers carry real information.
- [2026-06-27] Disable ESLint during `next build` (`eslint.ignoreDuringBuilds`) and enforce lint as a separate `pnpm lint` gate, decoupling the production build from ESLint plugin resolution.
- [2026-06-27] Keep the live per-article scroll ratio in shell-local state, not the progress context, so the 18-row sidebar does not re-render on every scroll frame.
- [2026-06-29] Expand reader typography with a focused semantic pack (`textAlign`, `paragraphSpacing`, `firstLineIndent`, `hyphenation`) mapped to root CSS variables; apply alignment/hyphenation only to paragraphs, list items, and blockquotes while headings, code, and tables remain left-aligned.
- [2026-06-29] Cross-device reading state uses a single-user local-first architecture: Neon Postgres behind an authenticated Vercel sync route is canonical, while the browser retains an offline cache and idempotent mutation outbox.
- [2026-08-25] tools/ publish akisi Next standalone yerine normal `next build` ciktisini paketler. Standalone daha tasinabilir olurdu ama pnpm+Windows'ta symlink izni olmadan hic uretilemiyor; proje yapilandirmasini degistirmek yerine calisan ve dogrulanabilen sekil secildi.
- [2026-08-25] Publish'te `typecheck` sert kapi, `lint` varsayilan olarak uyari. Gerekce: proje zaten `eslint.ignoreDuringBuilds: true` ile lint'i build'den ayirmis ve `main` su an lint'ten geciyor degil; lint'i sert kapi yapmak araci ilk gunden kullanilamaz kilardi. `-StrictLint` ile sert kapiya cevrilebilir.

- [2026-08-25] "Sifirdan Yuze" serisi mevcut 18 makalelik kutuphaneyi degistirmek yerine paralel bir icerik sozlesmesi + ayri rota olarak kuruldu. Gerekce: mevcut katalogun `readingOrder` ve `classificationBatch` invariantlari 18 makalelik kohorta bagli; seriyi ayni kataloga eklemek okuma sirasini ve mevcut ilerleme kayitlarini bozardi. Ayri katalog + paylasilan sema, regresyon riskini sifira indirdi (18 `/read` rotasi aynen korundu) ve `sync-service.validArticleIds()` iki katalogun birlesimi yapilarak seri ilerlemesi de senkronlanabilir hale getirildi.
- [2026-08-25] Diyagramlar raster gorsel veya harici kutuphane (mermaid vb.) yerine elle yazilmis, CSS degiskeniyle renklendirilmis inline SVG olarak uretildi. Gerekce: okuyucunun uc temasi (light/dark/sepia) ve tipografi tercihleri var; sabit renkli raster gorsel bu temalarda ya okunmaz ya cirkin olur. Inline SVG ayrica erisilebilir (role/aria-label) ve metinle ayni fontu devralir.
- [2026-08-28] Fable prompt seti üç dosya olarak korundu fakat sorumlulukları ayrıştırıldı: master = kapsam/kabul, ek `/goal` = yürütme + exact `N+1` + state/trigger, chat eki = yalnız launcher. Bu seçim mevcut kullanım biçimini korurken çelişkili tek-agent/tek-helper ve kopyalanan kural drift'ini kaldırır.
- [2026-08-28] Master kurulum kararları: (1) AI serisi tek seri kaldı; eski "100 akademi"/"200 research&engineering" fikirleri Faz 10–13 olarak entegre edildi, ikinci seri açılmadı. (2) Yayımlanmış pin koordinatları (11–18, 23, 33, 72, 74–78, 86) korunarak bant-içi revizyon yapıldı; matematik/araştırma fazları 90 sonrasına kondu çünkü 34–71 bandına sıkıştırmak pin'leri kaydırırdı. (3) BOUN docs-only planlama state'i olarak kuruldu (sahte katalog kaydı yok); platform entegrasyonu ilk üretim run'ının açık görevi. (4) SOZLESME'ler kanonik `5+1 / exact N+1` semantiğini birer kez taşır; HANDOFF/trigger yeniden anlatmaz.
- [2026-08-25] Uretim, arastirma ve inceleme isleri Workflow subagent'larina dagitildi (arastirma + fact-check + zincir denetimi Opus 5), fakat sentez, celiski cozumu ve son kabul ana agent'ta tutuldu. Inceleme turu gercek hatalar buldu (makale 4'te var olmayan bir makale-1 ornegine atif, makale 3'te yanlis sapma sayimi, makale 5'te uretim jargonu sizintisi, korpus/derlem terim sapmasi) — bu yuzden yazim ve inceleme ayri ajanlara verilmeli, ayni ajana degil.
- [2026-08-29] BOUN kategori sözlüğüne `interview-method` eklendi. `docs/seri-boun/SOZLESME.md` §5'teki beşli liste bağlayıcı değil "öneri"ydi ve makale 1, 40, 41 beşinin hiçbirine düşmüyordu; sahte kategori atamak yerine sözlük genişletildi. Nihai sözlük YOL-HARITASI'nda tablo hâlinde.
- [2026-08-29] `series.ts` kopyalanmak yerine `createSeriesContent` fabrikasına çıkarıldı. Spekülatif soyutlama değil: iki gerçek tüketici var ve BOUN entegrasyonu aksi hâlde ~200 satırlık birebir kopya üretecekti.
- [2026-08-29] BOUN Batch 0'da `SOZLESME.md` değiştirilmedi. §5 hâlâ "0 makale" diyor ve yayımlanmış gerçekle çelişiyor; sözleşme yalnızca kullanıcının açık talebiyle değiştirilebildiği için düzeltme HANDOFF'ta açık borç olarak kaydedildi.

- [2026-08-29] BOUN makale 4–6'da **numaralı ileri vaat verilmedi**; bütün ileri göndermeler konu adıyla yapıldı ("graf dolaşmaları makalesinde", "ilerleyen fazda ayrı bir makalede"). Gerekçe: AI serisinde yayımlanmış numaralı vaatler roadmap'i kilitlemişti (bkz. "Yayımlanmış vaatler"); BOUN'da bu kilit bilinçli olarak kurulmadı, konular yine de bağlayıcıdır ve HANDOFF'ta listelenir.
- [2026-08-29] MIT 6.042J bölüm numaraları hafızadan değil, OCW'nin Bahar 2015 PDF'i indirilip içindekiler tablosu doğrudan okunarak yazıldı. Gerekçe: OCW readings sayfasının özeti oturum numaralarını bölüm numarası sanacak biçimde yanıltıcıydı; kaynak numarası uydurmak SOZLESME §4'ün ihlali olurdu.
- [2026-08-29] Doğum günü problemi makale 6'da "23 kişide %50" klişesiyle değil, 6.042J §16.4'ün Birthday Principle biçimiyle verildi (d günlük yılda karekök(2d) kişi → yaklaşık 1 − 1/e ≈ 0,632; d = 365 için ≈ 27 kişi, gerçek değer 0,626) ve açıkça **olasılık** tarafına, güvercin yuvasının kesinlik iddiasından ayrılarak etiketlendi.

- [2026-08-29] AI serisi Batch 2 (11–14) `intermediate` level ile yayımlandı; 1–10 `beginner` kaldı. Gerekçe: SOZLESME §1 level'ı sabit numara aralığına değil faz-göreli pedagojiye bağlar ve Faz 2 iskelenin bilinçli olarak azaltıldığı ilk banttır. Karar YOL-HARITASI bağlayıcı karar #19 olarak kayda geçti.
- [2026-08-29] Batch 2'de yalnızca **tek** numaralı ileri vaat verildi (13 → 64); diğer bütün ileri işaretler numarasız bırakıldı ("seride ileride ayrı bir makalede"). Gerekçe: yayımlanmış numaralı vaat roadmap'i kilitler ve Batch 0/1'in bıraktığı kilit zaten on bir koordinat tutuyor. Numarasız işaretlerin listesi yine de YOL-HARITASI'na yazıldı ki takip edilebilsin.
- [2026-08-29] Gerstgrasser ve ark. (2024) künyesi COLM 2024 olarak verildi ama "birincil venue teyidi alınamadı" notuyla YOL-HARITASI karar #21'e kaydedildi. Gerekçe: hakemli bir çalışmaya "hakemli değildir" demek de, doğrulanmamış bir venue'yü kesin gibi sunmak da SOZLESME §4 ihlali; üçüncü yol, künyeyi vermek ve doğrulama boşluğunu açıkça state'e yazmaktır.
- [2026-08-29] Batch 3'te üç numaralı ileri vaat verildi (15 → 32, 16 → 101, 17 → 41), Batch 2'nin tek vaadine karşılık. Gerekçe: üçü de yol haritasının sağlam bölgesine düşüyor ve her biri okurun o an sorduğu somut bir soruyu kapatıyor; belirsiz bölgeye ("ileride") işaret etmek bu üç yerde okuru boşta bırakırdı. Kalan bütün ileri işaretler yine numarasız bırakıldı.
- [2026-08-29] Leaderboard Illusion çalışmasının **hakemli NeurIPS 2025 sürümü** esas alındı ve sağlayıcı adı anonim bırakıldı; arXiv sürümü ismi açıkça veriyor. Gerekçe: SOZLESME §4 birincil ve hakemli sürümü esas alır, ve iddianın öğretici değeri sağlayıcının kim olduğunda değil mekanizmada (seçici yayımlama = maksimum) yatıyor.
- [2026-08-29] 18\. makalede iki rakip kapasite sayısı (2 bit ↔ 3,6 bit/parametre) çelişki olarak değil **tanım farkı** olarak kuruldu ve biri hakemli, öbürü hakemsiz olarak işaretlendi. Gerekçe: ikisi farklı şey ölçüyor (çıkarılabilir olgu üçlüsü ↔ istenmeyen ezber); birini "doğru" seçmek okura sahte bir kesinlik satardı.
- [2026-08-29] Faz 3'ün kategori kararı `reasoning-and-memory` olarak verildi (21'den itibaren). Gerekçe: kontrollü sözlük kapalı; `models-and-training` modelin nasıl kurulduğunu kapsıyor, 21'den itibaren eksen sabit bir modelin **kullanımına** kayıyor ve bağlam penceresi modelin çalışma belleği. Aynı kategori 23–26 ve Faz 4 için de öngörüldü; 27–28 (kuantizasyon, servis) mühendislik başlıkları olarak açık bırakıldı.
- [2026-08-29] Yayımlanmamış 21, 22 ve 24 başlıklarındaki "Prompt" sözcüğü "İstem" ile değiştirildi. Gerekçe: terim defteri 10\. makaleden beri gövdede "istem" kullanıyor ve yayımlanmış hiçbir gövdede "prompt" geçmiyor; başlıkla gövdenin ayrışması okura iki terim öğretirdi. SOZLESME §8 yayımlanmamış başlıkların pedagojik gerekçeyle değiştirilmesine izin veriyor. 15\. makalenin "Tokenizer" başlığı değişmedi — o terim Türkçeleştirilmiyor.
- [2026-08-29] Batch 4'te dokuz numaralı ileri vaat verildi (19 → 21/27/41, 20 → 27/61–70/69/85, 21 → 24/25/26/39/41, 22 → 23/32/101), Batch 3'ün üç vaadine karşılık. Gerekçe: Faz 3'ün başlıkları yol haritasının en sağlam bölgesi ve 21 gibi bir "anatomi" makalesi, açtığı her alt konuyu bir yere bağlamadan kapanamıyor. Numarasız bırakılan tek işaret, istem-belge sınırının kırılması (güvenlik fazına).
- [2026-08-29] 20\. makalede DeepSeek-V3 teknik raporu "hakemli değildir" diye işaretlendi ama aynı ekibin akıl yürütme modelinin *Nature* yayını karşı örnek olarak kullanıldı. Gerekçe: "blog yazısıyla duyurma" eleştirisi tek yanlı bırakılsa alanın bilimsel denetimden yapısal olarak kaçtığı izlenimi doğardı; istisnayı göstermek eleştiriyi zayıflatmıyor, hedefini keskinleştiriyor.
- [2026-08-29] 20\. makalenin hesap karşılaştırması, 6ND kuralı **önce bilinen bir sayıda sınanarak** kuruldu (GPT-3: 3,14×10²³ ÷ 8,64×10¹⁹ = 3.634 PF-gün ↔ 11\. makalenin bildirdiği 3.640). Gerekçe: dört yıl arayla iki eğitim koşusunu karşılaştırmak, cetvelin hâlâ çalıştığını göstermeden yapılırsa reklam dili olur; çapraz doğrulama okura yöntemin kendisini de öğretiyor.

- [2026-08-30] BOUN makale 13 min-heap ve **0 tabanlı** indis aritmetiği (sol 2i+1, sağ 2i+2, ebeveyn ⌊(i−1)/2⌋) üzerinden yazıldı, Sedgewick'in 1 tabanlı kuralı yerine. Gerekçe: makale 10 kavram-tekrar defterine "2i + 1 ve 2i + 2" olarak pinlenmişti ve makale 12 "en küçüğü ver" sözü vermişti; kaynak seçimi yayımlanmış sözlere uyduruldu, tersi değil. Kaynak ayrımı ARASTIRMA §9'a not düşüldü.
- [2026-08-30] Makale 13'te doğrusal build-heap'in **amortize bir sonuç olmadığı** açıkça yazıldı ("aynı işin daha sıkı sayılması"). Gerekçe: makale 9/10 amortize maliyeti ortalama durumdan ayırmak için ciddi yer harcadı; build-heap'i üçüncü bir amortize örneği gibi sunmak o ayrımı bulandırırdı. Kavram-tekrar defterine uyarı olarak eklendi.
- [2026-08-30] Karar ağacı argümanı iki kez, iki farklı makalede kuruldu (14: arama, ≥ n+1 yaprak; 15: sıralama, ≥ n! yaprak) ve ikisi de formal hâlini 24'e bıraktı. Gerekçe: aynı argümanı tek yerde toplamak, hash makalesini alt sınır ispatına, sıralama makalesini de geriye referansa bağımlı kılardı; iki makale de kendi içinde yeterli kalsın diye sezgi tekrarlandı, formalizm tek yere bırakıldı.

- [2026-08-30] Batch 6 kategori karari: 27, 28, 30 → `reasoning-and-memory`; 29 → `agents-and-retrieval`. Alternatif 27–28 icin `models-and-training` idi ve reddedildi: o kategori modelin nasil KURULDUGUNU kapsar, oysa 27 ve 28 kurulmus bir modeli bellek butcesi icinde calistirir. 29 ise konusu geregi getirmedir ve getirme ekseni onunla acilir. Gerekce YOL-HARITASI bağlayıcı karar #65'te.
- [2026-08-30] Batch 6 baslik karari: 28'in basligindaki Ingilizce sozcukler terim defterine uyarlandi ("Serving, Batching, Spekulatif Decoding" → "Servis, Yiginlama ve Spekulatif Uretim"). 29 ve 30 degismedi cunku "embedding" ve "JSON" Turkcelestirilmeyen kalemler. Faz basliklari katmanina yine dokunulmadi; o karar kullanicinindir.

- [2026-09-01] BOUN Batch 7 (22-24): makale 22'nin taslak basligi "Dinamik Programlama" yerine "Dinamik Programlama: Alt Problemi Bulmak" oldu. Gerekce: makale 19 "degismezi kesfetmek ispatin zor kismidir" pinini 22'ye birakmisti ve makalenin tezi tam olarak odur; ayrica 20-21'in baslik kalibi (iki noktali tez cumlesi) korunmus oldu. 23 ve 24'un taslak basliklari aynen korundu.
- [2026-09-01] BOUN Batch 7'de yol haritasinin **iki taslak beklentisi yayimlanmis gercege gore duzeltildi**: (a) "23'te Master Teoremiyle maliyet savunmasi" beklentisi gerceklesmedi cunku graf algoritmalarinin maliyeti yineleme cozmekten degil islem sayimindan gelir; (b) "24'te degisim argumani" beklentisi gerceklesmedi cunku alt sinir ispatlari sayma argumanidir. Ikisi de kavram-tekrar defterine acikca duzeltme olarak yazildi. Gerekce: taslak satirlarini sessizce silmek, sonraki oturumun ayni beklentiyi yeniden kurmasina yol acar.
- [2026-09-01] Makale 24'un paralel algoritmalar bolumu icin HANDOFF'un isaret ettigi kaynak (6.046J Bahar 2015) **yanlisti**: o derste paralel algoritmalar dersi yok, 19-20 dagitik algoritmalardir. Is/aciklik cercevesinin kanonik OCW kaynagi **6.172 Guz 2018 Lecture 7: Races and Parallelism**'dir. Gerekce: HANDOFF ipuclari dogrulanmadan kullanilmamali; ders listesi sayfasi okunarak teyit edildi.
- [2026-09-01] Makale 22'nin agirlikli aralik cizelgeleme ornegi elle secilmedi, **dort acgozlu kurali birden kiracak** bicimde rastgele arama ile bulundu ve optimalin tekligi kaba kuvvetle dogrulandi (A 09-11/4, B 11-13/8, C 12-15/11, D 13-15/5, E 13-17/10; optimal 22, en iyi acgozlu 17). Gerekce: tek bir kurali kiran ornek "baska bir kural calisir miydi?" sorusunu acik birakir.
- [2026-09-01] Makale 22'nin alt problemi ders notundaki kesim bicimi (R_x = {j | s(j) >= x}) yerine **onek bicimiyle** (OPT(j) ve p(j)) kuruldu. Gerekce: onek bicimi tablo cizmeye ve ebeveyn isaretcisi yurutmeye uygundur; ikisi denktir ve fark ARASTIRMA §12'ye not dusuldu.

- [2026-09-01] AI Batch 8 kategori karari: 35-38'in dordu de `reasoning-and-memory`. 37 (RL
  temelleri) icin `models-and-training` alternatifi reddedildi: o kategori modelin nasil
  KURULDUGUNU kapsar, oysa 37 genel bir egitim asamasini degil 34 ile 38'in kullandigi cerceveyi
  kuruyor; ayrica okuma listesinde tek makalelik ucuncu bir obek acmak kategoriye degil bicime
  hizmet ederdi. Gerekce YOL-HARITASI baglayici karar #98'de.
- [2026-09-01] AI Batch 8 baslik karari: "Self-Consistency" → "Oz-Tutarlilik", "MDP" → "Markov
  Karar Sureci". HANDOFF kisaltmalarin Turkcelestirilmesini zorunlu kilmiyordu; yine de acildi,
  cunku "Markov karar sureci" Turkcede yerlesik bir karsilik ve basligin kalan iki terimi
  (politika, odul) zaten Turkce. "RAG" ve "MCP" icin ayni gerekce gecerli degil; onlar 41+
  run'inda ayrica kararlastirilacak.
- [2026-09-01] AI Batch 8, Batch 6-7'nin "hic hakemsiz kaynak eklemedi" serisini bilincli olarak
  kirdi: Cobbe 2021 (dogrulayicilarin kurucu olcumu), Uesato 2022 (sonuc ↔ surec denetiminin
  kurucu karsilastirmasi) ve PPO 2017 kullanildi ve metinde "hakemli degildir" kaydiyla
  isaretlendi. Gerekce: ucu de yayimlanmis makalelerin dogrudan borcunu oduyor (33 → 35, 34 → 38,
  13 → 37) ve ucunun de hakemli esdegeri yok. Buna karsilik yalnizca CoRR'de indekslenen iki aday
  kaynak (Chen ve ark. bilesik cikarim sistemleri, Swamy ve ark. uretme-dogrulama acigi)
  kullanilmadi, cunku ayni bulgu baska hakemli kaynaklardan verilebiliyordu.
- [2026-09-01] AI Batch 8'de render betigi degistirildi: beklenen sekil sayisi artik makale basina
  veriliyor (`SLUGS` uclusunun son elemani). Gerekce: b7'nin betigi sabit 3 varsayiyordu ve iki
  sekilli 36. makale yanlis alarm uretirdi.

- [2026-09-02] Çok kullanıcılı geçişte kimlik, opak session token + `sessions` tablosu yerine mevcut HMAC imzalı cookie payload'ına eklendi (`{uid, ws, exp}`). Gerekçe: middleware Edge'de çalışıyor ve DB göremiyor; opak token her istekte DB lookup gerektirir ve `DATABASE_URL` yokken lokal geliştirmeyi tamamen kilitlerdi. `ws` hesap başına değişmez, bu yüzden bayatlamaz. **Rol bilinçli olarak cookie'ye yazılmadı**; owner kontrolü her yetki noktasında DB'den okunuyor.
- [2026-09-02] Owner parolası migration'da değil runtime'da ele alınıyor: `ensureOwnerUser()` `ON CONFLICT DO NOTHING` ile satırı açar, ilk başarılı girişte `SITE_PASSWORD_SHA256` ile doğrulanır ve o an bellekteki plaintext scrypt'e çevrilip yazılır. Böylece parola koda/config'e/migration'a hiç girmiyor ve tek kod yolu kalıyor.
- [2026-09-02] Owner istatistiklerinin toplaması SQL yerine saf TypeScript'te (`lib/stats/aggregate.ts`). Gerekçe: doğrulama veritabanısız yapılacaktı; `count(*) FILTER` gibi agregatlar test edilemeyen bir yüzey bırakırdı. SQL üç dar `SELECT`'e indirildi, metrik matematiğinin tamamı birim testli. Kullanıcı sayısı küçük olduğu için maliyet önemsiz.
- [2026-09-02] Owner ekranında yalnızca sayı gösteriliyor; `highlights.exact_text` ve `saved_places.preview_text` hiç seçilmiyor. Gerekçe: bunlar okurun kendi seçtiği pasajlar, minimum veri ilkesi.
- [2026-09-02] `users.last_login_at` tek sütun olarak eklendi; IP, user-agent veya giriş geçmişi tablosu eklenmedi. "Hesap açıldı ama hiç girilmedi mi?" sorusunun başka cevabı yok ve `users` yeni tablo olduğu için mevcut veri üzerinde migration riski sıfır.

- [2026-09-02] Vercel'de migration `drizzle-kit migrate` ile değil, kendi runner'ıyla (`scripts/migrate.mjs`) build adımında uygulanıyor. Gerekçe: canlı DB 0000'ı bir migration journal'ı olmadan almış; `drizzle-kit migrate` baseline'ı tekrar oynatmaya kalkıp "already exists" ile build'i kırardı. Runner kendi `app_migrations` tablosunu tutar, `reading_progress` varsa 0000'ı baseline kabul eder, duplicate_table/object/column hatalarını "zaten var" sayar, gerçek hatada exit 1 verip deploy'u kırar. `DATABASE_URL` yoksa temiz atlar (lokal ve DB'siz preview build'leri bozulmasın).


### Okuma çıpası neden jsonb tek sütun (2026-09-02)
Çıpanın beş alanını beş ayrı kolona açmak yerine `reading_anchor jsonb` seçildi: migration
tek `ADD COLUMN`, mapping tek `safeParse`, ve çıpanın şekli ileride değişirse şema
değişmiyor. Sunucu okuma yolunda `readingAnchorSchema.safeParse` ile yeniden doğruluyor,
böylece elle düzenlenmiş bir satır istemciye yarım nesne olarak ulaşamıyor.

### Ayar paneli neden viewport'a sabitlendi (2026-09-02)
Tetikleyiciye göre `absolute right-0` konumlanma, 640–800px arasında panelin sol kenarını
viewport dışına taşırıyordu. Genişliği kısıtlamak yerine panel `sm:` üstünde viewport'a
sabitlendi; mobilde zaten alt sayfa. Böylece hiçbir genişlikte taşma matematiksel olarak
mümkün değil.

### Batch 10 başlıkları neden Türkçeleştirildi (2026-09-03)
- 43 "İndeksleme" → "Dizinleme": terim defteri "dizin"i 41/42'de kurmuştu ve gövdede "indeksleme" hiç geçmeyecekti (başlıktaki terimin gövdede kurulması kuralı). 44 "Chunking, Rerank" → "Parçalama, Yeniden Sıralama": yeniden sıralayıcı 29'da kurulu, parçalama 44'te kuruldu. 46 "Retrieval-Reasoning Sistemleri" → "Getirerek Akıl Yürüten Sistemler": iki terim de defterde. "RAG" kısaltması karar #108 gereği korundu; 47'nin "Function Calling"i o run'a bırakıldı. Bağlayıcı karar #115.
- [2026-09-03] "Renkli satırlar" cümle boyaması yerine tonsuz dönüşümlü satır bandı ("Satır kılavuzu"). Gerekçe: özellik satırı değil cümleyi boyuyor, dört ton dekoratif/oyuncak görünüyordu ve naif bölücü kısaltmalarda yanlış bölüyordu; dönüşümlü bant satır sonundan dönüşte (return-sweep) komşu satırı ayırt ettirir, renksizdir, DOM'a dokunmaz, sayfalı düzende ve üç temada çalışır. Pointer izleyen okuma cetveli etkileşim gerektirdiği, BeeLine gradyanı JS satır tespiti istediği için elendi.
- [2026-09-03] Ürün adı "Yapay Zekâyı Okumak" → "Okuma Odası": iki seriyi (YZ + Boğaziçi CmpE) kapsayan, sloganvari olmayan bir ad. Ana sayfada Sparkles/ikonlu başlıklar, `%0` + bar ve "Yaşayan yol haritası" kalktı; seri ilerlemesi makale başına hücreli 3 px şerit + "3 / 46 tamamlandı" metniyle veriliyor.

### İki serinin editoryal denetimi ve kalıcı kurallar (2026-09-03)
- **Karar:** Denetim tek ana agent (Fable 5.1) ile, workflow/subagent olmadan yürütüldü; kullanıcının görev metni bunu açıkça istedi ve ultracode hatırlatmasına rağmen kullanıcı talimatı üstün tutuldu. Sonuç: iki serinin 73 makalesi ve 186 şekli baştan sona okundu, yalnızca beş minimal gövde düzeltmesi gerekti; korpus kalitesi tutarlı biçimde yüksek.
- **Öğrenilen:** AI SOZLESME v2.0'daki "marka adı sayım değildir" kararı §1'de duruyordu ama editoryal kural olarak §2'ye yazılmamıştı; 1. makale bu yüzden "yüz makale" diyebilmişti. Ders: bir karar makale metnini bağlıyorsa §2 kurallarına da yazılmalı ve mekanik taramayla (grep) kapı hâline getirilmeli. Aynı ders terim defteri için: "gömme" yasağı defterde vardı, taraması yoktu (9 ve 27 kaçmıştı).
- **Öğrenilen:** SOZLESME §3'ün analoji kuralındaki örnek cümleler ("bu benzetme şurada bozulur") üretimde sabit kalıba dönüşmüş (21 kez "Benzetmenin bozulduğu yer şurası… biçimsel karşılığı ise şudur"). Kural içerik gereği + kalıp yasağı olarak normalize edildi (v2.1 §2/§3); geriye dönük üslup düzeltmesi yapılmadı, yalnızca 7 ve 9'daki on satır içi tekrarlar çeşitlendirildi.
- **Öğrenilen:** BOUN makaleleri önceki makalelere numarayla değil konu adıyla gönderme yapıyor ("hash makalesinde"); bu yazılı kural değildi ama seriyi yeniden sıralamaya dayanıklı kılıyor. BOUN SOZLESME v1.1 §2'ye yazıldı. BOUN'da ileri numaralı gönderme yok; AI'da tüm ileri göndermeler vaat defteriyle eşleşti (tarama betiği: scratchpad `fwdrefs.py` mantığı — `(\d{1,3})(?:\\)?\.\s*makale`).
- **Öğrenilen (ortam):** Bash heredoc/`python -c` içinde `\\` çiftleri tek `\`'a iniyor (regex `(?:\\)?` → `(?:\)?` "unterminated subpattern"); regex içeren betikleri Write ile dosyaya yazıp çalıştır. `grep -P` bu ortamda "unibyte/UTF-8 locale" hatası veriyor; Python `re` kullan. Bash çıktıları ~30 KB üstünde dosyaya kaydediliyor; uzun makaleleri `sed -n` ile ≤ ~90 satırlık parçalarda oku.
- **Öğrenilen (OpenWolf):** `.wolf/memory.md` ve `.wolf/buglog.json` bir hook tarafından otomatik dolduruluyor (Edit sonrası "auto-detected refactor" kayıtları); elle yalnızca özet satırı ve gerçek bulgu kaydı eklenmeli, satır satır günlük tutmaya gerek yok.
- **Öğrenilen (Edit aracı):** Bash ile `cat`/`sed` ile okunan dosya Edit için "okunmuş" sayılmıyor; Edit öncesi Read aracıyla (offset/limit ile küçük aralık yeter) okumak gerekiyor.

- [2026-09-04] Seri Batch 11: 47'nin başlığı "Araç Kullanımı: Function Calling" → "Araç Kullanımı: İşlev Çağrısı" (karar #121); 48–50 başlıkları korundu; faz başlıkları katmanına yine dokunulmadı. Kaynak politikası: hakemli olmayan altı kalem (Meta/Anthropic belgelendirmesi, MCP belirtimi, WebGPT, Wallace devri) işaretlenerek kullanıldı; MCP-Universe/LiveMCPBench/MCP Safety Audit yalnızca arXiv olduğu için kullanılmadı (karar #127). Build ve dev sunucusu, paralel oturum görünmese de izole kopyada çalıştırıldı.

- [2026-09-05] Seri Batch 12 (`BATCH=4+1`, 51–54): Faz 6 `agents-and-retrieval` ile açıldı (karar #128); başlıklar değişmedi; "ajan" 51'de tanımlandı (karar #129), "grounding" için 45 kaynak sadakati ↔ 54 öğe konumlandırma ayrımı bilinçli; ultracode açık olmasına rağmen Batch 10 talimatı gereği workflow/subagent kullanılmadı, araştırma+yazım+doğrulama ana oturumda; 58'in başlığındaki "sandbox" için 52'de "kum havuzu" kullanıldı, karar 58'in run'ında.

- [2026-09-05] Batch 13 (55–58): 58'in başlığı "Ajan Güvenliği: İstem Enjeksiyonu ve Kum Havuzu" yapıldı (52'nin "kum havuzu" emsali; karar #135); "hata yerini bulma" (fault localization) 54'ün "konumlandırma"sıyla çakışmamak için seçildi; "ara hedef" (checkpoint) 8'in "kontrol noktası"ndan ayrıldı; MemGPT'nin recall storage'ı "mesaj deposu" (pedagojik "geri çağırma" terimi korundu). Kararlar #135–#141 YOL-HARITASI'nda.

- [2026-09-05] Batch 14 (59–62): Faz 6 kapandı, Faz 7 `safety-and-evaluation` ile açıldı (karar #142); kohort iki kategoriye yayıldı ve `reading-list-groups.test.ts` değişmeden 482 test geçti. Terim: "devir / devretme" (deferral) başlıkta; "reddederek öğrenme" (rejection learning, 59) ↔ "reddetme / ret" (refusal, 62) ayrımı; "hizalama" 61'den itibaren 11'in anlamında (#143); kendi hesabımızla verilen sayılar gövdede işaretlenir (#145). Kaynak: yayın başlığı arXiv'den farklı olan makaleler DBLP aramasında yanlış hit verir (RouteLLM, Skalse, IRD/CIRL) → papers.nips.cc yıl dizini ya da ICLR proceedings hash'i; Semantic Scholar `openAccessPdf` eski dergi makalelerinin açık kopyasını verir (`curl -k`); DBLP `ee` 72 başlıkta yavaş ama takılmaz. SVG: gösterge ile sütun başlığı aynı y bandına konmaz (61-Şekil 3 binmesi denetleyiciden kaçtı, ekran görüntüsünde çıktı). Tarayıcı: JS kaplayıcıdan sonra `screenshot` ilk çağrıda 5 sn zaman aşımına düşer, ikinci çağrı gelir; yerel dosyaya açılmış sekme `navigate` etmez; sekme sınırı var. Ultracode açıkken de workflow/subagent kullanılmadı (kullanıcı talimatı). Kararlar #142–#147 YOL-HARITASI'nda.

- [2026-09-05] Batch 15 (63–66): Faz 7'nin gövdesi, tamamı `safety-and-evaluation`; 61–66 tek öbek, `reading-list-groups.test.ts` değişmeden 495 test. "jailbreak" başlıkta korundu (#108 ölçütü; karar #148); "Constitutional AI" özel ad; "düşmanca" (adversarial) yeni; "danışmanlık" (64) ↔ 59'un "danışman" rolü ve "cevaplama oranı" (65) ↔ 33'ün "kapsama"sı aynı sözcük–başka nesne notlarıyla deftere girdi (#149). 64 koordinatı ödendi, yeni koordinat açılmadı; sıradaki bağlayıcı koordinat 69 (#153). Kaynak: 84 kalemin 30'u hakemsiz — Faz 7'de oran yükseliyor, işaretlenerek kullanıldı (#152); Europe PMC `fullTextXML` Nature OA tam metnini verir; PMLR cilt dizini DBLP 503 verince yedek; COLM kabul sayfası challenge döndü. Render: DOM ölçümü panoda, şekil görüntüleri Playwright betiğiyle (`shots-b15.cjs`) — pano `screenshot`'ı bu run'da hiç güvenilir olmadı; beş SVG binmesi yalnızca PNG'de çıktı. Ultracode açıkken de workflow/subagent kullanılmadı (kullanıcı talimatı). Kararlar #148–#153 YOL-HARITASI'nda.

- [2026-09-06] Seri Batch 16: 68'in başlığındaki "Bio" → "Biyolojik", 70'in "Frontier"ı → "Sınır Model" (YOL-HARITASI kararları #154, #155). Gerekçe: "bio" Türkçede tek başına yerleşik değil ve gövde baştan sona "biyolojik" diyor; "frontier" için 40/61/62'nin yayımlanmış gövdeleri zaten "sınır model" karşılığını kullanıyor. "Siber" ve "benchmark" korundu (yerleşik / defterde Türkçeleştirilmez). Faz başlıkları katmanına yine dokunulmadı; kullanıcı kararı olarak açık borçta duruyor.
- [2026-09-06] Faz 8'in (71–80) kategorisi için hazırlık HANDOFF'a yazıldı: varsayılan öneri `safety-and-evaluation`'ın devamı (61–80 tek öbek olur ama okuma listesi kohort × kategori kırılımıyla ayrı başlıklar gösterdiği için `reading-list-groups.test.ts` değişmez); alternatif yeni bir kategori açmak (`schema.ts` içindeki `CATEGORIES` + `CATEGORY_LABELS` ve iki serinin şema testleri değişir). Karar 71'in run'ında verilecek.
- [2026-09-06] Seri Batch 17 (71–74): Faz 8 `safety-and-evaluation` ile devam (karar #160; 61–74 tek öbek, `reading-list-groups.test.ts` değişmeden 519 test); 73 "LLM-as-Judge" → "Hakem Modeller" (#162), 74 "Mechanistic Interpretability" → "Mekanistik Yorumlanabilirlik" (#163), 71'in "benchmark"ı kaldı (#161). 72 koordinatı ödendi, 74–77 bandının ilk taksidi ödendi, yeni koordinat açılmadı; sıradaki bağlayıcı koordinat 78 (5, 9). 159 kaynak kaleminin 126'sı hakemli (#167); kendi hesabımız yalnızca 71-Şekil 2 (#166). Ultracode açıkken de workflow/subagent kullanılmadı (kullanıcı talimatı). Kararlar #160–#167 YOL-HARITASI'nda.

### Sayfalı okuma deneyimi: çerçeve, hareket ve kontrol yerleşimi (2026-09-06)
- **Karar:** Sayfalı modda pencere hiç kaydırılmıyor; okuma çerçevesi tam bir viewport ve sayfa çevirme tek yol. Bunun bedeli, makale altındaki "Tamamlandı" + önceki/sonraki bölüm bloğunun sayfalı düzende erişilemez hâle gelmesiydi; bu yüzden bu kontroller `lg` üstünde header'a taşındı ve footer yalnızca `lg` altında kalıyor. Alternatif (footer'ı iki yerde birden göstermek) aynı landmark'ı iki kez üretiyordu; header'a mobilde de koymak ise ölçülen 33 px boşluğa sığmıyordu.
- **Karar:** Tek fiziksel hareket = tek sayfa kuralı, "olay sayma" yerine "hareket sonu" modeliyle kuruldu: eşik aşılınca sayfa çevrilir, sonra olay akışı 180 ms sessizleşene kadar hiçbir şey çevirmez. Momentum kuyruğunu ayıklamak için delta büyüklüğü/ivme sezgisi denenmedi; sürtünmeli kuyruk ile ikinci bilinçli itişi ayırt etmenin güvenilir eşiği yok, sessizlik eşiği ise okurun "durup yeniden it" davranışıyla birebir örtüşüyor. Bedeli: tekerleği aralıksız çeviren fare kullanıcısı tek hamlede tek sayfa alır; pager düğmeleri ve ok/PageDown/Space tuşları bu durumda çıkış yolu.
- **Karar:** Sayfalı modda dikey kaydırma kalmadığı için ArrowDown/ArrowUp/PageDown/PageUp/Space da sayfa çeviriyor (yalnızca ok tuşları değil). Aksi hâlde bu tuşlar sessizce hiçbir şey yapmayacaktı.

### Satır kılavuzu neden Highlight API ile çizildi (2026-09-06)
- **Karar:** Bantlar için ne blok arka planı (eski çözüm) ne de mutlak konumlu overlay `div`'leri kullanıldı; her bantlı satır için bir Range üretilip Custom Highlight API'ye verildi. Gerekçe: highlight satırın gerçek mürekkep alanını tarayıcının kendi satır kutusu hesabıyla boyar (justify, heceleme, satır içi öğeler, sütun kırılması dahil), DOM'a hiçbir düğüm eklenmez, z-index/stacking context kurcalanmaz ve metin seçimi, linkler, okuma çıpası, işaret highlight'ları etkilenmez. Overlay yaklaşımı uzun makalede yüzlerce ek düğüm ve sayfalı düzende ayrı koordinat matematiği demekti.
- **Bedeli:** `CSS.highlights` yoksa kılavuz hiç çizilmiyor (yanlış çizmek yerine). Uygulama zaten işaretler için aynı API'ye bağlı; eski hatalı gradient yedek olarak bırakılmadı.
- **Doğrulama biçimi:** Bantlar (okuyucunun Range'leri) ile satırlar (bloğun kendi rect'leri) iki ayrı uçtan hesaplanıp karşılaştırılıyor; e2e testi bant sayısı = beklenen, çok satırlı bant = 0, satır dışına taşma = 0, yanlış satır = 0 ve en dar bandın sütunun yarısından küçük olduğunu doğruluyor.

### Çizimler neden kaba sığdırıldı, tablolar neden kademeli daraltıldı (2026-09-06)
- **Karar:** Diyagramlarda okunabilirlik tabanı (34rem) kaldırıldı ve şekil her zaman kabına sığıyor. Gerekçe: taban, sayfalı düzendeki her şekli ve telefondaki her şekli varsayılan olarak yatay kaydırmaya mahkûm ediyordu; kullanıcı için "şeklin tamamının bir bakışta görünmesi" kaydırmasız okunabilirlikten önce geliyor. Bedel açıkça kayıtlı: sayfalı sütunda etiketler ~7 px, telefonda ~6,6 px; ayrıntı için tarayıcı yakınlaştırması açık (uygulama `user-scalable` kısıtlamıyor).
- **Karar:** Tablolarda ölçekleme yok; sırasıyla dolgu, başlık satırı ve yazı boyutu feda ediliyor, kelime bütünlüğü hiç feda edilmiyor. Kalan 5–6 sütunlu sayı tabloları telefonda kendi kaydırmasında kalıyor (istisnai içerik).
- **Doğrulama:** İki serinin (`/seri` ve `/boun`) üç makalesi × dört yapılandırma (masaüstü akış, sayfalı, tablet, telefon) e2e testinde ölçülüyor: hiçbir şekil kabından taşmıyor, etiket boyutu 5 px'in altına düşmüyor, telefonda ≤4 sütunlu hiçbir tablo taşmıyor, diğer genişliklerde hiçbir tablo taşmıyor ve belge hiç yatay kaymıyor.

### Batch 18: venue doğrulaması DBLP'siz yeniden kuruldu (2026-09-09)
- **Karar:** Seri künyelerinin hakemlilik doğrulaması artık tek bir servise (DBLP) bağlı değil; üç bağımsız kanalın kesişimine dayanıyor (konferans dizin sayfaları, arXiv `comment`/`journal_ref`, PDF yayın satırı) ve dördüncü kanal olarak Crossref DOI'li mecralar için kullanılıyor. Gerekçe: DBLP bir bot doğrulama katmanının arkasına geçti ve bu run'da hiç kullanılamadı.
- **Ölçülen kazanç:** Düzen altı künyeyi düzeltti (Kantamneni ve AxBench ICML 2025, Paulo & Belrose ve Heap ICLR 2026, Ruan NeurIPS 2024, Hernandez COLM 2024) ve 84 kaynağın 72'sini hakemli olarak doğruladı — serinin en yüksek oranı.
- **Bilinen boşluk:** COLM'un kabul listesi hiçbir kanaldan doğrulanamıyor; COLM şablonuyla dağıtılan bildiriler hakemsiz sayılıyor (Batch 17'deki Krumdick kararının aynısı, Batch 18'de Snell'e uygulandı).

### Batch 9 (BOUN 28-30): birincil kaynak, alt metin ve render tuzakları (2026-09-10)
- **Karar:** BOUN serisinde ilk kez ders kitabı yerine **problemi ortaya atan özgün metinler** birincil kaynak yapıldı (Dijkstra EWD 123 ve EWD 310, Lamport 1977). Kazanç somut: kritik kesimin üç koşulu, P/V tanımları ve "bekleyen uyuyabilir" argümanı ikinci elden değil kaynağından alındı; ayrıca OSTEP'in filozofları Dijkstra'ya bağlayan atfının kaynakla uyuşmadığı görüldü ve makale bu farkı açıkça yazdı. **Bedeli:** EWD PDF'leri taranmış görüntüdür (metin katmanı yok), arşivin HTML transkripsiyonları kullanılmalıdır.
- **Do-Not-Repeat — alt metin şekli anlatmak zorundadır:** Diyagram ekran görüntüleri tek tek incelenmeden alt metne güvenilemez. Bu run'da üç alt metin, şekilde **olmayan** bir etiketi anlatıyordu ya da altta duran bir sayıyı "sağında" diyordu. İçerik ve SVG denetleyicileri bu sınıfı yakalamaz; yalnızca görsel inceleme yakalar. Gövde düzeltilince `sync-series-hashes --write` tekrar çalıştırılmalı ve dev sunucusu yeniden başlatılmalıdır.
- **Do-Not-Repeat — Server Action girişi:** `Promise.all([page.waitForNavigation(), click()])` deseni bu uygulamanın giriş formunda **çalışmaz** (POST bir belge gezinmesi değildir); `ctx.cookies()` boş döner. Doğrusu tıklayıp `page.waitForURL(...)` ile hedefi beklemektir. İkinci tuzak: `waitForURL(/\/boun$/)` giriş sayfasının kendi URL'sine (`/login?next=/boun`) de uyar — predicate kullan.
- **Do-Not-Repeat — kırmızı `pnpm test` her zaman test hatası değildir:** Bu makinede paralel oturum varken worker havuzu `Zone Allocation failed - process out of memory` verebiliyor. Aynı ağaçta tek fork ile (`--pool=forks --poolOptions.forks.singleFork`) 599/599 geçti. Kırmızı görünce önce tek forkla tekrarla, sonra hata ara.
- **Yöntem kazancı:** İddiaları kaba kuvvet **durum uzayı taramasıyla** doğrulamak bu konu ailesinde çok verimli: bayrak kilidi (57 durum, ihlal var) / test-and-set (5 durum, yok), filozoflar naif (82, kilitlenme var) / asimetrik (70, yok), üretici-tüketici kilit içte (10, yok) / dışta (14, var). Sayılar hem makalenin kanıtı hem de okurun yeniden üretebileceği bir alıştırma oldu.

- **2026-09-10 — AI serisi Faz 11'in kategorisi `foundations` (karar #209).** Alternatifler
  `safety-and-evaluation` (61-80: modelin guvenligi ve degerlendirilmesi) ve `case-studies` (114-115 icin
  ayrilmis) idi. Faz 11 (98-102) literaturun kendisini konu ediniyor: nasil okunur, nasil tasarlanir, nasil
  olculur, nasil tekrarlanir. Kategori konuyu degil **katmani** adlandirdigi icin (karar #200) ve bu katman
  temel oldugu icin `foundations` secildi. Sonuc: okuma listesinde `foundations` yine iki obek (1-5, 91-98).
- **2026-09-10 — 98'in basligi "Paper Nasil Okunur" yerine "Bir Calismayi Okumak" (karar #210).**
  "Makale" kullanilamazdi cunku seri kendi birimlerine makale diyor; "calisma" sozcugu seri boyunca zaten
  bu anlamda kullaniliyordu, dolayisiyla yeni terim kurulmadi. Faz 11'in roadmap aciklamasi da guncellendi.

- [2026-09-11] BOUN Batch 11, kategori karari: makale 36 `supporting-fundamentals` klasorune girdi. Sozluk
  `schema.ts`'te, etiket `labels.ts`'te zaten tanimliydi; klasor acmak disinda **kod degismedi** ve `/boun`
  girisinde "Destekleyici Temeller" grubu kendiliginden gorundu. Kalan makalelerin kategorisi belli oldugu
  icin seride baska kategori karari kalmadi (37–39 `supporting-fundamentals`, 40–41 `interview-method`).
- [2026-09-11] BOUN Batch 11, terim kararlari: *seek time* icin "arama" 11. makaleden beri *search* demek
  oldugu icin **"iz degistirme suresi"**; *availability* icin "erisilebilirlik" 16'dan beri *reachability*
  demek oldugu icin **"kullanilabilirlik"** secildi. Ikisi de metinde gerekcesiyle soylendi (SOZLESME §2).
- [2026-09-11] BOUN Batch 11, kapsam duzeltmesi: makale 37'nin resmi dayanagi **CMPE244 *Computer
  Organization***'dir; CMPE240'in adi *Digital Systems*'tir. Yol haritasi bunu "CMPE240/244 sinyali" diye
  belirsiz birakiyordu; ARASTIRMA §16'da ikisinin de katalog tanimi birebir kayitli.

- [2026-09-11] AI serisi Batch 24 (99-102, `BATCH=4+1`): **Faz 11 kapandi**, kategori sorusu yoktu (99-102
  `foundations`, karar #219), level `advanced` kaldi. **101 bagalayici koordinati odendi ve vaat defterinde
  acik numarali koordinat kalmadi**; 33/40'in dort batch'tir devreden pass@k + gorev ufku tekrari ile 93'un
  numarasiz yanlilik/oynaklik isareti de 101'de tahsil edildi. Basliklar: #217 (99 "Baseline, Ablation" ->
  "Taban Cizgisi, Ablasyon"), #218 (102'den gereksiz "Reproducibility" cikarildi). Kararlar #217-#224.
  Ultracode acik olmasina ragmen workflow/subagent kullanilmadi (kullanici talimati).
- **Ogrenilen (Batch 24) - bir koordinat odenirken en yakin yayimlanmis makalenin TAMAMI okunmali.** 71 zaten
  standart hatayi, istatistiksel gucu, tohum gurultusunu ve merkezi limit uyarisini kurmustu; 101 bunlari
  tekrarlamak yerine uzerine karar katmanini koydu (hipotez kurulumu, test secimi, eslestirme, oynaklik
  kaynaklari, coklu karsilastirma, tahminci yanliligi). Ayni risk 106 <-> 89'da (cati cizgisi) ve 103 <-> 6/7'de.
- **Ogrenilen (Batch 24) - terim defteri yazimdan ONCE taraninca iki cakisma onlendi.** "rastgele arama" 63'te
  bambaska bir nesne icin kullanilmisti (istem uzayinda uyarlanir saldiri) -> 99'da acikca ayrildi; "onyukleme"
  89'da "tahmini onyukleme" olarak geciyor -> bootstrap icin **kullanilmadi**, yerine "yerine koyarak yeniden
  ornekleme" + 97'nin torbalamasina bag kuruldu.
- **Ogrenilen (Batch 24) - sentez makalesinde eksik olan sey icerik degil tez.** 100'un ilk taslagi 1.169
  kelimede kaldi; eklenen sey ozet cumleleri degil zincirin kendisi oldu (fatura / amacin yazilisi / disariya
  baglanma omurgalari + terim cakismalari). Tez yazilinca kelime kendiliginden geldi (2.018).
- **Do-Not-Repeat (2026-09-11) - OpenReview API artik 403.** Batch 23'te 429 verip 7 sn beklemeyle calisiyordu;
  Batch 24'te hem `api.openreview.net` hem `api2.openreview.net` dogrudan 403. **Yeni OpenReview kimligi yazma;**
  ICLR icin `proceedings.iclr.cc/paper_files/paper/<yil>` dizinini kullan. Calisan dizinler: papers.nips.cc,
  proceedings.mlsys.org, proceedings.mlr.press, aclanthology.org, jmlr.org, ojs.aaai.org. PLOS tam metni
  `journals.plos.org/plosone/article/file?id=<doi>&type=printable` ile iniyor.
- **Ogrenilen (Batch 24) - Playwright kaplayicisina sayfanin kendi arka plan rengi verilmeli.** `#shotbox`
  div'ine `getComputedStyle(document.body).backgroundColor` atanmazsa koyu temadaki sekiller beyaz zeminde
  cikiyor ve inceleme yaniltiyor.
- **Karar (Batch 13, 2026-09-12) - seri kapanisinda "Sirada ne var" bolumu SILINMEDI, anlami
  degistirildi.** Icerik denetleyicisi bu basligi zorunlu kiliyor; 41'de bolum "siradaki makale yok,
  siradaki sey senin kendi turun" diyor. Alternatif (denetleyiciyi gevsetmek) reddedildi: kural iki
  seri icin ortak ve tek makale icin zayiflatilmamali.
- **Karar (Batch 13) - 40 ve 41'in Ingilizce karsiliklar listesi TEKRAR LISTESI oldugu soylenerek
  birakildi.** SOZLESME §2 "yalnizca o makalede kurulan terimler" diyor; sentez makaleleri yeni terim
  kurmuyor. Listeyi bosaltmak yerine ne oldugu metinde adlandirildi — gloss taramasi ikisinde de
  sifir gloss buldu ve bu bir eksiklik degil, sentez makalesinin beklenen sonucudur.
- **Karar (Batch 13) - 41'deki borclarin ucu ODENDI, dokuzu SORU BICIMINDE kapatildi.** Odenenler kisa
  ve somut oldugu icin secildi (Boole devresinin kapi sayisi, d-yollu heap'in uc d degeri, en uzun
  artan alt dizi). Hepsini yeniden anlatmak makaleyi kelime bandinin disina tasirdi; HANDOFF zaten
  "41 borclari soru bicimide sorabilir" diyordu.
- **Karar (Batch 13) - 41'in matrisi bos birakildi, takvim ise kaynak sayilarini tasiyor.** Matriste
  tek bir uydurma sayi yok (hucreleri okur doldurur); takvimdeki 8. gun kaynaktan, 20. ve 30. gun
  turlari **acikca "kendi genisletmem"** diye hem govdede hem sekilde isaretlendi.

- [2026-09-12] AI serisi Batch 26 (107-110, `BATCH=4+1`): **Faz 13 kapandi, Faz 14 acildi.** Kategori karari
  bolunmus atamayla verildi (#233): 110-113 ve 116-118 `multimodal-and-future`, **114-115 `case-studies`**.
  109'un basligi Turkcelestirildi (#234: Checkpoint -> Kontrol Noktasi, Spike -> Sicrama). Kararlar #233-#239;
  sonraki numara #240. Ultracode acik olmasina ragmen workflow/subagent kullanilmadi (kullanici talimati).
- **Ogrenilen (Batch 26) - bir borcu oderken borcun verildigi makalenin KOMSULARI da okunmali.** 107 uc ayri
  makaleyle cakisma riski tasiyordu (8'in eksen adlari, 85'in hepsi-hepsiye iletisimi, 89'un kesim bandi) ve
  ucu de okundu. Sonuc: 85 tekrarlanmadi, dort eksenin YANINA ayri bir eksen olarak yerlestirildi; 89'un
  kesim bandi tekrarlanmadi, olculmus iki sayinin (892 GB/s <-> 12,9 TB/s) yerlestigi eksen oldu.
- **Ogrenilen (Batch 26) - bir sonucu kaynaktan almak yerine yeniden turetmek daha iyi.** Young'in 1974
  kontrol noktasi formulu uc satirda turetildi; turetme metinde durunca okuyucu delta'yi degistirip tabloyu
  kendisi kurabiliyor ve kaynagin soylemedigi sonuc goruluyor: karekoklu yapi yuzunden asil kaldirac aralik
  degil kaydin maliyeti.
- **Do-Not-Repeat (2026-09-12) - sekil numaralari govde sirasina gore artmak zorunda.** 110'a sonradan sekil
  eklenirken "Sekil 3" diye yazildi ve mevcut "Sekil 2"nin onune dustu; `check-series-content.cjs` yakalar
  ama iki referans cumlesi de elle duzeltilmek zorunda kaldi. Sekil eklerken numarayi VE referans cumlesini
  birlikte kaydir.
- **Do-Not-Repeat (2026-09-12) - `svgcheck` benzeri ozel olcerler yalnizca yeni batch'in klasorlerine
  calistirilmali.** Butun `content/series/assets/*/*.svg` uzerinde calistirilinca 125 eski dosyada "kusur"
  raporladi; repo kapisi (0,55 carpan) ile ozel olcer (0,58) farkli tahmin ettigi icin eski makaleler
  gurultu uretiyor.
- **Do-Not-Repeat (2026-09-12) - scratchpad betigini `cd scratchpad && python x.py && grep ...` biciminde
  zincirleme.** Ayni komuttaki `grep` de scratchpad'de arar ve "No such file" verir; dogrulama ayri komutta
  yapilmali. (Uzun Python'u Write ile scratchpad'e yazma kurali yine dogrulandi: tek tirnak iceren metinlerde
  Bash heredoc ayristirma hatasi veriyor.)
- **Ogrenilen (Batch 26) - terim defteri yazimdan once tarandi ve uc cakisma onlendi.** "Cekirdek" seride
  zaten uc nesne tasiyordu (10 cekirdek ornekleme, 97 cekirdek fonksiyonu, 26/89 hesap cekirdegi);
  dorduncusu uydurulmadi, alan yazininin adi benimsendi ve gerekce YAYIMLANMIS GERCEKTE bulundu - 85
  "blok-seyrek cekirdekler" derken zaten bu anlami kullanmisti (SOZLESME §8). "Sicrama" 74/78'de yetenek
  egrisinindi -> 109 niteleyiciyi hic dusurmedi ("kayip sicramasi"). "Hat" 8 ve 41-50'de pipeline anlaminda
  kullanildigi icin 107 "boru hatti" bilesigini secti.

- [2026-09-13] **BOUN bakim run'i: eksik zorunlu bolumler duzeltilmedi, kullanici kararina birakildi.**
  Editoryal tarama bes makalede (2-6) zorunlu "Ingilizce karsiliklar" satirinin, makale 1'de ise
  "## Mulakatta nasil gorunur" bolumunun tamamen eksik oldugunu buldu (SOZLESME §2). Bunlar Batch
  0-1'den beri boyle ve **icerik denetleyicisi bu kurallari zorlamiyor**. Duzeltmek yayimlanmis
  makalelere **yeni metin yazmak** demek; TRIGGER'in bakim kapsami ise yazim hatasi, bozuk baglanti
  ve render kusurudur. **Karar: dokunulmadi, HANDOFF'ta karara bagli kalem olarak kaydedildi.**
  Makale 2'nin bolum basligi ("## Bu makalenin mulakattaki karsiligi") yalnizca ad degisikligi
  oldugu icin duzeltildi.

### İki serinin tam korpus yenilemesi: işaret, hash ve şekil politikası (2026-09-25)

Kullanıcı iki serinin bütün yazılarının yeniden değerlendirilmesini, düzeltmelerin uygulanmasını ve
"yenilendi" işaretini istedi. Kararlar (AI #247–#253): işaret yalnızca okurun anladığı şey değiştiğinde
konur (43 AI + 7 BOUN yazı), not somut ve ≤ 200 karakter; hash LF-normalize edildi ve bütün hash'ler
yeniden yazıldı; şekil tabanı 1'e indi çünkü "en az 2" kotası kutu içi düzyazı/tablo şekiller
üretiyordu; alt metinler toplu kısaltılmadı (ileriye dönük ≤ 120 hedef, 200+ uyarı); 78'in olgusal
olarak yanlış başlığı tek başlık istisnası. Reddedilen seçenek: işareti content_hash değişiminden
otomatik türetmek — typo düzeltmesini de "yenilendi" gösterirdi.

### Okuma Odası ekran ekran UX turu (2026-09-25)

- **Karar — ilerleme faz faz çizilir, bölüm bölüm değil.** 114 hücreli şerit telefonda ~1 px'lik
  noktalara dönüşüyordu. `src/components/series/phase-progress.tsx` fazı yol haritasındaki planlanan
  bölüm sayısı kadar geniş bir parça, doluluğu tamamlanan oranı, "buradan devam" konumunu ince bir
  dikey çizgiyle çizer; sayılar hep yanında yazılıdır (şerit aria-hidden). 5 fazda da 14 fazda da okunur.
- **Karar — "sıradaki" tek kuraldan gelir:** `src/lib/content/series-progress.ts` `nextStep`: yarım
  bölüm varsa EN SON ziyaret edilen (ilk sıradaki değil — yıllar önce açılıp bırakılan 5. bölüm
  38'i gölgelemesin), yoksa okuma sırasındaki ilk bitmemiş bölüm (sıra dışı okunan 52 sıçratmasın).
  Ana sayfa kahramanı, seri satırları ve `/seri` CTA'sı aynı fonksiyonu kullanır; son okunan bölüm
  bitmişse kahraman "Sıradaki bölüm"ü önerir.
- **Karar — okuma listesi seride fazlara göre gruplanır** (`ReadingList` `phases` prop'u); "Sınıflandırma
  NN" üretim kohortu okura anlamsızdı. Arşiv (`/read`) fazsızdır ve kohort gruplamasını korur; iki e2e
  ("Sınıflandırma 00 · 18 makale") ona bağlı.
- **Karar — seri bölüm başlığı `.prose-reader` DIŞINDA** (`chapter-header.tsx`): vurgular ve okuma çıpası
  `.prose-reader` textContent'ine göre ofset tutar; içeri konan bir başlık her ofseti kaydırırdı. Aynı
  sebeple şeklin büyütme düğmesinde metin düğümü yoktur (yalnızca aria-label + simge). Sayfalı düzende
  başlık sütun üstüne konmaz (her sayfadan yükseklik yer, gizlense de reflow'u bozar); başlık araç
  çubuğunda durur.
- **Karar — şekil: satır içinde bütün, istek üzerine ayrıntı.** 2026-09-06'daki "kaba sığdır" kararı
  korunur; `figure-viewer.tsx` şeklin kopyasını portal'da tam ekran açar, sığdırma genişliği 600 px'in
  altındaysa büyütülmüş (≥900 px) ve kaydırılabilir başlar. Portal olduğu için `main` üzerindeki wheel
  paging görmez; `reader-pager` `[role='dialog']` içindeki tuşları artık yok sayar.
- **Karar — ince tipografi tek açılımın arkasında** ("İnce ayarlar": kalınlık, paragraf aralığı, girinti,
  harf aralığı, heceleme). Şema ve kayıt değişmedi; değiştirilmiş ince ayar sayısı kapalıyken görünür.
- **Bilinçli dokunulmayan:** `measure.standard = 84ch` (masaüstünde ~87 karakter/satır ölçüldü) kullanıcının
  f77ea49 commit'indeki açık seçimi; iki yana yaslı + heceleme kararı (2026-09-03).
- **Öğrenilen — Tailwind utility adı ile tema sınıfı çakışabilir:** `.sepia` tema sınıfı Tailwind'in
  `sepia` filtre utility'siyle aynı adı taşıdığı için `<html class="sepia">` bütün sayfaya
  `filter: sepia(1)` alıyordu. Hesaplanan `background-color` doğru göründüğü için "body rengini ölç"
  doğrulaması bunu kaçırıyordu; tema doğrulamasında `getComputedStyle(html).filter` ve piksel örneği de
  bakılmalı. Çözüm `blocklist: ["sepia"]`.
- **Öğrenilen (ortam):** Bu turda üç oturum aynı ağaçta çalıştı (editoryal yenileme, okuma sıfırlama/
  resetVersion, bu UX turu). `reader-shell.tsx` benim düzenlememden dakikalar sonra başka oturumca
  değişti; ortak dosyada her düzenlemeden önce yeniden oku. `merge.test.ts` tip hatası o oturumun yarım işiydi.
- **Öğrenilen (araç):** Git Bash'te `node script.mjs /` gibi eğik çizgiyle başlayan argüman Windows yoluna
  çevrilir ("http://localhost:3220C:/Users/…"); `MSYS_NO_PATHCONV=1` gerekir. Yalıtılmış kopya için
  `.claude/launch.json`'a bash + `next dev <port>` girdisi ekleyip `preview_start` ile başlatmak çalışıyor;
  dev sunucusu çok sayıda Playwright bağlamı altında `ERR_MEMORY_ALLOCATION_FAILED` ile düşebiliyor,
  çekimleri küçük parçalara böl.
- **Do-Not-Repeat [2026-09-25]:** Ekrandaki etiketi ölçen testte `textContent` kullanma; sr-only metin
  sayıma girer (reader-resume "toolbar still shows which chapter" testi bu yüzden 102 px "gerekli" dedi).
  Görünür kırpılmayı `scrollWidth > clientWidth` ile ölç.
- **Öğrenilen (inceleme sonrası):** Tailwind v3 `@layer components` gerçek bir CSS cascade layer
  üretmez (derlenmiş CSS'te `@layer` yok); dışarıdaki bir `@media print` kuralı katmanlı sanılıp
  özgüllükte kaybedebilir. Yazdırma/tema geçersiz kılmalarında seçiciyi ekran kuralı kadar özgül yaz.
  Bağımsız inceleme ajanı ayrıca şekil görüntüleyicide odak tuzağı sızıntısını yakaladı (başlığa
  tıklayınca odak body'ye düşüp sayfalı metni çeviriyordu): dialog köküne `tabIndex=-1` ve Tab
  işleyicisinde dışarıdaki odağı içeri alma.
- **[2026-09-25] Okuma sıfırlama tasarımı:** Kullanıcı "anil için tüm okumalar sıfırlansın" dedi. Canlı Neon'a erişim yok ve prod salt okunur kuralı geçerli, bu yüzden SQL betiği yerine owner-only `/yonetim/[userId]` → "Okuma geçmişini sıfırla" özelliği eklendi. Migration `vercel-build` içinde otomatik uygulanır; kullanıcı deploy edip kendisi basar. Yalnız SQL DELETE reddedildi: cihaz kopyaları kalıyordu. Tombstone kolonu da reddedildi: tüm tüketicilerde filtre gerektirirdi. Sayaç tabanlı `reset_version` (saatsiz) seçildi. Yer imi ve işaretler varsayılan korunur, kutucukla silinir. Tek sınırlı doğrulama workflow'u (3 lens) iki bağımsız ajanla aynı orta bulguyu (bayat restore) yakaladı.
- **[2026-09-26] AI serisi Batch 28 — seri kapanışı:** 115–118 yayımlandı; `+1` seriyi tamamlanmış state'e aldı (#254), TRIGGER bakım kipine geçti, `/seri` footerNote seri sayısı dili kullanmadan değişti. 49/53 işaretinin iki okuması 115'te ödendi (#255); 49'un "must" çevirisi bilerek değiştirilmedi (#256); 58/71/108/1/80'de revizyon işaretsiz künye/atıf düzeltmesi (#257). Model çöküşünün "replace" düzeni "yerine koyma" değil "değiştirme" (33/99 ile çakışma). İki sınırlı workflow (araştırma + doğrulama), yazım ve kabul ana oturumda.
- **[2026-09-26] BOUN bakım run'ı 2:** Makale 1 mülakat biçimi düzeltmesi için "gözden geçirildi" işareti aldı (önemli iddianın düzeltilmesi), 40 almadı (açılıştaki yan cümle). 7'nin "yapısal tümevarım" başlığı korundu (seri 17'de de aynı adı kullanıyor; SOZLESME §12 başlığı yalnızca olgusal hatada değiştirir). 29'daki `kilit-merdiveni.svg` iz/zaman çizelgesi sayıldı, makalenin tek SVG-tablosu `bekleme-ve-semafor.svg`. 41'in Cepeda tablosu SVG'den Markdown'a taşındı (makalede iki SVG-tablo olmasın diye). 20'nin T(n)/n dizileri yeniden üretilemediği için n < 2 iken T(n) = n tabanlı gerçel modelin sayılarıyla değişti ve model metne yazıldı. İki sınırlı workflow (biri oturum kapanınca yarıda kaldı ve yalnızca eksik üç küme yeniden koşuldu); bütün düzeltmeler ana oturumda doğrulanıp uygulandı.
- **[2026-09-27] AI serisi bakım run'ı 2:** 66 (Persona Vectors → NeurIPS 2026'ya kabul) ve 73/76/77/78 (ölü ya da yanlış bağlantı, künye başlığı) işaretsiz düzeltildi; 68, Costello ve ark. için Science'ın endişe notu eklendiği için "gözden geçirildi" işareti aldı (kanıt sınırı, SOZLESME §12) ve not run 1'in Salvi notuyla birleştirildi. Borç (d) (105 Şekil 1) bilgi notuna indi: mikro-GPT kodu yok ve şartname başlatmayı sabitlemiyor, yeniden koşmak soruyu çözemez. Borç (e) (92 LASER) de bilgi notu: kaynağın iki sürümü aynı tutarsızlığı taşıyor. 66'nın iki SVG-tablosu yeniden çizilmedi, aday listesine yazıldı. Kararlar #270–#274, sonraki #275.
- **[2026-10-21] Güven Sınırı serisi run 1 (`BATCH=2+1`):** Ad "Güven Sınırı: Güvenli Yazılım Mühendisliği", rota `/guvenlik`, okuma verisi kimliği `guvenlik` ("OWASP" rota/seri adı olmadı: seri OWASP yayını değil, kapsamı listelerin ötesinde). 16 yazı / 7 faz (tavan 20), hepsi `advanced`; kategori sözlüğü fazlarla örtüşür. İlk iki yazı OWASP merkezli ve örtüşmesiz: 1 Top 10:2025'in ölçtüğü/ölçmediği, 2 A10:2025 hata yolunda fail-open/fail-closed (A01 yetkilendirme yazısıyla örtüşeceği için seçilmedi). Kontrol kutusu "Teşhis et", kapanış "## Karar kartı" (8 alan). Platform: `SERIES_IDS` + kapsamlı `Record`, bilinmeyen seri sıfırlaması kaydı düşürmez, `0005` tek atomik ifade ve uygulanmadı, kayma bekçisi testi. Karar kaydı `docs/seri-guvenlik/YOL-HARITASI.md` #1–#13; sıradaki run yazı 3–4, kohort 1.
- **[2026-10-21] Güven Sınırı müfredat revizyonu (Git/GitHub hattı):** Yeni yazı üretilmedi, trigger çalıştırılmadı. Ad "Güven Sınırı: Güvenli Yazılım ve Kaynak Kod Yönetimi" (rota/kimlik `guvenlik` aynı). Plan 25 = 16 güvenlik + 9 Git/GitHub, 10 faz ↔ 10 kategori (+`version-control`, `collaboration-and-delivery`, `organization-governance`). 1–4 yerinde (2'nin bağlayıcı köprüsü), Git hattı 5–13 kesintisiz (model, uzak depo, birleştirme, geri alma, ekip akışı, sürüm/dağıtım, erişim, ruleset, makine kimlikleri/Actions), eski 5–16 → 14–25. 20'ye sığdırma (4 Git yazısı) ve ayrı seri reddedildi; yönetici vakaları ilgili yazılara dağıtıldı. SOZLESME v1.1, karar #14–#22; sonraki trigger yine 3–4'ü üretir, 4'ün köprüsü Git'e döner.

- **[2026-10-21] Güven Sınırı run 2 (`BATCH=2+1`):** Yazı 3 (tehdit modelleme: önizleme hattı, DFD, STRIDE, tehdit → ASVS → test tablosu) ve 4 (güvenli varsayılanlar: dört yapılandırma bulgusu, açılış denetimi, kayma, saldırı yüzeyi envanteri) kohort 1 olarak yayımlandı; ikisi de 2'nin belge ürününde (karar #23). "Depo" yalnız kod deposu (#24); 4'ün köprüsü Git hattını XXE düzeltmesinin yeriyle açtı, "dal (branch)" 4'te geçerken kuruldu (#25); sürüme bağlı ürün iddiaları tarihlendi (#26); beş sütunlu tablo telefonda kayar, e2e kuralına uygun (#27). Sıradaki run 5–6, kohort 2.
- **[2026-10-21] Güven Sınırı run 3 (`BATCH=2+1`):** Git hattı açıldı: yazı 5 (Git'in zihinsel modeli: commit, işaretçi, üç alan, ulaşılabilirlik, imajın revision kaydıyla sürüm kapısı) ve 6 (uzak depo: üç `main`, fetch/pull/push'un taşıdığı ref, ıraksama ve iki ret) kohort 2. Deterministik deney deposu iki yazıda aynı kimlikleri verir (#28); komut bloğu altı öğeyi başlık yorumunda taşır ve her blok yayından önce temiz klasörde birebir koşturulur (#29); OCI annotation = "ek açıklama" (#30); sürüm kapısı köken bilgisine dayanır, 1 "yok" ve 2 "karar alınamadı" ayrı (#31); GitHub "Branches" adresi (#32); zaman çizelgesi (#33); "Kendi organizasyonunda" kutusu yalnız GitHub ayarı önerildiğinde (#34). Sıradaki run 7–8, kohort 3.
- **[2026-10-21] Güven Sınırı run 4 (`BATCH=2+1`):** Git çekirdeği fazı kapandı: yazı 7 (birleştirme tabanı, rebase'in yeni kimliği, GitHub'ın üç yöntemi aynı ağaç/üç geçmiş, paylaşılmış dal birleştirme commit'iyle, squash'tan sonra yaşayan dal vakası) ve 8 (revert/reset, reflog ve ayrık HEAD, silinen dal vakası, zorla push'ta kira tuzağı ve `--force-if-includes`, `main`'e yanlışlıkla birleştirme vakası) kohort 3. Üç son deneme dallarında, dal birleştirme commit'i almadan önce (#35); `olarak` yardımcısı (#36); "zorla push" 7'de gloss'landı (#37); "günlük" yalnız reflog (#38); yönetici vakası bölüm içinde italik dört adım (#39); Teşhis kanıtı aynı dünyada (#40); dolaylı birleştirme 8'de (#41); deney tabanı 9'a (#42); kutu 7'de var, 8'de yok (#43). Sıradaki run 9–10, kohort 4, `collaboration-and-delivery` ilk kez.
- **[2026-10-26] AI serisi bakım run 3:** Yarım kalan sabah oturumunun taraması yeniden kullanıldı; dokuz doğrulama + üç diff denetimi ajanı (salt okunur), bütün kararlar ana oturumda. Politika: bir çalışma bir kimlik (arXiv ↔ resmî kayıt farkı birleştirilir, 19 çalışma); aynı DOI'nin takma adları ve klasik eserlerin çalışan ücretsiz kopyaları ikinci kimlik sayılmaz (değişmez); künyenin yazar/başlığı bağlandığı sürümü izler; COLM 2026'dan itibaren bağlantı `proceedings.colm.cc` (2024/2025 arXiv geleneği değişmedi); ICLR 2024–2025'te betikle doğrulanabilen `proceedings.iclr.cc`. Ad değişikliğinde künye resmî kaydın adını taşır, gövde kişinin bugünkü adını kullanır (Rimsky/Panickssery); aksan farkı (Févry) hata değil. 68 revizyon işareti 2026-10-26 (Costello erratum'u, endişe notu geri alındı); öteki 43 makale işaretsiz. Kararlar #275–#281, sonraki #282.
- **[2026-11-03] AI serisi bakım run 7:** Kullanıcı "bağımsız ikinci denetim" istedi; ultracode yoktu, bu yüzden ajan değil ana oturum ve "bağımsız" = önceki run'ın sonucuna bakmadan kaynağı yeniden açmak. İkinci denetim körlemesine 118 makale yerine riskli noktalara (S1–S5) yöneltildi, gerekçe kontrol dosyasında. Run 6'nın 97→16 düzeltmesi yanlış alarmdı ama 97'nin yeni ifadesi 16'yla tutarlı olduğu için metin geri alınmadı (önceki run'ların değişiklikleri ezilmez), yalnız kayıtlar (#305, HANDOFF, bug-956, bu dosya) düzeltildi. 43'e revizyon işareti (şekil yanlış zihinsel model kuruyordu); öteki 12 makale işaretsiz. 74'ün SVG'sinde önceden var olan kutu taşması metne dokunmadan yerleşimle onarıldı. OpenAlex borcu kapandı. Kararlar #302–#307, sonraki #308.

## 2026-10-05 — Manual series reading reset

- **Kullanıcı tercihi:** Seri ilerlemesini sıfırlamak kullanıcının manuel kontrolündedir; bakım/revizyon tamamlanınca veya yayınlama sırasında otomatik sıfırlama yapılmaz.
- **Karar:** `reading_series_resets(workspace_id, series_id)` ayrı epoch tutar. Global `resetVersion` yalnız tüm hesap sıfırlamasını anlatır; seri epoch'ları diğer serideki unsent ilerlemeyi silmez. Sunucu serinin makale UUID'lerini katalogdan seçer ve yanıtla bildirir.
- **Öğrenilen:** Sync progress transaction'ı önce ayrı `ROW EXCLUSIVE` tablo kilidi alır; reset'in güçlü kilidi sonrasında başlayan progress SQL komutu yeni READ COMMITTED snapshot ile epoch kontrolünü yapar.
- **Do-Not-Repeat:** Storage event'te tüm blob'u doğrudan değiştirme; eski sekme reset epoch'unu düşürebilir. Önce reset-aware merge, sonra gelen epoch altında geçerli pending payload'ları timestamp/device sırasıyla uygula. Böylece yeni post-reset okumalar ve diğer serinin unsent yazmaları korunur.
- **Kanıt:** Bakım trigger'ları, sözleşme ve reset çağrıları incelendi; bakım sonrasında otomatik progress reset bulunmadı. Revizyon metadata'sı bilgi amaçlıdır; mevcut reset çağrıları manuel yönetim işlemi ve yeni kullanıcı isteğidir.
