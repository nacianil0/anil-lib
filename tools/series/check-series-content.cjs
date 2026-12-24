#!/usr/bin/env node
/**
 * Seri makaleleri için bütünlük denetimi (docs/seri-ortak/STANDART.md ve serinin sözleşmesi).
 *
 * Bu araç bir yazının iyi anlatılmış olup olmadığını ölçmez; okurun önünde bozulacak ya da
 * kaynağını kaybetmiş yazıyı yakalar. Kutu sayısı ve etiketi, kapanış başlığı, giriş
 * hatırlatması ve kelime sayısı yazarın kararıdır, denetlenmez.
 *
 * Kontroller:
 *  - Kaçırılmamış çapraz referans: "1. makalede" satır başında Markdown'da
 *    numaralı liste sanılır ve numara yutulur; "1\. makalede" yazılmalı.
 *  - Gövdede H1 yok; gövde H2 ile başlar.
 *  - "## Kaynakça" bölümü var ve son bölüm.
 *  - En az 1 diyagram (şekil sayısı içerikten doğar; kota yoktur — SOZLESME §6); her
 *    diyagram kendi paragrafında, alt metni ve başlığı var.
 *  - Her şekil metinde "Şekil N" ile referanslanmış.
 *  - Ham HTML yok (pipeline zaten düşürür, sessiz kayıp olmasın).
 *  - Kalıp yasağı: sabit benzetme kapanışı, ilan edilen dürüstlük ve kendini duyuran vurgu
 *    cümleleri düzyazıda geçmez (başlıklar hariç).
 *  - "N,0" ondalığından sonra ek "sıfır" okunuşuna göre gelir (18,0'a, 18,0'ın).
 *  - Üretim süreci dili (§ işareti, "vaat defteri", "terim defteri", "batch") okura sızmaz.
 *  - Güven Sınırı (guvenlik): mutlak güvenlik dili ("tamamen güvenli", "%100 güvenli",
 *    "hacklenemez") yasaktır.
 *  - Uyarı (hata değil): 200 kelimeden uzun şekil alt metni.
 *
 * Öğretici özetin denetimi ayrıdır: check-series-ozet.cjs.
 *
 * Kullanım: node tools/series/check-series-content.cjs [--series=ai|boun|guvenlik|darbogaz] [klasör]
 */
const { readFileSync } = require("node:fs");
const path = require("node:path");
const {
  crossReferenceTrap,
  proseProblems,
  readContext,
  splitFrontmatter,
  stripFencedCode,
  walkMarkdown,
} = require("./ortak.cjs");

const MIN_FIGURES = 1;
const ALT_WARN_WORDS = 200;

const context = readContext();
/** Mutlak güvenlik dili yalnız güvenlik serisinde yasaktır. */
const absoluteClaims = context.seriesKey === "guvenlik";

const dirArg = process.argv.slice(2).find((a) => !a.startsWith("--"));
const ARTICLES_DIR = dirArg ? path.resolve(dirArg) : context.articlesDir;

