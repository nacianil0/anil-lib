#!/usr/bin/env node
/**
 * Öğretici özet denetimi (docs/seri-ortak/STANDART.md): katalogdaki her yazının tek, kendine
 * ait, özgün ve tam metnin bugünkü hâline göre onaylanmış bir özeti vardır.
 *
 * Şu durumlarda düşer ve yazıyı adıyla söyler: özet yok; özet başka yazıya ait ya da gövdesi
 * başka yazıyı anlatıyor; iki yazıda aynı özet; özet tam metinden kopya; tam metin özetten sonra
 * değişmiş. Ayrıca özette açıklanmadan kullanılan terimin daha önceki bir özette açıklanmış
 * olmasını ister.
 *
 * Biçim denetimi okumanın yerini tutmaz: özetin doğru, yeterli ve iyi anlatılmış olduğunu
 * yalnız onu tam metinle birlikte okuyan söyler.
 *
 * Kullanım: node tools/series/check-series-ozet.cjs [--series=ai|boun|guvenlik|darbogaz]
 *   --warnings        tam metinde geçmeyen sayıları ve uzun özetleri de göster
 *   --terimler        hangi terimin ilk hangi özette açıklandığını listele
 *   --eksik-serbest   eksik özeti ve onun açıklayacağı terimi hata sayma, yalnız say
 *                     (özetler yazılırken)
 */
const { readCatalog, readContext } = require("./ortak.cjs");
const { checkSeriesOzetleri } = require("./ozet.cjs");

const context = readContext();
const catalog = readCatalog(context);
if (!catalog || catalog.articles.length === 0) {
  console.error(`Katalogda yazı yok: ${context.catalogPath}`);
  process.exit(1);
}

const result = checkSeriesOzetleri(context, catalog.articles);
const allowMissing = process.argv.includes("--eksik-serbest");
const problems = [
  ...(allowMissing ? [] : [...result.missing, ...result.awaited]),
  ...result.problems,
];

console.log(`${catalog.articles.length} yazının ${result.checked.length} özeti denetlendi.`);
if (allowMissing && result.missing.length > 0) {
  console.log(`${result.missing.length} yazının özeti yok (--eksik-serbest: hata sayılmadı).`);
}
if (allowMissing && result.awaited.length > 0) {
  console.log(
    `${result.awaited.length} terim, özeti henüz yazılmamış bir yazıda açıklanmayı bekliyor.`,
  );
}
if (process.argv.includes("--terimler")) {
  for (const [term, entry] of result.explainedIn) {
    console.log(`  ${term} → ${entry.readingOrder} (${entry.slug})`);
  }
}
if (result.warnings.length > 0) {
  if (process.argv.includes("--warnings")) {
    console.log(`\n${result.warnings.length} uyarı (hata değil, okurken bak):`);
    for (const { slug, message } of result.warnings) console.log(`  ~ ${slug}: ${message}`);
    console.log("");
  } else {
    console.log(`${result.warnings.length} uyarı (ayrıntı için --warnings).`);
  }
}
if (problems.length === 0) {
  console.log("Sorun yok.");
} else {
  console.log(`\n${problems.length} sorun:`);
  for (const { slug, message } of problems) console.log(`  - ${slug}: ${message}`);
  process.exitCode = 1;
}
