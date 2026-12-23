// Harita dosyasını denetler. Kullanım: node harita-denetle.cjs <dosya…> | --hepsi [--ozet]
const fs = require("fs"),
  path = require("path");
const { KOK, CALISMA, haritaYolu } = require("./yollar.cjs");
const DIZIN = { ai: "series", boun: "series-boun", guvenlik: "series-guvenlik" };
const kat = {};
for (const s in DIZIN)
  kat[s] = JSON.parse(fs.readFileSync(`${KOK}/content/${DIZIN[s]}/catalog.json`, "utf8")).articles;
const TUR = [
  "gerekcesiz_adim",
  "yanlis_hesap",
  "yanlis_iddia",
  "eskimis_iddia",
  "kaynaksiz_iddia",
  "acilmamis_terim",
  "mantik_boslugu",
  "yanlis_sezgi",
  "sekil_kusuru",
  "kod_kusuru",
  "dil",
];
const KALIP = [
  "giris_hatirlatmasi",
  "kutu",
  "sirada_ne_var",
  "ne_yapacagini_anlatan",
  "tekrar",
  "yapay_merak",
  "gereksiz_tarihce",
];
const metin = (y) => fs.readFileSync(path.join(KOK, y.path), "utf8").replace(/\r\n/g, "\n");
const duz = (s) =>
  s
    .replace(/\\([.\-_*()[\]])/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
function denetle(dosya) {
  const h = [];
  let j;
  try {
    j = JSON.parse(fs.readFileSync(dosya, "utf8"));
  } catch (e) {
    return { h: ["okunamadı: " + e.message] };
  }
  const dolu = (k, n = 1) => {
    if (typeof j[k] !== "string" || j[k].trim().length < n) h.push(`${k}: boş ya da çok kısa`);
  };
  const dizi = (k) => {
    if (!Array.isArray(j[k])) {
      h.push(`${k}: dizi olmalı`);
      return [];
    }
    return j[k];
  };
  const y = (kat[j.seri] || []).find((a) => a.readingOrder === j.sira);
  if (!y) {
    h.push("seri/sira katalogda yok");
    return { h, j };
  }
  if (y.slug !== j.slug) h.push(`slug tutmuyor: ${y.slug}`);
  if (path.basename(dosya) !== `${j.seri}-${String(j.sira).padStart(3, "0")}.json`)
    h.push("dosya adı tutmuyor");
  dolu("fikir", 40);
  dolu("gecersiz_kilan", 30);
  dolu("soru", 15);
  dolu("cevap", 30);
  const t = duz(metin(y));
  const alinti = (a, nerede) => {
    if (typeof a !== "string" || a.trim().length < 6) {
      h.push(`${nerede}: alıntı yok`);
      return;
    }
    const p = duz(a)
      .split(/\s*(?:…|\.\.\.|\[…\])\s*/)
      .filter((x) => x.length > 5);
    for (const x of p)
      if (!t.includes(x)) {
        h.push(`${nerede}: alıntı metinde bulunamadı: "${x.slice(0, 70)}"`);
        break;
      }
  };
  dizi("terimler").forEach((x, i) => {
    if (!x.terim || !x.is || typeof x.kritik !== "boolean")
      h.push(`terimler[${i}]: terim, is, kritik gerekli`);
  });
  dizi("dayandigi_terimler").forEach((x, i) => {
    if (!x.terim || !x.nerede) h.push(`dayandigi_terimler[${i}]: terim, nerede gerekli`);
  });
  dizi("gonderme_yapanlar").forEach((x, i) => {
    if (!x.yazi || !x.ne_ariyor || !x.korunacak_yer)
      h.push(`gonderme_yapanlar[${i}]: yazi, ne_ariyor, korunacak_yer gerekli`);
  });
  dizi("gondermeler").forEach((x, i) => {
    if (!x.hedef || !x.ne_ariyor || !["var", "kismen", "yok"].includes(x.hedefte))
      h.push(`gondermeler[${i}]: hedef, ne_ariyor, hedefte(var|kismen|yok) gerekli`);
  });
  dizi("bosluklar").forEach((x, i) => {
    if (!TUR.includes(x.tur)) h.push(`bosluklar[${i}].tur geçersiz: ${x.tur}`);
    if (!["yuksek", "orta", "dusuk"].includes(x.onem)) h.push(`bosluklar[${i}].onem geçersiz`);
    for (const k of ["yer", "sorun", "kanit", "oneri"])
      if (!x[k]) h.push(`bosluklar[${i}].${k} yok`);
    alinti(x.alinti, `bosluklar[${i}]`);
  });
  dizi("hesaplar").forEach((x, i) => {
    if (!["dogru", "yanlis", "belirsiz"].includes(x.sonuc) || !x.yeniden)
      h.push(`hesaplar[${i}]: yeniden, sonuc gerekli`);
    alinti(x.alinti, `hesaplar[${i}]`);
  });
  dizi("iddialar").forEach((x, i) => {
    if (
      !["dogrulandi", "yanlis", "eskimis", "dogrulanamadi"].includes(x.durum) ||
      !x.kaynak ||
      !x.bulgu
    )
      h.push(`iddialar[${i}]: kaynak, durum, bulgu gerekli`);
    alinti(x.alinti, `iddialar[${i}]`);
  });
  dizi("kaliplar").forEach((x, i) => {
    if (!KALIP.includes(x.tur)) h.push(`kaliplar[${i}].tur geçersiz: ${x.tur}`);
    if (!x.karar || !x.neden) h.push(`kaliplar[${i}]: karar, neden gerekli`);
  });
  dizi("sekiller").forEach((x, i) => {
    if (!x.ad || !x.ogrettigi) h.push(`sekiller[${i}]: ad, ogrettigi gerekli`);
  });
  const sekil = (metin(y).match(/!\[[^\]]*\]\(/g) || []).length;
  if (Array.isArray(j.sekiller) && j.sekiller.length !== sekil)
    h.push(`sekiller: ${j.sekiller.length} yazılmış, metinde ${sekil}`);
  if (!dizi("iyi_calisan").length) h.push("iyi_calisan boş");
  const o = j.ozet_notu || {};
  for (const k of ["cekirdek", "ornek", "sinir", "sonrakine_birak"])
    if (!o[k] || (Array.isArray(o[k]) && !o[k].length)) h.push(`ozet_notu.${k} yok`);
  dizi("engeller");
  return { h, j };
}
const arg = process.argv.slice(2);
let dosyalar = arg.filter((a) => !a.startsWith("--"));
if (arg.includes("--hepsi")) {
  dosyalar = [];
  for (const s in kat)
    for (const y of kat[s])
      dosyalar.push(
        haritaYolu(s, y.readingOrder) ||
          `${CALISMA}/harita/${s}-${String(y.readingOrder).padStart(3, "0")}.json`,
      );
}
let kotu = 0,
  model = {},
  say = { yuksek: 0, orta: 0, dusuk: 0 },
  yok = [];
for (const d of dosyalar) {
  if (!fs.existsSync(d)) {
    yok.push(path.basename(d, ".json"));
    kotu++;
    continue;
  }
  const { h, j } = denetle(d);
  if (j) {
    model[j.model] = (model[j.model] || 0) + 1;
    for (const b of j.bosluklar || []) say[b.onem]++;
  }
  if (h.length) {
    kotu++;
    console.log(
      `${path.basename(d)}: ${h.length} sorun\n  ` +
        h.slice(0, arg.includes("--ozet") ? 3 : 40).join("\n  "),
    );
  }
}
if (yok.length) console.log(`eksik (${yok.length}): ${yok.join(" ")}`);
console.log(
  kotu ? `${kotu} dosya düzeltilmeli` : `Sorun yok (${dosyalar.length} dosya).`,
  JSON.stringify({ model, bosluk: say }),
);
process.exit(kotu ? 1 : 0);