function checkArticle(file) {
  const problems = [];
  const rel = path.relative(process.cwd(), file);
  const add = (msg) => problems.push(`${rel}: ${msg}`);

  const body = splitFrontmatter(readFileSync(file, "utf8")).body.replace(/\r\n/g, "\n").trim();
  const lines = body.split("\n");
  // Yapı denetimi kodun içini görmez: kabuk yorumu "# " ile başlar ve H1 sanılır.
  const prose = stripFencedCode(body);

  lines.forEach((line, i) => {
    const trap = crossReferenceTrap(line);
    if (trap) add(`satır ${i + 1}: ${trap}`);
  });

  if (/^# /m.test(prose)) add("gövdede H1 var; başlık frontmatter'da durur, gövde H2 ile başlar");
  if (!lines[0].startsWith("## "))
    add(`gövde H2 ile başlamalı (bulunan: "${lines[0].slice(0, 40)}")`);

  const refIdx = prose.search(/^## Kaynakça\s*$/m);
  if (refIdx === -1) add('"## Kaynakça" bölümü eksik');
  else if (/^##\s/m.test(prose.slice(refIdx + 1))) add('"## Kaynakça" son bölüm olmalı');

  // Diyagramlar
  const figures = [...body.matchAll(/!\[([^\]]*)\]\((assets\/[a-z0-9-]+\.svg)\s+"([^"]*)"\)/g)];
  const anyImages = [...body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)/g)];
  if (figures.length < MIN_FIGURES) {
    add(`en az ${MIN_FIGURES} diyagram gerekli (bulunan: ${figures.length})`);
  }
  if (anyImages.length !== figures.length) {
    add(
      `başlıksız ya da biçimi hatalı görsel var: her diyagram ![alt](assets/ad.svg "Şekil N — başlık") biçiminde olmalı`,
    );
  }
  for (const [, alt, src, title] of figures) {
    if (!alt.trim()) add(`${src}: alt metin boş olamaz`);
    if (!/^Şekil \d+\s+—/.test(title))
      add(`${src}: başlık "Şekil N — ..." biçiminde olmalı (bulunan: "${title}")`);
  }
  // Şekil numaraları 1'den kesintisiz artmalı ve metinde referanslanmalı.
  figures.forEach(([, , src, title], i) => {
    const num = Number((title.match(/^Şekil (\d+)/) || [])[1]);
    if (num !== i + 1) add(`${src}: şekil numarası ${num}, beklenen ${i + 1}`);
    if (!new RegExp(`Şekil ${i + 1}\\b`).test(body.replace(/!\[[^\]]*\]\([^)]*\)/g, ""))) {
      add(`Şekil ${i + 1} metinde referanslanmamış`);
    }
  });

  // Diyagram kendi paragrafında tek başına mı?
  lines.forEach((line, i) => {
    if (line.includes("](assets/") && !/^!\[[^\]]*\]\(assets\/[^)]*\)$/.test(line.trim())) {
      add(`satır ${i + 1}: diyagram kendi paragrafında tek başına durmalı`);
    }
  });

  if (/<[a-z][a-z0-9]*(\s[^>]*)?>/i.test(body.replace(/`[^`]*`/g, ""))) {
    add("ham HTML var; pipeline bunu sessizce düşürür");
  }

  // Düzyazı: kaynakçadan önceki, başlık ve şekil satırı olmayan satırlar.
  const refStart = lines.findIndex((l) => l.startsWith("## Kaynakça"));
  const proseLines = (refStart === -1 ? lines : lines.slice(0, refStart))
    .map((text, i) => ({ text, n: i + 1 }))
    .filter(({ text }) => !/^#{1,6}\s/.test(text) && !text.trim().startsWith("!["));
  for (const { text, n } of proseLines) {
    for (const problem of proseProblems(text, { absoluteClaims })) add(`satır ${n}: ${problem}`);
  }

  for (const [, alt, src] of figures) {
    const altWords = alt.split(/\s+/u).filter(Boolean).length;
    if (altWords > ALT_WARN_WORDS) {
      warnings.push(
        `${rel}: ${src} alt metni ${altWords} kelime (ileriye dönük hedef ≤ 120; bkz. SOZLESME §6)`,
      );
    }
  }

  return problems;
}

const warnings = [];

const files = walkMarkdown(ARTICLES_DIR);
if (files.length === 0) {
  console.error(`Makale bulunamadı: ${ARTICLES_DIR}`);
  process.exit(1);
}

const all = files.flatMap(checkArticle);
console.log(`${files.length} makale denetlendi.`);
if (warnings.length > 0 && process.argv.includes("--warnings")) {
  console.log(`\n${warnings.length} uyarı (hata değil):`);
  for (const w of warnings) console.log("  ~ " + w);
  console.log("");
} else if (warnings.length > 0) {
  console.log(`${warnings.length} uyarı (ayrıntı için --warnings).`);
}
if (all.length === 0) {
  console.log("Sorun yok.");
} else {
  console.log(`\n${all.length} sorun:`);
  for (const p of all) console.log("  - " + p);
  process.exitCode = 1;
}
