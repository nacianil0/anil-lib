#!/usr/bin/env node
/**
 * Yeniden okunan özeti tam metnin bugünkü hâline bağlar: `source_hash` ve `approved_at`
 * alanlarını yazar (docs/seri-ortak/STANDART.md "Özet dosyası").
 *
 * Onay bir okumanın kaydıdır. Bu yüzden yazılar tek tek adıyla verilir, "hepsini onayla"
 * seçeneği yoktur ve başka bir kusuru olan özet onaylanmaz.
 *
 * Kullanım: node tools/series/ozet-onayla.cjs --series=ai <slug> [<slug> …] --write
 *           (--write yoksa yalnız ne yazacağını söyler)
 */
const { writeFileSync } = require("node:fs");
const { readCatalog, readContext, walkMarkdown } = require("./ortak.cjs");
const { checkOzet, readArticle, rivalFinder } = require("./ozet.cjs");
const path = require("node:path");
const { readFileSync } = require("node:fs");
const matter = require("gray-matter");

const context = readContext();
const slugs = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const WRITE = process.argv.includes("--write");
if (slugs.length === 0) {
  console.error("Onaylanacak yazıları slug'larıyla ver; toplu onay yoktur.");
  process.exit(1);
}

/** Katalogdaki yazılar ve henüz kataloga girmemiş yeni yazılar. */
function entryOf(slug) {
  const known = readCatalog(context)?.articles.find((article) => article.slug === slug);
  if (known) return known;
  const file = walkMarkdown(context.articlesDir).find((abs) => path.basename(abs, ".md") === slug);
  if (!file) return null;
  const { data } = matter(readFileSync(file, "utf8"));
  return {
    articleId: data.article_id,
    slug,
    path: path.relative(context.root, file).split(path.sep).join("/"),
  };
}

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map((part) => String(part).padStart(2, "0"))
  .join("-");

const rivalOf = rivalFinder(context, readCatalog(context)?.articles ?? []);
let failed = false;
for (const slug of slugs) {
  const entry = entryOf(slug);
  if (!entry) {
    console.log(`  - ${slug}: böyle bir yazı yok`);
    failed = true;
    continue;
  }
  const { ozet, problems } = checkOzet(context, entry, { skipStale: true, rivalOf });
  if (problems.length > 0) {
    for (const problem of problems) console.log(`  - ${slug}: ${problem}`);
    failed = true;
    continue;
  }
  const { hash } = readArticle(context, entry);
  if (ozet.data.source_hash === hash) {
    console.log(`güncel     ${slug}`);
    continue;
  }
  if (!WRITE) {
    console.log(`onaylanacak ${slug} (yazmak için --write)`);
    continue;
  }
  const head = ozet.raw.slice(0, ozet.raw.indexOf("\n---", 3));
  const rest = ozet.raw.slice(head.length);
  const setField = (text, field, value) =>
    new RegExp(`^${field}:.*$`, "m").test(text)
      ? text.replace(new RegExp(`^${field}:.*$`, "m"), `${field}: ${value}`)
      : `${text}\n${field}: ${value}`;
  writeFileSync(
    ozet.file,
    setField(setField(head, "source_hash", hash), "approved_at", today) + rest,
    "utf8",
  );
  console.log(`onaylandı  ${slug}`);
}
if (failed) process.exitCode = 1;
