# Yazarın ya da denetçinin tek dosyalık girdisi. Kullanım:
#   python -X utf8 paket.py <ai|boun|guvenlik> <sıra>            → paket/<seri>-NNN.md
#   python -X utf8 paket.py <ai|boun|guvenlik> <sıra> --denetim  → paket/<seri>-NNN-denetim.md
import sys, json, os, re, subprocess, difflib
from yollar import CALISMA as S, KOPYA as W, TABAN, SERILER, harita, terimler, raporlar, klasor_ac
seri, sira = sys.argv[1], int(sys.argv[2]); denetim = "--denetim" in sys.argv
K = SERILER[seri]["icerik"]; A_ = f"{W}/tools/series/ozet-akisi"; no = f"{seri}-{sira:03d}"
kat = json.load(open(f"{W}/content/{K}/catalog.json", encoding="utf-8")); Y = sorted(kat["articles"], key=lambda a: a["readingOrder"])
y = next(a for a in Y if a["readingOrder"] == sira); slug = y["slug"]
H = harita(seri, sira) or {}
VAR = bool(H)
def kis(t, n): t = re.sub(r"\s+", " ", str(t or "")).strip(); return t if len(t) <= n else t[: n - 1].rsplit(" ", 1)[0] + " …"
def sayilar(t):
    """"AI 9, satır 150", "6, 7 ve 12, kurulum blokları", "3 tehdit-modelleme (217), 6 uzak-depo (89)" → yazıların sırası."""
    t = re.sub(r"\([^)]*\)", " ", str(t or "").split("·")[0])
    t = " ".join(s for s in t.split() if not (re.search(r"[-/.]", s) and re.search(r"[^\W\d_]", s)))
    t = re.sub(r"(?:satır|bölüm)\s*\d+(?:\s*(?:,|ve|–|-)\s*\d+)*", " ", t)
    aralik = lambda m: " ".join(map(str, range(int(m[1]), int(m[2]) + 1)))
    return {int(x) for x in re.findall(r"\b\d{1,3}\b", re.sub(r"\b(\d{1,3})\s*[–-]\s*(\d{1,3})\b", aralik, t))}
def komsu(n):
    a = next((a for a in Y if a["readingOrder"] == n), None)
    if not a: return None, None
    return a, harita(seri, n)
