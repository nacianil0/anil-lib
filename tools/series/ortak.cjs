/**
 * Seri araçlarının paylaştığı kısımlar: seri klasörleri, depo kökü, frontmatter ve hash.
 *
 * `--series=<anahtar>` hangi serinin işleneceğini, `--kok=<yol>` depo kökünü seçer. İkincisi
 * testler ve deneme içeriği içindir; verilmezse araç kendi deposunda çalışır.
 */
const { createHash } = require("node:crypto");
const { existsSync, readFileSync, readdirSync, statSync } = require("node:fs");
const path = require("node:path");

/** Seri anahtarı → `content/` altındaki klasör. Yeni seri buraya bir satır ekler. */
const SERIES_DIRS = {
  ai: "series",
  boun: "series-boun",
  guvenlik: "series-guvenlik",
  darbogaz: "series-darbogaz",
};

function optionOf(argv, name) {
  const raw = argv.find((arg) => arg.startsWith(`--${name}=`));
  return raw ? raw.slice(name.length + 3) : undefined;
}

/** Seriyi ve kökü okur; bilinmeyen seri adında çıkar. */
function readContext(argv = process.argv) {
  const seriesKey = optionOf(argv, "series") ?? "ai";
  const seriesDir = SERIES_DIRS[seriesKey];
  if (!seriesDir) {
    console.error(
      `Bilinmeyen seri: ${seriesKey} (geçerli: ${Object.keys(SERIES_DIRS).join(", ")})`,
    );
    process.exit(1);
  }
  return contextFor(seriesKey, optionOf(argv, "kok"));
}

function contextFor(seriesKey, rootArg) {
  const root = rootArg ? path.resolve(rootArg) : path.resolve(__dirname, "../..");
  const seriesRoot = path.join(root, "content", SERIES_DIRS[seriesKey]);
  return {
    seriesKey,
    root,
    seriesRoot,
    articlesDir: path.join(seriesRoot, "articles"),
    ozetDir: path.join(seriesRoot, "ozetler"),
    catalogPath: path.join(seriesRoot, "catalog.json"),
    roadmapPath: path.join(seriesRoot, "roadmap.json"),
  };
}

function walkMarkdown(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walkMarkdown(full));
    else if (entry.endsWith(".md")) out.push(full);
  }
  return out;
}

/** Gövde = frontmatter bloğundan sonraki metin. */
function splitFrontmatter(text) {
  if (!text.startsWith("---")) throw new Error("frontmatter bloğu yok");
  const end = text.indexOf("\n---", 3);
  if (end === -1) throw new Error("frontmatter kapanmıyor");
  const bodyStart = text.indexOf("\n", end + 1) + 1;
  return { frontmatter: text.slice(0, bodyStart), body: text.slice(bodyStart) };
}

/**
 * Satır sonları LF'ye normalleştirilerek hesaplanır: git `core.autocrlf` açıkken çalışma
 * kopyası CRLF, dizin LF tutar ve düzenleme araçları iki biçimi de yazabilir. Hash satır
 * sonuna bağlı olsaydı aynı gövde makineden makineye farklı hash verirdi.
 */
function hashBody(body) {
  const normalized = body.replace(/\r\n/g, "\n").trim();
  return "sha256:" + createHash("sha256").update(normalized, "utf8").digest("hex");
}

/** Katalog yoksa (bir serinin ilk üretim çalışması) null. */
function readCatalog(context) {
  return existsSync(context.catalogPath)
    ? JSON.parse(readFileSync(context.catalogPath, "utf8"))
    : null;
}

/** Çitli kod blokları (``` ya da ~~~); kod düzyazı değildir ve başlık denetimini yanıltır. */
function stripFencedCode(text) {
  return text.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "");
}

/**
 * Okuyucunun gördüğü düzyazı kelimelerini sayar. Markdown işaretlerini (tablo boruları,
 * bağlantı hedefleri, görsel sözdizimi, liste/başlık işaretleri) ve kaynakçayı dışarıda
 * bırakır; ham `wc -w` bunları kelime sayar.
 */
