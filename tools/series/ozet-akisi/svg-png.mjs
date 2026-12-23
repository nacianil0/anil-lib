// Bir ya da birkaç SVG'yi sitenin renkleriyle PNG'ye çizer; sunucu ve port gerektirmez.
// Kullanım: node svg-png.mjs <çıktı-klasörü> <svg…> [--tema=light,dark,sepia] [--genislik=808,335]
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
const KOK = path.resolve(import.meta.dirname, "../../..");
const require = createRequire(path.join(KOK, "package.json"));
const { chromium } = require("@playwright/test");
const arg = process.argv.slice(2);
const al = (ad, v) => {
  const b = arg.find((a) => a.startsWith(`--${ad}=`));
  return (b ? b.slice(ad.length + 3) : v).split(",");
};
const [cikti, ...svgler] = arg.filter((a) => !a.startsWith("--"));
if (!cikti || !svgler.length) {
  console.error("kullanım: svg-png.mjs <çıktı-klasörü> <svg…>");
  process.exit(1);
}
const css = readFileSync(path.join(KOK, "src/app/globals.css"), "utf8").replace(/\r\n/g, "\n");
const blok = (i) => css.slice(i, css.indexOf("\n}", i) + 2).replace(/^[^{]*\{/, ":root {");
const TEMA = {
  light: blok(css.indexOf(":root {")),
  dark: blok(css.lastIndexOf("\n", css.indexOf("--bg: #121417") - 4)),
  sepia: blok(css.lastIndexOf("\n", css.indexOf("--bg: #f4efe4") - 4)),
};
mkdirSync(cikti, { recursive: true });
const tarayici = await chromium.launch();
try {
  const sayfa = await tarayici.newPage({ deviceScaleFactor: 2 });
  for (const g of al("genislik", "808").map(Number))
    for (const t of al("tema", "light"))
      for (const s of svgler) {
        await sayfa.setViewportSize({ width: g + 32, height: 900 });
        await sayfa.setContent(
          `<style>${TEMA[t]} body{margin:16px;background:var(--bg);color:var(--text);font-family:"Segoe UI",sans-serif} svg{display:block;width:100%;height:auto}</style>${readFileSync(s, "utf8").replace(/^[\s\S]*?<svg/, "<svg")}`,
        );
        const ad = `${path.basename(s, ".svg")}${t === "light" ? "" : "-" + t}${g === 808 ? "" : "-" + g}.png`;
        await sayfa
          .locator("svg")
          .first()
          .screenshot({ path: path.join(cikti, ad) });
        console.log(path.join(cikti, ad).replace(/\\/g, "/"));
      }
} finally {
  await tarayici.close();
}
