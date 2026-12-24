// @vitest-environment node
import { spawn, spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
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

afterEach(async () => {
  rmSync(root, { recursive: true, force: true });
  // Eşzamanlı komutlar olay döngüsünü tutar; ara verilmezse vitest'in kendi iletisi zaman aşımına düşer.
  await new Promise((devam) => setTimeout(devam, 1));
});

/** Kimlikleri doğru kalan iki özetin gövdeleri yer değiştirir. */
function govdeleriKaristir(a: Yazi, b: Yazi, metinler = OZET_METNI) {
  ozetYaz(a, { body: metinler[b.slug] });
  ozetYaz(b, { body: metinler[a.slug] });
}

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

  it("kimliği doğru ama gövdesi başka yazıyı anlatan özeti, iki yazının adıyla geri çevirir", () => {
    govdeleriKaristir(YAZILAR[0], YAZILAR[1]);
    const result = run("check-series-ozet.cjs");
    expect(result.code, result.out).toBe(1);
    expect(result.out).toMatch(/birinci-yazi: özet .*ikinci-yazi yazısını anlatıyor/);
    expect(result.out).toMatch(/ikinci-yazi: özet .*birinci-yazi yazısını anlatıyor/);
    expect(result.out).not.toMatch(/ucuncu-yazi:/);

    // Eskimiş olsalar da onaylanmazlar.
    ozetYaz(YAZILAR[0], {
      body: OZET_METNI["ikinci-yazi"],
      sourceHash: `sha256:${"1".repeat(64)}`,
    });
    const onay = run("ozet-onayla.cjs", "birinci-yazi", "--write");
    expect(onay.code).toBe(1);
    expect(onay.out).toMatch(/birinci-yazi: özet .*ikinci-yazi yazısını anlatıyor/);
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

  it("yol haritası ile katalogun yazılması arasında kesilen çalışmayı aynı komutla tamamlar", () => {
    for (const yazi of YENI) yeniYaz(yazi);
    run("sync-series-hashes.cjs", "--write");
    for (const yazi of YENI) ozetYaz(yazi, { body: yeniOzet[yazi.slug] });

    // Süreç, ilk dosyayı yazdığı anda ölür.
    const kes = path.join(root, "kes.cjs");
    writeFileSync(
      kes,
      `const fs = require("node:fs");
const yaz = fs.writeFileSync;
fs.writeFileSync = (...arg) => {
  yaz(...arg);
  process.exit(9);
};
`,
    );
    const kesik = spawnSync(
      process.execPath,
      [
        "--require",
        kes,
        path.join(TOOLS, "entegre-batch.cjs"),
        `--series=${SERIES}`,
        `--kok=${root}`,
        "--write",
      ],
      { encoding: "utf8" },
    );
    expect(kesik.status).toBe(9);

    const tekrar = run("entegre-batch.cjs", "--write");
    expect(tekrar.code, tekrar.out).toBe(0);
    expect(readCatalog().articles).toHaveLength(5);
    const yolHaritasi = readFileSync(path.join(root, "content", DIR, "roadmap.json"), "utf8");
    expect(yolHaritasi.match(/"yayinda"/g)).toHaveLength(5);
    expect(run("entegre-batch.cjs").out).toMatch(/0 yeni makale/);
    expect(run("check-series-ozet.cjs").code).toBe(0);
  });

  it("aynı turda yazılırken gövdeleri karışan iki özeti yayına almaz", () => {
    for (const yazi of YENI) yeniYaz(yazi);
    run("sync-series-hashes.cjs", "--write");
    govdeleriKaristir(YENI[0], YENI[1], yeniOzet);
    const result = run("entegre-batch.cjs", "--write");
    expect(result.code, result.out).toBe(1);
    expect(result.out).toMatch(/dorduncu-yazi: özet .*besinci-yazi yazısını anlatıyor/);
    expect(readCatalog().articles).toHaveLength(3);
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

  it("kayıttaki revizyon yazının revised_at tarihinden ayrışınca söyler ve düşer", () => {
    const revizyonla = (yazi: Yazi) =>
      writeFileSync(
        articlePath(yazi),
        readFileSync(articlePath(yazi), "utf8").replace(
          "classification_version: 1",
          'classification_version: 1\nrevised_at: "2026-12-23"\nrevision_note: "Deneme düzeltmesi."',
        ),
      );
    for (const yazi of [YAZILAR[0], YAZILAR[1]]) revizyonla(yazi);
    kayitYaz(
      kayit(1, "birinci-yazi", BITTI),
      kayit(2, "ikinci-yazi", BITTI.replace("revizyon yok", "revizyon 2026-12-23")),
      kayit(3, "ucuncu-yazi", BITTI.replace("revizyon yok", "revizyon 2026-12-20")),
    );
    const result = run("ozet-durum.cjs");
    expect(result.code, result.out).toBe(1);
    expect(result.out).toMatch(/GS 1: kayıtta revizyon yok, birinci-yazi yazısında 2026-12-23/);
    expect(result.out).toMatch(/GS 3: kayıtta revizyon 2026-12-20, ucuncu-yazi yazısında yok/);
    expect(result.out).toContain("2 uyuşmazlık");
  });
});

const PYTHON = ["python", "python3"].find(
  (ad) => spawnSync(ad, ["--version"], { encoding: "utf8" }).status === 0,
);

/**
 * Yazım akışı kendi yolunu dosyanın yerinden bulur: betikler geçici bir depoya kopyalanır, yazım
 * kopyası o depodan açılan bir klondur. `gray-matter` bu deponun node_modules'undan gelir.
 */
describe.skipIf(!PYTHON)("ozet-akisi: sınanmış yazı depoya girer", () => {
  const [ILK, IKINCI, UCUNCU] = YAZILAR;
  const REVIZYON = 'revised_at: "2026-12-01"\nrevision_note: "Deneme düzeltmesi."';
  let disari = "";
  let kopya = "";
  let calisma = "";

  const ortam = { ...process.env, NODE_PATH: path.join(process.cwd(), "node_modules") };
  const komut = (ad: string, args: string[], cwd = root) => {
    const result = spawnSync(ad, args, { cwd, encoding: "utf8", env: ortam });
    return { code: result.status, out: `${result.stdout}${result.stderr}` };
  };
  const git = (...args: string[]) => {
    const kimlik = ["-c", "user.name=deneme", "-c", "user.email=deneme@example.org"];
    const result = komut("git", [...kimlik, "-c", "core.autocrlf=false", ...args]);
    expect(result.code, result.out).toBe(0);
  };
  const akis = (kok: string, dosya: string) => path.join(kok, "tools/series/ozet-akisi", dosya);
  const al = (...args: string[]) =>
    komut(PYTHON as string, ["-X", "utf8", akis(root, "al.py"), ...args]);
  const uret = (...args: string[]) => komut(process.execPath, [akis(root, "uret.cjs"), ...args]);
  const denetimYolu = (yazi: Yazi) =>
    path.join(calisma, "yazim", `${SERIES}-00${yazi.order}-denetim.json`);
  /** denetim.py'nin rol, karar, (denetçide) açık bulgu sayısı ve model alanları. */
  const kararArgs = (rol: string, sonuc: string) => [
    ...[rol, sonuc, ...(rol === "denetci" ? [sonuc === "onay" ? "0" : "1"] : [])],
    "claude-opus-5-6",
  ];
  const karar = (yazi: Yazi, rol: "denetci" | "okur", sonuc: string) => {
    const args = [SERIES, String(yazi.order), ...kararArgs(rol, sonuc)];
    const result = komut(PYTHON as string, [
      ...["-X", "utf8", akis(kopya, "denetim.py")],
      ...args,
    ]);
    expect(result.code, result.out).toBe(0);
  };
  const onayla = (yazi: Yazi) => {
    karar(yazi, "denetci", "onay");
    karar(yazi, "okur", "yeter");
  };
  const durum = () => readFileSync(path.join(root, "docs/seri-ortak/DURUM.md"), "utf8");
  const degistir = (file: string, eski: string, yeni: string) => {
    const once = readFileSync(file, "utf8");
    expect(once).toContain(eski);
    writeFileSync(file, once.replace(eski, yeni));
  };
  /** Depodaki bir dosyanın yazım kopyasındaki karşılığı. */
  const kopyada = (file: string) => path.join(kopya, path.relative(root, file));
  const sekilPath = (yazi: Yazi) =>
    path.join(
      ...[root, "content", DIR, "assets", yazi.slug],
      `sekil-${yazi.konu === "önbellek" ? "onbellek" : yazi.konu}.svg`,
    );

  /** Yazarın kopyada bıraktığı iş: düzeltilmiş metin, yeni özet, rapor. */
  const yazar = (yazi: Yazi) => {
    const metin = kopyada(articlePath(yazi));
    degistir(metin, "Beklemenin bir bedeli var.", "Beklemek bedava değildir.");
    degistir(metin, "classification_version: 1", `classification_version: 1\n${REVIZYON}`);
    degistir(kopyada(ozetPath(yazi.slug)), OZET_METNI[yazi.slug], `${OZET_METNI[yazi.slug]} Son.`);
    writeFileSync(
      path.join(calisma, "yazim", `${SERIES}-00${yazi.order}.json`),
      JSON.stringify({ model: "claude-opus-5-6", fikir: "f", gecersiz_kilan: "g", not: "n" }),
    );
  };

  /** İlk yazının şekil görüntüsü hazır sayılır; yoksa uret.cjs onu tarayıcıyla çizer. */
  const sekilHazir = (seri: string) => {
    const png = path.join(calisma, "sekil", seri, ILK.slug, "sekil-kilit.png");
    mkdirSync(path.dirname(png), { recursive: true });
    writeFileSync(png, "");
  };

  type Ajan = (istem: string, rol: string) => unknown;
  /** Üretilen betiği sahte ajanlarla koşturur ve ilk yazının sonucunu döndürür. */
  const akisiKos = async (ajan: Ajan) => {
    sekilHazir(SERIES);
    const uretim = uret("deneme", "Deneme", `${SERIES}:1`);
    expect(uretim.code, uretim.out).toBe(0);
    const betik = readFileSync(path.join(calisma, "betik", "deneme.js"), "utf8");
    const kos = new Function(
      ...["agent", "parallel", "pipeline", "log"],
      `return (async () => {${betik.replace("export const meta", "const meta")}\n})()`,
    );
    const [sonuc] = await kos(
      async (istem: string, { label }: { label: string }) =>
        ajan(istem, label.replace(/^.* · /, "").replace(/ \d$/, "")),
      (isler: (() => unknown)[]) => Promise.all(isler.map((is) => is())),
      (isler: unknown[], isle: (is: unknown) => unknown) => Promise.all(isler.map(isle)),
      () => {},
    );
    return sonuc as { sonuc: string };
  };

  beforeEach(() => {
    disari = root;
    root = path.join(disari, "depo");
    kopya = path.join(disari, "kopya");
    calisma = path.join(disari, "calisma");
    mkdirSync(path.join(calisma, "yazim"), { recursive: true });
    yayindakiSeri();
    for (const yazi of YAZILAR) {
      mkdirSync(path.dirname(sekilPath(yazi)), { recursive: true });
      writeFileSync(
        sekilPath(yazi),
        '<svg viewBox="0 0 200 60"><text x="10" y="30" font-size="14">Bekleyen</text></svg>\n',
      );
    }
    cpSync(TOOLS, path.join(root, "tools/series"), { recursive: true });
    mkdirSync(path.join(root, "docs/seri-ortak"), { recursive: true });
    mkdirSync(path.join(root, "docs/seri-guvenlik"), { recursive: true });
    writeFileSync(path.join(root, "docs/seri-guvenlik/HANDOFF.md"), "# Devir\n");
    writeFileSync(
      path.join(root, "docs/seri-ortak/DURUM.md"),
      "<!-- sayim -->\n\n<!-- /sayim -->\n\n## Yazılar\n\n## Hangi terim hangi özette açıklandı\n\n<!-- terimler -->\n\n<!-- /terimler -->\n",
    );
    writeFileSync(path.join(root, ".gitignore"), "artifacts\n");
    git("init", "--quiet");
    git("add", ".");
    git("commit", "--quiet", "-m", "taban");
    // Araçlar elden geçirmeden önceki son commit'i bu adla arar.
    const yollar = readFileSync("tools/series/ozet-akisi/yollar.cjs", "utf8");
    git("tag", /const TABAN = "(\w+)"/.exec(yollar)![1]);
    git("clone", "--quiet", "-c", "core.autocrlf=false", root, kopya);
    for (const kok of [root, kopya]) {
      mkdirSync(path.join(kok, "artifacts/ozet-akisi"), { recursive: true });
      writeFileSync(
        path.join(kok, "artifacts/ozet-akisi/ayar.json"),
        JSON.stringify({ calisma, kopya }),
      );
    }
  });

  afterEach(() => {
    root = disari;
  });

  it("onaylanan yazıyı alır; depoda sonradan düzeltilen yazıyı ezmez, adıyla söyler", () => {
    for (const yazi of [ILK, IKINCI]) {
      yazar(yazi);
      onayla(yazi);
    }
    const ilkAlim = al("guvenlik:1-2");
    expect(ilkAlim.code, ilkAlim.out).toBe(0);
    expect(readFileSync(articlePath(ILK), "utf8")).toContain("Beklemek bedava değildir.");
    expect(run("check-series-ozet.cjs").code).toBe(0);

    degistir(articlePath(ILK), "Beklemek bedava değildir.", "Beklemek pahalıya gelir.");
    // Ötekinin alınması sürer: kopyadaki son hâli depoya girmeli.
    degistir(kopyada(ozetPath(IKINCI.slug)), " Son.", " Bitti.");
    onayla(IKINCI);
    const yinelenen = al("guvenlik:1-2");
    expect(readFileSync(articlePath(ILK), "utf8")).toContain("Beklemek pahalıya gelir.");
    expect(yinelenen.code, yinelenen.out).toBe(1);
    expect(yinelenen.out).toMatch(/guvenlik-001 .*birinci-yazi.*tam metin/);
    expect(yinelenen.out).not.toMatch(/ATLANDI guvenlik-002/);
    expect(readFileSync(ozetPath(IKINCI.slug), "utf8")).toContain(" Bitti.");

    const bilerek = al("guvenlik:1-2", "--uzerine-yaz");
    expect(bilerek.code, bilerek.out).toBe(0);
    expect(readFileSync(articlePath(ILK), "utf8")).toContain("Beklemek bedava değildir.");
  });

  it("depodaki özet, kısa tanıtım ya da şekil düzeltmesini de ezmez", () => {
    for (const yazi of YAZILAR) {
      yazar(yazi);
      onayla(yazi);
    }
    expect(al("guvenlik:1-3").code).toBe(0);
    degistir(ozetPath(ILK.slug), " Son.", " Depoda düzeltildi.");
    degistir(articlePath(IKINCI), "Yazı 2 için kısa tanıtım.", "Depodaki tanıtım.");
    degistir(sekilPath(UCUNCU), "Bekleyen", "Duran");

    const result = al("guvenlik:1-3");
    expect(result.code, result.out).toBe(1);
    expect(result.out).toMatch(/birinci-yazi.*özet/);
    expect(result.out).toMatch(/ikinci-yazi.*tam metin/);
    expect(result.out).toMatch(/ucuncu-yazi.*şekil/);
    expect(readFileSync(ozetPath(ILK.slug), "utf8")).toContain("Depoda düzeltildi.");
    expect(readFileSync(articlePath(IKINCI), "utf8")).toContain("Depodaki tanıtım.");
    expect(readFileSync(sekilPath(UCUNCU), "utf8")).toContain("Duran");
  });

  it("ilk alımda da, kopya açıldıktan sonra depoda değişen yazıyı ezmez", () => {
    yazar(ILK);
    onayla(ILK);
    degistir(articlePath(ILK), "Beklemenin bir bedeli var.", "Beklemenin iki bedeli var.");
    const result = al("guvenlik:1");
    expect(readFileSync(articlePath(ILK), "utf8")).toContain("Beklemenin iki bedeli var.");
    expect(result.code, result.out).toBe(1);
    expect(result.out).toMatch(/birinci-yazi/);
  });

  it("commit'ten sonra yinelenince durum kaydını ve revizyon tarihini değiştirmez", () => {
    yazar(ILK);
    onayla(ILK);
    const ilkAlim = al("guvenlik:1");
    expect(ilkAlim.code, ilkAlim.out).toBe(0);
    const once = durum();
    expect(once).toMatch(/- Durum: .*tam metin düzenlendi.*revizyon \d{4}-/);
    // Alım başka bir gün yinelenir: not aynı kaldıkça tarih de kalır.
    const bugun = readFileSync(articlePath(ILK), "utf8").match(/revised_at: "(.*)"/)?.[1] as string;
    degistir(articlePath(ILK), `revised_at: "${bugun}"`, 'revised_at: "2026-12-02"');
    git("add", ".");
    git("commit", "--quiet", "-m", "alındı");

    const yinelenen = al("guvenlik:1");
    expect(yinelenen.code, yinelenen.out).toBe(0);
    expect(readFileSync(articlePath(ILK), "utf8")).toContain('revised_at: "2026-12-02"');
    expect(durum()).toBe(once.replace(`revizyon ${bugun}`, "revizyon 2026-12-02"));
  });

  it("üzerine yazılan yayındaki revizyon notunu devir notlarında saklar", () => {
    const handoff = () => readFileSync(path.join(root, "docs/seri-guvenlik/HANDOFF.md"), "utf8");
    degistir(
      articlePath(ILK),
      "classification_version: 1",
      'classification_version: 1\nrevised_at: "2026-11-05"\nrevision_note: "Tabandan sonraki not."',
    );
    run("sync-series-hashes.cjs", "--write");
    git("add", ".");
    git("commit", "--quiet", "-m", "bakım");
    rmSync(kopya, { recursive: true, force: true });
    git("clone", "--quiet", "-c", "core.autocrlf=false", root, kopya);
    mkdirSync(path.join(kopya, "artifacts/ozet-akisi"), { recursive: true });
    cpSync(
      path.join(root, "artifacts/ozet-akisi/ayar.json"),
      path.join(kopya, "artifacts/ozet-akisi/ayar.json"),
    );
    degistir(
      kopyada(articlePath(ILK)),
      'revised_at: "2026-11-05"\nrevision_note: "Tabandan sonraki not."\n',
      "",
    );
    yazar(ILK);
    onayla(ILK);
    for (let kez = 0; kez < 2; kez += 1) {
      const result = al("guvenlik:1");
      expect(result.code, result.out).toBe(0);
      expect(handoff().match(/2026-11-05.*Tabandan sonraki not\./g)).toHaveLength(1);
    }
  });

  it("denetçi ile okurun onayı olmayan yazıyı almaz ve nedenini söyler", () => {
    yazar(ILK);
    const once = readFileSync(articlePath(ILK), "utf8");
    const reddeder = (neden: RegExp) => {
      const result = al("guvenlik:1");
      expect(result.code, result.out).toBe(1);
      expect(result.out).toMatch(neden);
      expect(readFileSync(articlePath(ILK), "utf8")).toBe(once);
      expect(durum()).not.toContain("anlam denetlendi");
    };
    reddeder(/birinci-yazi.*denetim kaydı yok/);

    karar(ILK, "okur", "yeter");
    reddeder(/birinci-yazi.*denetçinin kararı yok/);
    karar(ILK, "denetci", "duzelt");
    reddeder(/birinci-yazi.*denetçinin kararı "duzelt"/);
    karar(ILK, "denetci", "onay");
    karar(ILK, "okur", "eksik");
    reddeder(/birinci-yazi.*okurun kararı "eksik"/);
    karar(ILK, "okur", "yeter");
    // Onaydan sonra değişen metin, onaylanan metin değildir.
    degistir(kopyada(articlePath(ILK)), "Beklemek bedava değildir.", "Beklemek pahalıdır.");
    reddeder(/birinci-yazi.*denetçi.*sonra.*tam metin/);

    // Okur yalnız özeti görür: özet aynıyken onun kararı durur, denetçi yeniden bakar.
    karar(ILK, "denetci", "onay");
    const alinan = al("guvenlik:1");
    expect(alinan.code, alinan.out).toBe(0);
    expect(durum()).toContain("anlam denetlendi");
    const kayitli = JSON.parse(readFileSync(denetimYolu(ILK), "utf8"));
    expect(kayitli.denetci).toMatchObject({
      karar: "onay",
      govde: expect.stringMatching(/^sha256:/),
      ozet: expect.stringMatching(/^sha256:/),
    });

    degistir(kopyada(ozetPath(ILK.slug)), " Son.", " Başka bir son.");
    karar(ILK, "denetci", "onay");
    const eskiOkur = al("guvenlik:1");
    expect(eskiOkur.code).toBe(1);
    expect(eskiOkur.out).toMatch(/birinci-yazi.*okur.*sonra.*özet/);
  });

  it("onaylanmayan yazının yanındaki onaylı yazıyı alır", () => {
    yazar(ILK);
    yazar(IKINCI);
    onayla(IKINCI);
    const result = al("guvenlik:1-2");
    expect(result.code, result.out).toBe(1);
    expect(readFileSync(articlePath(ILK), "utf8")).toContain("Beklemenin bir bedeli var.");
    expect(readFileSync(articlePath(IKINCI), "utf8")).toContain("Beklemek bedava değildir.");
    expect(durum()).toMatch(/### GS 2 · ikinci-yazi/);
    expect(durum()).not.toMatch(/### GS 1 · /);
  });

  it("aynı anda bitiren denetçi ile okur birbirinin kararını silmez", async () => {
    const yazici = (rol: string, sonuc: string) =>
      new Promise((bitti) => {
        const args = ["-X", "utf8", akis(kopya, "denetim.py"), SERIES, "1"].concat(
          kararArgs(rol, sonuc),
        );
        spawn(PYTHON as string, args, { env: ortam }).on("close", bitti);
      });
    for (let kez = 0; kez < 4; kez += 1) {
      rmSync(denetimYolu(ILK), { force: true });
      await Promise.all([yazici("denetci", "onay"), yazici("okur", "yeter")]);
      const kayitli = JSON.parse(readFileSync(denetimYolu(ILK), "utf8"));
      expect(Object.keys(kayitli).sort()).toEqual(["denetci", "okur"]);
    }
  });

  it("akışın tanımadığı seride betik basmadan durur ve ne yapılacağını söyler", () => {
    // Yayında olması yetmez: Darboğaz'ın istemi ve kapı kuralları akışta yok.
    cpSync(path.join(kopya, "content", DIR), path.join(kopya, "content/series-darbogaz"), {
      recursive: true,
    });
    sekilHazir("darbogaz");
    sekilHazir(SERIES);
    for (const seri of ["darbogaz", "yok-boyle-seri"]) {
      const result = uret("deneme", "Deneme", `${SERIES}:1`, `${seri}:1`);
      expect(result.code, result.out).toBe(1);
      expect(result.out).toContain(seri);
      expect(result.out).toMatch(/kalip\.txt.*denetle\.cjs/);
      expect(result.out).not.toMatch(/ at /);
      expect(existsSync(path.join(calisma, "betik", "deneme.js"))).toBe(false);
    }
  });

  it("üretilen akış, düzelticinin elinden geçen metni yeniden denetletmeden onaylamaz", async () => {
    const cagrilar: { rol: string; istem: string }[] = [];
    const bulgu = { onem: "dusuk", nerede: "ozet", alinti: "a", sorun: "s", kanit: "k", oneri: "o" };
    const sonuc = await akisiKos((istem, rol) => {
      cagrilar.push({ rol, istem });
      const ortak = { model: "claude-opus-5-6", kapi: "gecti", kayit: "yazildi", engel: "" };
      const denetim = cagrilar.filter((c) => c.rol === "denetçi").length;
      return {
        yazar: { ...ortak, ozet: "x".repeat(500), tam_metin: "duzenlendi", sinama: [] },
        "yalnız özet": { ...ortak, karar: "yeter", takildigim: [], acilmamis_terim: [] },
        denetçi: { ...ortak, karar: "onay", bulgular: denetim === 1 ? [bulgu] : [] },
        düzeltici: { ...ortak, ozet: "y", ozet_degisti: false, uygulanan: [], reddedilen: [] },
      }[rol];
    });
    expect(sonuc.sonuc).toBe("onaylandı");
    expect(cagrilar.map((c) => c.rol).slice(-2)).toEqual(["düzeltici", "denetçi"]);
    for (const [rol, ad] of [
      ["denetçi", "denetci"],
      ["yalnız özet", "okur"],
    ]) {
      const istem = cagrilar.find((c) => c.rol === rol)?.istem;
      expect(istem).toMatch(new RegExp(`denetim\\.py"? ${SERIES} 1 ${ad} `));
      expect(istem).not.toContain("undefined");
    }
  });

  const BASKA = "claude-baska-1";
  it.each([
    { durum: "sağlam", akis: /^onaylandı$/, neden: null },
    {
      durum: "yüksek bulgusu açıkken verilen",
      ciddi: 1,
      akis: /bulgularla çelişiyor/,
      neden: /ATLANDI guvenlik-001.*denetçi.*1 yüksek ya da orta bulgu/,
    },
    {
      durum: "başka modelden gelen",
      denetciModeli: BASKA,
      akis: /denetçi yanıt vermedi/,
      neden: /ATLANDI guvenlik-001.*denetçi.*claude-baska-1/,
    },
    {
      durum: "okuru başka modelden gelen",
      okurModeli: BASKA,
      akis: /okur yanıt vermedi/,
      neden: /ATLANDI guvenlik-001.*okur.*claude-baska-1/,
    },
  ])("$durum denetimde akış ile al.py aynı şeyi söyler", async (hal) => {
    const once = readFileSync(articlePath(ILK), "utf8");
    yazar(ILK);
    // Son karar geçerlidir: aynı metnin eski onayı, geri çevrilen denetimi örtmez.
    onayla(ILK);
    const model = "claude-opus-5-6";
    /** Ajanın yapacağını yapar: istemdeki komutu, alanlarını doldurup çalıştırır. */
    const kaydeder = (istem: string, alanlar: Record<string, string>) => {
      const satir = istem.match(/^python -X utf8 "([^"]+)" (.+)$/m) as RegExpMatchArray;
      const args = satir[2].replace(/<([^>]+)>/g, (_, ad: string) => alanlar[ad] ?? `?${ad}`);
      const sonuc = komut(PYTHON as string, ["-X", "utf8", satir[1], ...args.split(" ")]);
      expect(sonuc.out).not.toMatch(/Kullanım|Traceback/);
      return sonuc.out.startsWith("kaydedildi") ? "yazildi" : "yazilamadi";
    };
    const bulgu = { nerede: "tam_metin", alinti: "a", sorun: "s", kanit: "k", oneri: "o" };
    const sonuc = await akisiKos((istem, rol) => {
      if (rol === "yazar") {
        const ozet = "x".repeat(500);
        return { model, kapi: "gecti", ozet, tam_metin: "duzenlendi", sinama: [], engel: "" };
      }
      if (rol === "yalnız özet") {
        const kimlik = hal.okurModeli ?? model;
        const kayit = kaydeder(istem, { karar: "yeter", model: kimlik });
        return { model: kimlik, kayit, karar: "yeter", takildigim: [], acilmamis_terim: [] };
      }
      const [kimlik, ciddi] = [hal.denetciModeli ?? model, hal.ciddi ?? 0];
      const kayit = kaydeder(istem, { karar: "onay", sayı: String(ciddi), model: kimlik });
      const bulgular = Array.from({ length: ciddi }, () => ({ ...bulgu, onem: "yuksek" }));
      return { model: kimlik, kayit, karar: "onay", bulgular };
    });
    expect(sonuc.sonuc).toMatch(hal.akis);

    const result = al("guvenlik:1");
    if (!hal.neden) {
      expect(result.code, result.out).toBe(0);
      expect(durum()).toContain("anlam denetlendi");
      return;
    }
    expect(result.code, result.out).toBe(1);
    expect(result.out).toMatch(hal.neden);
    expect(readFileSync(articlePath(ILK), "utf8")).toBe(once);
    expect(durum()).not.toContain("anlam denetlendi");
  });

  it("özetin yalnız terim listesi düzelince okurun kararı durur, denetçininki düşer", () => {
    yazar(ILK);
    onayla(ILK);
    const ozet = kopyada(ozetPath(ILK.slug));
    const onceki = readFileSync(ozet, "utf8");
    writeFileSync(ozet, onceki.replace(/^explains:.*$/m, 'explains: ["kilit"]'));
    expect(readFileSync(ozet, "utf8")).not.toBe(onceki);

    const eskiDenetim = al("guvenlik:1");
    expect(eskiDenetim.code).toBe(1);
    expect(eskiDenetim.out).toMatch(/birinci-yazi.*denetçi.*sonra.*özet/);
    karar(ILK, "denetci", "onay");
    const result = al("guvenlik:1");
    expect(result.code, result.out).toBe(0);
  });

  it("durum kaydı ayrışsa da alımı bitirir: DEVAM tablosu yenilenir, alınmayan yazı söylenir", () => {
    const devam = path.join(root, "docs/seri-guvenlik/DEVAM.md");
    writeFileSync(devam, "# Devam\n\n<!-- durum:bas -->\n<!-- durum:son -->\n");
    yazar(ILK);
    onayla(ILK);
    expect(al("guvenlik:1").code).toBe(0);
    // Depoda elle düzeltilen yazının revizyonu ilerler, durum kaydı eskisinde kalır.
    const metin = readFileSync(articlePath(ILK), "utf8");
    writeFileSync(
      articlePath(ILK),
      metin.replace(/revised_at: ".*"/, 'revised_at: "2099-01-01"').replace("bedava", "ucuz"),
    );
    yazar(IKINCI);
    onayla(IKINCI);

    const result = al("guvenlik:1-2");
    expect(result.code, result.out).toBe(1);
    expect(result.out).toMatch(/GS 1: kayıtta revizyon .* 2099-01-01/);
    expect(result.out).toMatch(/1 yazı alınmadı: guvenlik-001/);
    expect(durum()).toMatch(/### GS 2 · ikinci-yazi/);
    expect(readFileSync(devam, "utf8")).toMatch(/^\| 2 \| .* \| bitti \|/m);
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
