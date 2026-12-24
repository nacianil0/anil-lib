# "Güven Sınırı: Güvenli Yazılım ve Kaynak Kod Yönetimi" — Handoff

> Yaşayan devir dosyası: **yalnızca güncel operasyonel state.** Kurallar `SOZLESME.md`'de, plan ve
> defterler `YOL-HARITASI.md`'de, kaynak kanıtı `ARASTIRMA.md`'de. Yeni oturum sırasıyla okur:
> SOZLESME → bu dosya → YOL-HARITASI'nın sıradaki yazıları. Trigger: `docs/seri-guvenlik/TRIGGER.md`.
> Tam metin ve öğretici özet nasıl yazılır: [ortak standart](../seri-ortak/STANDART.md); yazı bazında
> durum: [DURUM.md](../seri-ortak/DURUM.md). Yayındaki 12 yazının tam metni 2026-12-24'te elden geçti, hepsinin özeti var:
> [DEVAM.md](DEVAM.md). Sohbeti görmemiş bir oturum için başlangıç: [ortak TRIGGER](../seri-ortak/TRIGGER.md).

Son güncelleme: 2026-12-24 · Durum: **1–12'nin elden geçirilmesi bitti. Run 6 tamamlandı (yazı 11–12 yayında, kohort 5; "Organizasyonu Yönetmek" fazı açıldı);
aynı gün yazı 8 ve 9'da birer yanlış bilgi düzeltildi, 12 buna hizalandı (serinin ilk üç revizyon işareti).**
Sıradaki run yazı 13–14'ü üretir: 13 bu fazı kapatır, 14 uygulama güvenliği eksenini kimlikle açar.

## Cursor ve güvenli başlangıç

| Alan | Değer |
|---|---|
| Yayımlanan | 12 / 25 planlı (tavan 25; `SOZLESME.md` §1) |
| Yayımlanan son yazı | 12 — `kurali-platforma-yazmak-ruleset-dal-korumasi-bypass` |
| Son kohort | `classification_batch: 5` (run 6) |
| Sıradaki güvenli başlangıç | Yazı 13 ve 14 (`BATCH=2+1`), `reading_order` 13–14; 13 faz-05 ve kategori `organization-governance`, 14 faz-06 ve kategori `identity-and-access` (klasör `content/series-guvenlik/articles/identity-and-access/` henüz yok) |
| Sıradaki kohort | `classification_batch: 6` |
| Kalan | 13 yazı; `BATCH=2+1` ile 7 run, sonuncusu yalnızca yazı 25 |
| TRIGGER kipi | Üretim (bakım kipi değil); `ARASTIRMA.md` §29'daki bakım listesi 24 Aralık 2026'da kapandı |
| Rotalar | `/guvenlik` (dinamik, oturum ister), `/guvenlik/[slug]` (`dynamicParams = false`) |
| İçerik | `content/series-guvenlik/{catalog.json, roadmap.json, articles/<kategori>/<slug>.md, assets/<slug>/*.svg}` |
| Araçlar | `check-series-content.cjs --series=guvenlik`, `check-series-ozet.cjs --series=guvenlik` (yeni yazıda entegrasyondan sonra), `check-series-svg.cjs content/series-guvenlik/assets` (argümansız yalnızca AI serisini tarar), `sync-series-hashes.cjs --series=guvenlik [--write]`, `entegre-batch.cjs --series=guvenlik [--write]` |

## Yayımlanmış yazılar

