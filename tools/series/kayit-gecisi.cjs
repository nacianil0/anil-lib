/**
 * Düzenlenen yazılarda okurun eldeki kayıtlarının nereye düştüğünü sayar
 * (docs/seri-ortak/STANDART.md §11). Kayıtlar eski gövdeden okuyucunun kendi koduyla üretilir,
 * yeni gövdede yine onun koduyla aranır; sonucu aramadan bağımsız bir ölçü sınıflar:
 *
 *   doğru yer    aynı paragraf ya da cümle, veya onun düzenlenmiş hâli
 *   bulunamadı   okuyucu "metin değişti" der, tahmin etmez
 *   yanlış yer   0 olmalı; değilse komut düşer
 *
 *   node tools/series/kayit-gecisi.cjs --series=ai                 değişen yazılar, örnek kayıtlar
 *   node tools/series/kayit-gecisi.cjs --series=ai --hepsi         bütün yazılar
 *   node tools/series/kayit-gecisi.cjs --series=ai --ayrintili     her paragraf ve her cümle
 *   … --taban=<commit>   eski gövdenin alınacağı commit (varsayılan: origin/main ile ortak ata)
 *   … --goster           bulunamayan ve düzenlenmiş hâlinde bulunan kayıtları yazar
 *   … <slug> …           yalnız adı verilen yazılar
 */
const { spawn, spawnSync } = require("node:child_process");
const { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {
  SERIES_DIRS,
  hashBody,
  optionOf,
  readCatalog,
  readContext,
  splitFrontmatter,
} = require("./ortak.cjs");

const argv = process.argv.slice(2);
const context = readContext();
const slugs = argv.filter((arg) => !arg.startsWith("--"));
const seriesPath = `content/${SERIES_DIRS[context.seriesKey]}`;

function git(...args) {
  const result = spawnSync("git", args, { cwd: context.root, encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr.trim());
  return result.stdout.trim();
}

const base = optionOf(argv, "taban") ?? git("merge-base", "HEAD", "origin/main");
if (!git("ls-tree", "--name-only", base, `${seriesPath}/catalog.json`)) {
  console.log(
    `${context.seriesKey}: seri ${base.slice(0, 7)} tabanında yok, taşınacak okur kaydı da yok`,
  );
  process.exit(0);
}
const temp = mkdtempSync(path.join(os.tmpdir(), "kayit-gecisi-"));
process.on("exit", () => rmSync(temp, { recursive: true, force: true }));

const archive = path.join(temp, "taban.tar");
git("archive", "--format=tar", `--output=${archive}`, base, seriesPath);
const unpacked = spawnSync("tar", ["-xf", "taban.tar"], { cwd: temp, encoding: "utf8" });
if (unpacked.status !== 0) throw new Error(unpacked.stderr);

const oldCatalog = JSON.parse(readFileSync(path.join(temp, seriesPath, "catalog.json"), "utf8"));
const oldBySlug = new Map(oldCatalog.articles.map((article) => [article.slug, article]));
const bodyHash = (root, relPath) =>
  hashBody(splitFrontmatter(readFileSync(path.join(root, relPath), "utf8")).body);

const articles = [];
let unchanged = 0;
for (const article of readCatalog(context).articles) {
  const old = oldBySlug.get(article.slug);
  if (!old || (slugs.length > 0 && !slugs.includes(article.slug))) continue;
  const changed = bodyHash(temp, old.path) !== bodyHash(context.root, article.path);
  if (!changed) unchanged += 1;
  if (!changed && slugs.length === 0 && !argv.includes("--hepsi")) continue;
  articles.push({
    order: article.readingOrder,
    slug: article.slug,
    path: article.path,
    assets: `${seriesPath}/assets/${article.slug}`,
  });
}

/** Yazılar birbirinden bağımsızdır; paylaştırılıp aynı anda koşulur. */
function runPart(part, index) {
  const job = path.join(temp, `is-${index}.json`);
  const result = path.join(temp, `sonuc-${index}.json`);
  writeFileSync(
    job,
    JSON.stringify({
      oldRoot: temp,
      newRoot: context.root,
      size: argv.includes("--ayrintili") ? "all" : "sample",
      result,
      articles: part,
    }),
    "utf8",
  );
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        path.join(context.root, "node_modules/vitest/vitest.mjs"),
        "run",
        "--config",
        path.join(__dirname, "kayit-gecisi.config.ts"),
      ],
      { cwd: context.root, env: { ...process.env, KAYIT_IS: job } },
    );
    let out = "";
    child.stdout.on("data", (chunk) => (out += chunk));
    child.stderr.on("data", (chunk) => (out += chunk));
    child.on("close", () =>
      existsSync(result)
        ? resolve(JSON.parse(readFileSync(result, "utf8")))
        : reject(new Error(out)),
    );
  });
}

const LABELS = { position: "konum", sentence: "vurgu (cümle)", term: "vurgu (terim)" };
const short = (text, length = 170) =>
  text && text.length > length ? `${text.slice(0, length)}…` : text;

async function main() {
  console.log(
    `${context.seriesKey}: taban ${base.slice(0, 7)} · denenen yazı ${articles.length} · gövdesi değişmemiş ${unchanged}`,
  );
  if (articles.length === 0) return 0;
  const parts = Math.min(6, Math.ceil(articles.length / 4));
  const results = (
    await Promise.all(
      Array.from({ length: parts }, (_, index) =>
        runPart(
          articles.filter((_article, at) => at % parts === index),
          index,
        ),
      ),
    )
  )
    .flat()
    .sort((a, b) => a.order - b.order);

  const outcomes = results.flatMap((article) =>
    article.outcomes.map((outcome) => ({ ...outcome, slug: article.slug, order: article.order })),
  );
  for (const [kind, label] of Object.entries(LABELS)) {
    const of = (verdict) =>
      outcomes.filter((outcome) => outcome.kind === kind && outcome.verdict === verdict).length;
    const right = of("same") + of("edited");
    console.log(
      `  ${label}: doğru yer ${right} (aynı ${of("same")}, düzenlenmiş ${of("edited")}) · bulunamadı ${of("missing")} · yanlış yer ${of("wrong")}`,
    );
  }

  for (const article of results.filter(({ lost }) => lost.length > 0)) {
    console.log(`  ${article.order}. ${article.slug} · kalkan başlık: ${article.lost.join(", ")}`);
  }
  const shown = outcomes.filter(
    ({ verdict }) => verdict === "wrong" || (argv.includes("--goster") && verdict !== "same"),
  );
  const NAMES = { wrong: "YANLIŞ YER", edited: "düzenlenmiş", missing: "bulunamadı" };
  for (const outcome of shown) {
    console.log(
      `\n  ${outcome.order}. ${outcome.slug} · ${LABELS[outcome.kind]} · ${NAMES[outcome.verdict]}`,
    );
    console.log(`    eski: ${short(outcome.from)}`);
    if (outcome.to) console.log(`    yeni: ${short(outcome.to)}`);
  }
  return outcomes.some(({ verdict }) => verdict === "wrong") ? 1 : 0;
}

main().then(
  (code) => process.exit(code),
  (error) => {
    console.error(error.message);
    process.exit(1);
  },
);