function countProseWords(body) {
  const prose = body
    .replace(/^## Kaynakça[\s\S]*$/m, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*\|.*\|\s*$/gm, (row) => row.replace(/\|/g, " "))
    .replace(/^[-*+]\s+|^>\s*|^#{1,6}\s+/gm, "")
    .replace(/[*_`]/g, "");
  return prose.split(/\s+/u).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

/**
 * Kalıplaşmış yazar tikleri. Her biri 2026-09-25 iki seri denetiminde korpus boyunca tekrar
 * ettiği için mekanik kapıya alındı; içerik (analojinin sınırı, kaynağın sınırı) kalır,
 * yalnızca kalıp cümle yasaktır. Başlık satırları denetlenmez.
 */
const FORBIDDEN_PHRASES = [
  [/[Bb]enzetmenin bozulduğu yer/, "sabit benzetme kapanışı"],
  [/biçimsel karşılığı (ise|da|şudur)/, "sabit benzetme kapanışı"],
  [/[Dd]ürüstlük notu/, "ilan edilen dürüstlük"],
  [/[Dd]ürüst olmak gerek/, "ilan edilen dürüstlük"],
  [/[Dd]ürüstçe söyle/, "ilan edilen dürüstlük"],
  [/\bCümle şu:/, "slogan girişi"],
  [/\b[Ee]n çarpıcı\b/, "kendini duyuran vurgu"],
  [
    /bu makalenin (en (önemli|ince|öğretici|pratik|çarpıcı|sık)|bütün (öncülü|mekanizması|gerekçesi|konusu|iddiası)|asıl (konusu|meselesi|sorunu|kalıcı))/,
    "kendini duyuran vurgu",
  ],
  [/(^|[.!?]\s)Bedava\./, "tek kelimelik dramatik cümle"],
];

/** Okurun göremeyeceği üretim süreci dili. */
const PROCESS_LANGUAGE = [
  [/§/, "sözleşme bölüm işareti (§)"],
  [/\b(vaat|terim|kavram-tekrar) defteri/, "iç defter adı"],
  [/\bBu batch\b|\bbatch boyunca\b/i, "üretim kohortu dili"],
];

/** Hiçbir kontrolü bütün tehditlere karşı koruyormuş gibi anlatmayan yazı dili. */
const ABSOLUTE_CLAIMS = [
  [/\b(tamamen|tümüyle|yüzde yüz) güvenli/i, "mutlak güvenlik iddiası"],
  [/%\s?100 güvenli/i, "mutlak güvenlik iddiası"],
  [/kurşun geçirmez|hacklenemez/i, "mutlak güvenlik iddiası"],
];

/** "18,0'e" değil "18,0'a": ek, sıfırın okunuşuna uyar. */
const DECIMAL_ZERO_SUFFIX =
  /\d,0'(e|ye|de|den|te|ten|i|in|ini|inin|inde|ü|ün|ünü|ünün|ünde|u|un|unu)(?![a-zçğıöşü])/;

/** Bir düzyazı satırındaki yazım kusurları; tam metin de özet de aynı kurala uyar. */
function proseProblems(text, { absoluteClaims = false } = {}) {
  const found = [];
  for (const [pattern, what] of FORBIDDEN_PHRASES) {
    const match = text.match(pattern);
    if (match) found.push(`kalıp yasağı (${what}) — "${match[0]}"`);
  }
  for (const [pattern, what] of PROCESS_LANGUAGE) {
    const match = text.match(pattern);
    if (match) found.push(`okura sızan üretim dili (${what}) — "${match[0]}"`);
  }
  const zero = text.match(DECIMAL_ZERO_SUFFIX);
  if (zero) {
    found.push(`"${zero[0]}" — ",0" sıfır diye okunur, ek ona uyar (ör. 18,0'a, 18,0'ın)`);
  }
  if (absoluteClaims) {
    for (const [pattern, what] of ABSOLUTE_CLAIMS) {
      const match = text.match(pattern);
      if (match) found.push(`${what} — "${match[0]}" (kontrolün neyi garanti etmediğini yaz)`);
    }
  }
  return found;
}

/** Satır başındaki "3. makalede" Markdown'da numaralı liste olur ve numara yutulur. */
function crossReferenceTrap(line) {
  return /^\d+\.\s+(makale|bölüm|yazı(?:da|daki|dan|nın|ya|yı)(?=[\s.,;:'’)]|$))/i.test(line)
    ? `çapraz referans kaçırılmamış — "${line.slice(0, 24)}…" Markdown'da numaralı liste olur ve numara yutulur. Nokta öncesine ters bölü koy: "${line.slice(0, line.indexOf("."))}\\."`
    : null;
}

module.exports = {
  SERIES_DIRS,
  contextFor,
  countProseWords,
  crossReferenceTrap,
  hashBody,
  optionOf,
  proseProblems,
  readCatalog,
  readContext,
  splitFrontmatter,
  stripFencedCode,
  walkMarkdown,
};
