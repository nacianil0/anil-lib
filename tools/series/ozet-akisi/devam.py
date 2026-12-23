"""Serinin DEVAM.md dosyasındaki yazı yazı durum tablosunu depodan yeniden üretir.

Kullanım: python -X utf8 tools/series/ozet-akisi/devam.py boun [--write]
Bitti: özet, yazının bugünkü gövdesine onaylı. Yarım: özet var ama gövde ondan sonra değişmiş ya da onay yok.
"""
import json, os, re, sys
from yollar import KOK, SERILER, harita, terimler

BAS, SON = "<!-- durum:bas -->", "<!-- durum:son -->"


def ozet_durumu(kok, yazi):
    yol = f"{kok}/ozetler/{yazi['slug']}.md"
    if not os.path.exists(yol):
        return "başlanmadı"
    bas = open(yol, encoding="utf-8").read().split("\n---\n", 1)[0]
    m = re.search(r'^source_hash:\s*"?([^"\n]+)', bas, re.M)
    return "bitti" if m and m[1] == yazi["contentHash"] else "yarım"


def tablo(seri):
    kok = f"{KOK}/content/{SERILER[seri]['icerik']}"
    yazilar = sorted(json.load(open(f"{kok}/catalog.json", encoding="utf-8"))["articles"], key=lambda y: y["readingOrder"])
    durumlar = {y["readingOrder"]: ozet_durumu(kok, y) for y in yazilar}
    say = lambda d: sum(1 for x in durumlar.values() if x == d)
    ilk = next((y for y in yazilar if durumlar[y["readingOrder"]] != "bitti"), None)
    satir = [
        f"{len(yazilar)} yazı: {say('bitti')} bitti, {say('yarım')} yarım, {say('başlanmadı')} başlanmadı."
        + (f" Sıradaki: {ilk['readingOrder']}, “{ilk['title']}”." if ilk else " Seri bitti."),
        "",
        "| # | Yazı | Durum | Bulgu (yüksek/orta/düşük) | Özetinde açacağı terimler |",
        "|---|---|---|---|---|",
    ]
    for y in yazilar:
        n = y["readingOrder"]
        h = harita(seri, n) or {}
        b = [x.get("onem") for x in h.get("bosluklar") or []]
        bulgu = "kapandı" if durumlar[n] == "bitti" else f"{b.count('yuksek')}/{b.count('orta')}/{b.count('dusuk')}" if h else "harita yok"
        satir.append(f"| {n} | {y['title'].replace('|', '/')} | {durumlar[n]} | {bulgu} | {', '.join(terimler(seri, n)[0]) or '—'} |")
    return "\n".join(satir)


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in SERILER:
        sys.exit(__doc__)
    seri = sys.argv[1]
    yeni = tablo(seri)
    if "--write" not in sys.argv:
        print(yeni)
    else:
        yol = f"{KOK}/docs/{SERILER[seri]['belge']}/DEVAM.md"
        metin = open(yol, encoding="utf-8", newline="").read().replace("\r\n", "\n")
        a, b = metin.index(BAS) + len(BAS), metin.index(SON)
        open(yol, "w", encoding="utf-8", newline="\n").write(f"{metin[:a]}\n\n{yeni}\n\n{metin[b:]}")
        print(f"{os.path.relpath(yol, KOK)}: {yeni.splitlines()[0]}")