o = []; A = o.append
yazi = f"{W}/{y['path']}"; ozet = f"{W}/content/{K}/ozetler/{slug}.md"
onem = {"yuksek": 0, "orta": 1, "dusuk": 2}
bos = sorted(H.get("bosluklar") or [], key=lambda b: onem.get(b.get("onem"), 1))
acmali, dayanabilir = terimler(seri, sira)
if not denetim:
    A(f"# {no} · {y['title']}\n"); A(f"Yazı: {yazi}\nŞekiller: {W}/content/{K}/assets/{slug}/\nÖzet (sen yazacaksın): {ozet}\nKapı: node {A_}/denetle.cjs {seri} {sira}   (çalışırken `--hizli`)\nRapor: {S}/yazim/{no}.json")
    A(f"articleId: {y['articleId']} · kısa tanıtım (`summary`): {y['summary']}")
    on, oh = komsu(sira - 1); so, sh = komsu(sira + 1)
    if on: A(f"Önceki yazı: {on['title']}")
    if so: A(f"Sıradaki yazı: {so['title']}" + (f"\n  Onun sorusu: {kis(sh['soru'], 220)}\n  Onun cevabı (senin özetin bunu VERMEZ): {kis(sh['cevap'], 260)}" if sh else ""))
    if VAR: A(f"\n## Fikir (haritadan; metni okuyup kendin sına)\n{H['fikir']}\nGeçersiz kılan: {H['gecersiz_kilan']}\nSoru: {H['soru']}\nCevap: {H['cevap']}")
    else: A("\n## Harita yok\nBu yazıyı senden önce okuyan olmadı. Satır satır oku; gerekçesiz adımı, yanlış hesabı, eskimiş ya da kaynağıyla uyuşmayan iddiayı kendin bul. Metindeki her hesabı yeniden yap, yükü taşıyan her iddianın kaynağını ham metinden aç. Bu yazıya gönderme yapanları `grep -rnE \"\\b%d(\\\\\\\\?\\.)?[^0-9]{0,20}makale\" %s/content/%s/articles` ile bul ve onların dayandığı içeriği koru." % (sira, W, K))
    n = H.get("ozet_notu") or {}; A("\n## Özet için notlar")
    for k, ad in (("cekirdek", "çekirdek"), ("ornek", "örnek"), ("sinir", "sınır"), ("sonrakine_birak", "sonrakine bırak")):
        if n.get(k): A(f"- {ad}: " + (kis(" / ".join(map(str, n[k])) if isinstance(n[k], list) else n[k], 1500)))
    A("\n## Terimler\n- Bu özet şunları açar, aynen bu adla `explains`e girer: " + (", ".join(acmali) or "zorunlu terim yok; yazının baş kavramı neyse onu aç") + "\n- Önceki özetlerde açılmış, yaslanabileceğin terimler ve açan yazı (`relies_on`, aynen bu adla): " + (", ".join(f"{t} ({n})" for t, n in dayanabilir.items()) or "yok") + "\n- Bunların dışındaki her uzmanlık terimi, geçtiği yerde yarım cümleyle açıklanır.")
    A(f"\n## Bulgular ({len(bos)}): kanıtlar haritayı çıkaran denetçinin; ham metinden alınmış alıntı ya da hesap içeriyorsa kaynağı yeniden açma")
    for i, b in enumerate(bos, 1): A(f"{i}. [{b.get('onem')}] {b.get('tur')} · {kis(b.get('yer'), 90)}\n   Metin: “{kis(b.get('alinti'), 260)}”\n   Sorun: {kis(b.get('sorun'), 520)}\n   Kanıt: {kis(b.get('kanit'), 620)}\n   Öneri: {kis(b.get('oneri'), 420)}")
    def durum(x): return kucuk(json.dumps({k: v for k, v in x.items() if k not in ("iddia", "alinti", "ifade", "hesap")}, ensure_ascii=False))
    def kucuk(t): return t.replace("I", "ı").replace("İ", "i").lower()
    A_not = [(n, b) for n, r in sorted(raporlar(seri).items()) if n != sira for b in r.get("baska_yazi") or [] if sira in sayilar(b.get("yazi"))]
    if A_not:
        A(f"\n## Başka yazıların yazarlarından gelen notlar ({len(A_not)}): bu yazıda gördükleri; önce sına")
        for n, b in A_not: A(f"- ({SERILER[seri]['ad']} {n} yazılırken, {kis(b.get('yazi'), 80)}) “{kis(b.get('alinti'), 240)}” → {kis(b.get('oneri'), 420)}")
    eksik = [g for g in H.get("gondermeler") or [] if g.get("hedefte") != "var"]
    if eksik:
        A("\n## Hedefinde tam karşılığı olmayan göndermeler")
        for g in eksik: A(f"- {kis(g.get('hedef'), 60)} [{g.get('hedefte')}]: aranan {kis(g.get('ne_ariyor'), 200)} · {kis(g.get('not'), 260)}")
    A("\n## Yeniden yapılmış hesaplar (doğru olanları yeniden yapma)")
    for x in H.get("hesaplar") or []: A("- " + kis("; ".join(f"{k}: {v}" for k, v in x.items() if v not in ("", None)) if isinstance(x, dict) else x, 260))
    A("\n## Kaynağı açılmış iddialar (doğrulananı yeniden açma; kuşkulu ya da yanlış olanı ham metinden kapat)")
    for x in H.get("iddialar") or []: A("- " + kis("; ".join(f"{k}: {v}" for k, v in x.items() if v not in ("", None)) if isinstance(x, dict) else x, 330))
    A("\n## Bu yazıya dayanan başka yazılar (bu içerik yerinde kalır)")
    for x in H.get("gonderme_yapanlar") or []: A("- " + kis("; ".join(f"{k}: {v}" for k, v in x.items() if v not in ("", None)) if isinstance(x, dict) else x, 260))
    A("\n## İyi çalışan yerler (fark olsun diye değiştirme)")
    for x in H.get("iyi_calisan") or []: A("- " + kis(json.dumps(x, ensure_ascii=False) if isinstance(x, dict) else x, 260))
    A("\n## Kalıplar")
    for x in H.get("kaliplar") or []: A("- " + kis("; ".join(f"{k}: {v}" for k, v in x.items() if v) if isinstance(x, dict) else x, 300))
    A("\n## Şekiller")
    for x in H.get("sekiller") or []: A("- " + kis("; ".join(f"{k}: {v}" for k, v in x.items() if v) if isinstance(x, dict) else x, 300))
    if H.get("engeller"): A("\nHaritanın engelleri: " + kis(json.dumps(H["engeller"], ensure_ascii=False), 500))
    yol = klasor_ac(f"{S}/paket") + f"/{no}.md"