| # | Başlık | Slug | Kimlik | Hash (ilk 12) | Şekiller |
|---|---|---|---|---|---|
| 1 | OWASP Top 10:2025'i Okumak: Liste Neyi Ölçer, Neyi Ölçmez? | `owasp-top-10-2025-i-okumak` | `article_af54bdf5-9a87-4253-89ca-d74188933c89` | `a49db7db41b9` | `bir-siranin-girdileri.svg`, `sifir-bulgu-nereye-kadar.svg` |
| 2 | Hata Yolunda Güvenlik: A10:2025'ten Doğrulanabilir Gereksinime | `hata-yolunda-guvenlik-a10-2025` | `article_c3e84f7f-8430-44d0-aed2-0310c75d4a95` | `dce902339ba2` | `uc-cevap-iki-politika.svg`, `yarim-kalan-paylasim.svg` |
| 3 | Tehdit Modelleme: Güven Sınırını Çizmek, Varsayımı Yazmak | `tehdit-modelleme-guven-sinirini-cizmek` | `article_b4fca595-5e96-4fc9-b14f-9180cc4834d1` | `d8946814cf05` | `onizleme-veri-akisi.svg`, `once-sonra-isci-siniri.svg` |
| 4 | Güvenli Varsayılanlar: Yapılandırma Bir Güvenlik Kararıdır | `guvenli-varsayilanlar-yapilandirma` | `article_92b34d29-8459-4373-b248-5b8bbe14bca5` | `0d73957e3ec1` | `etkin-degerin-katmanlari.svg`, `yapilandirmanin-iki-yolu.svg` |
| 5 | Git'in Zihinsel Modeli: Dal Bir Kopya Değil, Bir İşaretçidir | `git-zihinsel-modeli-dal-bir-isaretcidir` | `article_32c1b2f0-25e1-4e72-8ffe-306eb32edddf` | `7530546641ec` | `dal-yalnizca-isaretci.svg`, `degisikligin-duraklari.svg` |
| 6 | Uzak Depoyla Eşitlenmek: fetch, pull, push ve origin/main Ne Zaman Değişir? | `uzak-depoyla-esitlenmek-fetch-pull-push` | `article_8d22c85c-1e96-488e-844e-e5a38c854583` | `e46c1d880634` | `uc-an-uc-ref.svg`, `iraksama-iki-ret.svg` |
| 7 | Ayrışan Geçmişi Birleştirmek: Merge, Rebase ve Squash Neyi Değiştirir? | `ayrisan-gecmisi-birlestirmek-merge-rebase-squash` | `article_d744e106-9960-42fc-9d48-922c4a35e94c` | `eba05e45e7d1` | `uc-son-tek-agac.svg`, `squash-sonrasi-taban.svg` |
| 8 | Kod Kaybetmeden Geri Almak: Hangi Komut Neyi Değiştirir? | `kod-kaybetmeden-geri-almak` | `article_af8ce546-7282-45b8-bba1-6fcc3aa02614` | `91f067d7a883` | `zorla-push-kira.svg` |
| 9 | GitHub'da Ekip Akışı: Push, PR, Merge ve Dağıtım Ayrı Kararlardır | `github-ekip-akisi-push-pr-merge-dagitim` | `article_062b627c-e52d-4b82-aa77-8ceca20616ae` | `4a515f845b4d` | `iki-taraf-bes-karar.svg`, `yesil-kontrol-baska-birlesim.svg` |
| 10 | Sürüm ve Dağıtım: Etiket, GitHub Release ve Geri Dönüş Yolu | `surum-ve-dagitim-etiket-github-release` | `article_2bb514ae-50bc-4555-b83e-0855a87cf1ed` | `609598541601` | `tasinan-etiket-iki-surum.svg`, `surum-dali-hotfix.svg` |
| 11 | Organizasyonda Erişim: Roller, Takımlar ve En Az Yetki | `organizasyonda-erisim-roller-takimlar-en-az-yetki` | `article_08956efb-a52d-4328-8849-efbde296632e` | `c31ee8371b08` | `erisim-yollari.svg`, `ayrilan-hesap.svg` |
| 12 | Kuralı Platforma Yazmak: Ruleset, Dal Koruması ve Bypass | `kurali-platforma-yazmak-ruleset-dal-korumasi-bypass` | `article_ccb3df5e-6de7-499a-a508-804b9719a1f4` | `e36bf4c758b4` | `yanlis-push-kurtarma.svg`, `iki-ruleset-uc-deneme.svg` |

