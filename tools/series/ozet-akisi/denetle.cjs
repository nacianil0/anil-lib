// Tek yazının kapısı: metin, şekil, özet, gönderme ve okur kayıtları. Dosyalara yazmaz.
// Kullanım: node denetle.cjs <ai|boun|guvenlik> <sıra|slug> [--kok=<depo kopyası>] [--hizli] [--taban=3fdb138]
//   --hizli  okur kayıtlarının geçişini (yaklaşık 10 sn) atlar
const { execFileSync, spawnSync } = require("child_process");
const fs = require("fs"),
  path = require("path");
const { KOPYA, TABAN, terimler } = require("./yollar.cjs");
const arg = process.argv.slice(2);
const al = (ad, v) => {
  const b = arg.find((a) => a.startsWith(`--${ad}=`));
  return b ? b.slice(ad.length + 3) : v;
};
const [seri, kim] = arg.filter((a) => !a.startsWith("--"));
const kok = path.resolve(al("kok", KOPYA)).replace(/\\/g, "/");
const taban = al("taban", TABAN);
const DIZIN = { ai: "series", boun: "series-boun", guvenlik: "series-guvenlik" };
const ROTA = { ai: "/seri", boun: "/boun", guvenlik: "/guvenlik" };
if (!DIZIN[seri] || !kim) {
  console.error("kullanım: denetle.cjs <ai|boun|guvenlik> <sıra|slug>");
  process.exit(1);
}
const ortak = require(`${kok}/tools/series/ortak.cjs`);
const { checkOzet, readOzet } = require(`${kok}/tools/series/ozet.cjs`);
const ctx = ortak.contextFor(seri, kok);
const katalog = ortak.readCatalog(ctx).articles;
const y = katalog.find((a) => a.slug === kim || String(a.readingOrder) === kim);
if (!y) {
  console.error("yazı yok: " + kim);
  process.exit(1);
}
const git = (...a) =>
  execFileSync("git", ["-C", kok, ...a], { encoding: "utf8", maxBuffer: 1 << 28 });
const LF = (s) => s.replace(/\r\n/g, "\n");
const yeniHam = LF(fs.readFileSync(path.join(kok, y.path), "utf8"));
let eskiHam = null;
for (const c of [taban, "origin/main"]) {
  try {
    eskiHam = LF(git("show", `${c}:${y.path}`));
    break;
  } catch {
    /* sonraki */
  }
}
const ayir = (s) => {
  const r = ortak.splitFrontmatter(s);
  return { fm: r.frontmatter, g: r.body.trim() };
};
const yeni = ayir(yeniHam),
  eski = eskiHam ? ayir(eskiHam) : { fm: "", g: "" };
const hata = [],
  uyari = [],
  bilgi = [];
const H = (s) => hata.push(s),
  U = (s) => uyari.push(s),
  B = (s) => bilgi.push(s);

// 1. frontmatter: yalnız kısa tanıtım, başlık (olgusal yanlışsa) ve revizyon alanları değişebilir
const alanlar = (fm) => {
  const m = new Map();
  let ad = null;
  for (const s of fm.split("\n")) {
    const k = s.match(/^([a-z_]+):(.*)$/);
    if (k) {
      ad = k[1];
      m.set(ad, k[2].trim());
    } else if (ad && s.trim() && s !== "---") m.set(ad, m.get(ad) + "\n" + s);
  }
  return m;
};
const SERBEST = new Set(["summary", "revised_at", "revision_note"]);
const a1 = alanlar(eski.fm),
  a2 = alanlar(yeni.fm);
