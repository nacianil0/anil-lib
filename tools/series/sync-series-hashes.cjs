#!/usr/bin/env node
/**
 * Seri makalelerinin content_hash değerlerini ve katalogdaki kopyaları doğrular, isteğe bağlı
 * olarak yazar.
 *
 * Sözleşme (docs/seri/SOZLESME.md §1): content_hash, makale gövdesinin (frontmatter sonrası,
 * satır sonları LF'ye normalleştirilmiş, trim edilmiş) UTF-8 SHA-256'sıdır ve
 * `content/<seri>/catalog.json` ile frontmatter birebir eşleşmek zorundadır. Frontmatter
 * kaynaktır, katalog onun izdüşümüdür. Hash'in gövdeyle gerçekten uyuştuğunu denetleyen tek
 * yer burasıdır.
 *
 * Kullanım:
 *   node tools/series/sync-series-hashes.cjs                 # AI serisini denetle
 *   node tools/series/sync-series-hashes.cjs --series=boun   # BOUN serisini denetle
 *   node tools/series/sync-series-hashes.cjs --series=guvenlik  # Güven Sınırı serisini denetle
 *   node tools/series/sync-series-hashes.cjs --write         # frontmatter ve katalogu güncelle
 *
 * Katalogda henüz bulunmayan yazılarda (yeni bir set, ya da serinin ilk üretimi) yalnızca
 * frontmatter hash'i düzeltilir; katalog kaydını entegre-batch.cjs üretir.
 *
 * Kısa tanıtım: `summary` iki yerde durur ve okur katalogdakini görür. İki kopya farklıysa
 * denetim düşer; --write frontmatter'dakini kataloga taşır.
 *
 * Editoryal revizyon alanları (docs/seri/SOZLESME.md §12): `revised_at` + `revision_note`
 * frontmatter'da elle yazılır; bu araç onları katalogdaki `revisedAt` + `revisionNote`
 * alanlarına taşır (--write) ya da uyuşmazlığı raporlar. Hash değişimi revizyon
 * değildir; araç hiçbir makaleyi kendiliğinden "revize edildi" diye işaretlemez.
 *
 * Öğretici özet: bu araç özet dosyalarına yazmaz ve eskimiş özeti güncel saymaz. Tam metni
 * özetten sonra değişen yazıları "özet yeniden okunmalı" diye listeler; onay
 * ozet-onayla.cjs ile, yazı adı verilerek yapılır.
 */
const { readFileSync, writeFileSync } = require("node:fs");
const path = require("node:path");

// Uygulamanın kullandığı ayrıştırıcı: tırnaksız bir YAML tarihi Date olarak gelir.
const matter = require("gray-matter");
const {
  hashBody,
  readCatalog,
  readContext,
  splitFrontmatter,
  walkMarkdown,
} = require("./ortak.cjs");
const { readOzet } = require("./ozet.cjs");

const context = readContext();
const WRITE = process.argv.includes("--write");

/**
 * Frontmatter'daki revizyonu okur: { revisedAt, revisionNote } ya da hiç revizyon yoksa null.
 * Yarım ya da biçimsiz bir revizyon { error } döner.
 */
function readRevision(data) {
  const rawDate = data.revised_at;
  const rawNote = data.revision_note;
  if (rawDate === undefined && rawNote === undefined) return null;
  if (rawDate === undefined || rawNote === undefined) {
    return { error: "revised_at ve revision_note birlikte verilmeli" };
  }
  const date = rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : String(rawDate);
  const valid =
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;
  if (!valid) return { error: `revised_at geçerli bir YYYY-MM-DD değil: ${date}` };
  const note = String(rawNote).trim();
  if (!note || note.length > 200) return { error: "revision_note 1–200 karakter olmalı" };
  return { revisedAt: date, revisionNote: note };
}

const catalog = readCatalog(context);
const problems = [];
const staleOzetler = [];
let catalogChanged = false;

const relative = (abs) => path.relative(context.root, abs).split(path.sep).join("/");
const listed = catalog ? catalog.articles : [];
const listedPaths = new Set(listed.map((entry) => entry.path));
const unlisted = walkMarkdown(context.articlesDir)
  .map((abs) => ({ path: relative(abs), slug: path.basename(abs, ".md") }))
  .filter((entry) => !listedPaths.has(entry.path));

if (listed.length + unlisted.length === 0) {
  console.error(`Makale bulunamadı: ${context.articlesDir}`);
  process.exit(1);
}

