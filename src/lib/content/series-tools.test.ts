// @vitest-environment node
import { spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Seri araçları gerçek komut olarak, geçici bir depo kökünde (`--kok`) koşar: denetimin
 * neyi durdurduğu ve neyi durdurmadığı burada sabitlenir (docs/seri-ortak/STANDART.md).
 */
const TOOLS = path.join(process.cwd(), "tools", "series");

// Her adım ayrı bir komuttur; yüklü bir makinede birkaçı varsayılan süreye sığmaz.
vi.setConfig({ testTimeout: 90_000, hookTimeout: 90_000 });
const SERIES = "guvenlik";
const DIR = "series-guvenlik";

let root = "";

function run(tool: string, ...args: string[]) {
  const result = spawnSync(
    process.execPath,
    [path.join(TOOLS, tool), `--series=${SERIES}`, `--kok=${root}`, ...args],
    { encoding: "utf8" },
  );
  return { code: result.status, out: `${result.stdout}${result.stderr}` };
}

type Yazi = {
  order: number;
  slug: string;
  konu: string;
  summary?: string;
  title?: string;
  level?: string;
};

const YAZILAR: Yazi[] = [
  { order: 1, slug: "birinci-yazi", konu: "kilit" },
  { order: 2, slug: "ikinci-yazi", konu: "kuyruk" },
  { order: 3, slug: "ucuncu-yazi", konu: "önbellek" },
];

const articleId = (order: number) => `article_00000000-0000-4000-8000-00000000000${order}`;
const articlePath = (yazi: Yazi) =>
  path.join(root, "content", DIR, "articles", "owasp-and-verification", `${yazi.slug}.md`);
const ozetPath = (slug: string) => path.join(root, "content", DIR, "ozetler", `${slug}.md`);
const catalogPath = () => path.join(root, "content", DIR, "catalog.json");
const readCatalog = () =>
  JSON.parse(readFileSync(catalogPath(), "utf8")) as {
    articles: Array<Record<string, unknown> & { slug: string }>;
  };

function govde(konu: string): string {
  return [
    `## Bir ${konu} ne zaman gerekir`,
    "",
    `İki işçi aynı kaydı aynı anda değiştirince ikincisinin yazdığı birincininkini siler. Bu yazı, ${konu} üzerinden bu kaybı nasıl önleyeceğini anlatır; Şekil 1 sıralamayı gösterir.`,
    "",
    `![Zaman çizgisinde iki işçi: ${konu} varken ikincisi birincisinin bitmesini bekliyor](assets/sekil-${konu === "önbellek" ? "onbellek" : konu}.svg "Şekil 1 — İkinci işçi bekliyor")`,
    "",
    `Beklemenin bir bedeli var. İş uzadıkça arkada bekleyenler çoğalır ve ${konu} kendisi darboğaza dönüşür.`,
    "",
    "## Kaynakça",
    "",
    "- Yazar (2024). *Başlık*. Dergi. [Bağlantı](https://example.org)",
    "",
  ].join("\n");
}

function yaz(yazi: Yazi, body = govde(yazi.konu)) {
  const file = articlePath(yazi);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(
    file,
    [
      "---",
      `article_id: ${articleId(yazi.order)}`,
      `title: "${yazi.title ?? `Yazı ${yazi.order}`}"`,
      `slug: ${yazi.slug}`,
      "category: owasp-and-verification",
      `level: ${yazi.level ?? "intermediate"}`,
      `reading_order: ${yazi.order}`,
      `summary: "${yazi.summary ?? `Yazı ${yazi.order} için kısa tanıtım.`}"`,
      "tags:",
      "  - deneme",
      `content_hash: sha256:${"0".repeat(64)}`,
      "classification_version: 1",
      "classification_batch: 0",
      "---",
      body,
    ].join("\n"),
  );
}

const OZET_METNI: Record<string, string> = {
  "birinci-yazi":
    "Kilit, aynı kayda dokunan işleri sıraya sokarak bir değişikliğin ötekini sessizce yok etmesini engeller. Bir banka hesabından aynı anda para çeken iki işlem düşün: ikisi de eski bakiyeyi okursa sonuncusu kazanır ve bir çekim kaybolur. Kilitli bölümü kısa tutman gerekir, çünkü dışarıda bekleyenler sen bitirene kadar ilerleyemez. Kayıtlar birbirinden bağımsızsa kilit gereksiz bir yavaşlıktır; o durumda her kaydı ayrı korumak yeter.",
  "ikinci-yazi":
    "Kuyruk, işi üretenle işi yapanı birbirinden ayırır; böylece ani bir yığılma isteği reddetmek yerine beklemeye çevirir. Sipariş sayfası onay e-postasını kendisi göndermez, yalnız gönderilecek diye not düşer. Yığılma sürekliyse kuyruk sorunu çözmez, yalnız geciktirir: gelen iş yapılandan hızlıysa sıra uzamayı bırakmaz. Bu yüzden sıranın uzunluğunu değil, bir işin sırada geçirdiği süreyi izlemek daha erken uyarır. Aynı iş iki kez teslim edilebileceği için alıcının tekrarı fark etmesi de gerekir.",
  "ucuncu-yazi":
    "Önbellek, pahalı bir hesabın sonucunu saklayıp aynı soruya yeniden cevap ararken o bedeli ödetmez. Kazancın büyüklüğünü sonucun ne kadar pahalı olduğu değil, aynı sorunun ne sıklıkta geri geldiği belirler. Herkes farklı bir şey soruyorsa saklanan cevapların çoğu hiç okunmaz. Veri değiştiğinde saklanan cevap yanlış olur; hangi süre boyunca eski cevaba razı olduğunu baştan seçmen gerekir. Banka bakiyesinde bu süre sıfıra yakındır, hava durumunda birkaç dakika kimseyi yanıltmaz.",
};

function ozetYaz(
  yazi: Yazi,
  options: {
    body?: string;
    articleId?: string;
    slug?: string;
    sourceHash?: string;
    explains?: string[];
    reliesOn?: string[];
  } = {},
) {
  const hash =
    options.sourceHash ??
    (readFileSync(articlePath(yazi), "utf8").match(/^content_hash:\s*(\S+)/m)?.[1] as string);
  mkdirSync(path.dirname(ozetPath(yazi.slug)), { recursive: true });
  writeFileSync(
    ozetPath(yazi.slug),
    [
      "---",
      `article_id: ${options.articleId ?? articleId(yazi.order)}`,
      `slug: ${options.slug ?? yazi.slug}`,
      `source_hash: ${hash}`,
      "approved_at: 2026-12-23",
      `explains: ${JSON.stringify(options.explains ?? [])}`,
      `relies_on: ${JSON.stringify(options.reliesOn ?? [])}`,
      "---",
      options.body ?? OZET_METNI[yazi.slug],
      "",
    ].join("\n"),
  );
}

/** Yayındaki bir seri: üç yazı, katalog, yol haritası ve geçerli üç özet. */
function yayindakiSeri(yazilar = YAZILAR) {
  mkdirSync(path.join(root, "content", DIR), { recursive: true });
  writeFileSync(
    path.join(root, "content", DIR, "roadmap.json"),
    [
      "{",
      '  "schemaVersion": 1,',
      '  "seriesTitle": "Deneme",',
      '  "seriesSubtitle": "Deneme serisi.",',
      '  "phases": [',
      "    {",
      '      "id": "faz-01",',
      '      "title": "Faz",',
      '      "description": "Deneme fazı.",',
      '      "articles": [',
      ...[1, 2, 3, 4, 5].map(
        (order) =>
          `        { "order": ${order}, "title": "Yazı ${order}", "status": "planlandi" }${order < 5 ? "," : ""}`,
      ),
      "      ]",
      "    }",
      "  ]",
      "}",
      "",
    ].join("\n"),
  );
  for (const yazi of yazilar) yaz(yazi);
  expect(run("sync-series-hashes.cjs", "--write").code).toBe(0);
  for (const yazi of yazilar) ozetYaz(yazi);
  const entegre = run("entegre-batch.cjs", "--write");
  expect(entegre.out).toContain("yazıldı");
  expect(entegre.code).toBe(0);
}

beforeEach(() => {
  root = mkdtempSync(path.join(os.tmpdir(), "seri-araclari-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe("check-series-ozet: her yazının tek, geçerli ve güncel özeti", () => {
  beforeEach(() => yayindakiSeri());

  it("geçerli bir seride sorun bulmaz", () => {
    const result = run("check-series-ozet.cjs");
    expect(result.out).toContain("Sorun yok.");
    expect(result.code).toBe(0);
  });

  it("özeti olmayan yazıyı adıyla söyler", () => {
    rmSync(ozetPath("ikinci-yazi"));
    const result = run("check-series-ozet.cjs");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/ikinci-yazi: özet yok/);
    expect(result.out).not.toMatch(/birinci-yazi:/);

    const ara = run("check-series-ozet.cjs", "--eksik-serbest");
    expect(ara.code).toBe(0);
    expect(ara.out).toMatch(/1 yazının özeti yok/);
  });

  it("başka yazıya ait özeti geri çevirir", () => {
    ozetYaz(YAZILAR[1], { articleId: articleId(3) });
    const kimlik = run("check-series-ozet.cjs");
    expect(kimlik.code).toBe(1);
    expect(kimlik.out).toMatch(/ikinci-yazi: özet başka bir yazıya ait/);

    ozetYaz(YAZILAR[1], { slug: "ucuncu-yazi" });
    expect(run("check-series-ozet.cjs").out).toMatch(/ikinci-yazi: özet başka bir yazıya ait/);
  });

  it("katalogda karşılığı olmayan özet dosyasını söyler", () => {
    cpSync(ozetPath("birinci-yazi"), ozetPath("silinmis-yazi"));
    const result = run("check-series-ozet.cjs");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/silinmis-yazi: .*katalogda böyle bir yazı yok/);
  });

  it("iki yazıda aynı özeti iki adla birlikte söyler", () => {
    ozetYaz(YAZILAR[2], { body: OZET_METNI["ikinci-yazi"] });
    const result = run("check-series-ozet.cjs");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/ucuncu-yazi: özet ikinci-yazi yazısınınkiyle aynı/);

    // Birkaç sözcüğü değiştirmek onu ayrı bir özet yapmaz.
    ozetYaz(YAZILAR[2], {
      body: OZET_METNI["ikinci-yazi"].replace("Kuyruk", "Önbellek").replace("e-postasını", "iletisini"),
    });
    expect(run("check-series-ozet.cjs").out).toMatch(/ucuncu-yazi: özet ikinci-yazi yazısınınkiyle aynı/);
  });

  it("tam metinden kopyalanmış özeti geri çevirir", () => {
    const metin = govde("kuyruk")
      .split("\n")
      .filter((line) => /^(İki|Beklemenin)/.test(line))
      .join("\n\n");
    ozetYaz(YAZILAR[1], { body: `${metin}\n\nKuyruk uzadıkça bekleme süresi de uzar.` });
    const result = run("check-series-ozet.cjs");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/ikinci-yazi: özet tam metinden kopyalanmış/);
  });

  it("tam metin özetten sonra değişmişse yazıyı yeniden okumaya çağırır", () => {
    yaz(YAZILAR[0], govde("kilit").replace("Beklemenin bir bedeli var.", "Beklemek bedava değildir."));
    run("sync-series-hashes.cjs", "--write");
    const result = run("check-series-ozet.cjs");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/birinci-yazi: tam metin özet onaylandıktan sonra değişmiş/);
  });

  it("açıklanmadan kullanılan terimin daha önceki bir özette açıklanmasını ister", () => {
    ozetYaz(YAZILAR[0], { explains: ["kilit"] });
    ozetYaz(YAZILAR[1], { explains: ["kuyruk"], reliesOn: ["Kilit"] });
    expect(run("check-series-ozet.cjs").code).toBe(0);

    ozetYaz(YAZILAR[0], { explains: ["kilit"], reliesOn: ["kuyruk"] });
    const result = run("check-series-ozet.cjs");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/birinci-yazi: "kuyruk" daha önceki bir özette açıklanmamış/);
  });

  it("özetler yazılırken, özeti henüz olmayan önceki bir yazının açıklayacağı terimi bekler", () => {
    ozetYaz(YAZILAR[0], { explains: ["kilit"] });
    ozetYaz(YAZILAR[2], { reliesOn: ["kuyruk"] });
    // İkinci yazının özeti dururken terim kimsede yok: eksik özet serbest olsa da hatadır.
    expect(run("check-series-ozet.cjs", "--eksik-serbest").code).toBe(1);

    rmSync(ozetPath("ikinci-yazi"));
    const ara = run("check-series-ozet.cjs", "--eksik-serbest");
    expect(ara.code, ara.out).toBe(0);
    expect(ara.out).toMatch(/1 terim, özeti henüz yazılmamış bir yazıda açıklanmayı bekliyor/);
    const son = run("check-series-ozet.cjs");
    expect(son.code).toBe(1);
    expect(son.out).toMatch(/ucuncu-yazi: "kuyruk" daha önceki bir özette açıklanmamış/);
  });

  it("sonraki bir yazının eksik özeti, açıklanmamış terime bahane olmaz", () => {
    ozetYaz(YAZILAR[0], { reliesOn: ["kuyruk"] });
    rmSync(ozetPath("ucuncu-yazi"));
    const result = run("check-series-ozet.cjs", "--eksik-serbest");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/birinci-yazi: "kuyruk" daha önceki bir özette açıklanmamış/);
  });

  it("tam metnin kimlikleriyle çakışacak başlığı ve görseli geri çevirir", () => {
    ozetYaz(YAZILAR[0], { body: `## Kilit\n\n${OZET_METNI["birinci-yazi"]}` });
    expect(run("check-series-ozet.cjs").out).toMatch(/birinci-yazi: özet gövdesinde başlık var/);
    ozetYaz(YAZILAR[0], {
      body: `${OZET_METNI["birinci-yazi"]}\n\n![Kilit](assets/sekil-kilit.svg "Şekil 1 — Kilit")`,
    });
    expect(run("check-series-ozet.cjs").out).toMatch(/birinci-yazi: özet gövdesinde görsel var/);
  });

  it("tam metinde geçmeyen sayıyı uyarı olarak gösterir", () => {
    ozetYaz(YAZILAR[0], { body: `${OZET_METNI["birinci-yazi"]} Ölçümde 47 işlem kayboldu.` });
    const result = run("check-series-ozet.cjs", "--warnings");
    expect(result.code).toBe(0);
    expect(result.out).toMatch(/birinci-yazi: .*47/);
  });
});

