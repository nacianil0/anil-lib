// Yazarların düzenlediği yazım kopyasını kurar ya da kaldırır (yol: yollar.cjs).
// Kullanım: node tools/series/ozet-akisi/kopya.cjs [--sil]
// Kopya bu deponun şimdiki commit'inden açılan ayrı bir klondur: node_modules'u bağlantıyla paylaşır, push'u kapalıdır.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const { KOK, KOPYA } = require("./yollar.cjs");

const git = (...arg) =>
  execFileSync("git", arg, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
const moduller = `${KOPYA}/node_modules`;
const kirli = () => git("-C", KOPYA, "status", "--porcelain");

if (process.argv.includes("--sil")) {
  if (!fs.existsSync(KOPYA)) return console.log("Yazım kopyası zaten yok.");
  if (kirli() && !process.argv.includes("--degisiklikle")) {
    console.error(
      "Kopyada depoya alınmamış olabilecek değişiklik var. Hepsi alındıysa --degisiklikle ekle.",
    );
    process.exit(1);
  }
  // Önce bağlantı kalkar; yoksa silme, paylaşılan node_modules'un içine girer.
  if (fs.lstatSync(moduller, { throwIfNoEntry: false })?.isSymbolicLink()) fs.unlinkSync(moduller);
  fs.rmSync(KOPYA, { recursive: true, force: true });
  return console.log(`Silindi: ${KOPYA}`);
}
if (fs.existsSync(KOPYA)) {
  console.log(`Zaten var: ${KOPYA}\n${kirli() || "Değişiklik yok."}`);
  console.log("Güncel commit'ten yeniden kurmak için önce --sil.");
  return;
}
git("clone", "--quiet", "-c", "core.autocrlf=false", KOK, KOPYA);
git("-C", KOPYA, "remote", "set-url", "--push", "origin", "push-kapali");
fs.symlinkSync(`${KOK}/node_modules`, moduller, "junction");
fs.appendFileSync(`${KOPYA}/.git/info/exclude`, "\nnode_modules\n");
console.log(`Kuruldu: ${KOPYA} · ${git("-C", KOPYA, "rev-parse", "--short", "HEAD")}`);
