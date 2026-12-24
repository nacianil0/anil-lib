// Canlı sitenin ziyaretçi gözüyle kontrolü; hesap açmaz, sunucuya yazmaz.
// Kullanım: node tools/series/ozet-akisi/canli-kontrol.mjs <taban adres> [beklenen tam commit kimliği]
// Commit verilirse önce onun dağıtımı beklenir (`gh`). OZET_SAYISI: tarayıcıda açılacak AI özeti sayısı.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const KOK = path.resolve(import.meta.dirname, "../../..");
const [taban, sha] = process.argv.slice(2);
if (!taban) {
  console.error("Kullanım: node canli-kontrol.mjs <taban adres> [commit]");
  process.exit(1);
}
const komut = (ad, ...arg) => execFileSync(ad, arg, { cwd: KOK, encoding: "utf8" });
const sonuclar = [];
const bak = (ad, iyi, ek = "") => {
  sonuclar.push(iyi);
  console.log(`${iyi ? "✓" : "✗"} ${ad}${ek ? ` · ${ek}` : ""}`);
};

if (sha) {
  const depo = JSON.parse(komut("gh", "repo", "view", "--json", "nameWithOwner")).nameWithOwner;
  const son = Date.now() + 8 * 60_000;
  let durum = "";
  while (Date.now() < son) {
    const [d] = JSON.parse(
      komut("gh", "api", `repos/${depo}/deployments?sha=${sha}&environment=Production&per_page=1`),
    );
    durum = d
      ? (JSON.parse(komut("gh", "api", `repos/${depo}/deployments/${d.id}/statuses?per_page=1`))[0]
          ?.state ?? "")
      : "yok";
    if (["success", "failure", "error"].includes(durum)) break;
    await new Promise((r) => setTimeout(r, 10_000));
  }
  bak(`dağıtım ${sha.slice(0, 7)}`, durum === "success", durum);
  if (durum !== "success") process.exit(1);
}

const oku = (dosya) => readFileSync(path.join(KOK, dosya), "utf8").replace(/\r\n/g, "\n");
const katalog = (klasor) =>
  JSON.parse(oku(`content/${klasor}/catalog.json`)).articles.sort(
    (a, b) => a.readingOrder - b.readingOrder,
  );
const [ai, boun, guvenlik, darbogaz, arsiv] = [
  "series",
  "series-boun",
  "series-guvenlik",
  "series-darbogaz",
  ".",
].map(katalog);
const getir = async (yol) => {
  const r = await fetch(taban + yol, { redirect: "manual" });
  return { kod: r.status, yer: r.headers.get("location") ?? "", govde: await r.text() };
};
const kapali = ({ kod, yer, govde }, ...gizli) =>
  [302, 307, 308].includes(kod) && yer.includes("/login") && !gizli.some((g) => govde.includes(g));

const acik = [
  "/",
  "/seri",
  "/gizlilik",
  "/login",
  "/kayit",
  "/robots.txt",
  "/sitemap.xml",
  ...[ai[0], ai[4], ai[93], ai.at(-1)].map((y) => `/seri/${y.slug}`),
];
await Promise.all(
  acik.map(async (yol) => {
    const { kod } = await getir(yol);
    bak(`açık ${yol.slice(0, 50)}`, kod === 200, String(kod));
  }),
);
const gizliYollar = [
  "/boun",
  "/guvenlik",
  "/darbogaz",
  "/read",
  "/yonetim",
  "/hesap",
  `/boun/${boun[0].slug}`,
  `/guvenlik/${guvenlik[4].slug}`,
  `/darbogaz/${darbogaz[0].slug}`,
  `/read/${arsiv[0].slug}`,
];
await Promise.all(
  gizliYollar.map(async (yol) => {
    const r = await getir(yol);
    bak(
      `kapalı ${yol.slice(0, 50)}`,
      kapali(r, boun[0].title, guvenlik[4].title, darbogaz[0].title),
      String(r.kod),
    );
  }),
);