else:
    git = lambda *a: subprocess.run(["git", "-C", W, *a], capture_output=True, text=True, encoding="utf-8").stdout
    goreli = os.path.relpath(yazi, W).replace("\\", "/"); eski = git("show", f"{TABAN}:{goreli}") or git("show", f"HEAD:{goreli}")
    yeni = open(yazi, encoding="utf-8").read().replace("\r\n", "\n"); par = lambda t: [p for p in re.split(r"\n\s*\n", t.split("\n---\n", 1)[-1]) if p.strip()]
    e, s_ = par(eski.replace("\r\n", "\n")), par(yeni); r = raporlar(seri).get(sira, {})
    A(f"# Denetim paketi: {no} · {y['title']}\n\nTam metin: {yazi}\nŞekiller: {W}/content/{K}/assets/{slug}/"); A("\n## ÖZET (dosyadaki hâli)\n" + open(ozet, encoding="utf-8").read())
    A("\n## Tam metinde değişen paragraflar")
    sm = difflib.SequenceMatcher(None, e, s_, autojunk=False); n_ = 0
    for t, a1, a2, b1, b2 in sm.get_opcodes():
        if t == "equal": continue
        n_ += 1; A(f"\n### Değişiklik {n_}\nESKİ:\n" + ("\n\n".join(e[a1:a2]) or "(yoktu)") + "\n\nYENİ:\n" + ("\n\n".join(s_[b1:b2]) or "(kaldırıldı)"))
    A("\n## Yazarın raporu\n" + json.dumps({k: v for k, v in r.items() if k in ("fikir", "gecersiz_kilan", "duzeltilen", "reddedilen", "dogrulanan_iddialar", "dusen_iddialar", "baska_yazi", "revizyon", "engeller")}, ensure_ascii=False, indent=1))
    A("\n## Haritanın yüksek ve orta bulguları (kapandı mı?)")
    for i, b in enumerate([b for b in bos if b.get("onem") != "dusuk"], 1): A(f"{i}. [{b.get('onem')}] “{kis(b.get('alinti'), 180)}” — {kis(b.get('sorun'), 300)}")
    A("\nTerim defteri. Bu özetin açması istenen: " + (", ".join(acmali) or "—") + " · önceki özetlerde açılmış: " + (", ".join(dayanabilir) or "—"))
    yol = klasor_ac(f"{S}/paket") + f"/{no}-denetim.md"
open(yol, "w", encoding="utf-8", newline="\n").write("\n".join(o) + "\n"); print(yol, os.path.getsize(yol), "bayt")
