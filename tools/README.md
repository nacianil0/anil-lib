# tools

`anil-lib-reader` icin iki islemi tek adima indiren kucuk bir Windows arac
klasoru: **localde calistir** ve **publish al**.

Tum yollar `tools/` klasorunun konumundan cozulur; makineye ozel mutlak yol
yoktur, temiz bir clone sonrasi da calisir.

## Klasor yapisi

```
tools/
  dev/
    01-Dev-Baslat.cmd      -> local gelistirme sunucusu
    00-Dev-Durdur.cmd      -> dev portunda kalan node surecini durdurur
  publish/
    04-Publish-And-Zip.cmd -> production build + paket + zip
  series/
    check-series-content.cjs -> seri makaleleri icin butunluk denetimi (--series=ai|boun|guvenlik|darbogaz)
    check-series-ozet.cjs    -> ogretici ozet denetimi: var, kendine ait, ozgun, guncel
    check-series-svg.cjs     -> seri diyagramlari icin sozlesme denetimi (asset klasoru argumani)
    sync-series-hashes.cjs   -> content_hash ve kisa tanitim dogrulama; --write ile guncelleme
    ozet-onayla.cjs          -> yeniden okunan ozeti adiyla onaylama (--write)
    ozet-durum.cjs           -> docs/seri-ortak/DURUM.md kaydini dosyalarla uzlastirma
    kayit-gecisi.cjs         -> duzenlenen yazida eski konum ve vurgularin nereye dustugu
    entegre-batch.cjs        -> yeni batch makalelerini katalog+roadmap'e entegre etme (--write)
    ortak.cjs, ozet.cjs      -> araclarin paylastigi kurallar (dogrudan calistirilmaz)
  lib/
    Common.psm1            -> ortak yardimcilar (kok cozumu, pnpm, port, guvenli silme)
    Start-Dev.ps1
    Stop-Dev.ps1
    Invoke-Publish.ps1
```

## Local calistirma

```
tools\dev\01-Dev-Baslat.cmd
```

Sirasiyla: Node >= 20 kontrolu -> `pnpm install --frozen-lockfile` (yalnizca
gerekiyorsa) -> local env dosyasi kontrolu -> port kontrolu -> `next dev`.
Sunucu hazir olunca tarayici acilir.

- Baska port: `tools\dev\01-Dev-Baslat.cmd -Port 3010`
- Tarayici acma: `tools\dev\01-Dev-Baslat.cmd -NoBrowser`
- Port mesgulse script baslamaz ve portu tutan sureci adiyla yazar.
  `tools\dev\00-Dev-Durdur.cmd` yalnizca o portu dinleyen `node` surecini
  durdurur; baska bir uygulama tutuyorsa dokunmaz ve hata verir.

`.env.local` yoksa uygulama yine acilir; sifre kapisi ve Neon senkronu devre
disi kalir ve script bunu uyari olarak bildirir. Gercek degerler icin
`.env.example` dosyasini `.env.local` olarak kopyalayin (bu dosya
`.gitignore` kapsamindadir).

## Publish alma

```
tools\publish\04-Publish-And-Zip.cmd
```

Akis:

1. `.next` ve onceki paket klasoru silinir (bayat cikti paketlenmesin diye).
2. `pnpm typecheck` (sert kapi) ve `pnpm lint` calisir.
3. `pnpm build` ile production build alinir; ciktinin bu calismada uretildigi
   `BUILD_ID` zaman damgasiyla dogrulanir.
4. Build ciktisi gercekten `next start` ile baslatilir; `GET /login` -> 200 ve
   sayfanin refere ettigi `/_next/static` varligi -> 200 beklenir.
5. Paket `artifacts\latest` altinda toplanir: `.next` (cache haric), `content/`,
   `package.json`, `pnpm-lock.yaml`, `next.config.mjs`, `.env.example`,
   `RELEASE.txt`.
6. Paket butunlugu dogrulanir: gerekli dosyalar var mi, `.next\static` bos mu,
   katalogdaki her icerik dosyasi pakete girmis mi.
7. `artifacts\anil-lib-reader-<surum>-<zaman>.zip` uretilir.

Herhangi bir adim basarisiz olursa script durur, `[HATA]` yazar, sifirdan
farkli exit code doner ve **zip uretilmez**.

`lint` varsayilan olarak publish'i durdurmaz: proje `next build` sirasinda
ESLint'i zaten devre disi birakiyor (`next.config.mjs` icinde
`eslint.ignoreDuringBuilds`), yani lint ayri bir kalite kapisi. Cikti yine tam
olarak gosterilir ve sonuc ozetinde uyari olarak tekrarlanir. Bloklamasini
istiyorsaniz `-StrictLint` kullanin. `typecheck` her zaman sert kapidir.

Secenekler:

- `-SkipChecks` : typecheck/lint atla
- `-StrictLint` : lint hatasi publish'i durdursun
- `-NoSmoke` : build ciktisini baslatip dogrulama adimini atla
- `-NoZip` : yalnizca `artifacts\latest` birak
- `-OutputRoot <yol>` : cikti klasorunu degistir

`artifacts/` klasoru `.gitignore` kapsamindadir; paket, zip ve smoke loglari
repoya girmez.

