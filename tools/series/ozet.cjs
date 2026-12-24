/**
 * Öğretici özet kuralları (docs/seri-ortak/STANDART.md "Özet dosyası"). Denetim, onay ve
 * yayın araçları aynı kuralı buradan okur.
 *
 * Bir özet dosyası `content/<seri>/ozetler/<slug>.md` yolunda durur:
 *   article_id, slug   hangi yazıya ait olduğu
 *   source_hash        özetin, okunup onaylandığı tam metnin content_hash değeri
 *   approved_at        onay tarihi
 *   explains           bu özetin açıkladığı terimler
 *   relies_on          açıklamadan kullandığı, daha önceki bir özette açıklanmış terimler
 */
const { existsSync, readFileSync, readdirSync } = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const {
  countProseWords,
  crossReferenceTrap,
  hashBody,
  proseProblems,
  splitFrontmatter,
} = require("./ortak.cjs");

/** Bundan kısa bir metin taslaktır; üç soruya cevap veremez. */
const MIN_WORDS = 60;
/** Özetin tam metne oranı bunu geçerse okura zaman kazandırdığı kuşkuludur (uyarı). */
const MAX_SHARE = 0.4;
/** Karşılaştırmada kullanılan ardışık sözcük penceresi. */
const SHINGLE = 6;
/** Aynı sayılan iki özetin en az ortak pencere oranı. */
const SAME_SHARE = 0.5;
/** Özetin tam metinle ortak pencere oranı bunu geçerse metin kopyadır. */
const COPY_SHARE = 0.25;
/** Tam metinle aynen paylaşılan en uzun sözcük dizisi. */
const COPY_RUN = 24;
/** Türkçe ekler sözcüğün sonuna gelir: ilk altı harf, çekimli biçimleri aynı sözcük sayar. */
const STEM = 6;
/**
 * Özet, başka yazıya kendi yazısından bu kat çok benziyorsa gövdesi ona aittir. Yayındaki özetlerde
 * en yakın öteki yazı 0,84'ü geçmiyor; gövdesi karışan özette oran en az 1,19. Birkaç cümlelik
 * özette ölçü oynar, pay bu yüzden var.
 */
const RIVAL_LEAD = 1.1;

const normalizeTerm = (term) => String(term).trim().toLocaleLowerCase("tr");

/** Karşılaştırma için sözcükler: küçük harf, noktalama ve Markdown işareti yok. */
function wordsOf(text) {
  return (
    text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .toLocaleLowerCase("tr")
      .match(/[\p{L}\p{N}]+/gu) ?? []
  );
}

/** Sözcük kökleri ve metinde kaç kez geçtikleri. */
function stemsOf(text) {
  const counts = new Map();
  for (const word of wordsOf(text)) {
    if (word.length < 4) continue;
    const stem = word.slice(0, STEM);
    counts.set(stem, (counts.get(stem) ?? 0) + 1);
  }
  return counts;
}

function shinglesOf(words, size = SHINGLE) {
  const out = new Set();
  for (let i = 0; i + size <= words.length; i += 1) out.add(words.slice(i, i + size).join(" "));
  return out;
}

function sharedShare(part, whole) {
  if (part.size === 0) return 0;
  let shared = 0;
  for (const item of part) if (whole.has(item)) shared += 1;
  return shared / part.size;
}

/** `ozetWords` içinde, tam metinde aynen geçen en uzun ardışık sözcük dizisi. */
function longestSharedRun(ozetWords, fullWords) {
  const positions = new Map();
  fullWords.forEach((word, index) => {
    const list = positions.get(word);
    if (list) list.push(index);
    else positions.set(word, [index]);
  });
  let best = 0;
  let bestEnd = 0;
  let previous = new Map();
  ozetWords.forEach((word, index) => {
    const current = new Map();
    for (const at of positions.get(word) ?? []) {
      const length = (previous.get(at - 1) ?? 0) + 1;
      current.set(at, length);
      if (length > best) {
        best = length;
        bestEnd = index;
      }
    }
    previous = current;
  });
  return { length: best, text: ozetWords.slice(bestEnd - best + 1, bestEnd + 1).join(" ") };
}

/** Sayıların sözcük olmayan yazımları da aynı sayılır: "1.000" ve "1000". */
function numbersOf(text) {
  const plain = text.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\]\([^)]*\)/g, "]");
  return new Set(
    (plain.match(/\d[\d.,]*/g) ?? []).map((raw) =>
      raw.replace(/[.,]+$/, "").replace(/\.(?=\d{3}(\D|$))/g, ""),
    ),
  );
}

function listOf(value, field, add) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || !item.trim())) {
    add(`${field} bir metin listesi olmalı`);
    return [];
  }
  return value.map((item) => item.trim());
}