describe("hash eşitleme ve özet onayı", () => {
  beforeEach(() => yayindakiSeri());

  it("kısa tanıtımın iki kopyası farklıysa düşer, --write kaynağı kataloğa taşır", () => {
    yaz({ ...YAZILAR[0], summary: "Düzeltilmiş kısa tanıtım." });
    const kontrol = run("sync-series-hashes.cjs");
    expect(kontrol.code).toBe(1);
    expect(kontrol.out).toMatch(/birinci-yazi: .*kısa tanıtım/);

    run("sync-series-hashes.cjs", "--write");
    expect(readCatalog().articles[0].summary).toBe("Düzeltilmiş kısa tanıtım.");
    expect(run("sync-series-hashes.cjs").code).toBe(0);
  });

  it("başlığın iki kopyası farklıysa düşer, --write kaynağı kataloğa taşır", () => {
    yaz({ ...YAZILAR[0], title: "Düzeltilmiş başlık" });
    const kontrol = run("sync-series-hashes.cjs");
    expect(kontrol.code).toBe(1);
    expect(kontrol.out).toMatch(/birinci-yazi: .*başlık/);

    run("sync-series-hashes.cjs", "--write");
    expect(readCatalog().articles[0].title).toBe("Düzeltilmiş başlık");
    expect(run("sync-series-hashes.cjs").code).toBe(0);
  });

  it("yazının yerini belirleyen alan ayrışırsa düşer ve kendiliğinden taşınmaz", () => {
    yaz({ ...YAZILAR[0], level: "advanced" });
    expect(run("sync-series-hashes.cjs").out).toMatch(/birinci-yazi: .*level/);

    const yazma = run("sync-series-hashes.cjs", "--write");
    expect(yazma.code).toBe(1);
    expect(yazma.out).toMatch(/birinci-yazi: .*level/);
    expect(readCatalog().articles[0].level).not.toBe("advanced");
  });

  it("eskimiş özeti kendiliğinden güncel saymaz; onay adıyla verilir", () => {
    const once = readFileSync(ozetPath("birinci-yazi"), "utf8");
    yaz(YAZILAR[0], govde("kilit").replace("Beklemenin bir bedeli var.", "Beklemek bedava değildir."));

    const esitleme = run("sync-series-hashes.cjs", "--write");
    expect(esitleme.out).toMatch(/özet yeniden okunmalı\s+birinci-yazi/);
    expect(readFileSync(ozetPath("birinci-yazi"), "utf8")).toBe(once);
    expect(run("check-series-ozet.cjs").code).toBe(1);

    expect(run("ozet-onayla.cjs", "--write").code).toBe(1);
    expect(readFileSync(ozetPath("birinci-yazi"), "utf8")).toBe(once);

    // Adı verilmeden ya da yazma istenmeden hiçbir şey onaylanmaz.
    expect(run("ozet-onayla.cjs", "birinci-yazi").code).toBe(0);
    expect(readFileSync(ozetPath("birinci-yazi"), "utf8")).toBe(once);

    expect(run("ozet-onayla.cjs", "birinci-yazi", "--write").code).toBe(0);
    expect(run("check-series-ozet.cjs").code).toBe(0);
  });

  it("başka bir kusuru olan özeti onaylamaz", () => {
    ozetYaz(YAZILAR[1], { articleId: articleId(3), sourceHash: `sha256:${"1".repeat(64)}` });
    const result = run("ozet-onayla.cjs", "ikinci-yazi", "--write");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/başka bir yazıya ait/);
    expect(readFileSync(ozetPath("ikinci-yazi"), "utf8")).toContain(`sha256:${"1".repeat(64)}`);
  });
});