for (const k of new Set([...a1.keys(), ...a2.keys()])) {
  if (a1.get(k) === a2.get(k)) continue;
  if (SERBEST.has(k)) B(`frontmatter ${k} değişti`);
  else if (k === "title")
    U(`yazı başlığı değişmiş: ${a1.get(k)} → ${a2.get(k)} (yalnız bugün olgusal olarak yanlışsa)`);
  else H(`frontmatter ${k} değişmiş: ${a1.get(k)} → ${a2.get(k)} (bu alana dokunulmaz)`);
}
const not = (a2.get("revision_note") || "").replace(/^"|"$/g, "");
if (a2.has("revised_at") !== a2.has("revision_note"))
  H("revised_at ile revision_note birlikte durur");
if (not.length > 200) H(`revision_note ${not.length} karakter (en çok 200)`);
if (a2.has("revised_at") && !/^"\d{4}-\d{2}-\d{2}"$/.test(a2.get("revised_at")))
  H('revised_at tırnaklı "YYYY-AA-GG" olmalı');
const tanitim = (a2.get("summary") || "").split(/\s+/).filter(Boolean).length;
if (tanitim > 60) U(`kısa tanıtım ${tanitim} kelime; bir iki cümlelik tanıtım olmalı (öğretmez)`);

// 2. başlıklar
const basliklar = (g) => {
  let kod = false;
  const r = [];
  for (const s of g.split("\n")) {
    if (/^(```|~~~)/.test(s)) kod = !kod;
    if (!kod && /^#{2,3} /.test(s)) r.push(s.trim());
  }
  return r;
};
const b1 = basliklar(eski.g),
  b2 = basliklar(yeni.g);
const kalkan = b1.filter((b) => !b2.includes(b)),
  gelen = b2.filter((b) => !b1.includes(b));
if (kalkan.length)
  U(
    `kalkan ya da adı değişen başlık: ${kalkan.join(" · ")} (yaşayan bölümün başlığı aynı kalır; bölüm kalktıysa ya da başlık olgusal olarak yanlışsa sorun yok)`,
  );
if (gelen.length) B(`yeni başlık: ${gelen.join(" · ")}`);

// 3. içerik kapısı
const kos = (dosya, ...a) =>
  spawnSync(process.execPath, [`${kok}/tools/series/${dosya}`, ...a], {
    cwd: kok,
    encoding: "utf8",
    maxBuffer: 1 << 28,
  });
for (const s of kos("check-series-content.cjs", `--series=${seri}`, `--kok=${kok}`).stdout.split(
  "\n",
))
  if (s.startsWith("  - ") && s.includes(`${y.slug}.md`))
    H(s.slice(4).replace(/^.*?\.md: /, "metin: "));

// 4. şekiller
const sekiller = [
  ...yeni.g.matchAll(/!\[([^\]]*)\]\(assets\/([a-z0-9-]+\.svg)\s+"([^"]*)"\)/g),
].map(([, alt, ad, baslik]) => ({ alt, ad, baslik }));
const sd = `${ctx.seriesRoot.replace(/\\/g, "/")}/assets/${y.slug}`;
const varOlan = fs.existsSync(sd) ? fs.readdirSync(sd).filter((a) => a.endsWith(".svg")) : [];
for (const s of sekiller) if (!varOlan.includes(s.ad)) H(`şekil dosyası yok: ${s.ad}`);
for (const a of varOlan)
  if (!sekiller.some((s) => s.ad === a))
    H(`metinde kullanılmayan şekil dosyası: ${a} (şekli kaldırdıysan dosyayı da sil)`);
if (varOlan.length)
  for (const s of kos("check-series-svg.cjs", sd).stdout.split("\n"))
    if (s.startsWith("  - ")) H("şekil: " + s.slice(4).replace(/^.*[\\/]/, ""));
const sayilar = (s) => new Set((s.match(/\d[\d.,]*/g) || []).map((x) => x.replace(/[.,]+$/, "")));
const degisen = [];
for (const s of sekiller) {
  if (!varOlan.includes(s.ad)) continue;
  const svg = LF(fs.readFileSync(`${sd}/${s.ad}`, "utf8"));
  const metin = [...svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)]
    .map((m) => m[1].replace(/<[^>]*>/g, " "))
    .join(" ");
  const yok = [...sayilar(s.alt)].filter((n) => !sayilar(metin).has(n));
  if (yok.length)
    U(
      `${s.ad}: alt metindeki sayı şekilde yazılı değil: ${yok.join(", ")} (çizimden okunuyorsa sorun yok)`,
    );
  const k = s.alt.split(/\s+/).filter(Boolean).length;
  if (k > 120) U(`${s.ad}: alt metin ${k} kelime (hedef en çok 120)`);
  let eskiSvg = null;
  try {
    eskiSvg = LF(git("show", `${taban}:content/${DIZIN[seri]}/assets/${y.slug}/${s.ad}`));
  } catch {
    /* yeni */
  }
  if (eskiSvg === null) degisen.push(s.ad + " (yeni)");
  else if (eskiSvg !== svg) degisen.push(s.ad);
}
if (degisen.length)
  B(`değişen şekil: ${degisen.join(", ")} → görüntüsünü açık ve koyu temada incele`);

// 5. göndermeler
if (seri === "ai") {
  const cumleler = (g) =>
    g
      .split("\n")
      .filter((s) => !/^#{2,3} /.test(s))
      .flatMap((s) => s.split(/(?<=[.!?…:])\s+(?=[A-ZÇĞİÖŞÜ"“*(])/u));
  const desen = /((?:\d+(?:\\?\.)?(?:\s*(?:,|–|-|ve|ile|veya|ya da)\s*)?)+)\s+makale\p{L}*/gu;
  const eskiler = new Set(cumleler(eski.g));
  const yeniG = [];
  for (const c of cumleler(yeni.g))
    for (const m of c.matchAll(desen)) {
      for (const n of (m[1].match(/\d+/g) || []).map(Number)) {
        if (n < 1 || n > katalog.length) H(`olmayan makaleye gönderme (${n}): "${c.slice(0, 90)}"`);
        if (n === y.readingOrder) U(`yazı kendi numarasına gönderme yapıyor: "${c.slice(0, 90)}"`);
      }
      if (!eskiler.has(c)) yeniG.push(c.trim().slice(0, 170));
    }
  if (yeniG.length)
    B(
      `yeni ya da değişen numaralı gönderme (hedefte gerçekten var mı, aç ve bak):\n      ${yeniG.join("\n      ")}`,
    );
}
for (const m of (yeni.g + "\n" + (readOzet(ctx, y.slug)?.body || "")).matchAll(
  /\]\(\/(seri|boun|guvenlik)\/([a-z0-9-]+)[^)]*\)/g,
))
  if (`/${m[1]}` !== ROTA[seri] || !katalog.some((a) => a.slug === m[2]))
    H(`kırık ya da başka seriye bağlantı: /${m[1]}/${m[2]}`);
const adresler = (g) => new Set([...g.matchAll(/https?:\/\/[^\s)>"`]+/g)].map((m) => m[0]));
const yeniAdres = [...adresler(yeni.g)].filter((u) => !adresler(eski.g).has(u)),
  giden = [...adresler(eski.g)].filter((u) => !adresler(yeni.g).has(u));