/** Bir özet dosyasını okur; dosya yoksa null. */
function readOzet(context, slug) {
  const file = path.join(context.ozetDir, `${slug}.md`);
  if (!existsSync(file)) return null;
  const raw = readFileSync(file, "utf8");
  let parsed;
  try {
    parsed = matter(raw);
  } catch (error) {
    return { file, raw, slug, error: `frontmatter okunamıyor (${error.message.split("\n")[0]})` };
  }
  return { file, raw, slug, data: parsed.data, body: parsed.content.trim() };
}

const withoutSources = (body) => body.replace(/^## Kaynakça[\s\S]*$/m, "");

/** Yazının bugünkü gövdesi ve onun hash'i; katalogdaki hash'e güvenmez. */
function readArticle(context, entry) {
  const file = path.join(context.root, entry.path);
  if (!existsSync(file)) return null;
  const { body } = splitFrontmatter(readFileSync(file, "utf8"));
  return { body, hash: hashBody(body) };
}

/**
 * Kimlik alanları doğru kalan bir özetin gövdesi başka yazıya ait olabilir. Dönen işlev, özet
 * gövdesine seyrek sözcükleriyle kendi yazısından belirgin çok benzeyen yazıyı bulur; yoksa null.
 */
function rivalFinder(context, articles) {
  let articlesWith = null;
  const build = () => {
    articlesWith = new Map();
    articles.forEach((entry, index) => {
      const article = readArticle(context, entry);
      for (const [stem, count] of article ? stemsOf(withoutSources(article.body)) : []) {
        const list = articlesWith.get(stem) ?? [];
        // Yazının konusu yinelenir; bir kez geçen sözcük ona değinmiş olabilir.
        list.push([index, 1 + Math.log(count)]);
        articlesWith.set(stem, list);
      }
    });
  };
  return (slug, body) => {
    const own = articles.findIndex((entry) => entry.slug === slug);
    if (own === -1) return null;
    if (!articlesWith) build();
    const scores = articles.map(() => 0);
    for (const stem of stemsOf(body).keys()) {
      const found = articlesWith.get(stem) ?? [];
      // Bir yazıda geçen sözcük ayırt eder, hepsinde geçen etmez.
      const weight = Math.log((articles.length + 1) / (found.length + 0.5));
      for (const [index, share] of found) scores[index] += weight * share;
    }
    const best = scores.indexOf(Math.max(...scores));
    return scores[best] > scores[own] * RIVAL_LEAD ? articles[best] : null;
  };
}

/**
 * Bir özetin kendi başına denetimi: kime ait, biçimi, kopya mı, güncel mi.
 * `entry` yazının kimliğidir: { articleId, slug, path }. `rivalOf` (rivalFinder) verilirse
 * gövdenin serideki başka bir yazıyı anlatıp anlatmadığına da bakılır.
 */
function checkOzet(context, entry, { skipStale = false, rivalOf } = {}) {
  const problems = [];
  const warnings = [];
  const add = (message) => problems.push(message);
  const ozet = readOzet(context, entry.slug);
  if (!ozet) {
    add(`özet yok (beklenen dosya: ozetler/${entry.slug}.md)`);
    return { ozet: null, problems, warnings, missing: true };
  }
  if (ozet.error) {
    add(ozet.error);
    return { ozet: null, problems, warnings };
  }

  const { data, body } = ozet;
  if (data.article_id !== entry.articleId || data.slug !== entry.slug) {
    add(
      `özet başka bir yazıya ait (dosyada ${data.slug ?? "slug yok"} / ${data.article_id ?? "article_id yok"}, beklenen ${entry.articleId})`,
    );
  }
  const rival = rivalOf?.(entry.slug, body);
  if (rival) {
    add(
      `özet kendi yazısından çok ${rival.slug} yazısını anlatıyor; gövdeler karışmamışsa özette yazının kendi terimleri eksik`,
    );
  }
  const explains = listOf(data.explains, "explains", add).map(normalizeTerm);
  const reliesOn = listOf(data.relies_on, "relies_on", add).map(normalizeTerm);

  if (/^#{1,6}\s/m.test(body)) add("özet gövdesinde başlık var; özet düz anlatıdır");
  if (/!\[[^\]]*\]\([^)]*\)/.test(body)) {
    add("özet gövdesinde görsel var; şeklin öğrettiğini sözle anlat");
  }
  if (/<[a-z][a-z0-9]*(\s[^>]*)?>/i.test(body.replace(/`[^`]*`/g, ""))) {
    add("ham HTML var; pipeline bunu sessizce düşürür");
  }
  const wordCount = countProseWords(body);
  if (wordCount < MIN_WORDS) add(`özet ${wordCount} kelime; taslak kalmış görünüyor`);
  for (const line of body.split("\n")) {
    const trap = crossReferenceTrap(line);
    if (trap) add(trap);
    for (const problem of proseProblems(line, {
      absoluteClaims: context.seriesKey === "guvenlik",
    })) {
      add(problem);
    }
  }

  const words = wordsOf(body);
  const shingles = shinglesOf(words);
  const article = readArticle(context, entry);
  if (!article) {
    add(`tam metin bulunamadı: ${entry.path}`);
  } else {
    const fullWords = wordsOf(withoutSources(article.body));
    const share = sharedShare(shingles, shinglesOf(fullWords));
    const run = longestSharedRun(words, fullWords);
    if (share > COPY_SHARE || run.length >= COPY_RUN) {
      add(
        `özet tam metinden kopyalanmış (ortak dizi oranı %${Math.round(share * 100)}, en uzun ortak dizi ${run.length} sözcük: "${run.text.slice(0, 80)}…")`,
      );
    }
    if (!skipStale && data.source_hash !== article.hash) {
      add("tam metin özet onaylandıktan sonra değişmiş; özeti yeniden okuyup onayla");
    }
    const fullNumbers = numbersOf(article.body);
    const unknown = [...numbersOf(body)].filter((number) => !fullNumbers.has(number));
    if (unknown.length > 0) {
      warnings.push(`tam metinde rakamla geçmeyen sayı: ${unknown.join(", ")}`);
    }
    const ratio = wordCount / Math.max(1, countProseWords(article.body));
    if (ratio > MAX_SHARE) {
      warnings.push(`özet tam metnin %${Math.round(ratio * 100)}'i kadar uzun`);
    }
  }
  return {
    ozet: { ...ozet, explains, reliesOn, words, shingles, wordCount },
    problems,
    warnings,
  };
}

