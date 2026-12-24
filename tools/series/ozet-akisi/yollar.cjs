// Özet akışının yolları. Depo kökü bu dosyanın yerinden bulunur. Çalışma klasörü ile yazım kopyası
// istenirse `artifacts/ozet-akisi/ayar.json` ile değişir: {"calisma": "…", "kopya": "…"}.
const { existsSync, readFileSync } = require("node:fs");
const path = require("node:path");

const egik = (p) => p.replace(/\\/g, "/");
const KOK = egik(path.resolve(__dirname, "../../.."));
const VARSAYILAN = `${KOK}/artifacts/ozet-akisi`;
let ayar = {};
try {
  ayar = JSON.parse(readFileSync(`${VARSAYILAN}/ayar.json`, "utf8"));
} catch {
  /* ayar dosyası yok: varsayılan yollar */
}
/** Paketler, yazar raporları, geçici dosyalar; depoya girmez. */
const CALISMA = egik(ayar.calisma || VARSAYILAN);
/** Yazarların düzenlediği ayrı klon; ana checkout'un git'i ve build'i onlardan etkilenmez. */
const KOPYA = egik(ayar.kopya || path.resolve(KOK, "..", ".anil-lib-yazim"));
/** Okur kayıtlarının geçişi, elden geçirmenin başladığı bu commit'teki gövdelere göre denenir. */
const TABAN = "c6948b1";
/** Akış yalnız bu modelin yanıtını kabul eder; `yollar.py`'deki MODEL ile birlikte değişir. */
const MODEL = "claude-opus-5-6";
const SERILER = {
  ai: { icerik: "series", belge: "seri", rota: "/seri", ad: "AI" },
  boun: { icerik: "series-boun", belge: "seri-boun", rota: "/boun", ad: "BOUN" },
  guvenlik: { icerik: "series-guvenlik", belge: "seri-guvenlik", rota: "/guvenlik", ad: "GS" },
  darbogaz: { icerik: "series-darbogaz", belge: "seri-darbogaz", rota: "/darbogaz", ad: "DB" },
};

/**
 * Yazım akışının yürüttüğü seriler. Yeni seri önce `kalip.txt`'ye (SERI, ad) ve `denetle.cjs`'ye
 * (gönderme kuralları) işlenir, sonra buraya girer.
 */
const AKIS_SERILERI = ["ai", "boun", "guvenlik"];

const no = (seri, sira) => `${seri}-${String(sira).padStart(3, "0")}`;
const ilkVar = (...yollar) => yollar.find((yol) => existsSync(yol)) ?? null;
const devam = (seri) => `${KOK}/docs/${SERILER[seri].belge}/devam`;
/** Önce çalışma klasörüne, sonra serinin depodaki `devam/` kaydına bakar. */
const haritaYolu = (seri, sira) =>
  ilkVar(
    `${CALISMA}/harita/${no(seri, sira)}.json`,
    `${devam(seri)}/harita/${no(seri, sira)}.json`,
  );
const defterYolu = (seri) =>
  ilkVar(`${CALISMA}/terim/${seri}.json`, `${devam(seri)}/terimler.json`);

/**
 * Bir özetin açması istenen terimler (`acmali`, defterden) ve yaslanabilecekleri (`dayanabilir`: önceki
 * yazıların defterdeki terimleri ile yazılmış özetlerinin `explains` listesi; terim → yazı numarası).
 */
function terimler(seri, sira, katalog, ozetOku) {
  const yol = defterYolu(seri);
  const defter = yol ? JSON.parse(readFileSync(yol, "utf8")).yazilar : {};
  const dayanabilir = new Map();
  for (const yazi of katalog) {
    if (yazi.readingOrder >= sira) continue;
    for (const terim of [
      ...(defter[yazi.readingOrder] ?? []),
      ...(ozetOku(yazi.slug)?.data?.explains ?? []),
    ])
      if (!dayanabilir.has(terim)) dayanabilir.set(terim, yazi.readingOrder);
  }
  return { acmali: defter[sira] ?? [], dayanabilir };
}

module.exports = {
  KOK,
  CALISMA,
  KOPYA,
  TABAN,
  MODEL,
  SERILER,
  AKIS_SERILERI,
  no,
  devam,
  haritaYolu,
  terimler,
};
