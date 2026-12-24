#!/usr/bin/env node
/**
 * Yazı bazındaki durum kaydını (docs/seri-ortak/DURUM.md) gerçek dosyalarla uzlaştırır.
 *
 * Kayıttaki her yazı `### <seri> <sıra> · <slug>` başlığı ve `- Durum:` satırı taşır. Bir yazı
 * ancak altı işin hepsi kayıtlıysa ve özeti bugünkü metne göre geçerliyse bitmiş sayılır; kayıt
 * "bitti" derken dosya öyle demiyorsa ya da kayıttaki revizyon tarihi yazınınkiyle aynı değilse araç
 * bunu söyler ve düşer.
 *
 * Kullanım: node tools/series/ozet-durum.cjs [--write]
 *   --write   sayım tablosunu ve terim listesini kayda yazar; yazı kayıtlarına dokunmaz
 */
const { existsSync, readFileSync, writeFileSync } = require("node:fs");
const path = require("node:path");
const { SERIES_DIRS, contextFor, optionOf, readCatalog, splitFrontmatter } = require("./ortak.cjs");
const { checkSeriesOzetleri } = require("./ozet.cjs");

const WRITE = process.argv.includes("--write");
const rootArg = optionOf(process.argv, "kok");
const recordPath = path.join(
  rootArg ? path.resolve(rootArg) : path.resolve(__dirname, "../.."),
  "docs/seri-ortak/DURUM.md",
);
if (!existsSync(recordPath)) {
  console.error(`Durum kaydı yok: ${recordPath}`);
  process.exit(1);
}

const LABELS = { ai: "AI", boun: "BOUN", guvenlik: "GS", darbogaz: "DB" };
const STEPS = [
  ["okundu", /(^|·)\s*okundu\b/],
  ["tam metin", /(^|·)\s*tam metin (düzenlendi|yerinde)/],
  ["özet", /(^|·)\s*özet yazıldı/],
  ["anlam", /(^|·)\s*anlam denetlendi/],
  ["kapı", /(^|·)\s*kapı geçti/],
  ["revizyon", /(^|·)\s*revizyon (yok|\d{4}-\d{2}-\d{2})/],
];

const raw = readFileSync(recordPath, "utf8");
const eol = raw.includes("\r\n") ? "\r\n" : "\n";
let record = raw.replace(/\r\n/g, "\n");