/** Serinin bütün özetleri: tek tek denetim, ikizler, sahipsiz dosyalar ve terim sırası. */
function checkSeriesOzetleri(context, articles) {
  const problems = [];
  const warnings = [];
  const missing = [];
  const checked = [];
  const ordered = [...articles].sort((a, b) => a.readingOrder - b.readingOrder);

  const rivalOf = rivalFinder(context, ordered);
  for (const entry of ordered) {
    const result = checkOzet(context, entry, { rivalOf });
    if (result.missing) {
      missing.push({
        slug: entry.slug,
        readingOrder: entry.readingOrder,
        message: result.problems[0],
      });
      continue;
    }
    for (const message of result.problems) problems.push({ slug: entry.slug, message });
    for (const message of result.warnings) warnings.push({ slug: entry.slug, message });
    if (result.ozet) checked.push({ entry, ozet: result.ozet });
  }

  checked.forEach((current, index) => {
    for (const earlier of checked.slice(0, index)) {
      const share = Math.max(
        sharedShare(current.ozet.shingles, earlier.ozet.shingles),
        sharedShare(earlier.ozet.shingles, current.ozet.shingles),
      );
      if (share >= SAME_SHARE) {
        problems.push({
          slug: current.entry.slug,
          message: `özet ${earlier.entry.slug} yazısınınkiyle aynı (ortak dizi oranı %${Math.round(share * 100)})`,
        });
      }
    }
  });

  // Terim defteri: açıklamadan kullanılan her terim daha önceki bir özette açıklanmış olmalı.
  // Önceki yazılardan birinin özeti henüz yoksa terim orada açıklanabilir: hata değil, bekleyen iş.
  const explainedIn = new Map();
  const awaited = [];
  const firstGap = Math.min(...missing.map(({ readingOrder }) => readingOrder));
  for (const { entry, ozet } of checked) {
    for (const term of ozet.reliesOn) {
      if (!explainedIn.has(term)) {
        (firstGap < entry.readingOrder ? awaited : problems).push({
          slug: entry.slug,
          message: `"${term}" daha önceki bir özette açıklanmamış; burada açıkla ya da ilk açıklandığı özeti düzelt`,
        });
      }
    }
    for (const term of ozet.explains) {
      if (!explainedIn.has(term)) explainedIn.set(term, entry);
    }
  }

  const known = new Set(articles.map((entry) => entry.slug));
  if (existsSync(context.ozetDir)) {
    for (const name of readdirSync(context.ozetDir)) {
      const slug = name.replace(/\.md$/, "");
      if (!name.endsWith(".md") || !known.has(slug)) {
        problems.push({ slug, message: "sahipsiz özet dosyası; katalogda böyle bir yazı yok" });
      }
    }
  }
  return { problems, warnings, missing, awaited, checked, explainedIn };
}

module.exports = { checkOzet, checkSeriesOzetleri, readArticle, readOzet, rivalFinder };