describe("entegre-batch: N yazı ve N özet, bir kez", () => {
  const YENI: Yazi[] = [
    { order: 4, slug: "dorduncu-yazi", konu: "sayaç" },
    { order: 5, slug: "besinci-yazi", konu: "bölüm" },
  ];
  const yeniOzet: Record<string, string> = {
    "dorduncu-yazi":
      "Sayaç, bir olayın kaç kez olduğunu tutar ve tek başına hızı söylemez. Hızı bulmak için iki okuma arasındaki farkı geçen süreye bölersin. Makine yeniden başlayınca sayaç sıfırlanır; farkın eksi çıkması bu yüzden gerçek bir düşüş anlamına gelmez. Nadir olaylarda kısa aralık seçersen gördüğün oynaklık olayın kendisinden değil, örneklemenin azlığından gelir ve aralığı büyütmen gerekir. Hız düzgünleşir ama ani bir sıçramayı görmen gecikir.",
    "besinci-yazi":
      "Bölümleme, bir tabloyu parçalara ayırıp sorgunun yalnız ilgili parçaya bakmasını sağlar. Kazanç, sorgunun bölümü seçen sütunu kullanmasına bağlıdır; kullanmıyorsa bütün parçalar tek tek taranır ve iş daha da uzar. Tarihe göre bölünmüş bir kayıt defterinde dünkü satırları aramak ucuzdur. Kullanıcı adına göre aramak aynı defterde pahalı kalır ve ayrı bir dizin ister. Bölüm sayısı arttıkça planlayıcının işi de büyür, bu yüzden bölümü ince dilimlemek her zaman hızlandırmaz.",
  };
  const yeniYaz = (yazi: Yazi) => {
    yaz(yazi);
    const file = articlePath(yazi);
    writeFileSync(
      file,
      readFileSync(file, "utf8").replace("classification_batch: 0", "classification_batch: 1"),
    );
  };

  beforeEach(() => yayindakiSeri());

  it("özeti olmayan yeni yazıyı yayına almaz", () => {
    for (const yazi of YENI) yeniYaz(yazi);
    // Katalogda olmayan yazının hash'i dosya üzerinden düzeltilir.
    run("sync-series-hashes.cjs", "--write");
    ozetYaz(YENI[0], { body: yeniOzet["dorduncu-yazi"] });
    const result = run("entegre-batch.cjs", "--write");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/besinci-yazi: özet yok/);
    expect(result.out).toMatch(/YAZILMADI/);
    expect(readCatalog().articles).toHaveLength(3);
  });

  it("yarıda kesilen çalışmayı sürdürür, hiçbir yazıyı ya da özeti ikilemez", () => {
    for (const yazi of YENI) yeniYaz(yazi);
    run("sync-series-hashes.cjs", "--write");
    for (const yazi of YENI) ozetYaz(yazi, { body: yeniOzet[yazi.slug] });

    expect(run("entegre-batch.cjs", "--write").code).toBe(0);
    const ilk = readFileSync(catalogPath(), "utf8");
    expect(readCatalog().articles.map((article) => article.slug)).toEqual([
      "birinci-yazi",
      "ikinci-yazi",
      "ucuncu-yazi",
      "dorduncu-yazi",
      "besinci-yazi",
    ]);

    const tekrar = run("entegre-batch.cjs", "--write");
    expect(tekrar.code).toBe(0);
    expect(tekrar.out).toMatch(/0 yeni makale/);
    expect(readFileSync(catalogPath(), "utf8")).toBe(ilk);
    expect(readdirSync(path.join(root, "content", DIR, "ozetler"))).toHaveLength(5);
    expect(run("check-series-ozet.cjs").code).toBe(0);
  });
});