if (yeniAdres.length) B(`yeni bağlantı (açıldığını doğrula): ${yeniAdres.join(" ")}`);
if (giden.length) B(`kalkan bağlantı: ${giden.join(" ")}`);

// 6. öğretici özet
const oz = checkOzet(ctx, y, { skipStale: true });
for (const p of oz.problems) H("özet: " + p);
for (const w of oz.warnings) U("özet: " + w);
const kelime = ortak.countProseWords;
if (oz.ozet) {
  const o = oz.ozet;
  const tam = kelime(yeni.g);
  B(
    `özet ${o.wordCount} kelime, tam metnin %${Math.round((o.wordCount / tam) * 100)}'i · yaklaşık ${Math.max(1, Math.round(o.wordCount / 200))} dk`,
  );
  B(
    `açıkladığı terimler: ${o.explains.join(", ") || "—"} · dayandıkları: ${o.reliesOn.join(", ") || "—"}`,
  );
  for (const t of o.explains)
    if (!o.body.toLocaleLowerCase("tr").includes(t.split(/[ (]/)[0].slice(0, 5)))
      U(`explains içindeki "${t}" özette geçmiyor görünüyor`);
  const kucuk = (s) => s.toLocaleLowerCase("tr").trim();
  const { acmali, dayanabilir } = terimler(seri, y.readingOrder, katalog, (slug) =>
    readOzet(ctx, slug),
  );
  const eksik = acmali.filter((t) => !o.explains.includes(kucuk(t)));
  if (eksik.length)
    H(`özet: sonraki özetler bu terimlerin burada açıklanmasına dayanıyor: ${eksik.join(", ")}`);
  const fazla = o.reliesOn.filter((t) => ![...dayanabilir.keys()].some((x) => kucuk(x) === t));
  if (fazla.length)
    H(`özet: bu terimler önceki özetlerde açıklanmıyor, burada açıkla: ${fazla.join(", ")}`);
}
// 7. tekrar ve kalıp
const ilkP = yeni.g.split("\n\n").filter((p) => !p.startsWith("#") && !p.startsWith("!["))[0] || "";
if (oz.ozet) {
  const soz = (s) => s.toLocaleLowerCase("tr").match(/[\p{L}\p{N}]+/gu) || [];
  const p1 = soz(ilkP),
    p2 = soz(oz.ozet.body.split("\n\n")[0]);
  const s2 = new Set(p2);
  const ortakOran =
    p1.filter((w) => w.length > 4 && s2.has(w)).length /
    Math.max(1, p1.filter((w) => w.length > 4).length);
  if (ortakOran > 0.55)
    U(
      `tam metnin girişi özetin ilk paragrafıyla %${Math.round(ortakOran * 100)} aynı sözcükleri kullanıyor; giriş özeti yinelemez`,
    );
}
const kutu = (g) => (g.match(/^>\s*\*\*(Kendini yokla|Sesli anlat|Teşhis et)/gm) || []).length;
B(
  `kelime ${kelime(eski.g)} → ${kelime(yeni.g)} · kutu ${kutu(eski.g)} → ${kutu(yeni.g)} · "Sırada ne var" ${/^### Sırada ne var/m.test(eski.g) ? "vardı" : "yoktu"} → ${/^### Sırada ne var/m.test(yeni.g) ? "var" : "yok"} · şekil ${(eski.g.match(/!\[/g) || []).length} → ${sekiller.length}`,
);
if (/^\s*[-*] /.test("") || yeni.g === eski.g) B("tam metin değişmemiş");

// 8. okurun eski kayıtları
if (!arg.includes("--hizli") && eskiHam && yeni.g !== eski.g) {
  const r = kos("kayit-gecisi.cjs", `--series=${seri}`, `--taban=${taban}`, y.slug, "--goster");
  const cikti = (r.stdout + r.stderr).trim().split("\n");
  B(
    "okur kayıtları (eski gövdeden örnek konum ve vurgu, okuyucunun kendi koduyla):\n    " +
      cikti.join("\n    "),
  );
  if (r.status !== 0)
    H("okur kayıtları: yanlış yere düşen kayıt var ya da deneme çalışmadı (yukarıdaki çıktı)");
}
console.log(`${seri} ${y.readingOrder} · ${y.slug}`);
for (const s of bilgi) console.log("  · " + s);
if (uyari.length) {
  console.log(`\n${uyari.length} uyarı (bak, haklıysa düzelt):`);
  for (const s of uyari) console.log("  ~ " + s);
}
if (hata.length) {
  console.log(`\n${hata.length} hata:`);
  for (const s of hata) console.log("  - " + s);
}
console.log(hata.length ? "\nKAPI: KALDI" : "\nKAPI: GEÇTİ");
process.exit(hata.length ? 1 : 0);
