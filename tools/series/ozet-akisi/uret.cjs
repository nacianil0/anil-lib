// Bir yazı grubunun yazım, sınama ve düzeltme turunu yürüten workflow betiğini üretir.
// Kullanım: node tools/series/ozet-akisi/uret.cjs <ad> "<açıklama>" ai:1-4,6 boun:3
// Yazım kopyasına seri araçlarını taşır, her yazının paketini ve şekillerinin görüntüsünü
// hazırlar, betiği <çalışma>/betik/<ad>.js dosyasına yazar. Betik Workflow aracına `scriptPath` ile verilir.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { KOK, CALISMA, KOPYA, MODEL, SERILER, AKIS_SERILERI } = require("./yollar.cjs");

const [ad, aciklama, ...gruplar] = process.argv.slice(2);
if (!ad || !aciklama || !gruplar.length) {
  console.error('Kullanım: node uret.cjs <ad> "<açıklama>" ai:1-4,6 [boun:3 …]');
  process.exit(1);
}
const yabanci = gruplar.map((g) => g.split(":")[0]).filter((s) => !AKIS_SERILERI.includes(s));
if (yabanci.length) {
  console.error(
    `Yazım akışı bu seriyi tanımıyor: ${yabanci.join(", ")} (tanıdıkları: ${AKIS_SERILERI.join(", ")}). Betik üretilmedi.\n` +
      "Serinin tanımını kalip.txt'ye, gönderme kurallarını denetle.cjs'ye ekle, adını yollar.cjs'deki AKIS_SERILERI'ne yaz; " +
      "ya da yazıyı serinin kendi TRIGGER.md adımlarıyla yaz.",
  );
  process.exit(1);
}
if (!fs.existsSync(`${KOPYA}/content`)) {
  console.error(`Yazım kopyası yok: ${KOPYA} (bkz. tools/series/ozet-akisi/README.md)`);
  process.exit(1);
}

const kopyaAkis = `${KOPYA}/tools/series/ozet-akisi`;
// denetle.cjs üst klasördeki ortak kuralları da kopyadan okur; ikisi aynı sürümde kalır.
fs.cpSync(path.dirname(__dirname), path.dirname(kopyaAkis), { recursive: true });
fs.mkdirSync(`${KOPYA}/artifacts/ozet-akisi`, { recursive: true });
fs.writeFileSync(
  `${KOPYA}/artifacts/ozet-akisi/ayar.json`,
  JSON.stringify({ calisma: CALISMA, kopya: KOPYA }, null, 2) + "\n",
);
for (const klasor of ["yazim", "tmp", "betik"])
  fs.mkdirSync(`${CALISMA}/${klasor}`, { recursive: true });

const isler = [];
for (const grup of gruplar) {
  const [seri, sayilar] = grup.split(":");
  const kok = `${KOPYA}/content/${SERILER[seri].icerik}`;
  const katalog = JSON.parse(fs.readFileSync(`${kok}/catalog.json`, "utf8")).articles;
  for (const parca of sayilar.split(",")) {
    const [ilk, son = ilk] = parca.split("-").map(Number);
    for (let n = ilk; n <= son; n++) {
      const yazi = katalog.find((y) => y.readingOrder === n);
      if (!yazi) throw new Error(`${seri} ${n} katalogda yok`);
      execFileSync("python", ["-X", "utf8", `${kopyaAkis}/paket.py`, seri, String(n)], {
        stdio: "pipe",
      });
      const sekiller = `${CALISMA}/sekil/${seri}/${yazi.slug}`;
      const svg = fs.existsSync(`${kok}/assets/${yazi.slug}`)
        ? fs.readdirSync(`${kok}/assets/${yazi.slug}`).filter((f) => f.endsWith(".svg"))
        : [];
      const eksik = svg.filter((f) => !fs.existsSync(`${sekiller}/${f.replace(/\.svg$/, ".png")}`));
      if (eksik.length)
        execFileSync(
          "node",
          [
            `${__dirname}/svg-png.mjs`,
            sekiller,
            ...eksik.map((f) => `${kok}/assets/${yazi.slug}/${f}`),
          ],
          { stdio: "pipe" },
        );
      const sonraki = katalog.find((y) => y.readingOrder === n + 1)?.title ?? "";
      isler.push({ seri, sira: n, slug: yazi.slug, baslik: yazi.title, sonraki });
    }
  }
}

const simdi = new Date();
const tr = (secenek) => new Intl.DateTimeFormat("tr-TR", secenek).format(simdi);
const degerler = {
  KOPYA,
  CALISMA,
  BUGUN: tr({ day: "numeric", month: "long", year: "numeric" }),
  AY: tr({ month: "long", year: "numeric" }),
  TARIH: new Intl.DateTimeFormat("en-CA").format(simdi),
};
const rehber = (dosya) =>
  JSON.stringify(
    fs.readFileSync(path.join(__dirname, dosya), "utf8").replace(/\{\{(\w+)\}\}/g, (_, anahtar) => {
      if (!(anahtar in degerler)) throw new Error(`${dosya}: tanımsız alan ${anahtar}`);
      return degerler[anahtar];
    }),
  );
const alanlar = {
  __AD__: ad.replace(/[^\w-]/g, "-"),
  __ACIKLAMA__: aciklama.replace(/['\\\n]/g, "’"),
  __CALISMA__: JSON.stringify(CALISMA),
  __KOPYA__: JSON.stringify(KOPYA),
  __MODEL__: JSON.stringify(MODEL),
  __REHBER__: rehber("rehber.md"),
  __DENETIM__: rehber("denetci.md"),
  __ISLER__: JSON.stringify(isler),
};
const betik = fs
  .readFileSync(path.join(__dirname, "kalip.txt"), "utf8")
  .replace(/__(AD|ACIKLAMA|CALISMA|KOPYA|MODEL|REHBER|DENETIM|ISLER)__/g, (alan) => alanlar[alan]);
new Function(`return (async () => {${betik.replace(/^export const meta/m, "const meta")}\n})`);
const cikti = `${CALISMA}/betik/${alanlar.__AD__}.js`;
fs.writeFileSync(cikti, betik);
console.log(path.resolve(cikti));
console.log(
  `${isler.length} yazı · depo ${path.basename(KOK)} · yazım kopyası ${path.basename(KOPYA)}`,
);