1–2 `owasp-and-verification`, kohort 0; 3–4 `design-and-configuration`, kohort 1; 5–6 `version-control`, kohort 2; 7–8
`version-control`, kohort 3; 9–10 `collaboration-and-delivery`, kohort 4; 11–12 `organization-governance`, kohort 5; hepsi
`advanced`. Run 6, yazı 1–10'un dosyalarına, kimliğine, slug'ına, sırasına ve hash'ine dokunmadı. Sonraki bakım düzeltmesi yalnızca
8, 9 ve 12'nin gövdesini, hash'ini ve revizyon alanlarını değiştirdi; kimlik, slug, sıra, H2/H3 başlıkları ve şekiller aynı.

## Bakım düzeltmesi (2026-12-23, run 6'dan sonra)

- **İstek:** kullanıcı "Düzelt, main'e gönder" dedi; kapsam `ARASTIRMA.md` §29'un iki "Yüksek" satırı ve bunların
  yayıldığı yer. Yeni yazı üretilmedi, cursor ve kohort değişmedi.
- **8 (2.856 kelime):** kılavuzdaki 90 ve 30 gün kaynağıyla kaldı; Git 2.50.0–2.56.1'de her girdinin 30 günde silindiği, bunun
  kurtarmaya etkisi, iki süreyi elle yazan komut bloğu ve bu ayarın neyi değiştirmediği eklendi; karar kartının
  "Kalan risk" satırı ve künyeler hizalandı.