### Uretilen paketi calistirma

```
cd artifacts\latest
corepack pnpm install --prod --frozen-lockfile
set DATABASE_URL=...
set SITE_PASSWORD_SHA256=...
set AUTH_COOKIE_SECRET=...
corepack pnpm start
```

Ayrintilar paketin icindeki `RELEASE.txt` dosyasinda.

## Seri diyagram denetimi

```
node tools\series\check-series-svg.cjs
```

"Sifirdan Yuze" serisinin `content/series/assets/**` altindaki SVG diyagramlarini
`docs/seri/SOZLESME.md` §6 kurallarina gore denetler: `viewBox` zorunlu, kok
etiketde `width`/`height` olmamali, renkler yalnizca `var(--...)` (sabit hex
yasak, cunku diyagramlar acik/koyu/sepya uc temada da okunakli olmali),
`script`/`foreignObject`/`on*` yasak, `font-family` belirtilmemeli, yazi boyutu
en az 13 ve metinler `viewBox` disina tasmamali. Sorun bulursa sifirdan farkli
exit code doner. Baska bir klasoru denetlemek icin yol argumani verilebilir.

Diger seri araclari: `check-series-content.cjs` makalenin butunlugunu (H2 ile
baslama, kaynakca, sekil sozdizimi ve gondermesi, yasak kaliplar) denetler;
kelime ve kutu saymaz. `check-series-ozet.cjs` her yazinin tek, kendine ait,
ozgun ve guncel bir ogretici ozeti oldugunu denetler. `sync-series-hashes.cjs`
govde SHA-256'sinin ve kisa tanitimin (`summary`) frontmatter ile katalogda ayni
oldugunu dogrular (`--write` gunceller). `entegre-batch.cjs` katalogda olmayan
yeni makaleleri frontmatter'dan katalog+roadmap'e entegre eder; ozeti gecerli
olmayan yazi yayina girmez (varsayilan kuru calisma, `--write` yazar).

### Uc seri, ayni araclar

`check-series-svg.cjs` disindakiler `--series=<ai|boun|guvenlik|darbogaz>` bayragini kabul
eder; varsayilan `ai`. Seri klasorleri `ortak.cjs` icindeki `SERIES_DIRS`
listesindedir, yeni seri oraya bir satir ekler. `check-series-svg.cjs` bayrak
degil, dogrudan klasor yolu alir. `--kok=<yol>` depo kokunu degistirir; testler
ve deneme icerigi icindir.

| Seri | Klasor | Uretim akisi |
| --- | --- | --- |
| Sifirdan Yuze: Yapay Zeka (`ai`) | `content/series/` | `docs/seri/` |
| Mulakat Aynasi: Bogazici CmpE (`boun`) | `content/series-boun/` | `docs/seri-boun/` |
| Guven Siniri (`guvenlik`) | `content/series-guvenlik/` | `docs/seri-guvenlik/` |
| Darbogaz (`darbogaz`) | `content/series-darbogaz/` | `docs/seri-darbogaz/` |

Var olan bir yaziyi duzelttikten sonra sira:

```
node tools/series/sync-series-hashes.cjs --series=boun --write
node tools/series/check-series-content.cjs --series=boun
node tools/series/check-series-svg.cjs content/series-boun/assets
node tools/series/ozet-onayla.cjs --series=boun <slug> --write
node tools/series/check-series-ozet.cjs --series=boun
```

`sync-series-hashes.cjs` ozet dosyasina yazmaz ve eskimis ozeti guncel saymaz;
"ozet yeniden okunmali" der. Onay, ozeti yeni metinle birlikte okuyan kisinin
isidir ve yazi adiyla verilir. Iki metnin nasil yazildigi:
`docs/seri-ortak/STANDART.md`.

Yeni yazida sira ayni, sona `entegre-batch.cjs --series=<seri> --write` gelir.
Bir serinin ilk uretim calismasinda katalog henuz yoktur; bu durumda
`sync-series-hashes.cjs` makale klasorunu gezip yalnizca frontmatter hash'lerini
duzeltir, `entegre-batch.cjs` ise bos bir katalogdan baslayarak `catalog.json`
dosyasini uretir.

## Notlar

- Scriptler pnpm'i `corepack` uzerinden cagirir; boylece PATH'teki global pnpm
  surumunden bagimsiz olarak `package.json` icindeki `packageManager` surumu
  kullanilir. `corepack` yoksa PATH'teki pnpm'e duser ve uyari yazar.
- Paket kendi kendine yeten bir bundle degil; hedefte bir kez
  `pnpm install --prod` gerekir. Next'in `output: "standalone"` secenegi burada
  kullanilmadi: pnpm'in symlink tabanli `node_modules` duzeniyle birlikte
  Windows'ta Developer Mode kapaliyken `EPERM: symlink` hatasi veriyor. Bu
  yuzden proje yapilandirmasi degistirilmedi; normal `next build` ciktisi
  paketleniyor ve Vercel derlemesi aynen eskisi gibi calisiyor.
- Birim/e2e testler bu akisin disindadir; hepsini birlikte calistirmak icin
  `pnpm check` kullanin (`vitest` icin once `pnpm rebuild esbuild`,
  Playwright icin `pnpm exec playwright install chromium` gerekir).