/** Kayıttaki yazılar: "AI 5" → { slug, done: Set, edited } */
const entries = new Map();
for (const block of record.split(/^(?=### )/m)) {
  const head = block.match(/^### (\S+) (\d+) · (\S+)\s*$/m);
  if (!head) continue;
  const status = block.match(/^- Durum:\s*(.+)$/m)?.[1] ?? "";
  entries.set(`${head[1]} ${head[2]}`, {
    slug: head[3],
    done: new Set(STEPS.filter(([, pattern]) => pattern.test(status)).map(([name]) => name)),
    revision: status.match(/(?:^|·)\s*revizyon (yok|\d{4}-\d{2}-\d{2})/)?.[1],
    edited: /tam metin düzenlendi/.test(status),
  });
}

/** Yazının kendi revizyon tarihi; yoksa kayıttaki gibi "yok". */
function revisionOf(context, article) {
  const file = path.join(context.root, article.path);
  if (!existsSync(file)) return undefined;
  const { frontmatter } = splitFrontmatter(readFileSync(file, "utf8"));
  return frontmatter.match(/^revised_at:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1] ?? "yok";
}

const mismatches = [];
const rows = [];
const termBlocks = [];
const nextArticles = [];
for (const key of Object.keys(SERIES_DIRS)) {
  const context = contextFor(key, rootArg);
  const catalog = readCatalog(context);
  if (!catalog) continue;
  const label = LABELS[key] ?? key;
  const { problems, missing, checked, explainedIn } = checkSeriesOzetleri(
    context,
    catalog.articles,
  );
  const invalid = new Map();
  for (const { slug, message } of [...missing, ...problems]) {
    if (!invalid.has(slug)) invalid.set(slug, message);
  }
  const count = { read: 0, edited: 0, verified: 0, finished: 0 };
  let next = null;
  for (const article of [...catalog.articles].sort((a, b) => a.readingOrder - b.readingOrder)) {
    const name = `${label} ${article.readingOrder}`;
    const entry = entries.get(name);
    if (entry && entry.slug !== article.slug) {
      mismatches.push(`${name}: kayıtta ${entry.slug}, katalogda ${article.slug}`);
    }
    if (entry?.revision && entry.slug === article.slug) {
      const revision = revisionOf(context, article);
      if (revision && revision !== entry.revision) {
        mismatches.push(
          `${name}: kayıtta revizyon ${entry.revision}, ${article.slug} yazısında ${revision}`,
        );
      }
    }
    const recorded = entry !== undefined && STEPS.every(([step]) => entry.done.has(step));
    const valid = !invalid.has(article.slug);
    if (recorded && !valid) {
      mismatches.push(`${name} bitti yazıyor ama ${article.slug}: ${invalid.get(article.slug)}`);
    }
    if (entry?.done.has("okundu")) count.read += 1;
    if (entry?.edited) count.edited += 1;
    if (entry?.done.has("anlam") && valid) count.verified += 1;
    if (recorded && valid) count.finished += 1;
    else next ??= `${name} · ${article.slug}`;
  }
  const total = catalog.articles.length;
  rows.push([
    label,
    total,
    count.read,
    count.edited,
    count.verified,
    count.finished,
    total - count.finished,
  ]);
  nextArticles.push(`${label}: ${next ?? "kalmadı"}`);
  if (checked.length > 0) {
    const byArticle = new Map();
    for (const [term, entry] of explainedIn) {
      const list = byArticle.get(entry.readingOrder) ?? [];
      list.push(term);
      byArticle.set(entry.readingOrder, list);
    }
    termBlocks.push(
      `**${label}**\n\n` +
        [...byArticle]
          .sort((a, b) => a[0] - b[0])
          .map(([order, terms]) => `- ${order}: ${terms.join(", ")}`)
          .join("\n"),
    );
  }
}
const sum = (index) => rows.reduce((total, row) => total + row[index], 0);
const table = [
  "| Seri | Toplam | Okunan | Tam metni düzenlenen | Özeti doğrulanan | Biten | Kalan |",
  "|---|---|---|---|---|---|---|",
  ...rows.map((row) => `| ${row.join(" | ")} |`),
  `| **Hepsi** | ${[1, 2, 3, 4, 5, 6].map(sum).join(" | ")} |`,
].join("\n");

console.log(table);
console.log(`\nSıradaki — ${nextArticles.join(" · ")}`);

if (WRITE) {
  const fill = (name, content) => {
    const pattern = new RegExp(`(<!-- ${name} -->\\n)[\\s\\S]*?(\\n<!-- /${name} -->)`);
    if (!pattern.test(record)) {
      console.error(`Kayıtta "${name}" bölümü yok.`);
      process.exitCode = 1;
      return;
    }
    record = record.replace(pattern, (_, open, close) => `${open}${content}${close}`);
  };
  fill("sayim", `${table}\n\nSıradaki yazı: ${nextArticles.join(" · ")}`);
  fill("terimler", termBlocks.join("\n\n") || "Henüz özet yok.");
  writeFileSync(recordPath, record.replace(/\n/g, eol), "utf8");
  console.log("yazıldı  docs/seri-ortak/DURUM.md");
}

if (mismatches.length > 0) {
  console.log(`\n${mismatches.length} uyuşmazlık:`);
  for (const mismatch of mismatches) console.log(`  - ${mismatch}`);
  process.exitCode = 1;
}