- **9 (3.600 kelime; o günkü tavan, 24 Aralık 2026'da kalktı):** "zorunlu onay bir insanın baktığını kanıtlar" kalktı; iş akışının ve
  Copilot'un onayının hangi ayarla sayıldığı, iki ayarı kapatma önerisi ve dört künye eklendi; karar kartı insan onayını
  ister, negatif test yalnızca iş akışının onaylamaya çalıştığı PR'ı sınar.
- **12 (3.600 kelime; o günkü tavan, 24 Aralık 2026'da kalktı):** onay paragrafına iş akışı eklendi, "Kalan risk" cümlesi koşulsuz oldu, iki Actions
  künyesi eklendi.
- **İnceleme:** beş bağımsız bakış 56 bulgu getirdi (4 yüksek, 29 orta, 23 düşük); iki yargıç 54'ünü geçerli, ikisini
  kısmen geçerli saydı, dört de ek bulgu çıkardı. Son metni iki ayrı denetçi (yeni iddialar, taze okur) okudu: 13 bulgu.
  Geçerli olanlar metne işlendi. Yazma izinli bir GitHub App'in onayı yalnız üçüncü taraf denemelerinde göründüğü için
  yazıya girmedi.
- **Kapılar:** içerik, hash ve şekil kapıları temiz; birim testleri 55 dosya / 967; yalıtılmış kopyada yapı; on uçtan uca
  dosyada 112 test geçti, biri atlandı; üç yazı × üç tema × üç genişlikte taşma yok; yazıyı önceden okumuş okur senaryosu
  14/14; üç yazının 27 komut bloğunun çıktısı metinle aynı.
- **Yayılma:** öteki dokuz yazıda, katalog özetlerinde ve şekillerde aynı iki iddia aranıp bulunmadı.
- **Dosyalar:** üç yazı, `catalog.json` (hash ve revizyon alanları),
  `docs/seri-guvenlik/{HANDOFF,YOL-HARITASI,ARASTIRMA}.md`, `.wolf/`.

## Son üretim run'ı: run 6 (2026-12-23)

- **Yazı 11 (3.186 düzyazı kelimesi, bir model ve çıktısı, iki şekil):** 27 Ekim olay incelemesi, "etiketi kim taşıyabilirdi?"
  Ekip beş hesap bekliyor, dokuz hesap ve bir deploy anahtarı yazabiliyor. Erişimin beş kaynağı, `erisim.ts` modeli, etkin rol;
  temel yetkinin varsayılan ve taban olması; üç yönetici vakası (yanlış yetki, yeni ekip üyesi, ayrılan taşeron); iki Teşhis (üyeyi
  dış katkıcıya çevirmek, 2FA zorunluluğu); sahiplik sürekliliği; nedeni, kaynağı ve bitiş koşulu yazılı erişim listesi.
- **Yazı 12 (3.599 düzyazı kelimesi, sekiz komut bloğu, iki şekil):** 9 Kasım akşamı yöneticinin `main`'e yanlış push'u.
  Kurallar bare `origin`'deki `update` kancasıyla canlandırıldı; toplanan ruleset'ler, bypass'ın ruleset'e yazılması ve üç modu,
  `release*` örüntüsü, tek başına yarım kalan kurallar, kural değişikliğinin izi, dört ruleset'lik iki katmanlı politika; üç
  yönetici vakası ve iki Teşhis.
- **Kaynak doğrulaması** sekiz paralel okuyucuyla (719 iddia); ham metinler kaydedildi, yazılara giren her iddia ana oturumda
  grep'le yeniden eşleştirildi (`ARASTIRMA.md` §25–§28).
- **İnceleme:** iki tur, on yedi ajan (karar #61): ilk turda 93 bulgu ve 11 ek bulgu, dar ikinci turda 12 bulgu. Düzeltmeler ana
  oturumda kaynak metnine ve deneye karşı yeniden denetlendi. Son metinde değişen iki tablo dört genişlikte ölçüldü (karar #62).
- **Yalnızca içerik:** platform, okuma verisi, veritabanı ve araç kodu değişmedi.

## Değişen dosyalar (run 6; commit'lenip `main`'e push edildi)

- **İçerik:** `content/series-guvenlik/articles/organization-governance/{organizasyonda-erisim-roller-takimlar-en-az-yetki,kurali-platforma-yazmak-ruleset-dal-korumasi-bypass}.md`,
  `content/series-guvenlik/assets/organizasyonda-erisim-roller-takimlar-en-az-yetki/{erisim-yollari,ayrilan-hesap}.svg`,
  `content/series-guvenlik/assets/kurali-platforma-yazmak-ruleset-dal-korumasi-bypass/{yanlis-push-kurtarma,iki-ruleset-uc-deneme}.svg`,
  `content/series-guvenlik/{catalog.json,roadmap.json}`.
- **Belgeler:** `docs/seri-guvenlik/{HANDOFF,YOL-HARITASI,ARASTIRMA}.md`.
- **OpenWolf:** `.wolf/{anatomy,memory,cerebrum}.md` ve `.wolf/buglog.json`.
- `.claude/launch.json` render için geçici bir girdi aldı; girdi çıkarıldı, dosya run öncesiyle bayt bayt aynı.
- **Bu run'ın dışında kalanlar:** run sürerken başka bir oturumun çalışma kopyasına eklediği iki izlenmeyen belgeye dokunulmadı,
  commit'lenmedi. `.wolf/` dosyalarında aynı günün başka oturumlarının satırları da var.

## Kanıt (run 6)

Ham çıktılar `artifacts/guvenlik-run6/` altında (gitignore; yalnızca bu makinede, kalıcı değil).

| Kapı | Sonuç | Çıktı |
|---|---|---|
| İçerik, hash ve şekil kapıları | 12 makale sorun yok; katalog, frontmatter ve gövde hash'i eşit; 23 diyagram sorun yok | `son-entegre.txt` |
| `entegre-batch.cjs` ikinci kuru koşu | katalogda 12 mevcut, 0 yeni makale; roadmap'te 0 satır | `son-entegre.txt` |
| Kod blokları | yazı 12: 8/8 blok çıktısı metinle aynı; yazı 11: model çıktısı metinle aynı, `tsc --strict` temiz | `son-blok.txt`, `son-model.txt` |
| Birim testleri | 55 dosya, 967 test geçti | `son-test.txt` |
| Tip denetimi ve lint | ikisi de çıkış 0, bulgu yok | `son-typecheck.txt`, `son-lint.txt` |
| Üretim yapısı (`next build`, yalıtılmış kopya) | çıkış 0, 199 statik sayfa | `son-build.txt` |
| Uçtan uca testler (üretim yapısına karşı) | `series-reader` 7, `auth` 18, `public-access` 17, `series-reset` 7: 49/49 geçti | `e2e/` |
| Gerçek render: `/guvenlik` ve 12 yazı × 3 genişlik × 3 tema | 117 ölçüm; belge taşması, tema hatası ve taşan şekil metni yok; en küçük şekil etiketi 375 px'te 6,34 px, 1280 px'te 13,92 px | `render/son/{shoot.txt,olcum.json}` |
| Sığma kuralının dört durumu, iki yeni yazı | 8/8 uygun | `render/son/paged.txt` |
| Tablolar (375, 390, 768, 1280 px) | taşma 0 px; bölünen sözcük yalnızca 12'nin iki tablosunda ve yalnızca 390 px ve altında (karar #62) | `render/son/{dar-tablo,tablo-11,tablo-12}.txt` |
| Kaynakça bağlantıları | 58 bağlantı, hepsi 200 | `son-baglanti.txt` |
| Erişim | anonim ziyaretçi iki yeni yazıda da `/login`'e yönleniyor | konsol |

## Run öncesinden gelen, değişmeyen durumlar

- `tests/e2e/reader-data.spec.ts`'in iki senkron testi yerelde veritabanı olmadığı için kalıyor; run 6'da o dosya ve seriye
  dokunmayan öteki uçtan uca dosyalar koşturulmadı. Bakım düzeltmesinde o dosya
  yine koşturulmadı, öteki on dosya koşturuldu. `public-access.spec.ts`'in "the series page resets local progress without a
  server" testi bir kez kaldı, sekiz tekrarda ve dosyanın yeniden koşumunda geçti: kaydırmanın kaydedilmesini beklemeden
  sayfadan ayrılıyor.
- Yerelde `/api/reader-sync` 503 döner (`DATABASE_URL` yok; beklenen davranış).
- Render betiğinin "ham `undefined`" denetimi yazı 2, 4 ve 11'de her ölçümde işaret verir (sözcük kod bloğunun parçası; içerik doğru, denetim kaba).
- Önceki handoff'un artık geçerli olmayan maddeleri: lint tabanı (14 hata) temizlenmiş, bulgu yok; test tabanı run öncesi 55 dosya / 963 test, run 6'dan sonra 967;
  depo kökündeki 0 baytlık dosyalar yok; run 5'in değişiklikleri commit'lenmiş (`5c0d242`); başka oturumun BOUN ve `src/`
  değişiklikleri çalışma kopyasında değil.
- `C:\dev\anil-lib-bakim3-kapi` ve `C:\dev\anil-lib-bakim3-render` başka bir işin eski kopyaları (2026-10-26); dokunulmadı.

## İzin bekleyen işlemler (yapılmadı; yalnız öneri)

- **Commit / push:** run 6'nınki yapıldı: kullanıcı run sürerken "görev tamamlanınca pushla main'e" dedi; PR açılmadı, force
  kullanılmadı. İzin o iş içindi; sonraki run'ın commit'i ve push'u yine kullanıcının sözünü bekler.
- **Yayımlanmış iki yazının düzeltilmesi:** yapıldı (yukarıda "Bakım düzeltmesi"). Commit ve push'u da kullanıcının o işe özel
  sözüyle, doğrudan `main`'e, force'suz yapıldı. `ARASTIRMA.md` §29'un orta ve düşük satırları bu işin dışında kaldı.
- **Deploy:** `main`'e push Vercel üretim dağıtımını kendiliğinden tetikler; run 6'nın ve bakım düzeltmesinin push'u da tetikledi. `vercel-build` =
  `node scripts/migrate.mjs && next build`; run 6 migration getirmedi. `drizzle/0005`'in canlıya uygulanıp uygulanmadığı ayrıca
  doğrulanmadı (canlı veritabanına bakılmadı).
- **OWASP'a tutarsızlık bildirimi:** `ARASTIRMA.md` §6.
- **GitHub organizasyonu:** okunmadı, değiştirilmedi. 11 ve 12'deki kutuların salt okunur komutları gerçek bir organizasyona karşı
  çalıştırılmadı; biçimleri belgeden ve yerel sahte API'den doğrulandı.

## Açık borçlar

- Güvenlik ekseni: `ARASTIRMA.md` §6. Git/GitHub hattı: §11 (run 6'nın tarihli iddiaları eklendi). Kaynak içi tutarsızlıklar ve
  belgelerde cevabı bulunmayanlar: §25. Yayımlanmış yazıların bakım borçları: §29 (iki yüksek kapandı; orta ve düşük olanlar açık).
- Açık ileri işaretler (`YOL-HARITASI.md`): 1 → 15; 2 → 23; 5 → 22 (yapıyı kim üretti); 8 → 13 (sızan sırrın yönetici vakası);
  9 → 13 (`permissions`, action sabitleme, iş akışı güvenliği); 11 → 13 (kişisel token'lar, uygulama yetkileri); 12 → 13 ("Sırada
  ne var").

## Sonraki run için hazırlık (yazı 13–14)

- **Yazı 13 — Makine kimlikleri ve Actions:** beş açık işareti karşılar: 8'in sızan sır vakası, 9'un `permissions` ve action
  sabitlemesi ile iş akışı güvenliği, 11'in token ve uygulama yetkileri, 12'nin "Sırada ne var" soruları. Hazır dünya malzemesi:
  `rapor-botu` (doğrudan Write, `raporlar` dalı), yenilenmiş `sema-esitleme` anahtarı, etiketi açan sürüm betiği, `dagitim-botu`
  (`altyapi`, dış katkıcı), 9 Kasım'da `platform-a`'nın iş akışı dosyasını PR'sız değiştirmesi. Kapsam geniş (PAT, App, OAuth, deploy
  anahtarı, sırlar, `GITHUB_TOKEN`, ayrıcalıklı tetikleyici, sızıntı müdahalesi); en çok üç yeni çekirdek kavram kuralı için seçim
  yapılmalı. Yerelde koşulabilen kısım: `permissions` bildirmeyen iş akışını ve SHA ile sabitlenmemiş `uses:` satırını bulan
  denetim, betik enjeksiyonu; gerçek token üretilmez ve yazılmaz. Ekim 2026 sonrası değişenler `ARASTIRMA.md` §25'te (App'lerin OIDC
  kabul etmesi, süreli kullanıcı token'ları, `pull_request_target` engeli, Actions kilit dosyası, gh'nin süreli girişleri).
- **Yazı 14 — Kimlik doğrulama ve oturum:** Git/GitHub hattı biter, uygulama ekseni kimlikle açılır; `belge-servisi` ürünü ve çok
  kiracılı okuma API'si sürer (karar #23). ASVS 5.0.0 V6 ve V7, Top 10:2025 A07 birincil kaynaklar; "Kendi organizasyonunda" kutusu
  yalnızca GitHub ayarı önerilirse gerekir (#34). 13'ün köprüsü "kimliğin yaşam döngüsü, bu kez uygulamanın kendi kullanıcıları
  için" olmalı.
- **Kategori:** 13 `organization-governance` (faz-05), 14 `identity-and-access` (faz-06). İkinci klasör ilk kez açılacak;
  `entegre-batch` klasörü kendisi oluşturmaz.
- **Terimler:** planlanan `kişisel erişim token'ı (PAT)`, `makine kimliği`, `sır` (13). Dış katkıcı, deploy anahtarı, denetim kaydı,
  2FA ve çatal 11'de; ruleset, bypass ve kanca 12'de kuruldu; parantezli gloss tekrarlanmaz. "Token" kullanılır, "jeton"
  kullanılmaz. "Takım" GitHub nesnesi, "ekip" insanlar; "yönetici" yalnızca depoda Admin, organizasyon sahibi "owner" (#55).
- **Doğrulama düzeni:** betikler `artifacts/guvenlik-run6/` altında (`blok-dogrula.mjs`, `figs.mjs`, `alt-esitle.py`, `hash-new.cjs`,
  `kelime.cjs`, `model11.mjs`, `entegre.sh`, `render/{ortak,shoot,paged,dar-tablo,tablo-yakin,tablo-dene,kontak}.mjs`); `artifacts/`
  run'lar arasında silinebilir. Giriş bilgisi depodaki e2e dosyasından okunur. Bu makinede `curl` `--ssl-no-revoke` ister. SVG kutu genişliği kuralı (karakter × 7,2 + 16) ölçülerek
  denetlenmeli; `getBBox` denetimi sığan ama dar kutuyu göstermiyor. Dört ve daha az sütunlu tablo 390 px'te taşmamalı (e2e kuralı);
  içerik kapısı bunu ölçmez, `dar-tablo.mjs` ölçer. Hücrede ortasından bölünen sözcükleri `tablo-yakin.mjs` listeler,
  `tablo-dene.mjs` aday tabloyu yeniden yapı almadan ölçer; `kod` adı taşıyan tabloda üç sütun çoğu kez yeter (karar #62).
- **Kaynak kopyası:** üçüncü taraf bir depo `artifacts/` altına klonlanmaz; `tsconfig.json` `**/*.ts` dosyalarını orada da
  denetler (run 6'da GitHub Docs kopyası 16 yabancı tip hatası verdi, depo dışına taşındı).
- **Kutu biçimi:** "Kendi organizasyonunda" 11 ve 12'den itibaren iki alıntı paragrafı: *Salt okunur denetim* ve *Öneri*.
- **Çalışma alanı:** build, sunucu ve render aynı sürücüdeki yalıtılmış kopyada (robocopy `/XD node_modules .next artifacts .git
  .wolf test-results` + `node_modules` junction + kopyaya özel `.env.production.local`: değerler `playwright.config.ts`'teki test
  sabitlerinden, ayrıca `PUBLIC_LAUNCH=1`); sunucu geçici `launch.json` girdisiyle `next start <kopya> -p 3217`. Kopyayı silmeden
  önce junction `rmdir` ile ayrı sökülür. Güvenlik serisi her durumda oturum ister; anonim ziyaretçi `/login`'e yönlenir.
  Üretim sunucusu açıkken uçtan uca testler ona karşı koşar (`PLAYWRIGHT_PORT=3217`, dosya başına ayrı süreç ve `--output`). Run başında,
  build ve commit öncesinde `git status` yeniden okunur: aynı kopyada başka oturumlar da çalışabiliyor.

## Özet geçişinde üzerine yazılan notlar ve değişen başlıklar

Tam metinlerin 2026-12-23'te başlayan elden geçirilmesinde (`docs/seri-ortak/DURUM.md`) kaybolan bilgi burada durur.

- **GS 6** · kalkan ya da adı değişen başlıklar: ## push: uzak dal yalnızca ileri sarılarak değişir → yenileri: ## push: Git kendiliğinden yalnızca ileri sarmayı gönderir
- **GS 8** · üzerine yazılan eski not (2026-12-23): Reflog süreleri düzeltildi: Git 2.50.0–2.56.1'de bir hata yüzünden ulaşılabilir girdiler de 90 değil 30 günde siliniyor. Süreleri sabitleyen iki ayar eklendi.
- **GS 9** · üzerine yazılan eski not (2026-12-23): 'Zorunlu onay bir insanın baktığını kanıtlar' cümlesi düzeltildi: ayarları açıksa bir iş akışının ve 1 Eylül 2026'dan beri Copilot'un onayı da sayılıyor. Öneri ve karar kartı buna göre değişti.
- **GS 12** · üzerine yazılan eski not (2026-12-23): Onayı anlatan paragraf ve karar kartı düzeltildi: Copilot onayı kapalıyken de zorunlu onay bir insanın baktığını göstermez; Actions izin veriyorsa bir iş akışının onayı da sayılıyor.