describe("ozet-durum: kayıt dosyalarla uzlaşır", () => {
  const recordPath = () => path.join(root, "docs", "seri-ortak", "DURUM.md");
  const BITTI =
    "okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok";
  const kayitYaz = (...kayitlar: string[]) => {
    mkdirSync(path.dirname(recordPath()), { recursive: true });
    writeFileSync(
      recordPath(),
      [
        "# Durum",
        "",
        "<!-- sayim -->",
        "",
        "<!-- /sayim -->",
        "",
        ...kayitlar,
        "",
        "<!-- terimler -->",
        "",
        "<!-- /terimler -->",
        "",
      ].join("\n"),
    );
  };
  const kayit = (order: number, slug: string, durum: string) =>
    `### GS ${order} · ${slug}\n\n- Fikir: Deneme.\n- Geçersiz kılan: Deneme.\n- Durum: ${durum}\n- Yazan: deneme\n`;

  beforeEach(() => yayindakiSeri());

  it("yalnız altı işi de biten ve özeti geçerli olan yazıyı bitmiş sayar", () => {
    ozetYaz(YAZILAR[0], { explains: ["kilit"] });
    kayitYaz(
      kayit(1, "birinci-yazi", BITTI),
      kayit(2, "ikinci-yazi", "okundu · tam metin yerinde · özet yazıldı"),
    );
    const result = run("ozet-durum.cjs", "--write");
    expect(result.code).toBe(0);
    // Toplam, okunan, düzenlenen, doğrulanan, biten, kalan
    expect(result.out).toContain("| GS | 3 | 2 | 1 | 1 | 1 | 2 |");
    expect(result.out).toContain("GS: GS 2 · ikinci-yazi");
    const kaydedilen = readFileSync(recordPath(), "utf8");
    expect(kaydedilen).toContain("| GS | 3 | 2 | 1 | 1 | 1 | 2 |");
    expect(kaydedilen).toContain("- 1: kilit");
    expect(kaydedilen).toContain(kayit(2, "ikinci-yazi", "okundu · tam metin yerinde · özet yazıldı"));
  });

  it("kayıt bitti derken metin değişmişse uyuşmazlığı söyler ve düşer", () => {
    kayitYaz(kayit(1, "birinci-yazi", BITTI), kayit(3, "ikinci-yazi", BITTI));
    yaz(YAZILAR[0], govde("kilit").replace("Beklemenin bir bedeli var.", "Beklemek bedava değildir."));
    run("sync-series-hashes.cjs", "--write");
    const result = run("ozet-durum.cjs");
    expect(result.code).toBe(1);
    expect(result.out).toMatch(/GS 1 bitti yazıyor ama birinci-yazi: tam metin özet onaylandıktan sonra/);
    expect(result.out).toMatch(/GS 3: kayıtta ikinci-yazi, katalogda ucuncu-yazi/);
    expect(result.out).toContain("| GS | 3 | 2 | 2 | 1 | 1 | 2 |");
  });
});