/** Frontmatter'daki hash'i gövdeye göre denetler ya da yazar; gövdenin hash'ini döner. */
function syncFrontmatterHash(entry, raw, { report }) {
  const file = path.join(context.root, entry.path);
  const { frontmatter, body } = splitFrontmatter(raw);
  const expected = hashBody(body);
  const match = frontmatter.match(/^content_hash:\s*(\S+)\s*$/m);
  if (!match) {
    problems.push(`${entry.path}: frontmatter'da content_hash satırı yok`);
    return null;
  }
  if (match[1] !== expected) {
    if (WRITE) {
      const updated = frontmatter.replace(/^content_hash:\s*\S+\s*$/m, `content_hash: ${expected}`);
      writeFileSync(file, updated + body, "utf8");
      console.log(`yazıldı  frontmatter  ${entry.path}`);
    } else if (report) {
      problems.push(`${entry.path}: frontmatter ${match[1]} ≠ gövde ${expected}`);
    }
  }
  return expected;
}

for (const entry of listed) {
  const raw = readFileSync(path.join(context.root, entry.path), "utf8");
  const expected = syncFrontmatterHash(entry, raw, { report: true });
  if (!expected) continue;
  const { data } = matter(raw);

  const revision = readRevision(data);
  if (revision && revision.error) {
    problems.push(`${entry.path}: ${revision.error}`);
  } else {
    const wantDate = revision ? revision.revisedAt : undefined;
    const wantNote = revision ? revision.revisionNote : undefined;
    if (entry.revisedAt !== wantDate || entry.revisionNote !== wantNote) {
      if (!WRITE) {
        problems.push(`${entry.slug}: katalog revizyonu frontmatter ile uyuşmuyor`);
      } else {
        if (revision) {
          entry.revisedAt = wantDate;
          entry.revisionNote = wantNote;
        } else {
          delete entry.revisedAt;
          delete entry.revisionNote;
        }
        catalogChanged = true;
        console.log(`yazıldı  revizyon     ${entry.slug}`);
      }
    }
  }

  const summary = typeof data.summary === "string" ? data.summary.trim() : "";
  if (!summary) {
    problems.push(`${entry.path}: frontmatter'da kısa tanıtım (summary) yok`);
  } else if (entry.summary !== summary) {
    if (!WRITE) {
      problems.push(`${entry.slug}: katalogdaki kısa tanıtım (summary) frontmatter ile uyuşmuyor`);
    } else {
      entry.summary = summary;
      catalogChanged = true;
      console.log(`yazıldı  kısa tanıtım ${entry.slug}`);
    }
  }

  // Site, kataloğu frontmatter ile bir tutar; ayrışan başlık sayfayı açılmaz yapar.
  const title = typeof data.title === "string" ? data.title.trim() : "";
  if (entry.title !== title) {
    if (!WRITE || !title) {
      problems.push(`${entry.slug}: katalogdaki başlık (title) frontmatter ile uyuşmuyor`);
    } else {
      entry.title = title;
      catalogChanged = true;
      console.log(`yazıldı  başlık       ${entry.slug}`);
    }
  }
  // Yazının kimliğini ve yerini belirleyen alanlar kendiliğinden taşınmaz: ayrışma bir hatadır.
  for (const [field, listedValue] of [
    ["article_id", entry.articleId],
    ["slug", entry.slug],
    ["category", entry.category],
    ["level", entry.level],
    ["reading_order", entry.readingOrder],
    ["classification_batch", entry.classificationBatch],
  ]) {
    if (listedValue !== data[field]) {
      problems.push(
        `${entry.slug}: ${field} katalogda "${listedValue}", frontmatter'da "${data[field]}"; elle düzelt`,
      );
    }
  }

  if (entry.contentHash !== expected) {
    if (!WRITE) {
      problems.push(`${entry.slug}: katalog ${entry.contentHash} ≠ gövde ${expected}`);
    } else {
      entry.contentHash = expected;
      catalogChanged = true;
      console.log(`yazıldı  katalog      ${entry.slug}`);
    }
  }

  const ozet = readOzet(context, entry.slug);
  if (ozet && ozet.data && ozet.data.source_hash !== expected) staleOzetler.push(entry.slug);
}

// Yayına girmemiş taslak denetimi düşürmez; --write onun da hash'ini düzeltir.
for (const entry of unlisted) {
  const raw = readFileSync(path.join(context.root, entry.path), "utf8");
  syncFrontmatterHash(entry, raw, { report: !catalog });
}

if (WRITE && catalogChanged) {
  writeFileSync(context.catalogPath, JSON.stringify(catalog, null, 2) + "\n", "utf8");
}

const outside = unlisted.length > 0 ? `, katalog dışında ${unlisted.length}` : "";
console.log(`${listed.length + unlisted.length} makale denetlendi${outside}.`);
for (const slug of staleOzetler) console.log(`özet yeniden okunmalı  ${slug}`);
if (problems.length === 0) {
  console.log("Sorun yok.");
} else {
  console.log(`\n${problems.length} sorun:`);
  for (const p of problems) console.log("  - " + p);
  process.exitCode = 1;
}