// Yayındaki özetler: depoda izlenen dosyalar. Gövdenin biçim imi taşımayan ilk 40 karakteri aranır.
const ozetler = (klasor) =>
  komut("git", "ls-files", `content/${klasor}/ozetler`)
    .split("\n")
    .filter((x) => x.endsWith(".md"))
    .map((dosya) => {
      const slug = path.basename(dosya, ".md");
      const govde = oku(dosya).split(/^---$/m).slice(2).join("---").trim();
      const bas =
        govde
          .split(/[*`_$[\n<&"']/)
          .find((x) => x.trim().length > 30)
          ?.trim()
          .slice(0, 40) ?? "";
      return { slug, bas, sira: katalog(klasor).find((x) => x.slug === slug)?.readingOrder ?? 0 };
    })
    .filter((x) => x.sira)
    .sort((a, b) => a.sira - b.sira);
const sec = (liste, n) =>
  liste.length <= n
    ? liste
    : Array.from({ length: n }, (_, i) => liste[Math.round((i * (liste.length - 1)) / (n - 1))]);
for (const [rota, klasor] of [
  ["/boun/", "series-boun"],
  ["/guvenlik/", "series-guvenlik"],
  ["/darbogaz/", "series-darbogaz"],
])
  await Promise.all(
    sec(ozetler(klasor), 3).map(async (o) => {
      const r = await getir(`${rota}${o.slug}?gorunum=ozet`);
      bak(`özet kapalı ${rota}${o.sira}`, kapali(r, o.bas), String(r.kod));
    }),
  );

const tarayici = await chromium.launch();
for (const o of sec(ozetler("series"), Number(process.env.OZET_SAYISI ?? 4)))
  for (const width of [375, 1280]) {
    const sayfa = await tarayici.newPage({ viewport: { width, height: 850 } });
    const gorunur = (g) => sayfa.locator(`.prose-reader[data-only-view="${g}"]`).isVisible();
    await sayfa.goto(`${taban}/seri/${o.slug}?gorunum=ozet`);
    await sayfa.waitForTimeout(600);
    const metin = await sayfa
      .locator('.prose-reader[data-only-view="ozet"]')
      .innerText()
      .catch(() => "");
    const once = [await gorunur("ozet"), await gorunur("tam"), metin.includes(o.bas)].join();
    await sayfa.getByRole("radio", { name: "Tam metin", exact: true }).click();
    await sayfa.waitForTimeout(300);
    const sonra = [await gorunur("ozet"), await gorunur("tam")].join();
    bak(
      `özet AI ${o.sira} · ${width} px açılır, tam metne geçer`,
      once === "true,false,true" && sonra === "false,true",
      `${once} → ${sonra}`,
    );
    await sayfa.close();
  }
for (const [ad, viewport] of [
  ["telefon", { width: 375, height: 812 }],
  ["masaüstü", { width: 1280, height: 900 }],
]) {
  const baglam = await tarayici.newContext({
    viewport,
    isMobile: ad === "telefon",
    hasTouch: ad === "telefon",
  });
  const sayfa = await baglam.newPage();
  const hata = [];
  sayfa.on("pageerror", (e) => hata.push(e.message));
  sayfa.on("console", (m) => m.type() === "error" && hata.push(m.text()));
  await sayfa.goto(`${taban}/seri`);
  bak(`${ad}: seri sayfası`, await sayfa.locator("h1").first().isVisible());
  await sayfa.goto(`${taban}/seri/${ai[4].slug}`);
  await sayfa.waitForSelector(".prose-reader p");
  await sayfa.waitForTimeout(800);
  bak(`${ad}: yazı`, (await sayfa.locator("main h1").count()) === 1);
  bak(
    `${ad}: yatay taşma yok`,
    (await sayfa.evaluate(
      "document.documentElement.scrollWidth - document.documentElement.clientWidth",
    )) <= 0,
  );
  await sayfa.evaluate("window.scrollTo(0, 3000)");
  await sayfa.waitForTimeout(900);
  await sayfa.reload();
  await sayfa.waitForTimeout(1500);
  const yer = Math.round(await sayfa.evaluate("window.scrollY"));
  bak(`${ad}: kaldığı yere döner`, yer > 1500, `${yer} px`);
  bak(`${ad}: çerez yok`, (await baglam.cookies()).length === 0);
  bak(`${ad}: sayfa hatası yok`, hata.length === 0, hata.join(" | ").slice(0, 200));
  await baglam.close();
}
await tarayici.close();
console.log(`${sonuclar.filter(Boolean).length}/${sonuclar.length} geçti`);
process.exit(sonuclar.every(Boolean) ? 0 : 1);