describe("check-series-content: biçim değil, bütünlük", () => {
  it("kutusuz, kapanış başlıksız ve kısa bir yazıyı geri çevirmez", () => {
    yaz(YAZILAR[0]);
    const result = run("check-series-content.cjs");
    expect(result.out).toContain("Sorun yok.");
    expect(result.code).toBe(0);
  });

  it("kaynakça, şekil ve H1 denetimlerini korur", () => {
    yaz(YAZILAR[0], govde("kilit").replace(/## Kaynakça[\s\S]*/, ""));
    expect(run("check-series-content.cjs").out).toMatch(/Kaynakça/);
    yaz(YAZILAR[0], govde("kilit").replace(/!\[.*\n/, "").replace("Şekil 1", "Zaman çizgisi"));
    expect(run("check-series-content.cjs").out).toMatch(/en az 1 diyagram/);
    yaz(YAZILAR[0], `# Başlık\n\n${govde("kilit")}`);
    expect(run("check-series-content.cjs").out).toMatch(/H1/);
  });

  it("dört kutulu ya da başka etiketli kutu taşıyan yazıyı da geri çevirmez", () => {
    const kutu = "> **Dur ve düşün:** İkinci işçi beklemeseydi ne olurdu?\n\n";
    yaz(YAZILAR[0], govde("kilit").replace("## Kaynakça", `${kutu.repeat(4)}## Kaynakça`));
    expect(run("check-series-content.cjs").code).toBe(0);
  });
});
